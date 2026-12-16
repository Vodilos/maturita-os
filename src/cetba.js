/* Maturita ČJL – formulář povinné četby (20 děl), pravidla (stará/nová), .docx import/export a trenér rozboru výňatku. */
(function (root) {
  'use strict';

  var LS_KEY = 'mos.data.v1';
  var W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  var TOTAL_WORKS = 20;

  var K_LABELS = {
    A: 'do konce 18. st.',
    B: '19. st.',
    C: 'světová 20./21. st.',
    D: 'česká 20./21. st.'
  };

  var LZ_LABELS = {
    PO: 'Poezie',
    PR: 'Próza',
    DR: 'Drama'
  };

  /* 20 vyvážených děl splňujících stará (A≥2, B≥3, C≥4, D≥5) i nová (A≥1, B≥4, C≥5, D≥5) pravidla */
  var SAMPLE_SPEC = [
    { autor: 'Defoe, Daniel', nazev: 'Robinson Crusoe' },
    { autor: 'Goldoni, Carlo', nazev: 'Sluha dvou pánů' },
    { autor: 'Shakespeare, William', nazev: 'Hamlet' },
    { autor: 'Austenová, Jane', nazev: 'Pýcha a předsudek' },
    { autor: 'Baudelaire, Charles', nazev: 'Zdechlina (Květy zla)' },
    { autor: 'Erben, Karel Jaromír', nazev: 'Kytice' },
    { autor: 'Gogol, Nikolaj Vasiljevič', nazev: 'Revizor' },
    { autor: 'Mácha, Karel Hynek', nazev: 'Máj' },
    { autor: 'Beckett, Samuel', nazev: 'Čekání na Godota' },
    { autor: 'Bradbury, Ray', nazev: '451 stupňů Fahrenheita' },
    { autor: 'Hemingway, Ernest', nazev: 'Stařec a moře' },
    { autor: 'Kafka, Franz', nazev: 'Proměna' },
    { autor: 'Orwell, George', nazev: '1984' },
    { autor: 'Remarque, Erich Maria', nazev: 'Na západní frontě klid' },
    { autor: 'Bezruč, Petr', nazev: 'Slezské písně' },
    { autor: 'Čapek, Karel', nazev: 'Bílá nemoc' },
    { autor: 'Čapek, Karel', nazev: 'R.U.R.' },
    { autor: 'Dyk, Viktor', nazev: 'Krysař' },
    { autor: 'Havel, Václav', nazev: 'Audience' },
    { autor: 'Nezval, Vítězslav', nazev: 'Manon Lescaut' }
  ];

  /* ======================================================================
     Propojení na jádro aplikace (src/app.js) + bezpečné lokální fallbacky
     ====================================================================== */
  function appBridge() {
    return root.MaturitaApp && typeof root.MaturitaApp === 'object' ? root.MaturitaApp : {};
  }

  var fallbackStore = null;
  function getStore() {
    var b = appBridge();
    if (typeof b.getStore === 'function') return b.getStore();
    if (typeof root.getStore === 'function') return root.getStore();
    if (root.store && typeof root.store === 'object') return root.store;
    if (!fallbackStore) {
      try {
        var raw = root.localStorage ? root.localStorage.getItem(LS_KEY) : null;
        fallbackStore = raw ? JSON.parse(raw) : null;
      } catch (e) { fallbackStore = null; }
      if (!fallbackStore || typeof fallbackStore !== 'object') {
        fallbackStore = { v: 2, activeSubject: 'cj', subjects: {}, cj: null };
      }
    }
    return fallbackStore;
  }

  function emptySubjFallback() {
    return { edits: {}, notes: {}, progress: {}, attempts: [], quiz: { stats: {}, edits: {}, custom: {}, deleted: [], last: { len: 10, mode: 'mix' } }, code: {} };
  }

  function getSubjStore(key) {
    var k = key || 'cj';
    var b = appBridge();
    if (typeof b.getSubjStore === 'function') return b.getSubjStore(k);
    if (typeof root.getSubjStore === 'function') return root.getSubjStore(k);
    var st = getStore();
    if (!st.subjects || typeof st.subjects !== 'object') st.subjects = {};
    if (!st.subjects[k] || typeof st.subjects[k] !== 'object') st.subjects[k] = emptySubjFallback();
    if (!st.subjects[k].notes || typeof st.subjects[k].notes !== 'object') st.subjects[k].notes = {};
    return st.subjects[k];
  }

  var fallbackSaveTimer = 0;
  function saveNow() {
    var b = appBridge();
    if (typeof b.saveNow === 'function') { b.saveNow(); return; }
    if (typeof root.saveNow === 'function') { root.saveNow(); return; }
    try {
      if (root.localStorage) root.localStorage.setItem(LS_KEY, JSON.stringify(getStore()));
    } catch (e) { /* ignore */ }
  }

  function saveSoon() {
    var b = appBridge();
    if (typeof b.saveSoon === 'function') { b.saveSoon(); return; }
    if (typeof root.saveSoon === 'function') { root.saveSoon(); return; }
    clearTimeout(fallbackSaveTimer);
    fallbackSaveTimer = setTimeout(saveNow, 250);
  }

  function hLocal(tag, props) {
    var el = document.createElement(tag);
    if (props) {
      var keys = Object.keys(props);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = props[k];
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
        else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'hidden' || k === 'selected') el[k] = v;
        else el.setAttribute(k, v === true ? '' : String(v));
      }
    }
    for (var j = 2; j < arguments.length; j++) appendLocal(el, arguments[j]);
    return el;
  }

  function appendLocal(el, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) {
      for (var i = 0; i < kid.length; i++) appendLocal(el, kid[i]);
    } else if (typeof Node !== 'undefined' && kid instanceof Node) {
      el.appendChild(kid);
    } else {
      el.appendChild(document.createTextNode(String(kid)));
    }
  }

  function h() {
    var b = appBridge();
    if (typeof b.h === 'function') return b.h.apply(null, arguments);
    if (typeof root.h === 'function') return root.h.apply(null, arguments);
    return hLocal.apply(null, arguments);
  }

  function clearEl(el) {
    var b = appBridge();
    if (typeof b.clear === 'function') return b.clear(el);
    while (el && el.firstChild) el.removeChild(el.firstChild);
    return el;
  }

  function pad2(n) {
    var num = Number(n);
    return isFinite(num) && num < 10 && num >= 0 ? '0' + num : String(n);
  }

  function toast(msg, kind) {
    var b = appBridge();
    if (typeof b.toast === 'function') { b.toast(msg, kind); return; }
    if (typeof root.toast === 'function') { root.toast(msg, kind); return; }
    var box = document.getElementById('toasts');
    if (!box) return;
    var t = h('div', { class: 'toast' + (kind ? ' toast-' + kind : ''), text: msg });
    box.appendChild(t);
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(function () { t.classList.add('in'); });
    } else {
      t.classList.add('in');
    }
    setTimeout(function () {
      t.classList.remove('in');
      setTimeout(function () { if (t.remove) t.remove(); }, 300);
    }, kind === 'error' ? 6000 : 3200);
  }

  function downloadBlob(blob, name) {
    var b = appBridge();
    if (typeof b.download === 'function') { b.download(blob, name); return; }
    if (typeof root.download === 'function') { root.download(blob, name); return; }
    var url = URL.createObjectURL(blob);
    var a = h('a', { href: url, download: name });
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { if (a.remove) a.remove(); URL.revokeObjectURL(url); }, 10000);
  }

  function autosizeTa(ta) {
    var b = appBridge();
    if (typeof b.autosize === 'function') { b.autosize(ta); return; }
    if (typeof root.autosize === 'function') { root.autosize(ta); return; }
    if (!ta) return;
    ta.style.height = 'auto';
    if (ta.scrollHeight) ta.style.height = (ta.scrollHeight + 2) + 'px';
  }

  function fitAllTa(scope) {
    var b = appBridge();
    if (typeof b.fitAll === 'function') { b.fitAll(scope); return; }
    if (typeof root.fitAll === 'function') { root.fitAll(scope); return; }
    if (!scope && typeof document === 'undefined') return;
    (scope || document).querySelectorAll('textarea.auto').forEach(autosizeTa);
  }

  function setPageTitle(t) {
    var b = appBridge();
    if (typeof b.setTitle === 'function') { b.setTitle(t); return; }
    if (typeof document !== 'undefined') document.title = t ? t + ' · Maturita ČJ' : 'Maturita ČJ';
  }

  function navigateTo(hash) {
    var b = appBridge();
    if (typeof b.navigate === 'function') { b.navigate(hash); return; }
    if (typeof root.navigate === 'function') { root.navigate(hash); return; }
    if (typeof location !== 'undefined') location.hash = hash;
  }

  function registerCleanup(fn) {
    var b = appBridge();
    if (typeof b.onLeave === 'function') b.onLeave(fn);
    else if (typeof root.onLeave === 'function') root.onLeave(fn);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderRichText(text) {
    var s = String(text == null ? '' : text);
    var b = appBridge();
    if (typeof b.renderRich === 'function') return b.renderRich(s, { leadIn: false });
    if (typeof root.renderRich === 'function') return root.renderRich(s, { leadIn: false });
    var frag = document.createDocumentFragment();
    var pos = 0;
    while (pos < s.length) {
      var start = s.indexOf('`', pos);
      if (start === -1) {
        frag.appendChild(document.createTextNode(s.slice(pos)));
        break;
      }
      var end = s.indexOf('`', start + 1);
      if (end === -1) {
        frag.appendChild(document.createTextNode(s.slice(pos)));
        break;
      }
      if (start > pos) frag.appendChild(document.createTextNode(s.slice(pos, start)));
      if (end === start + 1) frag.appendChild(document.createTextNode('``'));
      else frag.appendChild(h('code', { class: 'inline-code', text: s.slice(start + 1, end) }));
      pos = end + 1;
    }
    return frag;
  }

  /* ======================================================================
     Katalog děl (CJ_DILA) a normalizace / fuzzy párování
     ====================================================================== */
  function getWorks() {
    if (Array.isArray(root.CJ_DILA) && root.CJ_DILA.length) return root.CJ_DILA;
    if (Array.isArray(root.CJ_QUESTIONS) && root.CJ_QUESTIONS.length) {
      var list = [];
      for (var i = 0; i < root.CJ_QUESTIONS.length; i++) {
        var q = root.CJ_QUESTIONS[i];
        if (q && q.dilo && Number(q.id) >= 1 && Number(q.id) <= 117) list.push(q.dilo);
      }
      if (list.length) {
        return list.sort(function (a, b) { return Number(a.id) - Number(b.id); });
      }
    }
    return [];
  }

  function getWorkMap() {
    var works = getWorks();
    var map = Object.create(null);
    for (var i = 0; i < works.length; i++) {
      var w = works[i];
      if (w && w.id != null) map[Number(w.id)] = w;
    }
    return map;
  }

  function findWorkById(id) {
    var n = Number(id);
    if (!isFinite(n) || n <= 0) return null;
    return getWorkMap()[n] || null;
  }

  function getTrenerSteps() {
    return Array.isArray(root.CJ_TRENER) ? root.CJ_TRENER : [];
  }

  function stripDiacritics(s) {
    var str = String(s == null ? '' : s);
    if (str.normalize) str = str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return str
      .replace(/[øØ]/g, 'o')
      .replace(/[łŁ]/g, 'l')
      .replace(/[đĐ]/g, 'd')
      .replace(/ß/g, 'ss')
      .replace(/[æÆ]/g, 'ae')
      .replace(/[œŒ]/g, 'oe');
  }

  function normText(s) {
    return stripDiacritics(s)
      .toLowerCase()
      .replace(/[–—−]/g, '-')
      .replace(/['"`„“‚‘«»()\[\]{}.,:;!?/\\]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normAuthorKey(s) {
    var cleaned = stripDiacritics(s)
      .toLowerCase()
      .replace(/[–—−\-.,:;()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return '';
    var words = cleaned.split(' ').filter(Boolean);
    words.sort();
    return words.join(' ');
  }

  function displayAuthor(raw) {
    var s = String(raw == null ? '' : raw).trim();
    if (!s) return '';
    if (s.indexOf('–') === -1 && s.indexOf('—') === -1) {
      var parts = s.split(',');
      if (parts.length === 2) {
        var last = parts[0].trim();
        var first = parts[1].trim();
        if (last && first) return first + ' ' + last;
      }
    }
    return s;
  }

  function normalizeLZ(val) {
    var s = stripDiacritics(val).toUpperCase().trim();
    if (!s) return '';
    if (s === 'PO' || s === 'POEZIE' || s === 'P') return 'PO';
    if (s === 'PR' || s === 'PROZA') return 'PR';
    if (s === 'DR' || s === 'DRAMA' || s === 'D') return 'DR';
    if (s.indexOf('POE') === 0) return 'PO';
    if (s.indexOf('PRO') === 0) return 'PR';
    if (s.indexOf('DRA') === 0) return 'DR';
    return '';
  }

  function normalizeK(val) {
    var s = stripDiacritics(val).toUpperCase().trim();
    if (!s) return '';
    if (s === 'A' || s === 'B' || s === 'C' || s === 'D') return s;
    var m = /^([ABCD])(?:\b|[\s.\-–])/.exec(s);
    return m ? m[1] : '';
  }

  function levenshtein(a, b) {
    var la = a.length;
    var lb = b.length;
    if (la === 0) return lb;
    if (lb === 0) return la;
    var prev = new Array(lb + 1);
    var curr = new Array(lb + 1);
    for (var j = 0; j <= lb; j++) prev[j] = j;
    for (var i = 1; i <= la; i++) {
      curr[0] = i;
      var ca = a.charCodeAt(i - 1);
      for (var k = 1; k <= lb; k++) {
        var cost = ca === b.charCodeAt(k - 1) ? 0 : 1;
        curr[k] = Math.min(curr[k - 1] + 1, prev[k] + 1, prev[k - 1] + cost);
      }
      var tmp = prev; prev = curr; curr = tmp;
    }
    return prev[lb];
  }

  function strSimilarity(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    var maxLen = Math.max(a.length, b.length);
    return (maxLen - levenshtein(a, b)) / maxLen;
  }

  function splitTitleVariants(nazev) {
    var raw = String(nazev == null ? '' : nazev).trim();
    var variants = [];
    var full = normText(raw);
    if (full) variants.push({ text: full, kind: 'full' });
    var noParen = normText(raw.replace(/\([^)]*\)/g, ' '));
    if (noParen && noParen !== full) variants.push({ text: noParen, kind: 'base' });
    var parenMatches = raw.match(/\(([^)]+)\)/g) || [];
    for (var i = 0; i < parenMatches.length; i++) {
      var inner = parenMatches[i].slice(1, -1);
      var sub = normText(inner);
      if (sub && sub !== 'pohadky' && sub !== 'souborne vydani') {
        variants.push({ text: sub, kind: 'paren' });
      }
      var parts = inner.split(',');
      if (parts.length > 1) {
        for (var p = 0; p < parts.length; p++) {
          var subPart = normText(parts[p]);
          if (subPart.length >= 4) variants.push({ text: subPart, kind: 'sub' });
        }
      }
    }
    var baseRaw = raw.replace(/\([^)]*\)/g, '');
    if (baseRaw.indexOf(':') !== -1) {
      var afterColon = normText(baseRaw.split(':').slice(1).join(':'));
      if (afterColon.length >= 4) variants.push({ text: afterColon, kind: 'sub' });
    }
    if (baseRaw.indexOf('–') !== -1 || baseRaw.indexOf(' - ') !== -1) {
      var dashParts = baseRaw.split(/[–-]/);
      for (var d = 0; d < dashParts.length; d++) {
        var dp = normText(dashParts[d]);
        if (dp.length >= 4) variants.push({ text: dp, kind: 'sub' });
      }
    }
    var commaParts = baseRaw.split(',');
    if (commaParts.length > 1) {
      for (var c = 0; c < commaParts.length; c++) {
        var cp = normText(commaParts[c]);
        if (cp.length >= 4) variants.push({ text: cp, kind: 'sub' });
      }
    }
    return variants;
  }

  function matchWorkFromText(autorRaw, nazevRaw) {
    var works = getWorks();
    if (!works.length) return null;
    var inTitle = normText(nazevRaw);
    var inTitleBase = normText(String(nazevRaw || '').replace(/\([^)]*\)/g, ' '));
    var inAuthKey = normAuthorKey(autorRaw);
    var inAuthTokens = inAuthKey ? inAuthKey.split(' ').filter(Boolean) : [];
    if (!inTitle && !inAuthTokens.length) return null;

    var bestWork = null;
    var bestScore = 0;
    var secondScore = 0;

    for (var i = 0; i < works.length; i++) {
      var w = works[i];
      var wAuthKey = normAuthorKey(w.autor);
      var wAuthTokens = wAuthKey ? wAuthKey.split(' ').filter(Boolean) : [];

      var authScore = 0;
      var hasConflictAuthor = false;
      if (inAuthTokens.length) {
        if (inAuthKey === wAuthKey) {
          authScore = 60;
        } else {
          var matchedAuth = 0;
          for (var a = 0; a < inAuthTokens.length; a++) {
            var tok = inAuthTokens[a];
            for (var b = 0; b < wAuthTokens.length; b++) {
              if (wAuthTokens[b] === tok || (tok.length >= 4 && wAuthTokens[b].length >= 4 && strSimilarity(tok, wAuthTokens[b]) >= 0.82)) {
                matchedAuth++;
                break;
              }
            }
          }
          if (matchedAuth === inAuthTokens.length) authScore = matchedAuth >= 2 ? 52 : 40;
          else if (matchedAuth > 0) authScore = 24;
          else hasConflictAuthor = true;
        }
      }

      if (!inTitle) continue;

      var titleScore = 0;
      var variants = splitTitleVariants(w.nazev);
      for (var v = 0; v < variants.length; v++) {
        var vt = variants[v].text;
        var kind = variants[v].kind;
        var weight = kind === 'full' ? 100 : kind === 'base' ? 92 : 80;
        if (inTitle === vt || (inTitleBase && inTitleBase === vt)) {
          if (weight > titleScore) titleScore = weight;
        } else if (inTitle.length >= 4 && vt.length >= 4 && (vt.indexOf(inTitle) !== -1 || inTitle.indexOf(vt) !== -1)) {
          var ratio = Math.min(inTitle.length, vt.length) / Math.max(inTitle.length, vt.length);
          var subScore = (kind === 'sub' ? 68 : 74) + Math.round(ratio * 16);
          if (subScore > titleScore) titleScore = subScore;
        } else {
          var sim = strSimilarity(inTitle, vt);
          if (sim >= 0.78) {
            var simScore = Math.round(sim * (kind === 'full' ? 88 : 78));
            if (simScore > titleScore) titleScore = simScore;
          } else {
            var inWords = inTitle.split(' ').filter(function (x) { return x.length >= 2; });
            var vtWords = vt.split(' ').filter(function (x) { return x.length >= 2; });
            if (inWords.length >= 2 && vtWords.length >= 2) {
              var overlap = 0;
              for (var iw = 0; iw < inWords.length; iw++) {
                if (vtWords.indexOf(inWords[iw]) !== -1) overlap++;
              }
              var jac = overlap / Math.max(inWords.length, vtWords.length);
              if (jac >= 0.6) {
                var tokScore = Math.round(52 + jac * 25);
                if (tokScore > titleScore) titleScore = tokScore;
              }
            }
          }
        }
      }

      if (titleScore < 58) continue;
      if (hasConflictAuthor && titleScore < 98) continue;
      if (hasConflictAuthor && titleScore >= 98 && authScore === 0) {
        // Explicit conflicting author name provided — do not force mismatch onto wrong author
        continue;
      }

      var total = titleScore + authScore;
      if (total > bestScore) {
        secondScore = bestScore;
        bestScore = total;
        bestWork = w;
      } else if (total > secondScore) {
        secondScore = total;
      }
    }

    if (!bestWork) return null;
    if (!inAuthTokens.length && bestScore < 85) return null;
    if (bestScore === secondScore && !inAuthTokens.length) return null;
    return bestWork;
  }

  /* ======================================================================
     Správa stavu store.cj
     ====================================================================== */
  function defaultCjState() {
    var seznam = [];
    for (var i = 0; i < TOTAL_WORKS; i++) {
      seznam.push({ row: i + 1, workId: null, custom: null });
    }
    return {
      rulesMode: 'auto',
      maturitaRok: '2026/2027',
      jmeno: '',
      trida: '',
      odevzdano: false,
      seznam: seznam,
      vynatky: {}
    };
  }

  function extractCjTarget(arg) {
    if (arg && typeof arg === 'object' && arg.cj && typeof arg.cj === 'object' && !Array.isArray(arg.seznam)) {
      return arg.cj;
    }
    return arg;
  }

  function normalizeCjReadOnly(raw) {
    var base = defaultCjState();
    var src = extractCjTarget(raw);
    if (!src || typeof src !== 'object') return base;
    base.rulesMode = (src.rulesMode === 'old' || src.rulesMode === 'new') ? src.rulesMode : 'auto';
    base.maturitaRok = src.maturitaRok === '2027/2028+' ? '2027/2028+' : '2026/2027';
    base.jmeno = src.jmeno != null ? String(src.jmeno) : '';
    base.trida = src.trida != null ? String(src.trida) : '';
    base.odevzdano = Boolean(src.odevzdano);
    if (Array.isArray(src.seznam)) {
      for (var i = 0; i < TOTAL_WORKS; i++) {
        var r = src.seznam[i];
        if (!r || typeof r !== 'object') continue;
        var wid = r.workId != null && isFinite(Number(r.workId)) && Number(r.workId) > 0 ? Math.floor(Number(r.workId)) : null;
        var cust = null;
        if (!wid && r.custom && typeof r.custom === 'object') {
          var ca = String(r.custom.autor || '').trim();
          var cn = String(r.custom.nazev || '').trim();
          var clz = normalizeLZ(r.custom.lz);
          var ck = normalizeK(r.custom.k);
          if (ca || cn || clz || ck) {
            cust = { autor: ca, nazev: cn, lz: clz, k: ck };
          }
        }
        base.seznam[i] = { row: i + 1, workId: wid, custom: cust };
      }
    }
    if (src.vynatky && typeof src.vynatky === 'object') {
      base.vynatky = src.vynatky;
    }
    return base;
  }

  function ensureCjState() {
    var st = getStore();
    if (!st.cj || typeof st.cj !== 'object') {
      st.cj = defaultCjState();
    }
    var cj = st.cj;
    if (cj.rulesMode !== 'auto' && cj.rulesMode !== 'old' && cj.rulesMode !== 'new') cj.rulesMode = 'auto';
    if (cj.maturitaRok !== '2026/2027' && cj.maturitaRok !== '2027/2028+') cj.maturitaRok = '2026/2027';
    if (typeof cj.jmeno !== 'string') cj.jmeno = cj.jmeno != null ? String(cj.jmeno) : '';
    if (typeof cj.trida !== 'string') cj.trida = cj.trida != null ? String(cj.trida) : '';
    cj.odevzdano = Boolean(cj.odevzdano);
    if (!Array.isArray(cj.seznam)) cj.seznam = [];
    for (var i = 0; i < TOTAL_WORKS; i++) {
      var r = cj.seznam[i];
      if (!r || typeof r !== 'object') {
        cj.seznam[i] = { row: i + 1, workId: null, custom: null };
      } else {
        r.row = i + 1;
        r.workId = r.workId != null && isFinite(Number(r.workId)) && Number(r.workId) > 0 ? Math.floor(Number(r.workId)) : null;
        if (r.workId) r.custom = null;
        else if (r.custom && typeof r.custom !== 'object') r.custom = null;
      }
    }
    if (cj.seznam.length > TOTAL_WORKS) cj.seznam.length = TOTAL_WORKS;
    if (!cj.vynatky || typeof cj.vynatky !== 'object') cj.vynatky = {};
    return cj;
  }

  function ensureVynatekEntry(workId) {
    var cj = ensureCjState();
    var key = String(workId);
    var cur = cj.vynatky[key];
    if (!cur || typeof cur !== 'object') {
      cur = { text: '', checks: {}, notes: {}, updatedAt: '' };
      cj.vynatky[key] = cur;
    }
    if (typeof cur.text !== 'string') cur.text = cur.text != null ? String(cur.text) : '';
    if (!cur.checks || typeof cur.checks !== 'object') cur.checks = {};
    if (!cur.notes || typeof cur.notes !== 'object') cur.notes = {};
    return cur;
  }

  /* ======================================================================
     Veřejné validační a datové API (window.*)
     ====================================================================== */
  function cjEffectiveRulesMode(cjState) {
    var cj = cjState ? normalizeCjReadOnly(cjState) : ensureCjState();
    if (cj.rulesMode === 'old') return 'old';
    if (cj.rulesMode === 'new') return 'new';
    return cj.maturitaRok === '2027/2028+' ? 'new' : 'old';
  }

  function pluralDilo(n) {
    if (n === 1) return '1 dílo';
    if (n >= 2 && n <= 4) return n + ' díla';
    return n + ' děl';
  }

  function pluralDilaWord(n) {
    if (n === 1) return 'dílo';
    if (n >= 2 && n <= 4) return 'díla';
    return 'děl';
  }

  function cjValidateSeznam(cjState) {
    var cj = cjState ? normalizeCjReadOnly(cjState) : ensureCjState();
    var mode = cjEffectiveRulesMode(cj);
    var reqK = mode === 'new' ? { A: 1, B: 4, C: 5, D: 5 } : { A: 2, B: 3, C: 4, D: 5 };
    var reqLZ = { PO: 2, PR: 2, DR: 2 };
    var countK = { A: 0, B: 0, C: 0, D: 0 };
    var countLZ = { PO: 0, PR: 0, DR: 0 };
    var workMap = getWorkMap();

    var filled = 0;
    var customCount = 0;
    var seenWorkRows = Object.create(null);
    var seenCustomRows = Object.create(null);
    var authorBucket = Object.create(null);
    var errors = [];
    var warnings = [];
    var rowMeta = [];

    for (var i = 0; i < TOTAL_WORKS; i++) {
      var slot = cj.seznam[i] || { row: i + 1, workId: null, custom: null };
      var rowNum = i + 1;
      var meta = { row: rowNum, filled: false, isCustom: false, workId: null, autor: '', nazev: '', lz: '', k: '', warnings: [], errors: [] };

      if (slot.workId != null) {
        var w = workMap[Number(slot.workId)];
        if (w) {
          meta.filled = true;
          meta.workId = w.id;
          meta.autor = w.autor || '';
          meta.nazev = w.nazev || '';
          meta.lz = normalizeLZ(w.lz);
          meta.k = normalizeK(w.k);
          var wKey = String(w.id);
          if (!seenWorkRows[wKey]) seenWorkRows[wKey] = [];
          seenWorkRows[wKey].push(rowNum);
        } else if (slot.workId > 0) {
          // Katalog ještě není načtený, přesto počítejme slot jako obsazený
          meta.filled = true;
          meta.workId = Number(slot.workId);
        }
      } else if (slot.custom && (String(slot.custom.autor || '').trim() || String(slot.custom.nazev || '').trim())) {
        var cAutor = String(slot.custom.autor || '').trim();
        var cNazev = String(slot.custom.nazev || '').trim();
        var cLz = normalizeLZ(slot.custom.lz);
        var cK = normalizeK(slot.custom.k);
        meta.filled = true;
        meta.isCustom = true;
        meta.autor = cAutor;
        meta.nazev = cNazev;
        meta.lz = cLz;
        meta.k = cK;
        customCount++;
        meta.warnings.push('Mimo školní seznam');

        var missParts = [];
        if (!cAutor) missParts.push('autora');
        if (!cNazev) missParts.push('název');
        if (!cLz) missParts.push('LŽ (PO/PR/DR)');
        if (!cK) missParts.push('období K (A–D)');
        if (missParts.length) {
          var cErr = 'Řádek ' + rowNum + ': u vlastního díla doplň ' + missParts.join(', ') + '.';
          meta.errors.push(cErr);
          errors.push(cErr);
        }

        var cKey = normAuthorKey(cAutor) + '|' + normText(cNazev);
        if (cNazev) {
          if (!seenCustomRows[cKey]) seenCustomRows[cKey] = [];
          seenCustomRows[cKey].push(rowNum);
        }
      }

      if (meta.filled) {
        filled++;
        if (meta.k && countK[meta.k] != null) countK[meta.k]++;
        if (meta.lz && countLZ[meta.lz] != null) countLZ[meta.lz]++;

        var isDupForAuthor = false;
        if (meta.workId != null) {
          isDupForAuthor = seenWorkRows[String(meta.workId)] && seenWorkRows[String(meta.workId)].length > 1;
        } else if (meta.isCustom && meta.nazev) {
          var ckCheck = normAuthorKey(meta.autor) + '|' + normText(meta.nazev);
          isDupForAuthor = seenCustomRows[ckCheck] && seenCustomRows[ckCheck].length > 1;
        }

        if (meta.autor && !isDupForAuthor) {
          var aKey = normAuthorKey(meta.autor);
          if (aKey) {
            if (!authorBucket[aKey]) {
              authorBucket[aKey] = { key: aKey, display: displayAuthor(meta.autor) || meta.autor, count: 0, rows: [] };
            }
            authorBucket[aKey].count++;
            authorBucket[aKey].rows.push(rowNum);
          }
        }
      }

      rowMeta.push(meta);
    }

    var missing = Math.max(0, TOTAL_WORKS - filled);
    if (missing > 0) {
      errors.push('Vybráno ' + filled + ' z 20 děl (chybí ještě ' + pluralDilo(missing) + ').');
    }

    var kOrder = ['A', 'B', 'C', 'D'];
    for (var ki = 0; ki < kOrder.length; ki++) {
      var kCode = kOrder[ki];
      if (countK[kCode] < reqK[kCode]) {
        var diffK = reqK[kCode] - countK[kCode];
        errors.push('Chybí ještě ' + diffK + '× období ' + kCode + ' (' + K_LABELS[kCode] + ', máš ' + countK[kCode] + '/' + reqK[kCode] + ').');
      }
    }

    if (countLZ.PO < reqLZ.PO) errors.push('Chybí ještě ' + (reqLZ.PO - countLZ.PO) + '× poezie (PO)');
    if (countLZ.PR < reqLZ.PR) errors.push('Chybí ještě ' + (reqLZ.PR - countLZ.PR) + '× próza (PR)');
    if (countLZ.DR < reqLZ.DR) errors.push('Chybí ještě ' + (reqLZ.DR - countLZ.DR) + '× drama (DR)');

    var authorCounts = {};
    var overAuthor = [];
    var aKeys = Object.keys(authorBucket);
    for (var ai = 0; ai < aKeys.length; ai++) {
      var ab = authorBucket[aKeys[ai]];
      authorCounts[ab.display] = ab.count;
      if (ab.count > 2) {
        overAuthor.push({ author: ab.display, count: ab.count, rows: ab.rows.slice() });
        var aErr = 'Autor ' + ab.display + ' má ' + ab.count + ' ' + pluralDilaWord(ab.count) + ' (max. 2)';
        errors.push(aErr);
        for (var ari = 0; ari < ab.rows.length; ari++) {
          rowMeta[ab.rows[ari] - 1].errors.push('Autor ' + ab.display + ' (' + ab.count + '×, max. 2)');
        }
      }
    }

    var duplicates = [];
    var wKeys = Object.keys(seenWorkRows);
    for (var wi = 0; wi < wKeys.length; wi++) {
      var rList = seenWorkRows[wKeys[wi]];
      if (rList.length > 1) {
        var dw = workMap[Number(wKeys[wi])];
        var dLabel = dw ? (displayAuthor(dw.autor) + ' – ' + dw.nazev) : ('Dílo #' + wKeys[wi]);
        duplicates.push({ workId: Number(wKeys[wi]), rows: rList.slice(), label: dLabel });
        errors.push('Duplicitní dílo „' + dLabel + '“ na řádcích ' + rList.join(' a ') + '.');
        for (var dri = 0; dri < rList.length; dri++) {
          var others = rList.filter(function (x) { return x !== rList[dri]; });
          rowMeta[rList[dri] - 1].errors.push('Duplicita (také na ř. ' + others.join(', ') + ')');
        }
      }
    }

    var cKeys = Object.keys(seenCustomRows);
    for (var ci = 0; ci < cKeys.length; ci++) {
      var crList = seenCustomRows[cKeys[ci]];
      if (crList.length > 1) {
        var firstMeta = rowMeta[crList[0] - 1];
        var cLabel = (firstMeta.autor ? displayAuthor(firstMeta.autor) + ' – ' : '') + firstMeta.nazev;
        duplicates.push({ workId: null, rows: crList.slice(), label: cLabel });
        errors.push('Duplicitní vlastní dílo „' + cLabel + '“ na řádcích ' + crList.join(' a ') + '.');
        for (var cri = 0; cri < crList.length; cri++) {
          var cOthers = crList.filter(function (x) { return x !== crList[cri]; });
          rowMeta[crList[cri] - 1].errors.push('Duplicita (také na ř. ' + cOthers.join(', ') + ')');
        }
      }
    }

    if (customCount > 0) {
      warnings.push('Mimo školní seznam: ' + pluralDilo(customCount) + ' není v oficiálním seznamu 117 děl (zkontroluj schválení školou).');
    }

    return {
      ok: errors.length === 0 && filled === TOTAL_WORKS,
      mode: mode,
      filled: filled,
      countK: countK,
      reqK: reqK,
      countLZ: countLZ,
      authorCounts: authorCounts,
      duplicates: duplicates,
      overAuthor: overAuthor,
      missing: missing,
      customCount: customCount,
      rowMeta: rowMeta,
      errors: errors,
      warnings: warnings
    };
  }

  function cjMyWorkIds(cjState) {
    var cj = cjState ? normalizeCjReadOnly(cjState) : ensureCjState();
    var seen = Object.create(null);
    var out = [];
    for (var i = 0; i < TOTAL_WORKS; i++) {
      var slot = cj.seznam[i];
      if (!slot || slot.workId == null) continue;
      var id = Math.floor(Number(slot.workId));
      if (isFinite(id) && id >= 1 && id <= 117 && !seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    }
    return out;
  }

  /* ======================================================================
     Parsování a generování .docx formuláře (JSZip + docx)
     ====================================================================== */
  function xmlDirectChildren(node, localName) {
    var res = [];
    if (!node || !node.childNodes) return res;
    for (var i = 0; i < node.childNodes.length; i++) {
      var ch = node.childNodes[i];
      if (ch.nodeType === 1 && (ch.localName === localName || ch.tagName === 'w:' + localName || ch.tagName === localName)) {
        res.push(ch);
      }
    }
    return res;
  }

  function xmlByTag(node, localName) {
    if (!node) return [];
    if (node.getElementsByTagNameNS) {
      var byNs = Array.prototype.slice.call(node.getElementsByTagNameNS(W_NS, localName));
      if (byNs.length) return byNs;
    }
    return Array.prototype.slice.call(node.getElementsByTagName('w:' + localName));
  }

  function extractParagraphText(pNode) {
    if (!pNode) return '';
    var parts = [];
    function walk(n) {
      if (!n) return;
      if (n.nodeType === 1) {
        var ln = n.localName || (n.tagName ? n.tagName.replace(/^.*:/, '') : '');
        if (ln === 't' || ln === 'delText') {
          parts.push(n.textContent || '');
          return;
        }
        if (ln === 'tab') {
          parts.push(' ');
          return;
        }
        if (ln === 'br' || ln === 'cr') {
          parts.push(' ');
          return;
        }
      }
      if (n.childNodes) {
        for (var i = 0; i < n.childNodes.length; i++) walk(n.childNodes[i]);
      }
    }
    walk(pNode);
    return parts.join('').replace(/\s+/g, ' ').trim();
  }

  function extractCellText(tcNode) {
    var paras = xmlByTag(tcNode, 'p');
    if (!paras.length) return (tcNode.textContent || '').replace(/\s+/g, ' ').trim();
    var lines = [];
    for (var i = 0; i < paras.length; i++) {
      var txt = extractParagraphText(paras[i]);
      if (txt) lines.push(txt);
    }
    return lines.join(' ').replace(/\s+/g, ' ').trim();
  }

  function cleanFormPlaceholder(val) {
    var s = String(val == null ? '' : val).trim();
    if (!s) return '';
    if (/^[.\u2026_\-\s]+$/.test(s)) return '';
    return s.replace(/^[.\u2026_\s]{3,}|[.\u2026_\s]{3,}$/g, '').trim();
  }

  async function parseDocxForm(arrayBufferOrBlob) {
    if (!root.JSZip) throw new Error('Knihovna JSZip není načtena.');
    var zip = await root.JSZip.loadAsync(arrayBufferOrBlob);
    var docFile = zip.file('word/document.xml');
    if (!docFile) throw new Error('Soubor neobsahuje platný dokument Word (chybí word/document.xml).');
    var xmlText = await docFile.async('string');
    var parser = new DOMParser();
    var xmlDoc = parser.parseFromString(xmlText, 'application/xml');
    if (xmlDoc.getElementsByTagName('parsererror').length) {
      throw new Error('Dokument word/document.xml je poškozený a nelze jej přečíst.');
    }

    var bodyList = xmlByTag(xmlDoc, 'body');
    var body = bodyList[0] || xmlDoc.documentElement;
    var bodyParas = xmlDirectChildren(body, 'p').map(extractParagraphText);

    var jmeno = '';
    var trida = '';
    for (var pi = 0; pi < bodyParas.length; pi++) {
      var line = bodyParas[pi];
      if (!line) continue;
      var jm = /^\s*jm[eé]no(?:\s+a\s+p[rř][ií]jmen[ií])?(?:\s+[zž][aá]ka)?\s*[:：]\s*(.*)$/i.exec(line);
      if (jm) {
        var valJ = cleanFormPlaceholder(jm[1]);
        if (!valJ && pi + 1 < bodyParas.length) {
          var nextL = bodyParas[pi + 1];
          if (nextL && !/^t[rř][ií]da\s*[:：]/i.test(nextL)) valJ = cleanFormPlaceholder(nextL);
        }
        if (valJ) jmeno = valJ;
        continue;
      }
      var tm = /^\s*t[rř][ií]da\s*[:：]\s*(.*)$/i.exec(line);
      if (tm) {
        var valT = cleanFormPlaceholder(tm[1]);
        if (!valT && pi + 1 < bodyParas.length) {
          var nextLT = bodyParas[pi + 1];
          if (nextLT && !/^jm[eé]no/i.test(nextLT)) valT = cleanFormPlaceholder(nextLT);
        }
        if (valT) trida = valT;
      }
    }

    var tables = xmlByTag(body, 'tbl');
    var targetTbl = null;
    for (var ti = 0; ti < tables.length; ti++) {
      var trs = xmlDirectChildren(tables[ti], 'tr');
      if (!trs.length) trs = xmlByTag(tables[ti], 'tr');
      if (!trs.length) continue;
      var firstCells = xmlDirectChildren(trs[0], 'tc');
      if (!firstCells.length) firstCells = xmlByTag(trs[0], 'tc');
      var hdrTxt = firstCells.map(extractCellText).join(' ').toLowerCase();
      if (hdrTxt.indexOf('autor') !== -1 || hdrTxt.indexOf('název') !== -1 || hdrTxt.indexOf('nazev') !== -1) {
        targetTbl = tables[ti];
        break;
      }
      if (!targetTbl && firstCells.length >= 4) targetTbl = tables[ti];
    }

    var rowsParsed = [];
    for (var ri = 0; ri < TOTAL_WORKS; ri++) {
      rowsParsed.push({ row: ri + 1, workId: null, custom: null, status: 'empty', raw: null });
    }

    var matchedCount = 0;
    var customCount = 0;
    var customRows = [];

    if (targetTbl) {
      var trNodes = xmlDirectChildren(targetTbl, 'tr');
      if (!trNodes.length) trNodes = xmlByTag(targetTbl, 'tr');

      var startIdx = 0;
      if (trNodes.length) {
        var c0 = xmlDirectChildren(trNodes[0], 'tc');
        if (!c0.length) c0 = xmlByTag(trNodes[0], 'tc');
        var row0Joined = normText(c0.map(extractCellText).join(' '));
        if (row0Joined.indexOf('autor') !== -1 || row0Joined.indexOf('nazev') !== -1 || row0Joined.indexOf('literarni') !== -1) {
          startIdx = 1;
        }
      }

      var seqSlot = 0;
      for (var rIdx = startIdx; rIdx < trNodes.length && seqSlot < TOTAL_WORKS; rIdx++) {
        var tcNodes = xmlDirectChildren(trNodes[rIdx], 'tc');
        if (!tcNodes.length) tcNodes = xmlByTag(trNodes[rIdx], 'tc');
        if (!tcNodes.length) continue;

        var cellTexts = tcNodes.map(extractCellText);
        var numStr = '';
        var autor = '';
        var nazev = '';
        var lz = '';
        var k = '';

        if (cellTexts.length >= 5) {
          numStr = cellTexts[0];
          autor = cellTexts[1];
          nazev = cellTexts[2];
          lz = cellTexts[3];
          k = cellTexts[4];
        } else if (cellTexts.length === 4) {
          autor = cellTexts[0];
          nazev = cellTexts[1];
          lz = cellTexts[2];
          k = cellTexts[3];
        } else if (cellTexts.length === 3) {
          autor = cellTexts[0];
          nazev = cellTexts[1];
          lz = cellTexts[2];
        } else if (cellTexts.length === 2) {
          autor = cellTexts[0];
          nazev = cellTexts[1];
        } else {
          nazev = cellTexts[0];
        }

        autor = cleanFormPlaceholder(autor);
        nazev = cleanFormPlaceholder(nazev);
        var lzNorm = normalizeLZ(lz);
        var kNorm = normalizeK(k);

        var explicitNum = parseInt(String(numStr || '').replace(/[^\d]/g, ''), 10);
        var targetSlot = (isFinite(explicitNum) && explicitNum >= 1 && explicitNum <= TOTAL_WORKS && rowsParsed[explicitNum - 1].status === 'empty')
          ? explicitNum - 1
          : seqSlot;
        seqSlot++;

        if (!autor && !nazev) continue;

        var matched = matchWorkFromText(autor, nazev);
        if (matched) {
          rowsParsed[targetSlot] = {
            row: targetSlot + 1,
            workId: matched.id,
            custom: null,
            status: 'matched',
            raw: { autor: autor, nazev: nazev, lz: lzNorm || matched.lz, k: kNorm || matched.k }
          };
          matchedCount++;
        } else {
          rowsParsed[targetSlot] = {
            row: targetSlot + 1,
            workId: null,
            custom: { autor: autor, nazev: nazev, lz: lzNorm, k: kNorm },
            status: 'custom',
            raw: { autor: autor, nazev: nazev, lz: lzNorm, k: kNorm }
          };
          customCount++;
          customRows.push({ row: targetSlot + 1, autor: autor, nazev: nazev });
        }
      }
    }

    return {
      jmeno: jmeno,
      trida: trida,
      seznam: rowsParsed.map(function (r) { return { row: r.row, workId: r.workId, custom: r.custom }; }),
      matchedCount: matchedCount,
      customCount: customCount,
      totalParsed: matchedCount + customCount,
      customRows: customRows,
      hasTable: Boolean(targetTbl)
    };
  }

  function buildFormDocx(cjState) {
    var d = root.docx;
    if (!d) throw new Error('Knihovna docx není načtena.');
    var cj = normalizeCjReadOnly(cjState);
    var workMap = getWorkMap();

    var PAGE_W = 11906;
    var PAGE_H = 16838;
    var MARGIN_LR = 1134;
    var MARGIN_T = 1150;
    var MARGIN_B = 900;
    var CONTENT_W = PAGE_W - 2 * MARGIN_LR; // 9638 twips

    // Poměry sloupců dle Formular_cetba_k_maturite.docx (567, 3794, 3827, 709, 649) škálováno na 9638
    var COL_W = [570, 3830, 3870, 718, 650]; // sum = 9638
    var FONT = 'Calibri';
    var BORDER_COLOR = '334155';

    var bSpec = { style: d.BorderStyle.SINGLE, size: 4, color: BORDER_COLOR };
    var tableBorders = {
      top: bSpec, bottom: bSpec, left: bSpec, right: bSpec,
      insideHorizontal: bSpec, insideVertical: bSpec
    };

    function cellMargins(t, b, l, r) {
      return { top: t, bottom: b, left: l, right: r };
    }

    var header = new d.Header({
      children: [
        new d.Paragraph({
          alignment: d.AlignmentType.RIGHT,
          spacing: { before: 0, after: 20 },
          children: [
            new d.TextRun({ text: 'Střední škola André Citroëna Boskovice, příspěvková organizace', font: 'Arial', bold: true, italics: true, size: 20, color: '1E293B' })
          ]
        }),
        new d.Paragraph({
          alignment: d.AlignmentType.RIGHT,
          spacing: { before: 0, after: 40 },
          children: [
            new d.TextRun({ text: 'Sídlo: náměstí 9. května 2153/2a, 680 11 Boskovice', font: 'Arial', italics: true, size: 17, color: '475569' })
          ]
        })
      ]
    });

    var footer = new d.Footer({
      children: [
        new d.Paragraph({
          tabStops: [{ type: d.TabStopType.RIGHT, position: CONTENT_W }],
          spacing: { before: 40, after: 0 },
          children: [
            new d.TextRun({ text: 'Místo a datum: …………………………………………', font: FONT, size: 18, color: '475569' }),
            new d.TextRun({ children: [new d.Tab(), 'Podpis žáka: …………………………………………'], font: FONT, size: 18, color: '475569' })
          ]
        })
      ]
    });

    var hdrTitles = ['', 'Autor', 'Název literárního díla', 'LŽ', 'K'];
    var tableRows = [];

    tableRows.push(new d.TableRow({
      tableHeader: true,
      height: { value: 390, rule: d.HeightRule.ATLEAST },
      children: hdrTitles.map(function (titleTxt, ci) {
        return new d.TableCell({
          width: { size: COL_W[ci], type: d.WidthType.DXA },
          verticalAlign: d.VerticalAlign.CENTER,
          shading: { type: d.ShadingType.CLEAR, color: 'auto', fill: 'F1F5F9' },
          margins: cellMargins(50, 50, 80, 80),
          children: [
            new d.Paragraph({
              alignment: d.AlignmentType.CENTER,
              spacing: { before: 0, after: 0 },
              children: [
                new d.TextRun({ text: titleTxt, font: FONT, bold: true, size: 22, color: '0F172A' })
              ]
            })
          ]
        });
      })
    }));

    for (var i = 0; i < TOTAL_WORKS; i++) {
      var slot = cj.seznam[i] || { row: i + 1, workId: null, custom: null };
      var autor = '';
      var nazev = '';
      var lz = '';
      var k = '';
      if (slot.workId != null && workMap[Number(slot.workId)]) {
        var w = workMap[Number(slot.workId)];
        autor = w.autor || '';
        nazev = w.nazev || '';
        lz = w.lz || '';
        k = w.k || '';
      } else if (slot.custom) {
        autor = slot.custom.autor || '';
        nazev = slot.custom.nazev || '';
        lz = slot.custom.lz || '';
        k = slot.custom.k || '';
      }

      var cellsData = [String(i + 1), autor, nazev, lz, k];
      tableRows.push(new d.TableRow({
        height: { value: 380, rule: d.HeightRule.ATLEAST },
        children: cellsData.map(function (val, ci) {
          var isCentered = ci === 0 || ci === 3 || ci === 4;
          return new d.TableCell({
            width: { size: COL_W[ci], type: d.WidthType.DXA },
            verticalAlign: d.VerticalAlign.CENTER,
            margins: cellMargins(40, 40, 80, 80),
            children: [
              new d.Paragraph({
                alignment: isCentered ? d.AlignmentType.CENTER : d.AlignmentType.LEFT,
                spacing: { before: 0, after: 0, line: 240 },
                children: [
                  new d.TextRun({ text: val, font: FONT, size: ci === 0 ? 22 : 20, bold: ci === 0, color: '0F172A' })
                ]
              })
            ]
          });
        })
      }));
    }

    var kids = [
      new d.Paragraph({
        alignment: d.AlignmentType.CENTER,
        spacing: { before: 60, after: 180 },
        children: [
          new d.TextRun({
            text: 'Seznam literárních děl k ústní maturitní zkoušce z českého jazyka a literatury',
            font: FONT, bold: true, size: 30, color: '0F172A'
          })
        ]
      }),
      new d.Paragraph({
        spacing: { before: 20, after: 60 },
        children: [
          new d.TextRun({ text: 'Jméno a příjmení žáka: ', font: FONT, bold: true, size: 24, color: '0F172A' }),
          new d.TextRun({ text: cj.jmeno.trim() || '…………………………………………………………', font: FONT, size: 24, color: '0F172A' })
        ]
      }),
      new d.Paragraph({
        spacing: { before: 0, after: 160 },
        children: [
          new d.TextRun({ text: 'Třída: ', font: FONT, bold: true, size: 24, color: '0F172A' }),
          new d.TextRun({ text: cj.trida.trim() || '…………………………', font: FONT, size: 24, color: '0F172A' })
        ]
      }),
      new d.Table({
        width: { size: CONTENT_W, type: d.WidthType.DXA },
        layout: d.TableLayoutType.FIXED,
        columnWidths: COL_W,
        borders: tableBorders,
        rows: tableRows
      }),
      new d.Paragraph({
        tabStops: [{ type: d.TabStopType.RIGHT, position: CONTENT_W }],
        spacing: { before: 240, after: 0 },
        children: [
          new d.TextRun({ text: '……………………………………………', font: FONT, size: 20, color: '334155' }),
          new d.TextRun({ children: [new d.Tab(), '……………………………………………'], font: FONT, size: 20, color: '334155' })
        ]
      }),
      new d.Paragraph({
        tabStops: [{ type: d.TabStopType.RIGHT, position: CONTENT_W }],
        spacing: { before: 20, after: 0 },
        children: [
          new d.TextRun({ text: 'Místo a datum', font: FONT, size: 19, color: '475569' }),
          new d.TextRun({ children: [new d.Tab(), 'Podpis žáka'], font: FONT, size: 19, color: '475569' })
        ]
      })
    ];

    return new d.Document({
      creator: 'Maturita ČJL',
      title: 'Seznam literárních děl k ústní maturitní zkoušce z ČJL',
      description: 'Vyplněný seznam 20 literárních děl k maturitní zkoušce',
      sections: [{
        properties: {
          page: {
            size: { width: PAGE_W, height: PAGE_H },
            margin: { top: MARGIN_T, right: MARGIN_LR, bottom: MARGIN_B, left: MARGIN_LR, header: 420, footer: 420 }
          }
        },
        headers: { default: header },
        footers: { default: footer },
        children: kids
      }]
    });
  }

  async function exportFormDocx(cjState) {
    if (!root.docx) throw new Error('Knihovna docx není načtena.');
    var doc = buildFormDocx(cjState);
    return root.docx.Packer.toBlob(doc);
  }

  function buildSampleWorks() {
    var works = getWorks();
    if (!works.length) return [];
    var chosen = [];
    var usedIds = Object.create(null);
    var authCount = Object.create(null);

    function canTake(w) {
      if (!w || usedIds[w.id]) return false;
      var ak = normAuthorKey(w.autor);
      return (authCount[ak] || 0) < 2;
    }
    function take(w) {
      usedIds[w.id] = true;
      var ak = normAuthorKey(w.autor);
      authCount[ak] = (authCount[ak] || 0) + 1;
      chosen.push(w);
    }

    for (var i = 0; i < SAMPLE_SPEC.length; i++) {
      var spec = SAMPLE_SPEC[i];
      var found = null;
      for (var j = 0; j < works.length; j++) {
        if (normText(works[j].nazev) === normText(spec.nazev) && normAuthorKey(works[j].autor) === normAuthorKey(spec.autor)) {
          found = works[j];
          break;
        }
      }
      if (found && canTake(found)) take(found);
    }

    // Bezpečnostní doplnění pro případ, že by některý titul v katalogu chyběl
    var reqBoth = { A: 2, B: 4, C: 5, D: 5 };
    var cK = { A: 0, B: 0, C: 0, D: 0 };
    var cLZ = { PO: 0, PR: 0, DR: 0 };
    chosen.forEach(function (w) { cK[w.k]++; cLZ[w.lz]++; });

    var lzOrder = ['PO', 'DR', 'PR'];
    for (var li = 0; li < lzOrder.length && chosen.length < TOTAL_WORKS; li++) {
      var lzCode = lzOrder[li];
      while (cLZ[lzCode] < 2 && chosen.length < TOTAL_WORKS) {
        var cand = works.find(function (w) { return canTake(w) && w.lz === lzCode; });
        if (!cand) break;
        take(cand); cK[cand.k]++; cLZ[cand.lz]++;
      }
    }
    var kOrder = ['A', 'B', 'C', 'D'];
    for (var ki = 0; ki < kOrder.length && chosen.length < TOTAL_WORKS; ki++) {
      var kCode = kOrder[ki];
      while (cK[kCode] < reqBoth[kCode] && chosen.length < TOTAL_WORKS) {
        var candK = works.find(function (w) { return canTake(w) && w.k === kCode; });
        if (!candK) break;
        take(candK); cK[candK.k]++; cLZ[candK.lz]++;
      }
    }
    for (var wi = 0; wi < works.length && chosen.length < TOTAL_WORKS; wi++) {
      if (canTake(works[wi])) take(works[wi]);
    }
    return chosen.slice(0, TOTAL_WORKS);
  }

  /* ======================================================================
     Styly pro moduly ČJL (odvozené čistě z tokenů src/app.css, bez fialové/border-left)
     ====================================================================== */
  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById('cj-cetba-styles')) return;
    var css = [
      '.cj-form-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:12px}',
      '.cj-field{display:flex;flex-direction:column;gap:5px;min-width:0}',
      '.cj-field label{font-size:13.5px;font-weight:650;color:var(--ink-2)}',
      '.cj-check-wrap{margin-top:12px}',
      '.cj-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:16px 0}',
      '.cj-toolbar .btn{flex:0 1 auto}',
      '.cj-rules-panel{margin:16px 0;display:flex;flex-direction:column;gap:12px}',
      '.cj-rules-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}',
      '.cj-status-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:13px;font-weight:700;border:1px solid transparent}',
      '.cj-status-pill.is-ok{background:var(--ok-soft);color:var(--term-ok-ink,var(--ok));border-color:color-mix(in srgb,var(--ok) 35%,var(--line))}',
      '.cj-status-pill.is-warn{background:var(--warn-soft);color:var(--term-wait-ink,var(--warn));border-color:color-mix(in srgb,var(--warn) 35%,var(--line))}',
      '.cj-status-pill.is-err{background:var(--danger-soft);color:var(--term-err-ink,var(--danger));border-color:color-mix(in srgb,var(--danger) 35%,var(--line))}',
      '.cj-rules-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,125px),1fr));gap:8px}',
      '.cj-rule-cell{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:var(--radius-sm);border:1px solid var(--line);background:var(--bg);min-width:0}',
      '.cj-rule-cell.is-met{background:var(--ok-soft);border-color:color-mix(in srgb,var(--ok) 38%,var(--line))}',
      '.cj-rule-cell.is-miss{background:var(--warn-soft);border-color:color-mix(in srgb,var(--warn) 38%,var(--line))}',
      '.cj-rule-code{font-size:12px;font-weight:700;color:var(--ink-2)}',
      '.cj-rule-val{font-family:var(--mono);font-size:15px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink)}',
      '.cj-rule-cell.is-met .cj-rule-val{color:var(--term-ok-ink,var(--ok))}',
      '.cj-rule-cell.is-miss .cj-rule-val{color:var(--term-wait-ink,var(--warn))}',
      '.cj-rule-sub{font-size:11.5px;color:var(--ink-2)}',
      '.cj-msg-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}',
      '.cj-msg-item{padding:8px 11px;border-radius:var(--radius-sm);font-size:13.5px;font-weight:600;border:1px solid var(--line)}',
      '.cj-msg-item.is-err{background:var(--danger-soft);color:var(--term-err-ink,var(--danger));border-color:color-mix(in srgb,var(--danger) 40%,var(--line))}',
      '.cj-msg-item.is-warn{background:var(--warn-soft);color:var(--term-wait-ink,var(--warn));border-color:color-mix(in srgb,var(--warn) 40%,var(--line))}',
      '.cj-import-summary{margin:12px 0;padding:12px 14px;border-radius:var(--radius-sm);border:1px solid var(--line-strong);background:var(--bg-elev);display:flex;flex-direction:column;gap:8px}',
      '.cj-import-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}',
      '.cj-import-actions{display:flex;gap:8px;flex-wrap:wrap}',
      '.cj-rows-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:18px 0 10px}',
      '.cj-rows-ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}',
      '.cj-row-card{display:flex;flex-direction:column;gap:10px;padding:12px 14px}',
      '.cj-row-card.is-err{border-color:color-mix(in srgb,var(--danger) 55%,var(--line))}',
      '.cj-row-card.is-custom{border-color:color-mix(in srgb,var(--warn) 55%,var(--line))}',
      '.cj-row-main{display:grid;grid-template-columns:38px minmax(0,1fr) auto;gap:10px;align-items:center}',
      '.cj-row-num{width:38px;height:38px;border-radius:9px;display:grid;place-items:center;background:var(--bg-muted);color:var(--ink);font-family:var(--mono);font-weight:750;font-size:14px;font-variant-numeric:tabular-nums}',
      '.cj-ac-wrap{position:relative;min-width:0}',
      '.cj-ac-list{position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:60;margin:0;padding:4px;list-style:none;max-height:270px;overflow-y:auto;background:var(--bg-elev);border:1px solid var(--line-strong);border-radius:var(--radius-sm);box-shadow:var(--shadow-md)}',
      '.cj-ac-item{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:8px 10px;border:none;border-radius:6px;background:transparent;color:var(--ink);text-align:left;cursor:pointer;font-size:14px;line-height:1.35}',
      '.cj-ac-item:hover,.cj-ac-item.is-active{background:var(--accent-soft)}',
      '.cj-ac-item-main{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}',
      '.cj-ac-title{font-weight:650;color:var(--ink);overflow-wrap:anywhere}',
      '.cj-ac-sub{font-size:12px;color:var(--ink-2);overflow-wrap:anywhere}',
      '.cj-ac-badges{display:inline-flex;gap:4px;flex:0 0 auto;align-items:center}',
      '.cj-ac-custom{border-top:1px solid var(--line);margin-top:4px;padding-top:8px;color:var(--accent);font-weight:650}',
      '.cj-row-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
      '.cj-row-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-left:48px}',
      '.cj-row-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12.5px;color:var(--ink-2);min-width:0}',
      '.cj-row-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
      '.cj-custom-box{padding-left:48px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr));gap:8px}',
      '.cj-badge-lz{background:var(--accent-soft);color:var(--accent)}',
      '.cj-badge-k{background:var(--bg-muted);color:var(--ink);border:1px solid var(--line)}',
      '.cj-badge-warn{background:var(--warn-soft);color:var(--term-wait-ink,var(--warn))}',
      '.cj-badge-err{background:var(--danger-soft);color:var(--term-err-ink,var(--danger))}',
      '.cj-trener-top{display:flex;flex-direction:column;gap:12px}',
      '.cj-trener-work-row{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end}',
      '.cj-trener-work-row .cj-field{flex:1 1 260px}',
      '.cj-trener-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
      '.cj-trener-steps{display:flex;flex-direction:column;gap:12px;margin-top:16px}',
      '.cj-trener-step{display:flex;flex-direction:column;gap:8px}',
      '.cj-trener-step.is-done{border-color:color-mix(in srgb,var(--ok) 45%,var(--line))}',
      '.cj-trener-step-head{display:flex;align-items:flex-start;gap:10px;cursor:pointer}',
      '.cj-trener-step-head input{width:20px;height:20px;margin-top:2px;flex:0 0 auto;accent-color:var(--accent)}',
      '.cj-trener-step-copy{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1 1 auto}',
      '.cj-trener-step-cat{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent)}',
      '.cj-trener-step-q{font-size:15px;font-weight:680;color:var(--ink);line-height:1.4}',
      '.cj-trener-hint{margin:0;font-size:13px;color:var(--ink-2)}',
      '.cj-trener-ex{margin:0;font-size:13px;color:var(--ink-2);padding:7px 10px;border-radius:var(--radius-sm);background:var(--bg);border:1px solid var(--line)}',
      '.cj-worksheet-box{display:flex;flex-direction:column;gap:12px}',
      '.cj-ws-steps{display:flex;flex-direction:column;gap:8px;margin-top:4px}',
      '.cj-ws-item{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:var(--radius-sm);border:1px solid var(--line);background:var(--bg)}',
      '.cj-ws-item-lbl{display:flex;align-items:flex-start;gap:10px;cursor:pointer}',
      '.cj-ws-item-lbl input{width:19px;height:19px;margin-top:2px;flex:0 0 auto;accent-color:var(--accent)}',
      '.cj-ws-item-txt{display:flex;flex-direction:column;gap:2px;min-width:0;font-size:14px}',
      '@media (max-width:680px){',
      '  .cj-row-main{grid-template-columns:34px minmax(0,1fr)}',
      '  .cj-row-num{width:34px;height:34px;font-size:13px}',
      '  .cj-row-badges{grid-column:1 / -1;padding-left:0}',
      '  .cj-row-foot,.cj-custom-box{padding-left:0}',
      '  .cj-toolbar .btn{width:100%;justify-content:center}',
      '}'
    ].join('\n');
    var styleEl = document.createElement('style');
    styleEl.id = 'cj-cetba-styles';
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  /* ======================================================================
     Pohled 1: Formulář četby (#/cetba)
     ====================================================================== */
  function viewCetba(mountEl) {
    injectStyles();
    setPageTitle('Formulář povinné četby');
    var target = mountEl || (typeof document !== 'undefined' ? document.getElementById('app') : null);
    if (!target) return;
    clearEl(target);

    var cj = ensureCjState();
    var works = getWorks();
    var lastUndoSnapshot = null;
    var lastImportReport = null;

    var openCustomRows = Object.create(null);
    for (var ri = 0; ri < TOTAL_WORKS; ri++) {
      if (cj.seznam[ri] && cj.seznam[ri].custom && !cj.seznam[ri].workId) {
        openCustomRows[ri] = true;
      }
    }

    var headSection = h('header', { class: 'page-head' },
      h('div', { class: 'page-head-copy' },
        h('p', { class: 'eyebrow', text: 'Český jazyk a literatura · Školní formulář (20 děl)' }),
        h('h1', { text: 'Seznam literárních děl k ústní maturitní zkoušce z ČJL' })
      ),
      h('div', { class: 'page-head-actions' },
        h('a', { class: 'btn btn-primary', id: 'cj-link-trener', href: '#/trener', text: 'Trenér rozboru výňatku →' })
      )
    );

    /* Hlavička formuláře (údaje žáka a pravidla) */
    var jmenoIn = h('input', {
      class: 'input', id: 'cj-jmeno', type: 'text',
      value: cj.jmeno, placeholder: 'Např. Jan Novák',
      oninput: function (ev) { cj.jmeno = ev.target.value; saveSoon(); }
    });
    var tridaIn = h('input', {
      class: 'input', id: 'cj-trida', type: 'text',
      value: cj.trida, placeholder: 'Např. IT4',
      oninput: function (ev) { cj.trida = ev.target.value; saveSoon(); }
    });
    var rokSel = h('select', {
      class: 'input', id: 'cj-maturita-rok',
      onchange: function (ev) {
        cj.maturitaRok = ev.target.value === '2027/2028+' ? '2027/2028+' : '2026/2027';
        saveSoon();
        paintValidation();
      }
    },
      h('option', { value: '2026/2027', selected: cj.maturitaRok === '2026/2027', text: '2026/2027 (ročníky před 2024/2025)' }),
      h('option', { value: '2027/2028+', selected: cj.maturitaRok === '2027/2028+', text: '2027/2028+ (ročníky od 2024/2025)' })
    );
    var rulesSel = h('select', {
      class: 'input', id: 'cj-rules-mode',
      onchange: function (ev) {
        var v = ev.target.value;
        cj.rulesMode = (v === 'old' || v === 'new') ? v : 'auto';
        saveSoon();
        paintValidation();
      }
    },
      h('option', { value: 'auto', selected: cj.rulesMode === 'auto', text: 'Automaticky dle maturitního roku' }),
      h('option', { value: 'old', selected: cj.rulesMode === 'old', text: 'Starší pravidla (A≥2, B≥3, C≥4, D≥5)' }),
      h('option', { value: 'new', selected: cj.rulesMode === 'new', text: 'Nová pravidla (A≥1, B≥4, C≥5, D≥5)' })
    );
    var odevzdanoChk = h('input', {
      type: 'checkbox', id: 'cj-odevzdano', checked: cj.odevzdano,
      onchange: function (ev) { cj.odevzdano = ev.target.checked; saveSoon(); }
    });

    var studentPanel = h('section', { class: 'panel', id: 'cj-student-panel', 'aria-label': 'Údaje žáka a pravidla' },
      h('div', { class: 'cj-form-grid' },
        h('div', { class: 'cj-field' },
          h('label', { for: 'cj-jmeno', text: 'Jméno a příjmení žáka' }),
          jmenoIn
        ),
        h('div', { class: 'cj-field' },
          h('label', { for: 'cj-trida', text: 'Třída' }),
          tridaIn
        ),
        h('div', { class: 'cj-field' },
          h('label', { for: 'cj-maturita-rok', text: 'Maturitní rok' }),
          rokSel
        ),
        h('div', { class: 'cj-field' },
          h('label', { for: 'cj-rules-mode', text: 'Pravidla výběru' }),
          rulesSel
        )
      ),
      h('div', { class: 'cj-check-wrap' },
        h('label', { class: 'check-row', for: 'cj-odevzdano' },
          odevzdanoChk,
          h('span', null,
            h('strong', { text: 'Odevzdáno řediteli (do 31. 3. / 30. 6.)' }),
            h('small', { text: 'Jarní zkušební období do 31. 3., podzimní do 30. 6. Bez odevzdaného seznamu se u zkoušky losuje ze všech 117 děl.' })
          )
        )
      )
    );

    /* Panel živé validace */
    var rulesPanel = h('section', { class: 'panel cj-rules-panel', id: 'cj-rules-panel', 'aria-label': 'Kontrola pravidel maturitního seznamu', 'aria-live': 'polite' });

    function paintValidation() {
      clearEl(rulesPanel);
      var res = cjValidateSeznam(cj);
      var modeLabel = res.mode === 'new'
        ? 'Nová pravidla (A≥1, B≥4, C≥5, D≥5)'
        : 'Starší pravidla (A≥2, B≥3, C≥4, D≥5)';
      var overCount = res.overAuthor.length;
      var dupCount = res.duplicates.length;

      var statusCls = res.ok ? 'is-ok' : (res.overAuthor.length || res.duplicates.length ? 'is-err' : 'is-warn');
      var statusText = res.ok
        ? '✓ Seznam je platný (20/20 děl)'
        : ('Vyplněno ' + res.filled + ' / 20 děl · ' + res.errors.length + (res.errors.length === 1 ? ' nesplněný požadavek' : res.errors.length <= 4 ? ' nesplněné požadavky' : ' nesplněných požadavků'));

      rulesPanel.appendChild(h('div', { class: 'cj-rules-head' },
        h('div', { class: 'cj-row-badges' },
          h('span', { class: 'cj-status-pill ' + statusCls, id: 'cj-rules-status', text: statusText }),
          h('span', { class: 'tag tag-group', id: 'cj-rules-active-mode', text: modeLabel })
        ),
        h('span', { class: 'muted-hint', text: 'Společná pravidla: 20 děl · PO/PR/DR ≥ 2 · max. 2 díla od autora · bez duplicit' })
      ));

      function ruleCell(code, val, minVal, subText) {
        var met = val >= minVal;
        return h('div', { class: 'cj-rule-cell ' + (met ? 'is-met' : 'is-miss') },
          h('span', { class: 'cj-rule-code', text: code }),
          h('span', { class: 'cj-rule-val', text: val + ' / min. ' + minVal }),
          h('span', { class: 'cj-rule-sub', text: subText })
        );
      }

      var maxAuthOk = overCount === 0 && dupCount === 0;
      rulesPanel.appendChild(h('div', { class: 'cj-rules-grid' },
        ruleCell('Období A', res.countK.A, res.reqK.A, K_LABELS.A),
        ruleCell('Období B', res.countK.B, res.reqK.B, K_LABELS.B),
        ruleCell('Období C', res.countK.C, res.reqK.C, K_LABELS.C),
        ruleCell('Období D', res.countK.D, res.reqK.D, K_LABELS.D),
        ruleCell('Poezie (PO)', res.countLZ.PO, 2, 'min. 2×'),
        ruleCell('Próza (PR)', res.countLZ.PR, 2, 'min. 2×'),
        ruleCell('Drama (DR)', res.countLZ.DR, 2, 'min. 2×'),
        h('div', { class: 'cj-rule-cell ' + (maxAuthOk ? 'is-met' : 'is-miss') },
          h('span', { class: 'cj-rule-code', text: 'Autoři & duplicity' }),
          h('span', { class: 'cj-rule-val', text: maxAuthOk ? 'OK' : (overCount + dupCount) + ' kolizí' }),
          h('span', { class: 'cj-rule-sub', text: 'max. 2 / autor' })
        )
      ));

      if (res.errors.length || res.warnings.length) {
        var msgList = h('ul', { class: 'cj-msg-list', id: 'cj-rules-messages' });
        for (var ei = 0; ei < res.errors.length; ei++) {
          msgList.appendChild(h('li', { class: 'cj-msg-item is-err', text: res.errors[ei] }));
        }
        for (var wi = 0; wi < res.warnings.length; wi++) {
          msgList.appendChild(h('li', { class: 'cj-msg-item is-warn', text: res.warnings[wi] }));
        }
        rulesPanel.appendChild(msgList);
      }
    }

    /* Souhrn importu (s možností Vrátit zpět) */
    var importSummaryBox = h('section', { class: 'cj-import-summary', id: 'cj-import-summary', hidden: true });
    function paintImportSummary() {
      clearEl(importSummaryBox);
      if (!lastImportReport) {
        importSummaryBox.hidden = true;
        return;
      }
      importSummaryBox.hidden = false;
      var rep = lastImportReport;
      var summaryTxt = 'Načteno ' + rep.totalParsed + ' děl (' + rep.matchedCount + ' spárováno se školním seznamem, ' + rep.customCount + ' mimo školní seznam).';
      if (rep.jmeno || rep.trida) {
        summaryTxt += ' Žák: ' + (rep.jmeno || '—') + (rep.trida ? ' (' + rep.trida + ')' : '') + '.';
      }
      importSummaryBox.appendChild(h('div', { class: 'cj-import-head' },
        h('strong', { text: 'Výsledek importu z .docx: ' + summaryTxt }),
        h('div', { class: 'cj-import-actions' },
          lastUndoSnapshot ? h('button', {
            class: 'btn btn-quiet btn-xs', id: 'cj-import-undo-btn', type: 'button',
            onclick: function () {
              restoreSnapshot(lastUndoSnapshot);
              lastUndoSnapshot = null;
              lastImportReport = null;
              toast('Předchozí seznam byl obnoven.');
              paintAll();
            }
          }, 'Vrátit předchozí stav') : null,
          h('button', {
            class: 'btn btn-quiet btn-xs', id: 'cj-import-dismiss-btn', type: 'button',
            onclick: function () { lastImportReport = null; paintImportSummary(); }
          }, 'Skrýt')
        )
      ));
      if (rep.customRows && rep.customRows.length) {
        var customDesc = rep.customRows.map(function (c) {
          return 'ř. ' + c.row + ': ' + (c.autor ? c.autor + ' – ' : '') + c.nazev;
        }).join('; ');
        importSummaryBox.appendChild(h('p', {
          class: 'muted-hint',
          text: 'Mimo školní seznam (zkontroluj LŽ a období K): ' + customDesc
        }));
      }
    }

    function takeSnapshot() {
      return {
        jmeno: cj.jmeno,
        trida: cj.trida,
        seznam: cj.seznam.map(function (r) {
          return {
            row: r.row,
            workId: r.workId,
            custom: r.custom ? { autor: r.custom.autor, nazev: r.custom.nazev, lz: r.custom.lz, k: r.custom.k } : null
          };
        })
      };
    }

    function restoreSnapshot(snap) {
      if (!snap) return;
      cj.jmeno = snap.jmeno || '';
      cj.trida = snap.trida || '';
      for (var i = 0; i < TOTAL_WORKS; i++) {
        var s = snap.seznam[i];
        cj.seznam[i] = s ? {
          row: i + 1,
          workId: s.workId || null,
          custom: s.custom ? { autor: s.custom.autor, nazev: s.custom.nazev, lz: s.custom.lz, k: s.custom.k } : null
        } : { row: i + 1, workId: null, custom: null };
        openCustomRows[i] = Boolean(cj.seznam[i].custom && !cj.seznam[i].workId);
      }
      jmenoIn.value = cj.jmeno;
      tridaIn.value = cj.trida;
      saveNow();
    }

    /* Nástrojová lišta */
    var importInput = h('input', {
      type: 'file', id: 'cj-import-docx-input',
      accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      hidden: true,
      onchange: async function (ev) {
        var file = ev.target.files && ev.target.files[0];
        ev.target.value = '';
        if (!file) return;
        try {
          var buf = await file.arrayBuffer();
          var parsed = await parseDocxForm(buf);
          if (!parsed.hasTable && !parsed.totalParsed) {
            toast('V souboru „' + file.name + '“ nebyla nalezena tabulka se seznamem děl.', 'error');
            return;
          }
          lastUndoSnapshot = takeSnapshot();
          if (parsed.jmeno) { cj.jmeno = parsed.jmeno; jmenoIn.value = cj.jmeno; }
          if (parsed.trida) { cj.trida = parsed.trida; tridaIn.value = cj.trida; }
          for (var i = 0; i < TOTAL_WORKS; i++) {
            cj.seznam[i] = parsed.seznam[i];
            openCustomRows[i] = Boolean(cj.seznam[i].custom && !cj.seznam[i].workId);
          }
          saveNow();
          lastImportReport = parsed;
          paintAll();
          toast('Importováno ' + parsed.totalParsed + ' děl (' + parsed.matchedCount + ' ze školního seznamu, ' + parsed.customCount + ' mimo seznam).');
        } catch (err) {
          toast('Import .docx selhal: ' + (err && err.message ? err.message : String(err)), 'error');
        }
      }
    });

    var importBtn = h('button', {
      class: 'btn', id: 'cj-import-docx-btn', type: 'button',
      onclick: function () { importInput.click(); }
    }, 'Nahrát vyplněný formulář (.docx)');

    var exportBtn = h('button', {
      class: 'btn btn-primary', id: 'cj-export-docx-btn', type: 'button',
      onclick: async function () {
        exportBtn.disabled = true;
        var origText = exportBtn.textContent;
        exportBtn.textContent = 'Připravuji .docx…';
        try {
          var blob = await exportFormDocx(cj);
          var slug = stripDiacritics(cj.jmeno || 'maturita').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'maturita';
          downloadBlob(blob, 'Formular_cetba_' + slug + '.docx');
          toast('Formulář .docx byl stažen.');
        } catch (err) {
          toast('Export .docx selhal: ' + (err && err.message ? err.message : String(err)), 'error');
        } finally {
          exportBtn.disabled = false;
          exportBtn.textContent = origText;
        }
      }
    }, 'Stáhnout vyplněný formulář (.docx)');

    var sampleBtn = h('button', {
      class: 'btn', id: 'cj-fill-sample-btn', type: 'button',
      onclick: function () {
        var sample = buildSampleWorks();
        if (!sample.length) {
          toast('Školní katalog 117 děl zatím není načtený.', 'error');
          return;
        }
        lastUndoSnapshot = takeSnapshot();
        lastImportReport = null;
        for (var i = 0; i < TOTAL_WORKS; i++) {
          cj.seznam[i] = {
            row: i + 1,
            workId: sample[i] ? sample[i].id : null,
            custom: null
          };
          openCustomRows[i] = false;
        }
        saveNow();
        paintAll();
        toast('Ukázkový seznam (20 děl) splňující stará i nová pravidla byl vyplněn.');
      }
    }, 'Ukázkový seznam (20 děl)');

    var clearBtn = h('button', {
      class: 'btn btn-quiet', id: 'cj-clear-seznam-btn', type: 'button',
      onclick: function () {
        lastUndoSnapshot = takeSnapshot();
        lastImportReport = null;
        for (var i = 0; i < TOTAL_WORKS; i++) {
          cj.seznam[i] = { row: i + 1, workId: null, custom: null };
          openCustomRows[i] = false;
        }
        saveNow();
        paintAll();
        toast('Seznam 20 děl byl vyčištěn.');
      }
    }, 'Vyčistit');

    var toolbar = h('section', { class: 'cj-toolbar', id: 'cj-toolbar', 'aria-label': 'Akce formuláře' },
      importBtn,
      importInput,
      exportBtn,
      sampleBtn,
      clearBtn
    );

    /* 20 interaktivních řádků */
    var rowsWrap = h('ol', { class: 'cj-rows-ol', id: 'cj-rows-list' });
    var catalogNotice = !works.length ? h('div', { class: 'alert alert-warn', id: 'cj-catalog-missing', role: 'status' },
      'Školní seznam 117 děl (content/cj_dila.js) zatím není načtený. Řádky můžeš zatím vyplnit jako vlastní díla.'
    ) : null;

    function formatWorkInputLabel(w) {
      return w ? (w.autor + ' – ' + w.nazev) : '';
    }

    function filterWorksForQuery(queryStr) {
      var qRaw = String(queryStr || '').trim();
      var q = normText(qRaw);
      if (!q) return works.slice(0, 15);
      var qUpper = stripDiacritics(qRaw).toUpperCase().trim();
      var isExactK = (qUpper === 'A' || qUpper === 'B' || qUpper === 'C' || qUpper === 'D');
      var isExactLZ = (qUpper === 'PO' || qUpper === 'PR' || qUpper === 'DR');
      var scored = [];
      for (var i = 0; i < works.length; i++) {
        var w = works[i];
        var hay = normText(w.autor + ' ' + displayAuthor(w.autor) + ' ' + w.nazev + ' ' + (w.preklad || ''));
        var score = 0;
        if (isExactK && w.k === qUpper) score = 50;
        else if (isExactLZ && w.lz === qUpper) score = 50;
        else if (hay.indexOf(q) !== -1) {
          var tNorm = normText(w.nazev);
          var aNorm = normText(w.autor);
          if (tNorm.indexOf(q) === 0 || aNorm.indexOf(q) === 0) score = 100;
          else score = 75;
        } else {
          var qWords = q.split(' ').filter(Boolean);
          var allMatch = qWords.length > 1;
          for (var qi = 0; qi < qWords.length; qi++) {
            if (hay.indexOf(qWords[qi]) === -1) { allMatch = false; break; }
          }
          if (allMatch) score = 60;
        }
        if (score > 0) scored.push({ w: w, score: score });
      }
      scored.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.w.id - b.w.id;
      });
      return scored.slice(0, 18).map(function (x) { return x.w; });
    }

    var activeDropdownCleanup = null;
    function closeAllDropdowns() {
      if (activeDropdownCleanup) {
        activeDropdownCleanup();
        activeDropdownCleanup = null;
      }
    }
    registerCleanup(closeAllDropdowns);

    function paintRows() {
      closeAllDropdowns();
      clearEl(rowsWrap);
      var val = cjValidateSeznam(cj);
      var selectedRowsByWorkId = Object.create(null);
      for (var sIdx = 0; sIdx < TOTAL_WORKS; sIdx++) {
        var sl = cj.seznam[sIdx];
        if (sl && sl.workId != null) {
          if (!selectedRowsByWorkId[sl.workId]) selectedRowsByWorkId[sl.workId] = [];
          selectedRowsByWorkId[sl.workId].push(sIdx + 1);
        }
      }

      for (var i = 0; i < TOTAL_WORKS; i++) {
        (function (rowIdx) {
          var rowNum = rowIdx + 1;
          var slot = cj.seznam[rowIdx];
          var meta = val.rowMeta[rowIdx];
          var curWork = slot.workId != null ? findWorkById(slot.workId) : null;
          var isCustomOpen = Boolean(openCustomRows[rowIdx] || (slot.custom && !curWork));

          var rowLi = h('li', {
            class: 'panel cj-row-card' + (meta.errors.length ? ' is-err' : meta.isCustom ? ' is-custom' : ''),
            id: 'cj-row-' + rowNum
          });

          var acList = h('ul', {
            class: 'cj-ac-list',
            id: 'cj-row-ac-' + rowNum,
            role: 'listbox',
            'aria-label': 'Návrhy děl pro řádek ' + rowNum,
            hidden: true
          });

          var initialInputText = curWork
            ? formatWorkInputLabel(curWork)
            : (slot.custom ? ((slot.custom.autor ? slot.custom.autor + ' – ' : '') + (slot.custom.nazev || '')) : '');

          var searchIn = h('input', {
            class: 'input',
            id: 'cj-row-search-' + rowNum,
            type: 'text',
            role: 'combobox',
            autocomplete: 'off',
            'aria-expanded': 'false',
            'aria-controls': 'cj-row-ac-' + rowNum,
            'aria-label': 'Dílo č. ' + rowNum + ' (hledat autora, název, období nebo druh)',
            placeholder: 'Hledat dílo nebo autora (např. Čapek, Máj, A, PO)…',
            value: initialInputText
          });

          var acHighlight = -1;
          var acMatches = [];
          var blurTimer = 0;
          var rowDisposed = false;
          var userTyped = false;

          function hideAc() {
            acList.hidden = true;
            searchIn.setAttribute('aria-expanded', 'false');
            acHighlight = -1;
          }

          function selectCatalogWork(w) {
            rowDisposed = true;
            if (blurTimer) { clearTimeout(blurTimer); blurTimer = 0; }
            hideAc();
            searchIn.value = formatWorkInputLabel(w);
            slot.workId = w.id;
            slot.custom = null;
            openCustomRows[rowIdx] = false;
            saveSoon();
            paintValidation();
            paintRows();
          }

          function openCustomForRow(prefillText) {
            rowDisposed = true;
            if (blurTimer) { clearTimeout(blurTimer); blurTimer = 0; }
            hideAc();
            slot.workId = null;
            var curC = slot.custom || { autor: '', nazev: '', lz: '', k: '' };
            if (!curC.nazev && prefillText && prefillText !== formatWorkInputLabel(curWork)) {
              curC.nazev = prefillText.trim();
            }
            slot.custom = curC;
            openCustomRows[rowIdx] = true;
            saveSoon();
            paintValidation();
            paintRows();
            var cNazEl = document.getElementById('cj-row-custom-nazev-' + rowNum);
            if (cNazEl) cNazEl.focus();
          }

          function renderAcItems(queryText) {
            clearEl(acList);
            acMatches = filterWorksForQuery(queryText);
            acHighlight = acMatches.length ? 0 : -1;

            for (var mi = 0; mi < acMatches.length; mi++) {
              (function (mIdx, w) {
                var usedIn = selectedRowsByWorkId[w.id];
                var isHere = usedIn && usedIn.indexOf(rowNum) !== -1;
                var usedElsewhere = usedIn && usedIn.filter(function (x) { return x !== rowNum; });
                var btn = h('button', {
                  class: 'cj-ac-item' + (mIdx === acHighlight ? ' is-active' : ''),
                  type: 'button',
                  role: 'option',
                  'aria-selected': mIdx === acHighlight ? 'true' : 'false',
                  onpointerdown: function (ev) { ev.preventDefault(); },
                  onmousedown: function (ev) { ev.preventDefault(); },
                  onclick: function (ev) { ev.preventDefault(); selectCatalogWork(w); }
                },
                  h('span', { class: 'cj-ac-item-main' },
                    h('span', { class: 'cj-ac-title', text: w.autor + ' – ' + w.nazev }),
                    h('span', {
                      class: 'cj-ac-sub',
                      text: (w.preklad ? 'překl. ' + w.preklad + (w.rv ? ' (' + w.rv + ')' : '') : 'české dílo')
                        + (isHere ? ' · vybráno zde' : usedElsewhere && usedElsewhere.length ? ' · již na ř. ' + usedElsewhere.join(', ') : '')
                    })
                  ),
                  h('span', { class: 'cj-ac-badges' },
                    h('span', { class: 'tag cj-badge-lz', text: w.lz }),
                    h('span', { class: 'tag cj-badge-k', text: w.k })
                  )
                );
                acList.appendChild(h('li', null, btn));
              })(mi, acMatches[mi]);
            }

            if (!acMatches.length) {
              acList.appendChild(h('li', { class: 'muted-hint', style: 'padding:8px 10px', text: 'Žádné dílo ze školního seznamu neodpovídá hledání.' }));
            }

            acList.appendChild(h('li', null,
              h('button', {
                class: 'cj-ac-item cj-ac-custom',
                type: 'button',
                onpointerdown: function (ev) { ev.preventDefault(); },
                onmousedown: function (ev) { ev.preventDefault(); },
                onclick: function (ev) { ev.preventDefault(); openCustomForRow(searchIn.value); }
              }, '+ Zadat vlastní dílo (mimo školní seznam)')
            ));

            acList.hidden = false;
            searchIn.setAttribute('aria-expanded', 'true');
          }

          function paintAcActive() {
            var btns = acList.querySelectorAll('.cj-ac-item:not(.cj-ac-custom)');
            for (var bi = 0; bi < btns.length; bi++) {
              var on = bi === acHighlight;
              btns[bi].classList.toggle('is-active', on);
              btns[bi].setAttribute('aria-selected', on ? 'true' : 'false');
              if (on && btns[bi].scrollIntoView) btns[bi].scrollIntoView({ block: 'nearest' });
            }
          }

          searchIn.addEventListener('focus', function () {
            closeAllDropdowns();
            var queryForOpen = (curWork && searchIn.value === formatWorkInputLabel(curWork)) ? '' : searchIn.value;
            renderAcItems(queryForOpen);
            activeDropdownCleanup = hideAc;
          });

          searchIn.addEventListener('input', function () {
            userTyped = true;
            renderAcItems(searchIn.value);
            activeDropdownCleanup = hideAc;
          });

          searchIn.addEventListener('keydown', function (ev) {
            if (ev.key === 'ArrowDown') {
              ev.preventDefault();
              if (acList.hidden) renderAcItems('');
              if (acMatches.length) {
                acHighlight = (acHighlight + 1) % acMatches.length;
                paintAcActive();
              }
            } else if (ev.key === 'ArrowUp') {
              ev.preventDefault();
              if (acMatches.length) {
                acHighlight = acHighlight <= 0 ? acMatches.length - 1 : acHighlight - 1;
                paintAcActive();
              }
            } else if (ev.key === 'Enter') {
              if (!acList.hidden && acHighlight >= 0 && acMatches[acHighlight]) {
                ev.preventDefault();
                selectCatalogWork(acMatches[acHighlight]);
              }
            } else if (ev.key === 'Escape') {
              hideAc();
            }
          });

          searchIn.addEventListener('blur', function () {
            if (blurTimer) clearTimeout(blurTimer);
            blurTimer = setTimeout(function () {
              blurTimer = 0;
              if (rowDisposed || !searchIn.isConnected) return;
              hideAc();
              if (userTyped && !searchIn.value.trim() && (slot.workId != null || slot.custom)) {
                slot.workId = null;
                slot.custom = null;
                openCustomRows[rowIdx] = false;
                saveSoon();
                paintValidation();
                paintRows();
              } else if (curWork && searchIn.value !== formatWorkInputLabel(curWork)) {
                searchIn.value = formatWorkInputLabel(curWork);
              }
            }, 150);
          });

          var badgesEl = h('div', { class: 'cj-row-badges', id: 'cj-row-badges-' + rowNum });
          if (meta.lz) badgesEl.appendChild(h('span', { class: 'tag cj-badge-lz', text: meta.lz }));
          if (meta.k) badgesEl.appendChild(h('span', { class: 'tag cj-badge-k', text: meta.k }));
          if (meta.isCustom) badgesEl.appendChild(h('span', { class: 'tag cj-badge-warn', text: 'Mimo školní seznam' }));
          if (!meta.filled) badgesEl.appendChild(h('span', { class: 'tag', text: 'Prázdný řádek' }));

          rowLi.appendChild(h('div', { class: 'cj-row-main' },
            h('span', { class: 'cj-row-num', text: pad2(rowNum) }),
            h('div', { class: 'cj-ac-wrap' }, searchIn, acList),
            badgesEl
          ));

          if (isCustomOpen) {
            var cObj = slot.custom || { autor: '', nazev: '', lz: '', k: '' };
            slot.custom = cObj;
            var onCustomChange = function () {
              searchIn.value = (cObj.autor ? cObj.autor + ' – ' : '') + (cObj.nazev || '');
              saveSoon();
              paintValidation();
              refreshAllRowStatuses();
            };
            var cAutorIn = h('input', {
              class: 'input', id: 'cj-row-custom-autor-' + rowNum, type: 'text',
              value: cObj.autor || '', placeholder: 'Autor (např. Čapek, Karel)',
              'aria-label': 'Vlastní autor pro řádek ' + rowNum,
              oninput: function (ev) { cObj.autor = ev.target.value; onCustomChange(); }
            });
            var cNazevIn = h('input', {
              class: 'input', id: 'cj-row-custom-nazev-' + rowNum, type: 'text',
              value: cObj.nazev || '', placeholder: 'Název literárního díla',
              'aria-label': 'Vlastní název díla pro řádek ' + rowNum,
              oninput: function (ev) { cObj.nazev = ev.target.value; onCustomChange(); }
            });
            var cLzSel = h('select', {
              class: 'input', id: 'cj-row-custom-lz-' + rowNum,
              'aria-label': 'Literární druh (LŽ) pro řádek ' + rowNum,
              onchange: function (ev) { cObj.lz = ev.target.value; onCustomChange(); }
            },
              h('option', { value: '', selected: !cObj.lz, text: 'LŽ (druh)…' }),
              h('option', { value: 'PO', selected: cObj.lz === 'PO', text: 'PO – Poezie' }),
              h('option', { value: 'PR', selected: cObj.lz === 'PR', text: 'PR – Próza' }),
              h('option', { value: 'DR', selected: cObj.lz === 'DR', text: 'DR – Drama' })
            );
            var cKSel = h('select', {
              class: 'input', id: 'cj-row-custom-k-' + rowNum,
              'aria-label': 'Období (K) pro řádek ' + rowNum,
              onchange: function (ev) { cObj.k = ev.target.value; onCustomChange(); }
            },
              h('option', { value: '', selected: !cObj.k, text: 'K (období)…' }),
              h('option', { value: 'A', selected: cObj.k === 'A', text: 'A – do konce 18. st.' }),
              h('option', { value: 'B', selected: cObj.k === 'B', text: 'B – 19. st.' }),
              h('option', { value: 'C', selected: cObj.k === 'C', text: 'C – světová 20./21. st.' }),
              h('option', { value: 'D', selected: cObj.k === 'D', text: 'D – česká 20./21. st.' })
            );

            rowLi.appendChild(h('div', { class: 'cj-custom-box', id: 'cj-row-custom-box-' + rowNum },
              cAutorIn, cNazevIn, cLzSel, cKSel
            ));
          }

          var warnSpan = h('div', { class: 'cj-row-meta', id: 'cj-row-warn-' + rowNum });
          if (curWork && (curWork.preklad || curWork.rv)) {
            warnSpan.appendChild(h('span', {
              text: (curWork.preklad ? 'Překlad: ' + curWork.preklad : '') + (curWork.rv ? ' (' + curWork.rv + ')' : '')
            }));
          }
          for (var ei = 0; ei < meta.errors.length; ei++) {
            warnSpan.appendChild(h('span', { class: 'tag cj-badge-err', text: meta.errors[ei] }));
          }

          var actionsEl = h('div', { class: 'cj-row-actions' },
            curWork ? h('a', {
              class: 'btn btn-quiet btn-xs', id: 'cj-row-osnova-' + rowNum,
              href: '#/otazka/' + curWork.id, text: 'Osnova →'
            }) : null,
            curWork ? h('a', {
              class: 'btn btn-quiet btn-xs', id: 'cj-row-trener-' + rowNum,
              href: '#/trener/' + curWork.id, text: 'Výňatek →'
            }) : null,
            h('button', {
              class: 'btn btn-quiet btn-xs', id: 'cj-row-custom-btn-' + rowNum, type: 'button',
              onclick: function () {
                if (isCustomOpen) {
                  openCustomRows[rowIdx] = false;
                  if (slot.custom && !slot.custom.autor && !slot.custom.nazev) slot.custom = null;
                } else {
                  openCustomForRow('');
                  return;
                }
                saveSoon();
                paintValidation();
                paintRows();
              }
            }, isCustomOpen ? 'Skrýt vlastní' : 'Vlastní'),
            meta.filled || isCustomOpen ? h('button', {
              class: 'icon-btn icon-del', id: 'cj-row-clear-' + rowNum, type: 'button',
              title: 'Vymazat řádek ' + rowNum,
              'aria-label': 'Vymazat řádek ' + rowNum,
              onclick: function () {
                slot.workId = null;
                slot.custom = null;
                openCustomRows[rowIdx] = false;
                saveSoon();
                paintValidation();
                paintRows();
              }
            }, '×') : null
          );

          rowLi.appendChild(h('div', { class: 'cj-row-foot' }, warnSpan, actionsEl));
          rowsWrap.appendChild(rowLi);
        })(i);
      }
    }

    function refreshAllRowStatuses() {
      var val = cjValidateSeznam(cj);
      for (var i = 0; i < TOTAL_WORKS; i++) {
        var rowNum = i + 1;
        var meta = val.rowMeta[i];
        var slot = cj.seznam[i];
        var curWork = slot && slot.workId != null ? findWorkById(slot.workId) : null;
        var rowLi = document.getElementById('cj-row-' + rowNum);
        var badgesEl = document.getElementById('cj-row-badges-' + rowNum);
        var warnEl = document.getElementById('cj-row-warn-' + rowNum);
        if (rowLi) {
          rowLi.className = 'panel cj-row-card' + (meta.errors.length ? ' is-err' : meta.isCustom ? ' is-custom' : '');
        }
        if (badgesEl) {
          clearEl(badgesEl);
          if (meta.lz) badgesEl.appendChild(h('span', { class: 'tag cj-badge-lz', text: meta.lz }));
          if (meta.k) badgesEl.appendChild(h('span', { class: 'tag cj-badge-k', text: meta.k }));
          if (meta.isCustom) badgesEl.appendChild(h('span', { class: 'tag cj-badge-warn', text: 'Mimo školní seznam' }));
          if (!meta.filled) badgesEl.appendChild(h('span', { class: 'tag', text: 'Prázdný řádek' }));
        }
        if (warnEl) {
          clearEl(warnEl);
          if (curWork && (curWork.preklad || curWork.rv)) {
            warnEl.appendChild(h('span', {
              text: (curWork.preklad ? 'Překlad: ' + curWork.preklad : '') + (curWork.rv ? ' (' + curWork.rv + ')' : '')
            }));
          }
          for (var ei = 0; ei < meta.errors.length; ei++) {
            warnEl.appendChild(h('span', { class: 'tag cj-badge-err', text: meta.errors[ei] }));
          }
        }
      }
    }

    function paintAll() {
      paintValidation();
      paintImportSummary();
      paintRows();
    }

    target.appendChild(headSection);
    target.appendChild(studentPanel);
    target.appendChild(rulesPanel);
    target.appendChild(toolbar);
    target.appendChild(importSummaryBox);
    if (catalogNotice) target.appendChild(catalogNotice);
    target.appendChild(h('div', { class: 'cj-rows-head' },
      h('h2', { text: 'Seznam 20 literárních děl' }),
      h('span', { class: 'muted-hint', text: 'V každém řádku vyber dílo ze školního seznamu (117 děl) nebo zadej vlastní.' })
    ));
    target.appendChild(rowsWrap);

    paintAll();
  }

  /* ======================================================================
     Pohled 2: Trenér rozboru výňatku (#/trener a #/trener/<id>)
     ====================================================================== */
  function viewTrener(mountEl, optWorkId) {
    injectStyles();
    setPageTitle('Trenér rozboru výňatku');
    var target = mountEl || (typeof document !== 'undefined' ? document.getElementById('app') : null);
    if (!target) return;
    clearEl(target);

    var works = getWorks();
    var myIds = cjMyWorkIds();
    var parsedOpt = optWorkId != null ? parseInt(optWorkId, 10) : NaN;
    var selectedId = (isFinite(parsedOpt) && findWorkById(parsedOpt))
      ? parsedOpt
      : (myIds.length ? myIds[0] : (works.length ? works[0].id : 1));

    var backNav = h('div', { class: 'cj-row-badges', style: 'margin-bottom:8px' },
      h('a', { class: 'back-link', id: 'cj-trener-back-cetba', href: '#/cetba', text: '← Formulář četby' }),
      h('a', { class: 'back-link', id: 'cj-trener-back-overview', href: '#/', text: '← Přehled děl' })
    );

    var headSection = h('header', { class: 'page-head' },
      h('div', { class: 'page-head-copy' },
        backNav,
        h('p', { class: 'eyebrow', text: 'Český jazyk a literatura · Příprava na analýzu uměleckého textu' }),
        h('h1', { text: 'Trenér rozboru výňatku' })
      )
    );

    var selectOpts = [];
    if (myIds.length) {
      var mySet = Object.create(null);
      var grpMy = h('optgroup', { label: 'Můj seznam (' + myIds.length + ' děl)' });
      for (var mi = 0; mi < myIds.length; mi++) {
        var mw = findWorkById(myIds[mi]);
        if (mw) {
          mySet[mw.id] = true;
          grpMy.appendChild(h('option', {
            value: String(mw.id),
            selected: mw.id === selectedId,
            text: pad2(mw.id) + '. ' + mw.autor + ' – ' + mw.nazev + ' (' + mw.lz + ', ' + mw.k + ')'
          }));
        }
      }
      selectOpts.push(grpMy);
      var grpRest = h('optgroup', { label: 'Všechna díla školního seznamu (' + works.length + ')' });
      for (var wi = 0; wi < works.length; wi++) {
        var rw = works[wi];
        if (!mySet[rw.id]) {
          grpRest.appendChild(h('option', {
            value: String(rw.id),
            selected: rw.id === selectedId,
            text: pad2(rw.id) + '. ' + rw.autor + ' – ' + rw.nazev + ' (' + rw.lz + ', ' + rw.k + ')'
          }));
        }
      }
      selectOpts.push(grpRest);
    } else if (works.length) {
      for (var ai = 0; ai < works.length; ai++) {
        var aw = works[ai];
        selectOpts.push(h('option', {
          value: String(aw.id),
          selected: aw.id === selectedId,
          text: pad2(aw.id) + '. ' + aw.autor + ' – ' + aw.nazev + ' (' + aw.lz + ', ' + aw.k + ')'
        }));
      }
    } else {
      selectOpts.push(h('option', { value: String(selectedId), text: 'Dílo #' + selectedId }));
    }

    var workSelect = h('select', {
      class: 'input', id: 'cj-trener-work',
      onchange: function (ev) {
        var nextId = parseInt(ev.target.value, 10);
        if (isFinite(nextId) && nextId > 0) {
          selectedId = nextId;
          navigateTo('#/trener/' + selectedId);
        }
      }
    }, selectOpts);

    var curWork = findWorkById(selectedId);
    var entry = ensureVynatekEntry(selectedId);
    var steps = getTrenerSteps();

    var progressPill = h('span', { class: 'cj-status-pill is-warn', id: 'cj-trener-progress' });
    var meterBar = h('div', { class: 'meter', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(steps.length) },
      h('span', { class: 'meter-seg meter-umim', id: 'cj-trener-meter-fill', style: 'width:0%' })
    );

    function updateProgress() {
      var done = 0;
      for (var i = 0; i < steps.length; i++) {
        if (entry.checks[steps[i].id]) done++;
      }
      var total = steps.length;
      progressPill.textContent = 'Splněno ' + done + ' / ' + total;
      progressPill.className = 'cj-status-pill ' + (total > 0 && done === total ? 'is-ok' : 'is-warn');
      meterBar.setAttribute('aria-valuenow', String(done));
      var fill = meterBar.firstChild;
      if (fill) fill.style.width = (total > 0 ? Math.round((done / total) * 100) : 0) + '%';
    }

    var excerptTa = h('textarea', {
      class: 'input auto notes-area', id: 'cj-trener-text', rows: '6',
      value: entry.text,
      placeholder: 'Sem vlož nebo opiš vlastní výňatek (cca 15–30 řádků z knihy) pro nácvik ústní zkoušky…',
      oninput: function (ev) {
        entry.text = ev.target.value;
        entry.updatedAt = new Date().toISOString();
        autosizeTa(ev.target);
        saveSoon();
      }
    });

    var saveNotesBtn = h('button', {
      class: 'btn btn-primary', id: 'cj-trener-save-notes-btn', type: 'button',
      onclick: function () {
        var subjSt = getSubjStore('cj');
        var existing = String(subjSt.notes[selectedId] || '');
        var doneCount = 0;
        var stepLines = [];
        for (var i = 0; i < steps.length; i++) {
          var stp = steps[i];
          var ok = Boolean(entry.checks[stp.id]);
          if (ok) doneCount++;
          var noteTxt = String(entry.notes[stp.id] || '').trim();
          if (ok || noteTxt) {
            stepLines.push((ok ? '[✓] ' : '[ ] ') + stp.kategorie + ': ' + (noteTxt || 'splněno'));
          }
        }
        var excerptClean = entry.text.trim();
        var blockLines = [
          '=== Rozbor výňatku (Trenér) ===',
          excerptClean ? ('Výňatek:\n' + excerptClean) : 'Výňatek: (nezadáno)',
          '',
          'Splněno kroků: ' + doneCount + ' / ' + steps.length
        ];
        if (stepLines.length) {
          blockLines.push('');
          blockLines = blockLines.concat(stepLines);
        }
        blockLines.push('=== Konec rozboru výňatku ===');
        var summaryBlock = blockLines.join('\n');

        var markerRe = /=== Rozbor výňatku \(Trenér\) ===[\s\S]*?=== Konec rozboru výňatku ===/;
        if (markerRe.test(existing)) {
          subjSt.notes[selectedId] = existing.replace(markerRe, summaryBlock);
        } else {
          subjSt.notes[selectedId] = existing.trim() ? (existing.trim() + '\n\n' + summaryBlock) : summaryBlock;
        }
        saveNow();
        toast('Shrnutí rozboru bylo uloženo do poznámek díla.');
      }
    }, 'Uložit shrnutí do poznámek díla');

    var resetBtn = h('button', {
      class: 'btn btn-quiet', id: 'cj-trener-reset-btn', type: 'button',
      onclick: function () {
        entry.text = '';
        entry.checks = {};
        entry.notes = {};
        entry.updatedAt = new Date().toISOString();
        saveNow();
        viewTrener(target, selectedId);
        toast('Rozbor výňatku pro toto dílo byl vyčištěn.');
      }
    }, 'Vymazat rozbor');

    var workPanel = h('section', { class: 'panel cj-trener-top', id: 'cj-trener-work-panel', 'aria-label': 'Výběr díla a vlastní výňatek' },
      h('div', { class: 'cj-trener-work-row' },
        h('div', { class: 'cj-field' },
          h('label', { for: 'cj-trener-work', text: 'Vyber literární dílo' }),
          workSelect
        ),
        h('div', { class: 'cj-row-actions' },
          h('a', { class: 'btn btn-quiet btn-sm', id: 'cj-trener-osnova-link', href: '#/otazka/' + selectedId, text: 'Osnova díla →' }),
          h('a', { class: 'btn btn-quiet btn-sm', id: 'cj-trener-exam-link', href: '#/zkouska/' + selectedId, text: 'Zkouška nanečisto →' })
        )
      ),
      curWork ? h('div', { class: 'cj-row-badges' },
        h('span', { class: 'tag cj-badge-lz', text: LZ_LABELS[curWork.lz] || curWork.lz }),
        h('span', { class: 'tag cj-badge-k', text: curWork.k + ' – ' + (K_LABELS[curWork.k] || '') }),
        curWork.preklad ? h('span', { class: 'tag', text: 'Překlad: ' + curWork.preklad + (curWork.rv ? ' (' + curWork.rv + ')' : '') }) : null
      ) : null,
      h('div', { class: 'cj-field' },
        h('label', { for: 'cj-trener-text', text: 'Vlastní výňatek (ukázka textu)' }),
        excerptTa
      ),
      h('div', { class: 'cj-rules-head' },
        progressPill,
        h('div', { class: 'cj-trener-actions' }, saveNotesBtn, resetBtn)
      ),
      meterBar
    );

    var stepsWrap = h('section', { class: 'cj-trener-steps', id: 'cj-trener-steps', 'aria-label': 'Kroky rozboru výňatku' });
    if (!steps.length) {
      stepsWrap.appendChild(h('article', { class: 'panel empty', id: 'cj-trener-empty' },
        h('h2', { text: 'Kroky rozboru zatím nejsou načtené' }),
        h('p', { text: 'Chybí soubor content/cj_trener.js. Text výňatku si můžeš uložit už teď.' })
      ));
    } else {
      for (var si = 0; si < steps.length; si++) {
        (function (step, idx) {
          var safeId = String(step.id || idx).replace(/[^a-zA-Z0-9_-]/g, '-');
          var isDone = Boolean(entry.checks[step.id]);
          var stepCard = h('article', {
            class: 'panel cj-trener-step' + (isDone ? ' is-done' : ''),
            id: 'cj-trener-step-' + safeId
          });
          var chk = h('input', {
            type: 'checkbox',
            id: 'cj-trener-chk-' + safeId,
            checked: isDone,
            onchange: function (ev) {
              entry.checks[step.id] = ev.target.checked;
              entry.updatedAt = new Date().toISOString();
              stepCard.classList.toggle('is-done', ev.target.checked);
              updateProgress();
              saveSoon();
            }
          });
          var noteTa = h('textarea', {
            class: 'input auto',
            id: 'cj-trener-note-' + safeId,
            rows: '2',
            value: entry.notes[step.id] || '',
            placeholder: 'Tvoje poznámka k tomuto kroku rozboru…',
            'aria-label': 'Poznámka pro krok ' + (step.kategorie || (idx + 1)),
            oninput: function (ev) {
              entry.notes[step.id] = ev.target.value;
              entry.updatedAt = new Date().toISOString();
              autosizeTa(ev.target);
              saveSoon();
            }
          });

          stepCard.appendChild(h('label', { class: 'cj-trener-step-head', for: 'cj-trener-chk-' + safeId },
            chk,
            h('span', { class: 'cj-trener-step-copy' },
              h('span', { class: 'cj-trener-step-cat', text: (idx + 1) + '. ' + (step.kategorie || '') }),
              h('span', { class: 'cj-trener-step-q' }, renderRichText(step.otazka || ''))
            )
          ));
          if (step.napoveda) stepCard.appendChild(h('p', { class: 'cj-trener-hint' }, renderRichText(step.napoveda)));
          if (step.priklad) stepCard.appendChild(h('p', { class: 'cj-trener-ex' }, h('strong', { text: 'Příklad: ' }), renderRichText(step.priklad)));
          stepCard.appendChild(noteTa);
          stepsWrap.appendChild(stepCard);
        })(steps[si], si);
      }
    }

    updateProgress();
    target.appendChild(headSection);
    target.appendChild(workPanel);
    target.appendChild(stepsWrap);
    fitAllTa(target);
  }

  /* ======================================================================
     Widget pro Zkoušku nanečisto (viewExam v src/app.js): pracovní list s výňatkem
     ====================================================================== */
  function cjRenderWorksheetExcerptBox(workId) {
    injectStyles();
    var id = Number(workId) || 1;
    var entry = ensureVynatekEntry(id);
    var steps = getTrenerSteps();

    var progressBadge = h('span', { class: 'cj-status-pill is-warn', id: 'cj-ws-progress' });
    function paintWsProgress() {
      var done = 0;
      for (var i = 0; i < steps.length; i++) {
        if (entry.checks[steps[i].id]) done++;
      }
      progressBadge.textContent = 'Splněno ' + done + ' / ' + steps.length;
      progressBadge.className = 'cj-status-pill ' + (steps.length > 0 && done === steps.length ? 'is-ok' : 'is-warn');
    }
    paintWsProgress();

    var wsTa = h('textarea', {
      class: 'input auto notes-area', id: 'cj-worksheet-text', rows: '5',
      value: entry.text,
      placeholder: 'Sem si vlož vlastní výňatek z pracovního listu nebo hlavní citace pro ústní rozbor…',
      'aria-label': 'Vlastní výňatek k pracovnímu listu',
      oninput: function (ev) {
        entry.text = ev.target.value;
        entry.updatedAt = new Date().toISOString();
        autosizeTa(ev.target);
        saveSoon();
      }
    });

    var stepsEl = null;
    if (steps.length) {
      stepsEl = h('details', { class: 'peek-panel', id: 'cj-ws-steps-panel', open: true },
        h('summary', { id: 'cj-ws-steps-summary', text: 'Osnova rozboru výňatku (checklist ke zkoušce)' }),
        h('div', { class: 'cj-ws-steps', id: 'cj-ws-steps' },
          steps.map(function (step, idx) {
            var safeId = String(step.id || idx).replace(/[^a-zA-Z0-9_-]/g, '-');
            var chk = h('input', {
              type: 'checkbox',
              id: 'cj-ws-chk-' + safeId,
              checked: Boolean(entry.checks[step.id]),
              onchange: function (ev) {
                entry.checks[step.id] = ev.target.checked;
                entry.updatedAt = new Date().toISOString();
                paintWsProgress();
                saveSoon();
              }
            });
            var savedNote = entry.notes[step.id] ? String(entry.notes[step.id]).trim() : '';
            var noteIn = h('input', {
              class: 'input',
              id: 'cj-ws-note-' + safeId,
              type: 'text',
              value: savedNote,
              placeholder: 'Krátká poznámka k bodu (uloží se do Trenéra)…',
              'aria-label': 'Poznámka: ' + (step.kategorie || ''),
              oninput: function (ev) {
                entry.notes[step.id] = ev.target.value;
                entry.updatedAt = new Date().toISOString();
                saveSoon();
              }
            });
            return h('div', { class: 'cj-ws-item' },
              h('label', { class: 'cj-ws-item-lbl', for: 'cj-ws-chk-' + safeId },
                chk,
                h('span', { class: 'cj-ws-item-txt' },
                  h('strong', { text: (idx + 1) + '. ' + (step.kategorie || '') }),
                  step.otazka ? h('span', { class: 'muted-hint' }, renderRichText(step.otazka)) : null
                )
              ),
              noteIn
            );
          })
        )
      );
    }

    var box = h('section', { class: 'panel cj-worksheet-box', id: 'cj-worksheet-excerpt-box', 'aria-label': 'Pracovní list a vlastní výňatek' },
      h('div', { class: 'panel-head' },
        h('h2', { text: 'Pracovní list – vlastní výňatek' }),
        h('div', { class: 'cj-row-badges' },
          progressBadge,
          h('a', { class: 'btn btn-quiet btn-xs', id: 'cj-ws-trener-link', href: '#/trener/' + id, text: 'Otevřít v Trenérovi →' })
        )
      ),
      h('div', { class: 'cj-field' },
        h('label', { for: 'cj-worksheet-text', text: 'Text výňatku (synchronizováno s Trenérem)' }),
        wsTa
      ),
      stepsEl
    );

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(function () { autosizeTa(wsTa); });
    }
    return box;
  }

  /* ======================================================================
     Export na window
     ====================================================================== */
  root.cjEffectiveRulesMode = cjEffectiveRulesMode;
  root.cjValidateSeznam = cjValidateSeznam;
  root.cjMyWorkIds = cjMyWorkIds;
  root.viewCetba = viewCetba;
  root.viewTrener = viewTrener;
  root.cjRenderWorksheetExcerptBox = cjRenderWorksheetExcerptBox;
  root.CjCetba = {
    effectiveRulesMode: cjEffectiveRulesMode,
    validateSeznam: cjValidateSeznam,
    myWorkIds: cjMyWorkIds,
    parseDocxForm: parseDocxForm,
    buildFormDocx: buildFormDocx,
    exportFormDocx: exportFormDocx,
    matchWorkFromText: matchWorkFromText,
    buildSampleWorks: buildSampleWorks
  };
})(typeof window !== 'undefined' ? window : globalThis);
