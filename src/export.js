/* Export.js – export maturitní otázky do TXT / DOCX / ZIP (offline, v prohlížeči).
 * Vyžaduje globální `docx` (vendor/docx.min.js) a `JSZip` (vendor/jszip.min.js).
 * API: window.Export = { toTxt(q), toDocx(q), toZip(qs), filename(q, ext) }
 * q = {id, skupina, nazev, bloky:[{nadpis, minuty, body:[], priklady:[]}], doplnujici:[], poznamky}
 */
(function (root) {
  'use strict';

  var PREDMET = 'Operační systémy';
  var EN = '\u2013'; // –
  var MID = '\u00B7'; // ·

  // ---------- helpers ----------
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
  function pad2(id) {
    var s = str(id).trim();
    return /^\d+$/.test(s) && s.length < 2 ? '0' + s : s;
  }

  // Normalizace vstupu na jednotný tvar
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
      doplnujici: arr(q.doplnujici),
      poznamky: str(q.poznamky).replace(/\r\n?/g, '\n')
    };
  }
  function title(n) {
    var t = 'Maturitní otázka' + (n.id ? ' č. ' + n.id.replace(/^0+(?=\d)/, '') : '');
    if (n.nazev) t += ' ' + EN + ' ' + n.nazev;
    return t;
  }
  function subtitle(n) {
    var parts = ['Předmět: ' + PREDMET];
    if (n.skupina) parts.push('Skupina: ' + n.skupina);
    parts.push('Osnova řeči (15 min)');
    return parts.join('  ' + MID + '  ');
  }
  function blockHeading(b) {
    var h = b.cas ? b.cas + ' ' + MID + ' ' + (b.nadpis || 'Blok') : (b.nadpis || 'Blok');
    return h;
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
  function toTxt(q) {
    var n = norm(q), L = [];
    var t = title(n);
    L.push(t);
    L.push(new Array(Math.min(t.length, 70) + 1).join('='));
    L.push(subtitle(n));
    L.push('');
    n.bloky.forEach(function (b) {
      L.push(blockHeading(b));
      L.push(new Array(Math.min(blockHeading(b).length, 70) + 1).join('-'));
      b.body.forEach(function (x) { L.push('\u2022 ' + x); });
      if (b.priklady.length) {
        L.push('');
        L.push('Příklady:');
        b.priklady.forEach(function (x) { L.push('  \u2013 ' + x); });
      }
      L.push('');
    });
    if (n.doplnujici.length) {
      L.push('Doplňující otázky');
      L.push('-----------------');
      n.doplnujici.forEach(function (x) { L.push('\u2022 ' + x); });
      L.push('');
    }
    L.push('Moje poznámky');
    L.push('-------------');
    if (n.poznamky.trim()) L.push(n.poznamky.replace(/\s+$/, ''));
    L.push('');
    return '\uFEFF' + L.join('\r\n').replace(/\r?\n/g, '\r\n');
  }

  // ---------- DOCX ----------
  function buildDocx(q) {
    var d = root.docx;
    if (!d) throw new Error('Knihovna docx není načtena.');
    var n = norm(q);
    var FONT = 'Calibri';
    var kids = [];

    function P(text, opts) {
      opts = opts || {};
      var runs = [];
      var lines = str(text).split('\n');
      lines.forEach(function (ln, i) {
        runs.push(new d.TextRun({
          text: ln, break: i > 0 ? 1 : 0,
          bold: opts.bold, italics: opts.italics, color: opts.color, size: opts.size
        }));
      });
      var p = { children: runs };
      if (opts.heading) p.heading = opts.heading;
      if (opts.bullet != null) p.numbering = { reference: 'bul', level: opts.bullet };
      if (opts.spacing) p.spacing = opts.spacing;
      if (opts.border) p.border = opts.border;
      if (opts.keepNext) p.keepNext = true;
      return new d.Paragraph(p);
    }

    kids.push(P(title(n), { heading: d.HeadingLevel.TITLE }));
    kids.push(P(subtitle(n), {
      color: '555555', italics: true, spacing: { after: 240 },
      border: { bottom: { style: d.BorderStyle.SINGLE, size: 6, color: '999999', space: 4 } }
    }));

    n.bloky.forEach(function (b) {
      kids.push(P(blockHeading(b), { heading: d.HeadingLevel.HEADING_1, keepNext: true }));
      b.body.forEach(function (x) { kids.push(P(x, { bullet: 0 })); });
      if (b.priklady.length) {
        kids.push(P('Příklady', { heading: d.HeadingLevel.HEADING_2, keepNext: true }));
        b.priklady.forEach(function (x) { kids.push(P(x, { bullet: 1 })); });
      }
    });

    if (n.doplnujici.length) {
      kids.push(P('Doplňující otázky', { heading: d.HeadingLevel.HEADING_1, keepNext: true }));
      n.doplnujici.forEach(function (x) { kids.push(P(x, { bullet: 0 })); });
    }

    kids.push(P('Moje poznámky', { heading: d.HeadingLevel.HEADING_1, keepNext: true }));
    if (n.poznamky.trim()) {
      n.poznamky.replace(/\s+$/, '').split(/\n{2,}/).forEach(function (para) {
        kids.push(P(para, { spacing: { after: 120 } }));
      });
    } else {
      kids.push(P('', {}));
    }

    function hs(size, color, before, after) {
      return {
        run: { font: FONT, size: size, bold: true, color: color },
        paragraph: { spacing: { before: before, after: after } }
      };
    }
    var h1 = hs(28, '1F3864', 280, 100), h2 = hs(24, '2F5496', 160, 60), ti = hs(40, '1F3864', 0, 80);

    var doc = new d.Document({
      creator: 'Maturita OS',
      title: title(n),
      description: 'Maturitní otázka – ' + PREDMET,
      styles: {
        default: {
          document: { run: { font: FONT, size: 22 }, paragraph: { spacing: { after: 60, line: 276 } } }
        },
        paragraphStyles: [
          { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: ti.run, paragraph: ti.paragraph },
          { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: h1.run, paragraph: h1.paragraph },
          { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: h2.run, paragraph: h2.paragraph }
        ]
      },
      numbering: {
        config: [{
          reference: 'bul',
          levels: [
            { level: 0, format: d.LevelFormat.BULLET, text: '\u2022', alignment: d.AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 540, hanging: 270 } } } },
            { level: 1, format: d.LevelFormat.BULLET, text: '\u2013', alignment: d.AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 1000, hanging: 270 } } } }
          ]
        }]
      },
      sections: [{
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 }
          }
        },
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
        var out = m[1] + '_' + (++used[key]) + m[2];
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
