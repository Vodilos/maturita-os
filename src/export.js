/* Export.js – export maturitní otázky do TXT / DOCX / ZIP (offline, v prohlížeči).
 * Vyžaduje globální `docx` (vendor/docx.min.js) a `JSZip` (vendor/jszip.min.js).
 * API: window.Export = { toTxt(q), toDocx(q), toZip(qs), filename(q, ext) }
 * q = {id, skupina, nazev, bloky:[{nadpis, minuty, body:[], priklady:[]}], doplnujici:[], poznamky}
 */
(function (root) {
  'use strict';

  var SKOLA = 'Střední škola André Citroëna Boskovice';
  var PREDMET = 'Operační systémy';
  var TRIDA = 'IT4';
  var ROK = '2026/2027';
  var DOTACE = '15 min (příprava 15 min + projev 15 min)';
  var EN = '\u2013';   // –
  var MID = '\u00B7';  // ·
  var BUL = '\u2022';  // •
  var ARR = '\u2192';  // →

  // Barvy pro DOCX (bez #)
  var C_NAVY = '1F3864';
  var C_ACCENT = '2F5496';
  var C_TEXT = '1E293B';
  var C_MUTED = '64748B';
  var C_CODE_FG = '0F172A';
  var C_CODE_BG = 'F1F5F9';
  var C_TINT = 'F8FAFC';
  var C_META_LBL = 'F1F5F9';
  var C_BORDER = 'CBD5E1';
  var C_H1_RULE = 'D8E2EF';
  var C_ROW_LINE = 'E2E8F0';
  var C_WHITE = 'FFFFFF';

  // ---------- obecné pomocné funkce ----------
  function str(v) { return v == null ? '' : String(v); }
  function arr(v) {
    if (v == null) return [];
    if (!Array.isArray(v)) v = [v];
    return v.map(str).filter(function (s) { return s.trim() !== ''; });
  }
  function num(v) {
    var n = typeof v === 'number' ? v : parseFloat(str(v).replace(',', '.'));
    return isFinite(n) && n > 0 ? n : 0;
  }
  function fmtTime(min) {
    var total = Math.round(min * 60);
    var m = Math.floor(total / 60), s = total % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function fmtMin(min) {
    var v = Math.round(min * 10) / 10;
    return String(v).replace('.', ',') + ' min';
  }
  function pad2(id) {
    var s = str(id).trim();
    return /^\d+$/.test(s) && s.length < 2 ? '0' + s : s;
  }
  function pluralBlocks(count) {
    if (count === 1) return '1 blok';
    if (count >= 2 && count <= 4) return count + ' bloky';
    return count + ' bloků';
  }
  function rep(ch, count) {
    return count > 0 ? new Array(count + 1).join(ch) : '';
  }
  function padRight(s, w) {
    s = str(s);
    return s.length >= w ? s : s + rep(' ', w - s.length);
  }
  function padLeft(s, w) {
    s = str(s);
    return s.length >= w ? s : rep(' ', w - s.length) + s;
  }

  // ---------- normalizace vstupu ----------
  function norm(q) {
    q = q || {};
    var t = 0;
    var bloky = (Array.isArray(q.bloky) ? q.bloky : []).filter(Boolean).map(function (b) {
      var m = num(b.minuty);
      var o = {
        nadpis: str(b.nadpis).trim(),
        minuty: m,
        body: arr(b.body),
        priklady: arr(b.priklady),
        cas: ''
      };
      if (m > 0) {
        o.cas = fmtTime(t) + EN + fmtTime(t + m);
        t += m;
      }
      return o;
    });
    var id = pad2(q.id);
    return {
      id: id,
      skupina: str(q.skupina).trim(),
      nazev: str(q.nazev).trim(),
      bloky: bloky,
      totalMinutes: Math.round(t * 100) / 100,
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
    return PREDMET + ' ' + MID + ' Maturitní otázka' + (n.id ? ' č. ' + n.id.replace(/^0+(?=\d)/, '') : '');
  }
  function blockHeading(b) {
    return b.cas ? b.cas + ' ' + MID + ' ' + (b.nadpis || 'Blok') : (b.nadpis || 'Blok');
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
    var name = 'OS_otazka' + (id ? '_' + slug(id) : '');
    var sl = slug(q.nazev);
    if (sl) name += '_' + sl;
    ext = str(ext).replace(/^\./, '') || 'txt';
    return name + '.' + ext;
  }

  // ---------- TXT ----------
  function wrapLine(line, maxW, hardBreak) {
    line = str(line);
    if (line === '') return [''];
    if (line.length <= maxW) return [line];
    var words = line.split(/(\s+)/);
    var out = [];
    var cur = '';
    for (var i = 0; i < words.length; i++) {
      var tok = words[i];
      if (!tok) continue;
      if (/^\s+$/.test(tok)) {
        if (cur && cur.length + 1 <= maxW) cur += ' ';
        continue;
      }
      if (tok.length > maxW && hardBreak) {
        if (cur) { out.push(cur.replace(/\s+$/, '')); cur = ''; }
        while (tok.length > maxW) {
          out.push(tok.slice(0, maxW));
          tok = tok.slice(maxW);
        }
        cur = tok;
      } else if (!cur) {
        cur = tok;
      } else if (cur.length + tok.length <= maxW) {
        cur += tok;
      } else {
        out.push(cur.replace(/\s+$/, ''));
        cur = tok;
      }
    }
    if (cur || !out.length) out.push(cur.replace(/\s+$/, ''));
    return out;
  }

  function wrapPrefixed(text, width, firstPrefix, nextPrefix, hardBreak) {
    var firstW = Math.max(12, width - firstPrefix.length);
    var nextW = Math.max(12, width - nextPrefix.length);
    var out = [];
    var paras = str(text).split('\n');
    var firstPara = true;
    paras.forEach(function (p) {
      var clean = p.trim();
      if (!clean) {
        out.push(firstPara ? firstPrefix.replace(/\s+$/, '') : '');
        firstPara = false;
        return;
      }
      var lines = wrapLine(clean, firstPara ? firstW : nextW, hardBreak);
      lines.forEach(function (ln, li) {
        if (firstPara && li === 0) {
          out.push(firstPrefix + ln);
        } else {
          out.push(nextPrefix + ln);
        }
      });
      firstPara = false;
    });
    return out;
  }

  function toTxt(q) {
    var n = norm(q), L = [];
    var W = 78;
    var BOX_INNER = W - 4; // 74 znaků uvnitř '║ ' ... ' ║'

    function pushBoxLines(text, hard) {
      str(text).split('\n').forEach(function (ln) {
        wrapLine(ln, BOX_INNER, hard).forEach(function (wl) {
          L.push('║ ' + padRight(wl, BOX_INNER) + ' ║');
        });
      });
    }

    // Rámečková hlavička dokumentu
    L.push('╔' + rep('═', W - 2) + '╗');
    pushBoxLines(title(n), true);
    L.push('╠' + rep('═', W - 2) + '╣');
    pushBoxLines('Škola:   ' + SKOLA, true);
    pushBoxLines('Předmět: ' + PREDMET + '  ' + MID + '  Třída: ' + TRIDA + ' (' + ROK + ')', true);
    pushBoxLines('Skupina: ' + (n.skupina || '—'), true);
    pushBoxLines('Dotace:  ' + DOTACE, true);
    L.push('╚' + rep('═', W - 2) + '╝');
    L.push('');

    // Přehled časového rozvržení (zarovnaná tabulka)
    var schedTitle = 'Přehled časového rozvržení (15 min)';
    L.push(schedTitle);
    L.push(rep('=', W));
    var wNum = 3, wTime = 11, wName = 45, wDur = 8;
    L.push('  ' + padRight('Č.', wNum) + ' | ' + padRight('Čas', wTime) + ' | ' + padRight('Blok', wName) + ' | ' + padLeft('Délka', wDur));
    L.push('  ' + rep('-', wNum) + '-+-' + rep('-', wTime) + '-+-' + rep('-', wName) + '-+-' + rep('-', wDur));
    if (n.bloky.length) {
      n.bloky.forEach(function (b, idx) {
        var nameLines = wrapLine(b.nadpis || ('Blok ' + (idx + 1)), wName, true);
        nameLines.forEach(function (nl, ni) {
          var cNum = ni === 0 ? padLeft((idx + 1) + '.', wNum) : rep(' ', wNum);
          var cTime = ni === 0 ? padRight(b.cas || '—', wTime) : rep(' ', wTime);
          var cDur = ni === 0 ? padLeft(b.minuty > 0 ? fmtMin(b.minuty) : '—', wDur) : rep(' ', wDur);
          L.push('  ' + cNum + ' | ' + cTime + ' | ' + padRight(nl, wName) + ' | ' + cDur);
        });
      });
    } else {
      L.push('  ' + rep(' ', wNum) + ' | ' + padRight('—', wTime) + ' | ' + padRight('(Žádné časové bloky)', wName) + ' | ' + padLeft('0 min', wDur));
    }
    L.push('  ' + rep('-', wNum) + '-+-' + rep('-', wTime) + '-+-' + rep('-', wName) + '-+-' + rep('-', wDur));
    var totalCas = n.totalMinutes > 0 ? ('0:00' + EN + fmtTime(n.totalMinutes)) : '—';
    L.push('  ' + rep(' ', wNum) + ' | ' + padRight(totalCas, wTime) + ' | ' + padRight('Celkem (' + pluralBlocks(n.bloky.length) + ')', wName) + ' | ' + padLeft(fmtMin(n.totalMinutes), wDur));
    L.push('');

    // Obsahové bloky
    n.bloky.forEach(function (b) {
      var bh = blockHeading(b);
      L.push(bh);
      L.push(rep('-', Math.max(Math.min(bh.length, W), 40)));
      b.body.forEach(function (x) {
        wrapPrefixed(stripBackticks(x), W, '  ' + BUL + ' ', '    ', false).forEach(function (ln) {
          L.push(ln);
        });
      });
      if (b.priklady.length) {
        L.push('');
        L.push('  ' + ARR + ' Příklady:');
        b.priklady.forEach(function (x) {
          wrapPrefixed(stripBackticks(x), W, '    ' + EN + ' ', '      ', false).forEach(function (ln) {
            L.push(ln);
          });
        });
      }
      L.push('');
    });

    // Doplňující otázky zkušební komise
    if (n.doplnujici.length) {
      L.push('Doplňující otázky zkušební komise');
      L.push(rep('=', W));
      n.doplnujici.forEach(function (x, i) {
        var pref = '  ' + (i + 1) + '. ';
        wrapPrefixed(stripBackticks(x), W, pref, rep(' ', pref.length), false).forEach(function (ln) {
          L.push(ln);
        });
      });
      L.push('');
    }

    // Moje poznámky v rámečku
    L.push('Moje poznámky');
    L.push(rep('=', W));
    L.push('┌' + rep('─', W - 2) + '┐');
    var noteBody = n.poznamky.replace(/\s+$/, '');
    if (noteBody.trim()) {
      noteBody.split('\n').forEach(function (ln) {
        wrapLine(ln, BOX_INNER, true).forEach(function (wl) {
          L.push('│ ' + padRight(wl, BOX_INNER) + ' │');
        });
      });
    } else {
      L.push('│ ' + padRight('(Zatím bez vlastních poznámek)', BOX_INNER) + ' │');
    }
    L.push('└' + rep('─', W - 2) + '┘');
    L.push('');

    return '\uFEFF' + L.join('\r\n').replace(/\r?\n/g, '\r\n');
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

    // 2. Hlavičková informační tabulka (metadata)
    var metaRows = [
      ['Škola:', SKOLA],
      ['Předmět:', PREDMET + ' (' + TRIDA + ', ' + ROK + ')'],
      ['Okruh / skupina:', n.skupina || '—'],
      ['Časová dotace:', DOTACE]
    ];
    var META_W1 = 2400;
    var META_W2 = CONTENT_W - META_W1; // 7238
    kids.push(new d.Table({
      width: { size: CONTENT_W, type: d.WidthType.DXA },
      layout: d.TableLayoutType.FIXED,
      columnWidths: [META_W1, META_W2],
      borders: makeBorders(
        C_BORDER,
        6,
        { style: d.BorderStyle.SINGLE, size: 4, color: C_ROW_LINE },
        { style: d.BorderStyle.NONE }
      ),
      rows: metaRows.map(function (row) {
        return new d.TableRow({
          cantSplit: true,
          children: [
            new d.TableCell({
              width: { size: META_W1, type: d.WidthType.DXA },
              verticalAlign: d.VerticalAlign.CENTER,
              shading: { type: d.ShadingType.CLEAR, color: 'auto', fill: C_META_LBL },
              margins: cellMargins(75, 75, 140, 120),
              children: [new d.Paragraph({
                spacing: { before: 0, after: 0, line: 240 },
                children: [new d.TextRun({ text: row[0], bold: true, color: C_NAVY, size: 20 })]
              })]
            }),
            new d.TableCell({
              width: { size: META_W2, type: d.WidthType.DXA },
              verticalAlign: d.VerticalAlign.CENTER,
              shading: { type: d.ShadingType.CLEAR, color: 'auto', fill: C_TINT },
              margins: cellMargins(75, 75, 140, 140),
              children: [new d.Paragraph({
                spacing: { before: 0, after: 0, line: 240 },
                children: [new d.TextRun({ text: row[1], color: C_TEXT, size: 20 })]
              })]
            })
          ]
        });
      })
    }));

    // 3. Přehled časového rozvržení (skutečná tabulka <w:tbl>)
    kids.push(P('Přehled časového rozvržení (15 min)', {
      heading: d.HeadingLevel.HEADING_2,
      keepNext: true,
      spacing: { before: 240, after: 90 }
    }));

    var COL_W = [850, 1650, 5838, 1300]; // součet = 9638
    var schedRows = [];

    function schedCell(text, width, opts) {
      opts = opts || {};
      return new d.TableCell({
        width: { size: width, type: d.WidthType.DXA },
        verticalAlign: d.VerticalAlign.CENTER,
        shading: opts.fill ? { type: d.ShadingType.CLEAR, color: 'auto', fill: opts.fill } : undefined,
        margins: cellMargins(75, 75, 110, 110),
        children: [new d.Paragraph({
          alignment: opts.align || d.AlignmentType.LEFT,
          spacing: { before: 0, after: 0, line: 240 },
          children: [new d.TextRun({
            text: text,
            bold: opts.bold ? true : undefined,
            italics: opts.italics ? true : undefined,
            color: opts.color || C_TEXT,
            size: 20
          })]
        })]
      });
    }

    // Záhlaví tabulky
    schedRows.push(new d.TableRow({
      tableHeader: true,
      cantSplit: true,
      children: [
        schedCell('Blok', COL_W[0], { fill: C_NAVY, bold: true, color: C_WHITE, align: d.AlignmentType.CENTER }),
        schedCell('Čas', COL_W[1], { fill: C_NAVY, bold: true, color: C_WHITE }),
        schedCell('Téma bloku', COL_W[2], { fill: C_NAVY, bold: true, color: C_WHITE }),
        schedCell('Délka', COL_W[3], { fill: C_NAVY, bold: true, color: C_WHITE, align: d.AlignmentType.RIGHT })
      ]
    }));

    // Řádky bloků
    if (n.bloky.length) {
      n.bloky.forEach(function (b, idx) {
        var fill = idx % 2 === 1 ? C_TINT : C_WHITE;
        schedRows.push(new d.TableRow({
          cantSplit: true,
          children: [
            schedCell((idx + 1) + '.', COL_W[0], { fill: fill, bold: true, color: C_ACCENT, align: d.AlignmentType.CENTER }),
            schedCell(b.cas || '—', COL_W[1], { fill: fill, color: C_TEXT }),
            schedCell(b.nadpis || ('Blok ' + (idx + 1)), COL_W[2], { fill: fill, color: C_TEXT }),
            schedCell(b.minuty > 0 ? fmtMin(b.minuty) : '—', COL_W[3], { fill: fill, color: C_TEXT, align: d.AlignmentType.RIGHT })
          ]
        }));
      });
    } else {
      schedRows.push(new d.TableRow({
        cantSplit: true,
        children: [
          schedCell('—', COL_W[0], { fill: C_WHITE, color: C_MUTED, align: d.AlignmentType.CENTER }),
          schedCell('—', COL_W[1], { fill: C_WHITE, color: C_MUTED }),
          schedCell('(Žádné časové bloky)', COL_W[2], { fill: C_WHITE, color: C_MUTED, italics: true }),
          schedCell('0 min', COL_W[3], { fill: C_WHITE, color: C_MUTED, align: d.AlignmentType.RIGHT })
        ]
      }));
    }

    // Souhrnný řádek celkem
    var totalRange = n.totalMinutes > 0 ? ('0:00' + EN + fmtTime(n.totalMinutes)) : '—';
    schedRows.push(new d.TableRow({
      cantSplit: true,
      children: [
        schedCell('', COL_W[0], { fill: C_META_LBL, bold: true, color: C_NAVY }),
        schedCell(totalRange, COL_W[1], { fill: C_META_LBL, bold: true, color: C_NAVY }),
        schedCell('Celkem (' + pluralBlocks(n.bloky.length) + ')', COL_W[2], { fill: C_META_LBL, bold: true, color: C_NAVY }),
        schedCell(fmtMin(n.totalMinutes), COL_W[3], { fill: C_META_LBL, bold: true, color: C_NAVY, align: d.AlignmentType.RIGHT })
      ]
    }));

    kids.push(new d.Table({
      width: { size: CONTENT_W, type: d.WidthType.DXA },
      layout: d.TableLayoutType.FIXED,
      columnWidths: COL_W,
      borders: makeBorders(C_BORDER, 4),
      rows: schedRows
    }));

    // 4. Jednotlivé tematické bloky
    var blockHeadingBorder = { bottom: { style: d.BorderStyle.SINGLE, size: 6, color: C_H1_RULE, space: 4 } };
    var calloutShading = { type: d.ShadingType.CLEAR, color: 'auto', fill: C_TINT };
    var calloutBorder = { left: { style: d.BorderStyle.SINGLE, size: 18, color: C_ACCENT, space: 10 } };

    n.bloky.forEach(function (b) {
      kids.push(P(blockHeading(b), {
        heading: d.HeadingLevel.HEADING_1,
        keepNext: true,
        border: blockHeadingBorder,
        spacing: { before: 320, after: 110 }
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
        kids.push(P('Příklady a příkazy z praxe', {
          heading: d.HeadingLevel.HEADING_2,
          keepNext: true,
          spacing: { before: 150, after: 60 }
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
    });

    // 5. Doplňující otázky zkušební komise (číslovaný seznam v odděleném bloku)
    if (n.doplnujici.length) {
      kids.push(P('Doplňující otázky zkušební komise', {
        heading: d.HeadingLevel.HEADING_1,
        keepNext: true,
        border: blockHeadingBorder,
        spacing: { before: 320, after: 110 }
      }));
      n.doplnujici.forEach(function (x) {
        kids.push(P(x, {
          bullet: 0,
          numRef: 'num',
          rich: true,
          allowLeadIn: true,
          color: C_TEXT,
          shading: calloutShading,
          border: calloutBorder,
          spacing: { before: 30, after: 70, line: 276 }
        }));
      });
    }

    // 6. Moje poznámky (orámovaný box se zachováním konců řádků)
    kids.push(P('Moje poznámky', {
      heading: d.HeadingLevel.HEADING_1,
      keepNext: true,
      border: blockHeadingBorder,
      spacing: { before: 320, after: 110 }
    }));
    var noteParas = [];
    if (n.poznamky.trim()) {
      n.poznamky.replace(/\s+$/, '').split(/\n{2,}/).forEach(function (para, pi, arrParas) {
        noteParas.push(P(para, {
          color: C_TEXT,
          spacing: { before: 0, after: pi < arrParas.length - 1 ? 100 : 0, line: 276 }
        }));
      });
    } else {
      noteParas.push(P('(Zatím bez vlastních poznámek)', {
        color: C_MUTED,
        italics: true,
        spacing: { before: 0, after: 0, line: 276 }
      }));
    }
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

    function hs(size, color, before, after) {
      return {
        run: { font: FONT, size: size, bold: true, color: color },
        paragraph: { spacing: { before: before, after: after } }
      };
    }
    var h1 = hs(28, C_NAVY, 320, 110);
    var h2 = hs(23, C_ACCENT, 150, 60);
    var ti = hs(38, C_NAVY, 0, 120);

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
            new d.TextRun({ text: SKOLA + ' ' + MID + ' ' + TRIDA + ' (' + ROK + ')', color: C_MUTED, size: 18 }),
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
      creator: 'Maturita OS',
      title: title(n),
      description: 'Maturitní otázka – ' + PREDMET + ' (' + SKOLA + ')',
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
          zip.file('txt/' + uniq('txt/', filename(q, 'txt')), toTxt(q));
        });
        return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' }).then(function (u8) {
          return new Blob([u8], { type: 'application/zip' });
        });
      });
    } catch (e) {
      return Promise.reject(e);
    }
  }

  root.Export = { toTxt: toTxt, toDocx: toDocx, toZip: toZip, filename: filename };
})(typeof window !== 'undefined' ? window : globalThis);
