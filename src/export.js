/* Export.js – export maturitní otázky do MD / DOCX / ZIP (offline, v prohlížeči).
 * Vyžaduje globální `docx` (vendor/docx.min.js) a `JSZip` (vendor/jszip.min.js).
 * API: window.Export = { toMd(q), toDocx(q), toZip(qs), filename(q, ext) } (alias: toTxt)
 * q = {id, skupina, nazev, bloky:[{nadpis, minuty, body:[], priklady:[]}], doplnujici:[], poznamky}
 */
(function (root) {
  'use strict';

  var PREDMET = 'Operační systémy';
  var EN = '\u2013';      // –
  var MID = '\u00B7';     // ·
  var BUL = '\u2022';     // •
  var ARR = '\u2192';     // →
  var MD_LT = '\u2039';   // ‹
  var MD_GT = '\u203A';   // ›
  var MD_PIPE = '\u2502'; // │
  var MD_TILDE = '\u223C';// ∼
  var MD_AST = '\u2217';  // ∗

  // Barvy pro DOCX (bez #)
  var C_NAVY = '1F3864';
  var C_ACCENT = '2F5496';
  var C_TEXT = '1E293B';
  var C_MUTED = '64748B';
  var C_CODE_FG = '0F172A';
  var C_CODE_BG = 'F1F5F9';
  var C_TINT = 'F8FAFC';
  var C_BORDER = 'CBD5E1';
  var C_H1_RULE = 'D8E2EF';

  // ---------- obecné pomocné funkce ----------
  function str(v) { return v == null ? '' : String(v); }
  function arr(v) {
    if (v == null) return [];
    if (!Array.isArray(v)) v = [v];
    return v.map(str).filter(function (s) { return s.trim() !== ''; });
  }
  function pad2(id) {
    var s = str(id).trim();
    return /^\d+$/.test(s) && s.length < 2 ? '0' + s : s;
  }

  // ---------- normalizace vstupu ----------
  function isCjCode(rawKod) {
    return /^([cč]j)$/i.test(str(rawKod).trim());
  }
  function norm(q) {
    q = q || {};
    var bloky = (Array.isArray(q.bloky) ? q.bloky : []).filter(Boolean).map(function (b) {
      return {
        nadpis: str(b.nadpis).trim(),
        body: arr(b.body),
        priklady: arr(b.priklady)
      };
    });
    var id = pad2(q.id);
    var rawKod = str(q.kod).trim();
    var isCj = isCjCode(rawKod);
    var kod = isCj ? 'CJ' : (rawKod || 'OS');
    var rawPredmet = str(q.predmet).trim();
    var predmet = (isCj && (!rawPredmet || rawPredmet === 'Český jazyk a literatura'))
      ? 'Český jazyk a literatura ' + EN + ' ústní zkouška'
      : (rawPredmet || (isCj ? 'Český jazyk a literatura ' + EN + ' ústní zkouška' : PREDMET));
    var ukazky = (Array.isArray(q.ukazky) ? q.ukazky : []).filter(Boolean).map(function (u) {
      var bIdx = u.blok != null && u.blok !== '' && isFinite(Number(u.blok)) ? Math.floor(Number(u.blok)) : -1;
      return {
        blok: bIdx,
        titulek: str(u.titulek).trim(),
        jazyk: str(u.jazyk).trim(),
        kod: str(u.kod).replace(/\r\n?/g, '\n')
      };
    }).filter(function (u) { return u.kod.trim() !== ''; });
    return {
      id: id,
      kod: kod,
      isCj: isCj,
      skupina: str(q.skupina).trim(),
      predmet: predmet,
      nazev: str(q.nazev).trim(),
      bloky: bloky,
      ukazky: ukazky,
      doplnujici: arr(q.doplnujici),
      poznamky: str(q.poznamky).replace(/\r\n?/g, '\n')
    };
  }
  function title(n) {
    var t = 'Maturitní otázka' + (n.id ? ' č. ' + n.id.replace(/^0+(?=\d)/, '') : '');
    if (n.nazev) t += ' ' + EN + ' ' + n.nazev;
    return t;
  }
  function headerTitle(n) {
    return (n.predmet || PREDMET) + ' ' + MID + ' Maturitní otázka' + (n.id ? ' č. ' + n.id.replace(/^0+(?=\d)/, '') : '');
  }
  function blockHeading(b) {
    return b.nadpis || 'Blok';
  }

  // ---------- inline formátování (`code` + tučný úvod před `: `) ----------
  function parseBackticks(text) {
    var s = str(text);
    var out = [];
    var pos = 0;
    var buf = '';
    function flush() {
      if (buf) {
        out.push({ text: buf, code: false });
        buf = '';
      }
    }
    while (pos < s.length) {
      var open = s.indexOf('`', pos);
      if (open === -1) {
        buf += s.slice(pos);
        break;
      }
      buf += s.slice(pos, open);
      var close = s.indexOf('`', open + 1);
      var nl = s.indexOf('\n', open + 1);
      if (close > open + 1 && (nl === -1 || close < nl)) {
        flush();
        out.push({ text: s.slice(open + 1, close), code: true });
        pos = close + 1;
      } else {
        buf += '`';
        pos = open + 1;
      }
    }
    flush();
    return out;
  }

  function stripBackticks(text) {
    return parseBackticks(text).map(function (seg) { return seg.text; }).join('');
  }

  function findLeadInColon(s) {
    var inCode = false;
    for (var i = 0; i < s.length - 1; i++) {
      var ch = s.charAt(i);
      if (ch === '\n' || ch === '\r') return -1;
      if (ch === '`') {
        if (!inCode) {
          var close = s.indexOf('`', i + 1);
          var nl = s.indexOf('\n', i + 1);
          if (close > i + 1 && (nl === -1 || close < nl)) {
            inCode = true;
            continue;
          }
        } else {
          inCode = false;
          continue;
        }
      }
      if (!inCode && ch === ':' && s.charAt(i + 1) === ' ') {
        return i;
      }
    }
    return -1;
  }

  function splitLeadIn(text) {
    var s = str(text);
    var idx = findLeadInColon(s);
    if (idx < 2 || idx > 60) return null;
    var prefix = s.slice(0, idx);
    if (/[\r\n]/.test(prefix)) return null;
    if (idx + 2 >= s.length || s.slice(idx + 2).trim() === '') return null;
    if (/^(https?|ftp|file|mailto)$/i.test(prefix)) return null;
    if (/\bhttps?:$/i.test(prefix)) return null;
    if (/^\d{1,2}:\d{2}$/.test(prefix) || /^\d{1,2}$/.test(prefix)) return null;
    return {
      lead: s.slice(0, idx + 1),
      rest: s.slice(idx + 1)
    };
  }

  // ---------- filename ----------
  function slug(s) {
    s = str(s);
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    if (s.length > 60) s = s.slice(0, 60).replace(/_[^_]*$/, '') || s.slice(0, 60);
    return s;
  }
  function filename(q, ext) {
    q = q || {};
    var id = pad2(q.id);
    var isCj = isCjCode(q.kod);
    var prefix = isCj ? 'CJ' : ((q.kod ? slug(q.kod) : '') || 'OS');
    var kind = isCj
      ? ((q.skupina === 'Teorie' || (Number(q.id) >= 201 && !q.dilo)) ? 'teorie' : 'dilo')
      : 'otazka';
    var name = prefix + '_' + kind + (id ? '_' + slug(id) : '');
    var sl = slug(q.nazev);
    if (sl) name += '_' + sl;
    ext = str(ext).replace(/^\./, '') || 'md';
    return name + '.' + ext;
  }

  // ---------- MD (čistý Markdown bez BOM pro Poznámkový blok ve Windows 11) ----------
  function mdSanitizeChars(s) {
    return str(s)
      .replace(/</g, MD_LT)
      .replace(/>/g, MD_GT)
      .replace(/\|/g, MD_PIPE)
      .replace(/~/g, MD_TILDE)
      .replace(/`/g, '');
  }

  function mdCodeText(s) {
    return mdSanitizeChars(s).replace(/\*/g, MD_AST);
  }

  function mdSanitizeStarsLine(line, allowBold) {
    if (line.indexOf('*') === -1) return line;
    var n = line.length;
    var keep = new Array(n);
    var i = 0;

    function isWord(ch) {
      return !!ch && /[A-Za-z0-9\u00C0-\u024F]/.test(ch);
    }
    function isOpenAfter(ch) {
      return !!ch && /[A-Za-z0-9\u00C0-\u024F„"'(\u201E\u201C\u2018\u00AB\u2039]/.test(ch);
    }
    function isCloseBefore(ch) {
      return !!ch && /[A-Za-z0-9\u00C0-\u024F"“')»›.!?,\u201D\u2019\u00BB\u203A:;%]/.test(ch);
    }

    while (i < n) {
      if (line.charAt(i) !== '*') { i++; continue; }
      var j = i;
      while (j < n && line.charAt(j) === '*') j++;
      var runLen = j - i;

      if (runLen === 2 && allowBold) {
        var prevB = i > 0 ? line.charAt(i - 1) : '';
        var nextB = j < n ? line.charAt(j) : '';
        if (!isWord(prevB) && prevB !== '\\' && isOpenAfter(nextB)) {
          var k = j;
          var foundB = -1;
          while (k < n) {
            if (line.charAt(k) === '*') {
              var kEnd = k;
              while (kEnd < n && line.charAt(kEnd) === '*') kEnd++;
              if (kEnd - k === 2) {
                var innerPrevB = line.charAt(k - 1);
                var afterB = kEnd < n ? line.charAt(kEnd) : '';
                if (isCloseBefore(innerPrevB) && !isWord(afterB) && afterB !== '\\' && /[A-Za-z0-9\u00C0-\u024F]/.test(line.slice(j, k))) {
                  foundB = k;
                }
              }
              break;
            }
            k++;
          }
          if (foundB !== -1) {
            keep[i] = keep[i + 1] = keep[foundB] = keep[foundB + 1] = true;
            i = foundB + 2;
            continue;
          }
        }
      } else if (runLen === 1) {
        var prevS = i > 0 ? line.charAt(i - 1) : '';
        var nextS = j < n ? line.charAt(j) : '';
        if (!isWord(prevS) && prevS !== '\\' && isOpenAfter(nextS)) {
          var k2 = j;
          var foundS = -1;
          while (k2 < n) {
            if (line.charAt(k2) === '*') {
              var k2End = k2;
              while (k2End < n && line.charAt(k2End) === '*') k2End++;
              if (k2End - k2 === 1) {
                var innerPrevS = line.charAt(k2 - 1);
                var afterS = k2End < n ? line.charAt(k2End) : '';
                if (isCloseBefore(innerPrevS) && !isWord(afterS) && afterS !== '\\' && /[A-Za-z0-9\u00C0-\u024F]/.test(line.slice(j, k2))) {
                  foundS = k2;
                }
              }
              break;
            }
            k2++;
          }
          if (foundS !== -1) {
            keep[i] = keep[foundS] = true;
            i = foundS + 1;
            continue;
          }
        }
      }
      i = j;
    }

    var out = '';
    for (var p = 0; p < n; p++) {
      out += (line.charAt(p) === '*' && !keep[p]) ? MD_AST : line.charAt(p);
    }
    return out;
  }

  function mdSanitizeProse(s) {
    return mdSanitizeStarsLine(mdSanitizeChars(s), false);
  }

  function mdInline(s) {
    var out = '';
    parseBackticks(s).forEach(function (seg) {
      var chunk;
      if (!seg.code) {
        chunk = mdSanitizeProse(seg.text);
      } else {
        var safe = mdCodeText(seg.text);
        var m = /^(\s*)(.*?)(\s*)$/.exec(safe);
        if (!m || !m[2] || !/[A-Za-z0-9\u00C0-\u024F]/.test(m[2]) || /(?:^|[^\\])(?:\\\\)*\\$/.test(m[2])) {
          chunk = safe;
        } else {
          chunk = m[1] + '*' + m[2] + '*' + m[3];
        }
      }
      if (!chunk) return;
      if (out.slice(-1) === '*' && chunk.charAt(0) === '*') {
        out += ' ';
      }
      out += chunk;
    });
    return out.replace(/\*\/\*/g, '* / *');
  }

  function mdHeading(s) {
    return mdInline(str(s).replace(/\s*\r?\n\s*/g, ' ').trim());
  }

  function mdLine(text, allowLeadIn) {
    var clean = str(text).replace(/\s*\r?\n\s*/g, ' ').trim();
    if (allowLeadIn) {
      var split = splitLeadIn(clean);
      if (split) {
        var cleanLead = mdCodeText(stripBackticks(split.lead));
        var restOut = mdInline(split.rest);
        if (restOut.charAt(0) === '*') restOut = ' ' + restOut;
        return '**' + cleanLead + '**' + restOut;
      }
    }
    return mdInline(clean);
  }

  function mdNotes(text) {
    return str(text).trim().split('\n').map(function (ln) {
      var safe = mdSanitizeStarsLine(mdSanitizeChars(ln), true);
      return safe.replace(/\*\/\*/g, '* / *');
    }).join('\r\n');
  }

  function mdCodeBlock(L, u) {
    var head = '#### Ukázka kódu' + (u.titulek ? ': ' + mdHeading(u.titulek) : '') + (u.jazyk ? ' (' + mdHeading(u.jazyk.toUpperCase()) + ')' : '');
    L.push('');
    L.push(head);
    L.push('');
    u.kod.replace(/\s+$/, '').split('\n').forEach(function (ln) {
      L.push(ln.trim() === '' ? '' : '    ' + mdCodeText(ln));
    });
  }

  function toMd(q) {
    var n = norm(q), L = [];
    var usedUkazky = {};

    L.push('## ' + mdHeading(title(n)));
    L.push('');

    n.bloky.forEach(function (b, bi) {
      L.push('### ' + mdHeading(blockHeading(b)));
      if (b.body.length) {
        L.push('');
        b.body.forEach(function (x) {
          L.push('- ' + mdLine(x, true));
        });
      }
      if (b.priklady.length) {
        L.push('');
        L.push('#### Příklady z praxe');
        L.push('');
        b.priklady.forEach(function (x) {
          L.push('- ' + mdLine(x, true));
        });
      }
      n.ukazky.forEach(function (u, ui) {
        if (u.blok === bi) {
          usedUkazky[ui] = true;
          mdCodeBlock(L, u);
        }
      });
      L.push('');
    });

    var extraUkazky = n.ukazky.filter(function (_, ui) { return !usedUkazky[ui]; });
    if (extraUkazky.length) {
      L.push('### Další ukázky kódu');
      extraUkazky.forEach(function (u) { mdCodeBlock(L, u); });
      L.push('');
    }

    if (n.poznamky.trim()) {
      L.push('### Moje poznámky');
      L.push('');
      L.push(mdNotes(n.poznamky));
      L.push('');
    }

    return L.join('\r\n').replace(/\r?\n/g, '\r\n');
  }

  // ---------- DOCX ----------
  function buildDocx(q) {
    var d = root.docx;
    if (!d) throw new Error('Knihovna docx není načtena.');
    var n = norm(q);
    var FONT = 'Calibri';
    // A4 (11906 x 16838 twip) s okraji 20 mm (1134 twip) => šířka obsahu 9638 DXA
    var PAGE_W = 11906;
    var PAGE_H = 16838;
    var MARGIN = 1134;
    var CONTENT_W = PAGE_W - 2 * MARGIN; // 9638
    var CODE_SHADING = { type: d.ShadingType.CLEAR, color: 'auto', fill: C_CODE_BG };

    var kids = [];

    // Přidá TextRun prvky z prostého textu s podporou `\n` a `code` (Consolas)
    function appendParsedRuns(runs, text, baseOpts, firstLineBreak) {
      var lines = str(text).split('\n');
      lines.forEach(function (ln, li) {
        var needBreak = (li > 0) || !!firstLineBreak;
        var segs = parseBackticks(ln);
        if (!segs.length) {
          if (needBreak) runs.push(new d.TextRun({ text: '', break: 1 }));
          return;
        }
        segs.forEach(function (seg, si) {
          var br = (si === 0 && needBreak) ? 1 : 0;
          if (seg.code) {
            runs.push(new d.TextRun({
              text: seg.text,
              break: br,
              font: 'Consolas', // Word automaticky použije Courier New / monospace fallback
              size: 20,
              color: C_CODE_FG,
              shading: CODE_SHADING,
              bold: baseOpts.bold || undefined,
              italics: baseOpts.italics || undefined
            }));
          } else {
            runs.push(new d.TextRun({
              text: seg.text,
              break: br,
              bold: baseOpts.bold || undefined,
              italics: baseOpts.italics || undefined,
              color: baseOpts.color,
              size: baseOpts.size
            }));
          }
        });
      });
    }

    // Sestaví pole TextRun s volitelným tučným úvodem před `: ` a formátováním `` `code` ``
    function richRuns(text, opts) {
      opts = opts || {};
      var runs = [];
      if (opts.prefixRun) runs.push(opts.prefixRun);
      var split = opts.allowLeadIn ? splitLeadIn(text) : null;
      if (split) {
        appendParsedRuns(runs, split.lead, { bold: true, italics: opts.italics, color: C_TEXT, size: opts.size }, false);
        appendParsedRuns(runs, split.rest, { italics: opts.italics, color: opts.color || C_TEXT, size: opts.size }, false);
      } else {
        appendParsedRuns(runs, text, { bold: opts.bold, italics: opts.italics, color: opts.color, size: opts.size }, false);
      }
      if (!runs.length) runs.push(new d.TextRun({ text: '' }));
      return runs;
    }

    function P(text, opts) {
      opts = opts || {};
      var runs;
      if (opts.rich) {
        runs = richRuns(text, opts);
      } else {
        runs = [];
        str(text).split('\n').forEach(function (ln, i) {
          runs.push(new d.TextRun({
            text: ln,
            break: i > 0 ? 1 : 0,
            bold: opts.bold || undefined,
            italics: opts.italics || undefined,
            color: opts.color,
            size: opts.size
          }));
        });
      }
      var p = { children: runs };
      if (opts.heading) p.heading = opts.heading;
      if (opts.bullet != null) p.numbering = { reference: opts.numRef || 'bul', level: opts.bullet };
      if (opts.spacing) p.spacing = opts.spacing;
      if (opts.border) p.border = opts.border;
      if (opts.shading) p.shading = opts.shading;
      if (opts.indent) p.indent = opts.indent;
      if (opts.alignment) p.alignment = opts.alignment;
      if (opts.keepNext) p.keepNext = true;
      return new d.Paragraph(p);
    }

    function makeBorders(color, size, insideH, insideV) {
      var b = { style: d.BorderStyle.SINGLE, size: size, color: color };
      return {
        top: b,
        bottom: b,
        left: b,
        right: b,
        insideHorizontal: insideH || b,
        insideVertical: insideV || b
      };
    }

    function cellMargins(t, b, l, r) {
      return { top: t, bottom: b, left: l, right: r };
    }

    // 1. Titulní nadpis
    kids.push(P(title(n), {
      heading: d.HeadingLevel.TITLE,
      spacing: { before: 0, after: 140 },
      border: { bottom: { style: d.BorderStyle.SINGLE, size: 12, color: C_ACCENT, space: 6 } }
    }));

    // 2. Jednotlivé tematické bloky
    var blockHeadingBorder = { bottom: { style: d.BorderStyle.SINGLE, size: 6, color: C_H1_RULE, space: 4 } };
    var calloutShading = { type: d.ShadingType.CLEAR, color: 'auto', fill: C_TINT };
    var calloutBorder = { left: { style: d.BorderStyle.SINGLE, size: 18, color: C_ACCENT, space: 10 } };

    var codeBoxBorder = { left: { style: d.BorderStyle.SINGLE, size: 12, color: C_BORDER, space: 8 } };
    var usedDocxUkazky = {};

    function docxCodeBlock(u) {
      var head = 'Ukázka kódu' + (u.titulek ? ': ' + stripBackticks(u.titulek) : '') + (u.jazyk ? ' (' + u.jazyk.toUpperCase() + ')' : '');
      kids.push(P(head, {
        heading: d.HeadingLevel.HEADING_2,
        keepNext: true,
        spacing: { before: 110, after: 45 }
      }));
      var lines = str(u.kod).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '').replace(/\s+$/, '').split('\n');
      var codeRuns = [];
      lines.forEach(function (ln, li) {
        codeRuns.push(new d.TextRun({
          text: ln,
          break: li > 0 ? 1 : 0,
          font: 'Consolas',
          size: 18,
          color: C_CODE_FG
        }));
      });
      if (!codeRuns.length) codeRuns.push(new d.TextRun({ text: '', font: 'Consolas', size: 18 }));
      kids.push(new d.Paragraph({
        children: codeRuns,
        shading: CODE_SHADING,
        border: codeBoxBorder,
        indent: { left: 240, right: 120 },
        spacing: { before: 30, after: 80, line: 240 }
      }));
    }

    n.bloky.forEach(function (b, bi) {
      kids.push(P(blockHeading(b), {
        heading: d.HeadingLevel.HEADING_1,
        keepNext: true,
        border: blockHeadingBorder,
        spacing: { before: 220, after: 80 }
      }));

      b.body.forEach(function (x) {
        kids.push(P(x, {
          bullet: 0,
          numRef: 'bul',
          rich: true,
          allowLeadIn: true,
          color: C_TEXT,
          spacing: { before: 20, after: 75, line: 276 }
        }));
      });

      if (b.priklady.length) {
        kids.push(P('Příklady z praxe', {
          heading: d.HeadingLevel.HEADING_2,
          keepNext: true,
          spacing: { before: 110, after: 45 }
        }));
        b.priklady.forEach(function (x) {
          kids.push(P(x, {
            rich: true,
            allowLeadIn: true,
            color: C_TEXT,
            prefixRun: new d.TextRun({ text: ARR + ' ', bold: true, color: C_ACCENT }),
            shading: calloutShading,
            border: calloutBorder,
            indent: { left: 320, right: 120 },
            spacing: { before: 30, after: 60, line: 276 }
          }));
        });
      }

      n.ukazky.forEach(function (u, ui) {
        if (u.blok === bi) {
          usedDocxUkazky[ui] = true;
          docxCodeBlock(u);
        }
      });
    });

    var extraDocxUkazky = n.ukazky.filter(function (_, ui) { return !usedDocxUkazky[ui]; });
    if (extraDocxUkazky.length) {
      kids.push(P('Další ukázky kódu', {
        heading: d.HeadingLevel.HEADING_1,
        keepNext: true,
        border: blockHeadingBorder,
        spacing: { before: 220, after: 80 }
      }));
      extraDocxUkazky.forEach(docxCodeBlock);
    }

    // 3. Moje poznámky (orámovaný box, pouze pokud jsou vyplněné)
    if (n.poznamky.trim()) {
      kids.push(P('Moje poznámky', {
        heading: d.HeadingLevel.HEADING_1,
        keepNext: true,
        border: blockHeadingBorder,
        spacing: { before: 220, after: 80 }
      }));
      var noteParas = [];
      n.poznamky.trim().split(/\n{2,}/).forEach(function (para, pi, arrParas) {
        noteParas.push(P(para, {
          color: C_TEXT,
          spacing: { before: 0, after: pi < arrParas.length - 1 ? 100 : 0, line: 276 }
        }));
      });
      kids.push(new d.Table({
        width: { size: CONTENT_W, type: d.WidthType.DXA },
        layout: d.TableLayoutType.FIXED,
        columnWidths: [CONTENT_W],
        borders: makeBorders(C_BORDER, 6),
        rows: [
          new d.TableRow({
            children: [
              new d.TableCell({
                width: { size: CONTENT_W, type: d.WidthType.DXA },
                shading: { type: d.ShadingType.CLEAR, color: 'auto', fill: C_TINT },
                margins: cellMargins(120, 120, 160, 160),
                children: noteParas
              })
            ]
          })
        ]
      }));
    }

    function hs(size, color, before, after) {
      return {
        run: { font: FONT, size: size, bold: true, color: color },
        paragraph: { spacing: { before: before, after: after } }
      };
    }
    var h1 = hs(24, C_NAVY, 220, 80);
    var h2 = hs(21, C_ACCENT, 110, 45);
    var ti = hs(28, C_NAVY, 0, 120);

    var header = new d.Header({
      children: [
        new d.Paragraph({
          border: { bottom: { style: d.BorderStyle.SINGLE, size: 4, color: C_BORDER, space: 4 } },
          spacing: { before: 0, after: 80 },
          children: [new d.TextRun({ text: headerTitle(n), color: C_MUTED, size: 18 })]
        })
      ]
    });

    var footer = new d.Footer({
      children: [
        new d.Paragraph({
          tabStops: [{ type: d.TabStopType.RIGHT, position: CONTENT_W }],
          border: { top: { style: d.BorderStyle.SINGLE, size: 4, color: C_BORDER, space: 4 } },
          spacing: { before: 80, after: 0 },
          children: [
            new d.TextRun({ text: n.predmet || PREDMET, color: C_MUTED, size: 18 }),
            new d.TextRun({
              children: [new d.Tab(), 'Strana ', d.PageNumber.CURRENT, ' z ', d.PageNumber.TOTAL_PAGES],
              color: C_MUTED,
              size: 18
            })
          ]
        })
      ]
    });

    var doc = new d.Document({
      creator: 'Maturita ' + (n.kod || 'OS'),
      title: title(n),
      description: 'Maturitní otázka ' + EN + ' ' + (n.predmet || PREDMET),
      styles: {
        default: {
          document: {
            run: { font: FONT, size: 22, color: C_TEXT },
            paragraph: { spacing: { after: 60, line: 276 } }
          }
        },
        paragraphStyles: [
          { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: ti.run, paragraph: ti.paragraph },
          { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: h1.run, paragraph: h1.paragraph },
          { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: h2.run, paragraph: h2.paragraph }
        ]
      },
      numbering: {
        config: [
          {
            reference: 'bul',
            levels: [
              {
                level: 0,
                format: d.LevelFormat.BULLET,
                text: BUL,
                alignment: d.AlignmentType.LEFT,
                style: {
                  run: { color: C_ACCENT, bold: true },
                  paragraph: { indent: { left: 480, hanging: 240 } }
                }
              },
              {
                level: 1,
                format: d.LevelFormat.BULLET,
                text: EN,
                alignment: d.AlignmentType.LEFT,
                style: {
                  run: { color: C_ACCENT },
                  paragraph: { indent: { left: 900, hanging: 240 } }
                }
              }
            ]
          },
          {
            reference: 'num',
            levels: [
              {
                level: 0,
                format: d.LevelFormat.DECIMAL,
                text: '%1.',
                alignment: d.AlignmentType.LEFT,
                style: {
                  run: { color: C_ACCENT, bold: true },
                  paragraph: { indent: { left: 620, hanging: 280 } }
                }
              }
            ]
          }
        ]
      },
      sections: [{
        properties: {
          page: {
            size: { width: PAGE_W, height: PAGE_H },
            margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN, header: 567, footer: 567 }
          }
        },
        headers: { default: header },
        footers: { default: footer },
        children: kids
      }]
    });
    return doc;
  }

  function blobToBuffer(blob) {
    if (blob.arrayBuffer) return blob.arrayBuffer();
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { res(fr.result); };
      fr.onerror = function () { rej(fr.error); };
      fr.readAsArrayBuffer(blob);
    });
  }

  function toDocx(q) {
    try {
      return root.docx.Packer.toBlob(buildDocx(q));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // ---------- ZIP ----------
  function toZip(qs) {
    try {
      if (!root.JSZip) throw new Error('Knihovna JSZip není načtena.');
      qs = (Array.isArray(qs) ? qs : (qs ? [qs] : [])).filter(Boolean);
      var zip = new root.JSZip();
      var used = {};
      function uniq(folder, name) {
        var key = folder + name.toLowerCase();
        if (!used[key]) { used[key] = 1; return name; }
        var m = /^(.*)(\.[^.]+)$/.exec(name);
        var out;
        do {
          out = m[1] + '_' + (++used[key]) + m[2];
        } while (used[folder + out.toLowerCase()]);
        used[folder + out.toLowerCase()] = 1;
        return out;
      }
      return Promise.all(qs.map(function (q) {
        return toDocx(q).then(blobToBuffer).then(function (buf) {
          zip.file('docx/' + uniq('docx/', filename(q, 'docx')), buf);
        });
      })).then(function () {
        used = {};
        qs.forEach(function (q) {
          zip.file('md/' + uniq('md/', filename(q, 'md')), toMd(q));
        });
        return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' }).then(function (u8) {
          return new Blob([u8], { type: 'application/zip' });
        });
      });
    } catch (e) {
      return Promise.reject(e);
    }
  }

  root.Export = { toMd: toMd, toTxt: toMd, toDocx: toDocx, toZip: toZip, filename: filename };
})(typeof window !== 'undefined' ? window : globalThis);
