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

  function cleanFileNameForMatch(raw) {
    var s = String(raw == null ? '' : raw).trim();
    if (!s) return '';
    var hadExtOrUnderscore = /\.(docx?|pdf|txt|odt|rtf)$/i.test(s) || s.indexOf('_') !== -1;
    s = s.replace(/\.(docx?|pdf|txt|odt|rtf)$/i, '');
    s = s.replace(/_/g, ' ');
    if (hadExtOrUnderscore) {
      s = s.replace(/([a-záčďéěíňóřšťúůýž])([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ])/g, '$1 $2');
    }
    var prev;
    do {
      prev = s;
      s = s.replace(/^(?:[a-z]{1,4}\.?\d+[a-z]?|\d{1,2}\.?[a-z]{1,2}|20\d{2})\b[\s.\-–]+(?=\S)/i, '');
      s = s.replace(/^(?:maturitn[ií]\s+rozbor|rozbor\s+d[ií]la|rozbor\s+v[yý][nň]atku|rozbor|čten[aá][rř]sk[yý]\s+den[ií]k|pracovn[ií]\s+list|uk[aá]zka|v[yý][nň]atek)\b[\s:.\-–]+(?=\S)/i, '');
    } while (s !== prev);
    return s.replace(/\s+/g, ' ').trim();
  }

  function tokenMatchScore(t1, t2) {
    if (!t1 || !t2) return 0;
    if (t1 === t2) return 1;
    if (t1.length >= 4 && t2.length >= 4) {
      if (t1.indexOf(t2) === 0 || t2.indexOf(t1) === 0) {
        var ratio = Math.min(t1.length, t2.length) / Math.max(t1.length, t2.length);
        if (ratio >= 0.55) return 0.78 + 0.18 * ratio;
      }
      var sim = strSimilarity(t1, t2);
      if (sim >= 0.78) return sim;
    }
    return 0;
  }

  function scoreWorkMatchCandidate(works, autorRaw, nazevRaw) {
    var inTitle = normText(nazevRaw);
    var inTitleBase = normText(String(nazevRaw || '').replace(/\([^)]*\)/g, ' '));
    var inAuthKey = normAuthorKey(autorRaw);
    var inAuthTokens = inAuthKey ? inAuthKey.split(' ').filter(Boolean) : [];
    if (!inTitle && !inAuthTokens.length) return null;

    var inTokens = inTitle ? inTitle.split(' ').filter(Boolean) : [];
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

        // Token-prefix & noisy-filename token coverage (e.g. "Robin Crusoe" or "Jan Burget Robin Crusoe")
        var vtTokens = vt.split(' ').filter(Boolean);
        if (vtTokens.length >= 2 && inTokens.length >= 2) {
          var usedIn = Object.create(null);
          var tokSum = 0;
          var tokMatched = 0;
          for (var vi = 0; vi < vtTokens.length; vi++) {
            var vTok = vtTokens[vi];
            var bestPair = 0;
            var bestIdx = -1;
            for (var ii = 0; ii < inTokens.length; ii++) {
              if (usedIn[ii]) continue;
              var pScore = vTok.length === 1 ? (vTok === inTokens[ii] ? 1 : 0) : tokenMatchScore(vTok, inTokens[ii]);
              if (pScore > bestPair) {
                bestPair = pScore;
                bestIdx = ii;
              }
            }
            if (bestPair >= 0.75 && bestIdx !== -1) {
              usedIn[bestIdx] = true;
              tokSum += bestPair;
              tokMatched++;
            }
          }
          if (tokMatched === vtTokens.length || (vtTokens.length >= 3 && tokMatched / vtTokens.length >= 0.75)) {
            var avgCov = tokSum / vtTokens.length;
            var extraNoise = Math.max(0, inTokens.length - tokMatched);
            var covScore = Math.round((kind === 'sub' ? 68 : 75) + avgCov * 19 - Math.min(14, extraNoise * 2.5));
            if (covScore > titleScore) titleScore = covScore;
          }
        } else if (vtTokens.length === 1 && vtTokens[0].length >= 4 && inTokens.length >= 2) {
          var singleTok = vtTokens[0];
          if (inTokens.indexOf(singleTok) !== -1) {
            var extraSingle = inTokens.length - 1;
            if (extraSingle <= 3 && (singleTok.length >= 5 || inAuthTokens.length)) {
              var sTokScore = (kind === 'sub' ? 76 : 89) - extraSingle;
              if (sTokScore > titleScore) titleScore = sTokScore;
            }
          }
        }
      }

      if (titleScore < 58) continue;
      if (hasConflictAuthor && titleScore < 98) continue;
      if (hasConflictAuthor && titleScore >= 98 && authScore === 0) {
        continue;
      }

      var bonusAuth = 0;
      if (!inAuthTokens.length && titleScore >= 65 && wAuthTokens.length) {
        for (var ai = 0; ai < wAuthTokens.length; ai++) {
          if (wAuthTokens[ai].length >= 4 && inTokens.indexOf(wAuthTokens[ai]) !== -1) {
            bonusAuth = 18;
            break;
          }
        }
      }

      var total = titleScore + authScore + bonusAuth;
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
    return { work: bestWork, score: bestScore };
  }

  function matchWorkFromText(autorRaw, nazevRaw) {
    var works = getWorks();
    if (!works.length) return null;
    var rawA = String(autorRaw == null ? '' : autorRaw).trim();
    var rawT = String(nazevRaw == null ? '' : nazevRaw).trim();
    var cleanT = cleanFileNameForMatch(rawT);

    var candidates = [{ a: rawA, t: rawT }];
    if (cleanT && cleanT !== rawT) candidates.push({ a: rawA, t: cleanT });

    if (!rawA) {
      var splitSource = cleanT || rawT;
      var delimMatch = /^(.+?)\s*[:–—]\s*(.+)$/.exec(splitSource) || /^(.+?)\s+-\s+(.+)$/.exec(splitSource);
      if (delimMatch) {
        var left = delimMatch[1].trim();
        var right = delimMatch[2].trim();
        if (left && right) {
          candidates.push({ a: left, t: right });
          candidates.push({ a: right, t: left });
        }
      }
    }

    var winner = null;
    for (var i = 0; i < candidates.length; i++) {
      var res = scoreWorkMatchCandidate(works, candidates[i].a, candidates[i].t);
      if (res && (!winner || res.score > winner.score)) {
        winner = res;
      }
    }
    return winner ? winner.work : null;
  }

  /* ======================================================================
     Správa stavu store.cj
     ====================================================================== */
  function normalizeQuizDifficulty(val) {
    return val === 'normal' || val === 'hard' ? val : 'easy';
  }

  function sanitizeCustomRozborRecord(rec) {
    if (!rec || typeof rec !== 'object') return null;
    return {
      parsed: rec.parsed && typeof rec.parsed === 'object' ? rec.parsed : null,
      corrected: rec.corrected && typeof rec.corrected === 'object' ? rec.corrected : null,
      useCanonicalCorrections: rec.useCanonicalCorrections !== false,
      warnings: Array.isArray(rec.warnings) ? rec.warnings.slice() : [],
      updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt : '',
      fileName: typeof rec.fileName === 'string' ? rec.fileName : ''
    };
  }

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
      quizDifficulty: 'easy',
      seznam: seznam,
      vynatky: {},
      customRozbory: {}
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
    base.quizDifficulty = normalizeQuizDifficulty(src.quizDifficulty);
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
    if (src.customRozbory && typeof src.customRozbory === 'object') {
      var crKeys = Object.keys(src.customRozbory);
      for (var ci = 0; ci < crKeys.length; ci++) {
        var san = sanitizeCustomRozborRecord(src.customRozbory[crKeys[ci]]);
        if (san) base.customRozbory[String(crKeys[ci])] = san;
      }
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
    cj.quizDifficulty = normalizeQuizDifficulty(cj.quizDifficulty);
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
    if (!cj.customRozbory || typeof cj.customRozbory !== 'object') cj.customRozbory = {};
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
     Maturitní rozbor I.–III. část: kanonická data, .docx parser, kontrola chyb, kvíz
     ====================================================================== */
  var FALLBACK_ROZBOR_14 = {
    id: 14,
    autor: 'Defoe, Daniel',
    nazev: 'Robinson Crusoe',
    k: 'A',
    lz: 'PR',
    vynatek: [
      'Vtom ale na pláž vyběhly dvě velké kočkovité šelmy. Pravděpodobně to byli samec a samice, protože nejevili zájem o své okolí. Černoši se rozutekli, jenom muž s kopím zůstal na místě. Bestie se proháněly příbojem, a než jsem se nadál, jedna z nich zamířila k člunu.',
      'Ze vzdálenosti deseti stop jsem jí vpálil kuli do hlavy. Zavřeštěla, převalila se ve zpěněné vodě a zamířila na souš. Na čáře příboje se však zhroutila. Černoši na břehu asi nikdy neslyšeli výstřel z pušky. Hrůzou padli k zemi jako zabití a teprve po hodné chvíli se bázlivě zvedli. Ukázal jsem jim na šelmu, aby ji vevlekli z vody.',
      'Byl to obrovský leopard s nádherně skvrnitou kůží. Černoši nechápali, co zvíře zabilo, a udiveně rozkládali rukama. Posunky jsem jim naznačil, aby si šelmu vzali. Pochopili to tak, že jejich je maso a moje kůže. Když zvíře obratně stáhli (jeden či dva měli nože), poponesli zkrvavenou kůži ke člunu a uctivě odstoupili.'
    ].join('\n\n'),
    cast1: {
      zasazeni: 'Úvodní část románu po útěku z maurského otroctví v Salé; Robinson se plaví se společníkem Xurym v malém člunu podél afrického pobřeží a narazí na divokého leoparda.',
      tema: 'Odhodlání přežít v neznámé divočině, lidská vynalézavost, odvaha, střet civilizace s přírodou a budování samostatnosti i víry.',
      motivy: ['přežití', 'pobřeží a moře', 'šelma (leopard)', 'střelná zbraň', 'strach domorodců', 'samota a víra'],
      casoprostor: '17. století (kolem roku 1659), africké pobřeží na počátku plavby (hlavní děj pak na pustém ostrově v Karibiku po dobu 28 let)',
      kompozice: 'Chronologická kompozice psaná jako retrospektivní autobiografická vzpomínka a deníkové záznamy (3 části: mládí a otroctví, ostrov, návrat).',
      druh: 'epika',
      forma: 'próza',
      zanr: 'dobrodružný román (robinsonáda)'
    },
    cast2: {
      vypravec: 'Robinson Crusoe – přímý vypravěč v ich-formě (1. osoba), který zpětně vypráví vlastní prožitky.',
      vypraveciForma: 'ich-forma',
      postavy: [
        { jmeno: 'Robinson Crusoe', popis: 'hlavní hrdina a vypravěč; podnikavý, racionální a houževnatý Angličan usilující o přežití' },
        { jmeno: 'Pátek', popis: 'domorodec zachráněný před kanibaly, Robinsonův věrný přítel na ostrově' },
        { jmeno: 'Xury', popis: 'mladý maurský chlapec, který s Robinsonem uprchl z otroctví u afrického pobřeží' },
        { jmeno: 'Domorodci na pobřeží', popis: 'udivení svědci výstřelu z pušky, kteří si odnesou maso zabitého leoparda a Robinsonovi předají kůži' }
      ],
      vypraveciZpusoby: 'Ich-forma (vyprávění v 1. osobě jednotného čísla) kombinující vyprávěcí, popisný a úvahový postup.',
      typyPromluv: 'Převážně pásmo vypravěče (vzpomínka a vnitřní monolog), v úryvku posunková komunikace, v dalších kapitolách i přímá řeč.',
      versovaVystavba: 'Není (psáno prózou)'
    },
    cast3: {
      jazyk: [
        'Spisovná čeština s jemně archaickými a dobovými výrazy (knižní tvary „kuli“, „vevlekli“, „puška“).',
        'Dynamické akční věty střídané věcnými popisnými souvětími.',
        'Realistická, přesná slovní zásoba (námořnické, lovecké a praktické výrazy).'
      ],
      tropyFigury: [
        'Onomatopoie (zvukomalba): „zavřeštěla“ – zvukové přiblížení křiku šelmy.',
        'Přirovnání: „padli k zemi jako zabití“ – vystižení ohromení a strachu domorodců.',
        'Epiteton: „zpěněné vodě“, „skvrnitou kůží“, „zkrvavenou kůži“.'
      ],
      kontext: {
        stoleti: '18. století (1719)',
        smer: 'anglické osvícenství a počátky realistického románu',
        autorInfo: 'Daniel Defoe (1660–1731) byl anglický spisovatel, novinář, publicista a obchodník. Dílo vzniklo na přechodu od Stuartovců (Vilém III., Anna Stuartovna) k Hannoverské dynastii (v době vydání r. 1719 vládl král Jiří I.).',
        dalsiDila: ['Deník morového roku', 'Moll Flandersová', 'Plukovník Jack', 'Roxana'],
        soucasnici: ['Jonathan Swift', 'Alexander Pope', 'John Locke', 'Henry Fielding']
      }
    }
  };

  function cloneData(obj) {
    if (obj == null) return obj;
    try { return JSON.parse(JSON.stringify(obj)); } catch (e) { return obj; }
  }

  function findQuestionById(id) {
    var list = Array.isArray(root.CJ_QUESTIONS) ? root.CJ_QUESTIONS : [];
    var n = Number(id);
    for (var i = 0; i < list.length; i++) {
      if (list[i] && Number(list[i].id) === n) return list[i];
    }
    return null;
  }

  function stripRichBackticks(s) {
    return String(s == null ? '' : s).replace(/`/g, '').replace(/\s+/g, ' ').trim();
  }

  function stripLeadInPrefix(s) {
    var clean = stripRichBackticks(s);
    var idx = clean.indexOf(': ');
    if (idx > 0 && idx <= 52) return clean.slice(idx + 2).trim();
    return clean;
  }

  function extractBacktickTokens(s) {
    var out = [];
    var str = String(s == null ? '' : s);
    var re = /`([^`]+)`/g;
    var m;
    while ((m = re.exec(str)) !== null) {
      var val = m[1].trim();
      if (val && out.indexOf(val) === -1) out.push(val);
    }
    return out;
  }

  function canonicalDruhFromWork(w, rawText) {
    var t = normText(rawText);
    if (t.indexOf('lyrickoep') !== -1 || t.indexOf('lyricko ep') !== -1) return 'lyricko-epika';
    if (t.indexOf('drama') !== -1) return 'drama';
    if (t.indexOf('lyrik') !== -1) return 'lyrika';
    if (t.indexOf('epik') !== -1) return 'epika';
    if (w && w.lz === 'PO') return 'lyrika';
    if (w && w.lz === 'DR') return 'drama';
    return 'epika';
  }

  function canonicalFormaFromWork(w, druh, rawText) {
    var t = normText(rawText);
    if (t.indexOf('poezi') !== -1 || t.indexOf('vers') !== -1) return 'poezie';
    if (t.indexOf('proz') !== -1) return 'próza';
    if (druh === 'lyrika' || druh === 'lyricko-epika' || (w && w.lz === 'PO')) return 'poezie';
    if (druh === 'drama' || (w && w.lz === 'DR')) return 'drama';
    return 'próza';
  }

  function inferVypraveciForma(text, druh) {
    var t = normText(text);
    var hasIch = /\bich\b|ich-form|ich form|1\.\s*osob|prvni\s+osob/.test(t);
    var hasEr = /\ber\b|er-form|er form|3\.\s*osob|treti\s+osob|vsevedouc|personaln/.test(t);
    if (hasIch && hasEr) return 'kombinovaná (ich-forma i er-forma)';
    if (hasIch) return 'ich-forma';
    if (hasEr) return 'er-forma';
    if (druh === 'drama' || t.indexOf('dialog') !== -1 && t.indexOf('bez vypravec') !== -1) return 'dialog postav (drama)';
    if (druh === 'lyrika' || t.indexOf('lyricky subjekt') !== -1) return 'lyrický subjekt';
    return druh === 'drama' ? 'dialog postav (drama)' : druh === 'lyrika' ? 'lyrický subjekt' : 'er-forma';
  }

  function normalizeCanonicalRozbor(raw, id) {
    var w = findWorkById(id) || {};
    var src = raw && typeof raw === 'object' ? raw : {};
    var c1 = src.cast1 && typeof src.cast1 === 'object' ? src.cast1 : {};
    var c2 = src.cast2 && typeof src.cast2 === 'object' ? src.cast2 : {};
    var c3 = src.cast3 && typeof src.cast3 === 'object' ? src.cast3 : {};
    var ctx = c3.kontext && typeof c3.kontext === 'object' ? c3.kontext : {};

    var druh = canonicalDruhFromWork(w, c1.druh);
    var forma = canonicalFormaFromWork(w, druh, c1.forma);
    var motivy = Array.isArray(c1.motivy) ? c1.motivy.map(function (m) { return String(m || '').trim(); }).filter(Boolean) : [];
    var postavy = Array.isArray(c2.postavy) ? c2.postavy.map(function (p) {
      if (typeof p === 'string') return { jmeno: p.trim(), popis: '' };
      return { jmeno: String(p && p.jmeno || '').trim(), popis: String(p && p.popis || '').trim() };
    }).filter(function (p) { return p.jmeno; }) : [];
    var jazyk = Array.isArray(c3.jazyk) ? c3.jazyk.map(function (x) { return String(x || '').trim(); }).filter(Boolean) : [];
    var tropy = Array.isArray(c3.tropyFigury) ? c3.tropyFigury.map(function (x) { return String(x || '').trim(); }).filter(Boolean) : [];
    var dalsi = Array.isArray(ctx.dalsiDila) ? ctx.dalsiDila.map(function (x) { return String(x || '').trim(); }).filter(Boolean) : [];
    var souc = Array.isArray(ctx.soucasnici) ? ctx.soucasnici.map(function (x) { return String(x || '').trim(); }).filter(Boolean) : [];

    var vypForma = String(c2.vypraveciForma || '').trim() || inferVypraveciForma(c2.vypravec || c2.vypraveciZpusoby || '', druh);

    return {
      id: Number(id),
      autor: String(src.autor || w.autor || '').trim(),
      nazev: String(src.nazev || w.nazev || '').trim(),
      k: String(src.k || w.k || '').trim(),
      lz: String(src.lz || w.lz || '').trim(),
      vynatek: String(src.vynatek || '').trim(),
      cast1: {
        zasazeni: String(c1.zasazeni || '').trim(),
        tema: String(c1.tema || '').trim(),
        motivy: motivy,
        casoprostor: String(c1.casoprostor || '').trim(),
        kompozice: String(c1.kompozice || '').trim(),
        druh: druh,
        forma: forma,
        zanr: String(c1.zanr || '').trim()
      },
      cast2: {
        vypravec: String(c2.vypravec || '').trim(),
        vypraveciForma: vypForma,
        postavy: postavy,
        vypraveciZpusoby: String(c2.vypraveciZpusoby || '').trim(),
        typyPromluv: String(c2.typyPromluv || '').trim(),
        versovaVystavba: String(c2.versovaVystavba || '').trim() || (forma === 'próza' ? 'Není (psáno prózou)' : '')
      },
      cast3: {
        jazyk: jazyk,
        tropyFigury: tropy,
        kontext: {
          stoleti: String(ctx.stoleti || '').trim(),
          smer: String(ctx.smer || '').trim(),
          autorInfo: String(ctx.autorInfo || '').trim(),
          dalsiDila: dalsi,
          soucasnici: souc
        }
      }
    };
  }

  function synthesizeCanonicalFromQuestion(workId) {
    var id = Number(workId);
    var w = findWorkById(id);
    var q = findQuestionById(id);
    if (!w && !q) return null;
    if (!w && q && q.dilo) w = q.dilo;
    w = w || { id: id, autor: '', nazev: '', k: '', lz: 'PR' };

    var bloky = q && Array.isArray(q.bloky) ? q.bloky : [];
    var b0 = bloky[0] && Array.isArray(bloky[0].body) ? bloky[0].body : [];
    var b1 = bloky[1] && Array.isArray(bloky[1].body) ? bloky[1].body : [];
    var b2 = bloky[2] && Array.isArray(bloky[2].body) ? bloky[2].body : [];
    var b3 = bloky[3] && Array.isArray(bloky[3].body) ? bloky[3].body : [];
    var b4 = bloky[4] && Array.isArray(bloky[4].body) ? bloky[4].body : [];
    var b5 = bloky[5] && Array.isArray(bloky[5].body) ? bloky[5].body : [];

    var b2Joined = b2.map(stripRichBackticks).join(' ');
    var druh = canonicalDruhFromWork(w, b2[0] || b2Joined);
    var forma = canonicalFormaFromWork(w, druh, b2[0] || b2Joined);
    var zanr = b2[1] ? stripLeadInPrefix(b2[1]) : (w.lz === 'DR' ? 'drama' : w.lz === 'PO' ? 'lyrická báseň' : 'román / próza');

    var postavy = [];
    var vypravecLine = '';
    for (var i = 0; i < b4.length; i++) {
      var rawLine = stripRichBackticks(b4[i]);
      var cIdx = rawLine.indexOf(': ');
      var head = cIdx > 0 ? rawLine.slice(0, cIdx).trim() : '';
      var tail = cIdx > 0 ? rawLine.slice(cIdx + 2).trim() : rawLine;
      if (/vyprav[eě][cč]|lyrick[yý]\s+subjekt/i.test(head) || i === b4.length - 1 && /er-form|ich-form|vyprav[eě][cč]|lyrick[yý]\s+subjekt/i.test(rawLine)) {
        vypravecLine = tail;
      } else if (head) {
        postavy.push({ jmeno: head, popis: tail });
      }
    }
    if (!vypravecLine && b4.length) vypravecLine = stripLeadInPrefix(b4[b4.length - 1]);

    var dalsiDila = [];
    var soucasnici = [];
    for (var j = 0; j < b0.length; j++) {
      if (/dal[sš][ií]|kl[ií][cč]ov/i.test(b0[j])) dalsiDila = extractBacktickTokens(b0[j]);
    }
    for (var k = 0; k < b1.length; k++) {
      if (/sou[cč]asn|soudob|n[aá]sledovn/i.test(b1[k])) soucasnici = extractBacktickTokens(b1[k]);
    }

    var smer = b1[0] ? stripLeadInPrefix(b1[0]) : '';
    var stoletiMatch = (b0.join(' ') + ' ' + b1.join(' ')).match(/\b(\d{1,2}\.\s*stolet[ií](?:\s*\(\d{4}\))?|\d{4})\b/i);
    var stoleti = stoletiMatch ? stoletiMatch[1] : (K_LABELS[w.k] || '');

    var tema = b5[0] ? stripLeadInPrefix(b5[0]) : '';
    var motivy = extractBacktickTokens(b5[0] || '');
    var kompozice = b5[1] ? stripLeadInPrefix(b5[1]) : '';
    var jazyk = b5.slice(2).map(stripLeadInPrefix).filter(Boolean);
    var zasazeni = b3[0] ? stripLeadInPrefix(b3[0]) : '';
    var vynatek = b3.slice(0, 2).map(stripLeadInPrefix).join(' ');

    return normalizeCanonicalRozbor({
      id: id,
      autor: w.autor,
      nazev: w.nazev,
      k: w.k,
      lz: w.lz,
      vynatek: vynatek,
      cast1: {
        zasazeni: zasazeni,
        tema: tema,
        motivy: motivy,
        casoprostor: '',
        kompozice: kompozice,
        druh: druh,
        forma: forma,
        zanr: zanr
      },
      cast2: {
        vypravec: vypravecLine,
        vypraveciForma: inferVypraveciForma(vypravecLine, druh),
        postavy: postavy,
        vypraveciZpusoby: vypravecLine,
        typyPromluv: druh === 'drama' ? 'Dialog a monolog postav, scénické poznámky' : 'Pásmo vypravěče a přímá řeč postav',
        versovaVystavba: forma === 'poezie' ? 'Vázaný / volný verš (viz osnova díla)' : 'Není (psáno prózou)'
      },
      cast3: {
        jazyk: jazyk.length ? jazyk : ['Spisovná vrstva podle dobového stylu autora'],
        tropyFigury: [],
        kontext: {
          stoleti: stoleti,
          smer: smer,
          autorInfo: b0[0] ? stripLeadInPrefix(b0[0]) : '',
          dalsiDila: dalsiDila,
          soucasnici: soucasnici
        }
      }
    }, id);
  }

  function getCanonicalRozbor(workId) {
    var id = Number(workId);
    if (!isFinite(id) || id <= 0) return null;
    var map = root.CJ_ROZBORY && typeof root.CJ_ROZBORY === 'object' ? root.CJ_ROZBORY : null;
    if (map && map[id]) return normalizeCanonicalRozbor(map[id], id);
    if (id === 14) return normalizeCanonicalRozbor(FALLBACK_ROZBOR_14, 14);
    return synthesizeCanonicalFromQuestion(id);
  }

  function mergeParsedWithCanonical(parsed, canonical, preferCanonicalCorrections, warnings) {
    var base = cloneData(canonical) || normalizeCanonicalRozbor({}, parsed && parsed.workId || 1);
    if (!parsed || typeof parsed !== 'object') return base;
    var p1 = parsed.cast1 || {};
    var p2 = parsed.cast2 || {};
    var p3 = parsed.cast3 || {};
    var pk = p3.kontext || {};

    var warnIds = Object.create(null);
    if (Array.isArray(warnings)) {
      for (var wi = 0; wi < warnings.length; wi++) {
        if (warnings[wi] && warnings[wi].id) warnIds[warnings[wi].id] = true;
      }
    }

    var out = cloneData(base);
    if (parsed.vynatek && String(parsed.vynatek).trim()) out.vynatek = String(parsed.vynatek).trim();

    if (p1.zasazeni) out.cast1.zasazeni = p1.zasazeni;
    if (p1.tema) out.cast1.tema = p1.tema;
    if (Array.isArray(p1.motivy) && p1.motivy.length) out.cast1.motivy = p1.motivy.slice();
    if (p1.casoprostor) out.cast1.casoprostor = p1.casoprostor;
    if (p1.kompozice) out.cast1.kompozice = p1.kompozice;

    if (!preferCanonicalCorrections) {
      if (p1.druh) out.cast1.druh = p1.druh;
      if (p1.zanr) out.cast1.zanr = p1.zanr;
      if (p2.vypravec) out.cast2.vypravec = p2.vypravec;
      if (Array.isArray(p2.postavy) && p2.postavy.length) {
        out.cast2.postavy = p2.postavy.map(function (p) {
          return typeof p === 'string' ? { jmeno: p, popis: '' } : { jmeno: p.jmeno || '', popis: p.popis || '' };
        });
      }
      if (p2.vypraveciZpusoby) out.cast2.vypraveciZpusoby = p2.vypraveciZpusoby;
      if (p2.typyPromluv) out.cast2.typyPromluv = p2.typyPromluv;
      if (p2.versovaVystavba && !/^[-–—.\s]+$/.test(p2.versovaVystavba)) out.cast2.versovaVystavba = p2.versovaVystavba;
      if (Array.isArray(p3.jazyk) && p3.jazyk.length) out.cast3.jazyk = p3.jazyk.slice();
      if (Array.isArray(p3.tropyFigury) && p3.tropyFigury.length) out.cast3.tropyFigury = p3.tropyFigury.slice();
      if (pk.smer) out.cast3.kontext.smer = pk.smer;
      if (pk.stoleti) out.cast3.kontext.stoleti = pk.stoleti;
      if (Array.isArray(pk.dalsiDila) && pk.dalsiDila.length) out.cast3.kontext.dalsiDila = pk.dalsiDila.slice();
      if (Array.isArray(pk.soucasnici) && pk.soucasnici.length) out.cast3.kontext.soucasnici = pk.soucasnici.slice();
      if (pk.autorInfo) out.cast3.kontext.autorInfo = pk.autorInfo;
    } else {
      if (p1.druh && !warnIds['druh-vs-zanr'] && !warnIds['druh-forma'] && !warnIds['druh-neshoda']) {
        out.cast1.druh = p1.druh;
      }
      if (p1.zanr && !warnIds['zanr-pravopis'] && !warnIds['zanr-neshoda']) {
        out.cast1.zanr = p1.zanr;
      }
      if (p2.vypravec && !warnIds['vypravec-forma'] && !warnIds['vypravec-jmeno']) {
        out.cast2.vypravec = p2.vypravec;
      }
      if (Array.isArray(p2.postavy) && p2.postavy.length && !warnIds['postavy-jmeno'] && !warnIds['vypravec-jmeno']) {
        out.cast2.postavy = p2.postavy.map(function (p) {
          return typeof p === 'string' ? { jmeno: p, popis: '' } : { jmeno: p.jmeno || '', popis: p.popis || '' };
        });
      }
      if (p2.vypraveciZpusoby && !warnIds['vypravec-forma'] && !warnIds['vypravec-jmeno']) {
        out.cast2.vypraveciZpusoby = p2.vypraveciZpusoby;
      }
      if (p2.typyPromluv && !warnIds['vypravec-jmeno']) {
        out.cast2.typyPromluv = p2.typyPromluv;
      }
      if (p2.versovaVystavba && !/^[-–—.\s]+$/.test(p2.versovaVystavba) && !warnIds['versova-vystavba']) {
        out.cast2.versovaVystavba = p2.versovaVystavba;
      }
      if (Array.isArray(p3.jazyk) && p3.jazyk.length) out.cast3.jazyk = p3.jazyk.slice();
      if (Array.isArray(p3.tropyFigury) && p3.tropyFigury.length) out.cast3.tropyFigury = p3.tropyFigury.slice();
      if (pk.smer && !warnIds['kontext-smer']) out.cast3.kontext.smer = pk.smer;
      if (pk.stoleti) out.cast3.kontext.stoleti = pk.stoleti;
      if (Array.isArray(pk.dalsiDila) && pk.dalsiDila.length) out.cast3.kontext.dalsiDila = pk.dalsiDila.slice();
      if (Array.isArray(pk.soucasnici) && pk.soucasnici.length) out.cast3.kontext.soucasnici = pk.soucasnici.slice();
      if (pk.autorInfo && !warnIds['kontext-historie'] && !warnIds['kontext-smer']) {
        out.cast3.kontext.autorInfo = pk.autorInfo;
      }
    }
    return out;
  }

  function cjGetRozbor(workId) {
    var id = Number(workId);
    var cj = ensureCjState();
    var canonical = getCanonicalRozbor(id);
    var rec = cj.customRozbory && cj.customRozbory[String(id)] ? cj.customRozbory[String(id)] : null;
    var hasCustom = Boolean(rec && (rec.parsed || rec.corrected));
    var warnings = rec && Array.isArray(rec.warnings) ? rec.warnings.slice() : [];
    var effective = canonical ? cloneData(canonical) : null;

    if (hasCustom) {
      if (rec.useCanonicalCorrections !== false) {
        effective = rec.corrected
          ? normalizeCanonicalRozbor(rec.corrected, id)
          : mergeParsedWithCanonical(rec.parsed, canonical, true, warnings);
      } else {
        effective = mergeParsedWithCanonical(rec.parsed, canonical, false, warnings);
      }
    }

    var vynEntry = cj.vynatky && cj.vynatky[String(id)] ? cj.vynatky[String(id)] : null;
    var userText = vynEntry && typeof vynEntry.text === 'string' ? vynEntry.text : '';
    var seedText = (effective && effective.vynatek) || (canonical && canonical.vynatek) || '';
    var vynatekText = userText.trim() ? userText : seedText;

    return {
      canonical: canonical,
      custom: rec,
      effective: effective,
      hasCustom: hasCustom,
      warnings: warnings,
      vynatekText: vynatekText
    };
  }

  /* ---------- Parser Word rozboru (.docx) ---------- */
  function readStyleNumberingMap(stylesXmlDoc) {
    var map = Object.create(null);
    if (!stylesXmlDoc) return map;
    var styleNodes = xmlByTag(stylesXmlDoc, 'style');
    var parents = Object.create(null);
    var ownNum = Object.create(null);
    for (var i = 0; i < styleNodes.length; i++) {
      var st = styleNodes[i];
      var sid = st.getAttribute('w:styleId') || st.getAttribute('styleId') || '';
      if (!sid) continue;
      var basedOn = xmlDirectChildren(st, 'basedOn')[0];
      if (basedOn) {
        var pid = basedOn.getAttribute('w:val') || basedOn.getAttribute('val') || '';
        if (pid) parents[sid] = pid;
      }
      var pPr = xmlDirectChildren(st, 'pPr')[0];
      if (pPr) {
        var numPr = xmlDirectChildren(pPr, 'numPr')[0];
        if (numPr) {
          var numIdEl = xmlDirectChildren(numPr, 'numId')[0];
          var nVal = numIdEl ? (numIdEl.getAttribute('w:val') || numIdEl.getAttribute('val') || '') : '';
          if (nVal) ownNum[sid] = nVal;
        }
      }
    }
    var allIds = Object.keys(parents).concat(Object.keys(ownNum));
    for (var j = 0; j < allIds.length; j++) {
      var cur = allIds[j];
      var seen = Object.create(null);
      var walkId = cur;
      while (walkId && !seen[walkId]) {
        seen[walkId] = true;
        if (ownNum[walkId]) {
          map[cur] = ownNum[walkId];
          break;
        }
        walkId = parents[walkId];
      }
    }
    return map;
  }

  function extractRozborParagraphLines(pNode, styleNumMap) {
    if (!pNode) return [];
    var pPr = xmlDirectChildren(pNode, 'pPr')[0];
    var styleId = '';
    var numId = '';
    if (pPr) {
      var pStyle = xmlDirectChildren(pPr, 'pStyle')[0];
      if (pStyle) styleId = pStyle.getAttribute('w:val') || pStyle.getAttribute('val') || '';
      var numPr = xmlDirectChildren(pPr, 'numPr')[0];
      if (numPr) {
        var numIdEl = xmlDirectChildren(numPr, 'numId')[0];
        if (numIdEl) numId = numIdEl.getAttribute('w:val') || numIdEl.getAttribute('val') || '';
      }
    }
    if (!numId && styleId && styleNumMap && styleNumMap[styleId]) {
      numId = styleNumMap[styleId];
    }
    var hasActiveListNum = Boolean(numId && numId !== '0');
    var isHeadingStyle = /nadpis|heading|title/i.test(styleId);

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
          parts.push('\n');
          return;
        }
      }
      if (n.childNodes) {
        for (var i = 0; i < n.childNodes.length; i++) walk(n.childNodes[i]);
      }
    }
    walk(pNode);

    var rawStr = parts.join('');
    var subLines = rawStr.split('\n');
    var out = [];
    for (var s = 0; s < subLines.length; s++) {
      var cleaned = subLines[s].replace(/[ \t\u00A0]+/g, ' ').trim();
      out.push({
        text: cleaned,
        style: styleId,
        numId: numId,
        hasActiveListNum: hasActiveListNum,
        isHeadingStyle: isHeadingStyle
      });
    }
    return out;
  }

  function stripBulletPrefix(line) {
    return String(line == null ? '' : line).replace(/^[-–—•*◦▪]+\s*/, '').trim();
  }

  function splitCommaListClean(str) {
    var parts = String(str == null ? '' : str).split(/[,;•\n]+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var item = parts[i].replace(/^a\s+/i, '').trim();
      if (item && out.indexOf(item) === -1) out.push(item);
    }
    return out;
  }

  function looksLikePersonList(str) {
    var parts = String(str == null ? '' : str).split(/[,;]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (parts.length < 2) return false;
    var personHits = 0;
    for (var i = 0; i < parts.length; i++) {
      if (/^[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][a-záčďéěíňóřšťúůýž.-]+(?:\s+(?:de|von|van|z|ze|a)?\s*[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][a-záčďéěíňóřšťúůýž.-]+){1,3}$/.test(parts[i])) {
        personHits++;
      }
    }
    return parts.length <= 3 ? personHits === parts.length : personHits >= Math.ceil(parts.length * 0.8);
  }

  function parseKontextLines(rawLines) {
    var ctx = {
      smer: '',
      stoleti: '',
      dalsiDila: [],
      soucasnici: [],
      autorInfo: '',
      rawLines: []
    };
    var infoParts = [];
    var movementRe = /klasicism|osvicen|romantism|preromant|realis|naturalis|symbolis|dekadenc|impresion|expresion|kubis|futurism|poetism|surreal|existencial|absurd|dystop|humanism|renesanc|barok|antik|stredovek|narodni obroz|majovc|ruchovc|lumirovc|buric|moderna|avantgard|ztracen|beat|postmodern|magick|sci-fi|fantasy|samizdat|exil/;

    for (var i = 0; i < rawLines.length; i++) {
      var clean = stripBulletPrefix(rawLines[i]);
      if (!clean) continue;
      ctx.rawLines.push(clean);

      var colonIdx = clean.indexOf(':');
      if (colonIdx > 0 && colonIdx <= 35) {
        var kLbl = normText(clean.slice(0, colonIdx));
        var kVal = clean.slice(colonIdx + 1).trim();
        if (/^(literarni )?smer|^proud|^obdobi/.test(kLbl) && kVal) {
          ctx.smer = ctx.smer ? (ctx.smer + '; ' + kVal) : kVal;
          continue;
        }
        if (/^stoleti|^doba|^rok/.test(kLbl) && kVal) {
          ctx.stoleti = ctx.stoleti ? (ctx.stoleti + '; ' + kVal) : kVal;
          continue;
        }
        if (/^dalsi dila|^tvorba|^dila/.test(kLbl) && kVal) {
          ctx.dalsiDila = ctx.dalsiDila.concat(splitCommaListClean(kVal));
          continue;
        }
        if (/^soucasnici|^soudobi|^autori/.test(kLbl) && kVal) {
          ctx.soucasnici = ctx.soucasnici.concat(splitCommaListClean(kVal));
          continue;
        }
      }

      var normLine = normText(clean);
      if (!ctx.stoleti && (/\b\d{1,2}\.\s*stol/i.test(clean) || /\b1[0-9]{3}\b/.test(clean)) && clean.length <= 75) {
        ctx.stoleti = clean;
      } else if (movementRe.test(normLine) && clean.length <= 90) {
        ctx.smer = ctx.smer ? (ctx.smer + '; ' + clean) : clean;
      } else if (looksLikePersonList(clean) && !ctx.soucasnici.length) {
        ctx.soucasnici = splitCommaListClean(clean);
      } else if (!ctx.dalsiDila.length && clean.indexOf(',') !== -1 && clean.length <= 120 && !/[.!?]$/.test(clean) && !/král|kral|panov|obdob|stuart|prezident|spisovatel|narodil|zemrel|adaptac/i.test(normLine)) {
        ctx.dalsiDila = splitCommaListClean(clean);
      } else {
        infoParts.push(clean);
      }
    }
    ctx.autorInfo = infoParts.join('; ');
    return ctx;
  }

  async function cjParseRozborDocx(arrayBuffer, fileName) {
    if (!root.JSZip) throw new Error('Knihovna JSZip není načtena.');
    var zip = await root.JSZip.loadAsync(arrayBuffer);
    var docFile = zip.file('word/document.xml');
    if (!docFile) throw new Error('Soubor neobsahuje platný dokument Word (chybí word/document.xml).');

    var parser = new DOMParser();
    var xmlText = await docFile.async('string');
    var xmlDoc = parser.parseFromString(xmlText, 'application/xml');
    if (xmlDoc.getElementsByTagName('parsererror').length) {
      throw new Error('Dokument word/document.xml je poškozený a nelze jej přečíst.');
    }

    var styleNumMap = null;
    var stylesFile = zip.file('word/styles.xml');
    if (stylesFile) {
      try {
        var stylesXml = parser.parseFromString(await stylesFile.async('string'), 'application/xml');
        styleNumMap = readStyleNumberingMap(stylesXml);
      } catch (e) { styleNumMap = null; }
    }

    var body = xmlByTag(xmlDoc, 'body')[0] || xmlDoc.documentElement;
    var paraItems = [];
    if (body && body.childNodes) {
      for (var bi = 0; bi < body.childNodes.length; bi++) {
        var ch = body.childNodes[bi];
        if (ch.nodeType !== 1) continue;
        var ln = ch.localName || (ch.tagName ? ch.tagName.replace(/^.*:/, '') : '');
        if (ln === 'p') {
          paraItems = paraItems.concat(extractRozborParagraphLines(ch, styleNumMap));
        } else if (ln === 'tbl') {
          var trs = xmlDirectChildren(ch, 'tr');
          if (!trs.length) trs = xmlByTag(ch, 'tr');
          for (var ri = 0; ri < trs.length; ri++) {
            var tcs = xmlDirectChildren(trs[ri], 'tc');
            if (!tcs.length) tcs = xmlByTag(trs[ri], 'tc');
            if (tcs.length === 2) {
              var c0 = extractCellText(tcs[0]);
              var c1 = extractCellText(tcs[1]);
              if (c0 && c1) {
                var joined = c0.replace(/:\s*$/, '') + ': ' + c1;
                paraItems.push({ text: joined, style: '', numId: '', hasActiveListNum: false, isHeadingStyle: false });
                continue;
              }
            }
            for (var ci = 0; ci < tcs.length; ci++) {
              var tcParas = xmlByTag(tcs[ci], 'p');
              for (var pi = 0; pi < tcParas.length; pi++) {
                paraItems = paraItems.concat(extractRozborParagraphLines(tcParas[pi], styleNumMap));
              }
            }
          }
        }
      }
    }

    var nonEmptyLines = [];
    for (var li = 0; li < paraItems.length; li++) {
      if (paraItems[li].text) nonEmptyLines.push(paraItems[li]);
    }

    var titleLine = '';
    var matchedWork = null;
    var explicitAutor = '';
    var explicitTitle = '';
    var startExcerptIdx = 0;

    function isSectionOrFieldLine(txt) {
      var n = normText(txt);
      return /^(?:(?:i{1,3}|[123])\s*)?cast\b/.test(n) ||
        /^(?:zasazeni|tema|hlavni tema|motiv|casoprostor|kompozic|lit(?:er(?:ar|ar)?ni)?\s*(?:druh|zanr)|vypravec|postav|jazykov|tropy|literarnehistorick)/i.test(n);
    }

    for (var hi = 0; hi < Math.min(4, nonEmptyLines.length); hi++) {
      var item = nonEmptyLines[hi];
      var txt = item.text;
      if (isSectionOrFieldLine(txt)) break;
      var am = /^\s*autor\s*[:：]\s*(.+)$/i.exec(txt);
      if (am) { explicitAutor = am[1].trim(); startExcerptIdx = hi + 1; continue; }
      var tm = /^\s*(?:n[aá]zev(?:\s+d[ií]la)?|d[ií]lo|kniha)\s*[:：]\s*(.+)$/i.exec(txt);
      if (tm) { explicitTitle = tm[1].trim(); startExcerptIdx = hi + 1; continue; }

      var tryMatch = matchWorkFromText('', txt);
      if (tryMatch) {
        matchedWork = tryMatch;
        titleLine = txt;
        startExcerptIdx = hi + 1;
        break;
      }
      if (hi === 0 && (item.isHeadingStyle || (txt.length <= 105 && !/[.!?]\s+[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]/.test(txt)))) {
        titleLine = txt;
        startExcerptIdx = 1;
      }
    }

    if (!matchedWork && (explicitAutor || explicitTitle)) {
      matchedWork = matchWorkFromText(explicitAutor, explicitTitle);
      if (!titleLine) titleLine = (explicitAutor ? explicitAutor + ': ' : '') + explicitTitle;
    }
    if (!matchedWork && fileName) {
      matchedWork = matchWorkFromText('', fileName);
    }

    var cast1 = {
      zasazeni: '',
      tema: '',
      motivy: [],
      casoprostor: '',
      kompozice: '',
      druh: '',
      forma: '',
      zanr: ''
    };
    var cast2 = {
      vypravec: '',
      postavy: [],
      postavyText: '',
      vypraveciZpusoby: '',
      typyPromluv: '',
      versovaVystavba: ''
    };
    var cast3 = {
      jazyk: [],
      tropyFigury: [],
      kontext: { smer: '', stoleti: '', dalsiDila: [], soucasnici: [], autorInfo: '', rawLines: [] }
    };

    var excerptParas = [];
    var kontextRawLines = [];
    var section = 'excerpt';
    var part3Sub = '';
    var lastSingleField = null;

    function detectField(line) {
      var colonIdx = line.indexOf(':');
      if (colonIdx <= 0 || colonIdx > 68) return null;
      var rawLbl = line.slice(0, colonIdx);
      var lbl = stripDiacritics(rawLbl).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
      var val = line.slice(colonIdx + 1).trim();
      if (/^(vynatek|ukazka|text ukazky)$/.test(lbl)) return { key: 'vynatek', val: val };
      if (/^(zasazeni|kontext vynatku|kontext ukazky|zarazeni)/.test(lbl)) return { key: 'zasazeni', val: val };
      if (/^(hlavni |ustredni )?tema/.test(lbl)) return { key: 'tema', val: val };
      if (/^motiv/.test(lbl)) return { key: 'motivy', val: val };
      if (/^(casoprostor|cas a prostor|misto a cas|prostredi a doba)/.test(lbl)) return { key: 'casoprostor', val: val };
      if (/^(kompozicni vystavba|kompozice|kompozicni postup|stavba dila)/.test(lbl)) return { key: 'kompozice', val: val };
      if (/^(?:lit(?:er(?:a|ar)?ni)?\s*)?druh(?:\s+a\s+zanr)?$/.test(lbl)) {
        return { key: /zanr/.test(lbl) ? 'druhZanr' : 'druh', val: val };
      }
      if (/^(?:lit(?:er(?:a|ar)?ni)?\s*)?druh\s+a\s+forma$/.test(lbl)) return { key: 'druh', val: val };
      if (/^(?:lit(?:er(?:a|ar)?ni)?\s*)?zanr$/.test(lbl)) return { key: 'zanr', val: val };
      if (/^(vypraveci zpusob|vypraveci postup|zpusob vypraveni)/.test(lbl)) return { key: 'vypraveciZpusoby', val: val };
      if (/^(vypravec\b|lyricky subjekt|mluvci)/.test(lbl)) return { key: 'vypravec', val: val };
      if (/^(hlavni )?postav/.test(lbl)) return { key: 'postavy', val: val };
      if (/^(typ[yi]? promluv|promluvy)/.test(lbl)) return { key: 'typyPromluv', val: val };
      if (/^(versova vystavba|vers|rym)/.test(lbl)) return { key: 'versovaVystavba', val: val };
      if (/^(jazykove prostredky|jazyk a styl|jazykova vrstva|jazyk)/.test(lbl)) return { key: 'jazyk', val: val };
      if (/^(basnicke )?(tropy a figury|tropy|umelecke prostredky)/.test(lbl)) return { key: 'tropy', val: val };
      if (/^(literarne\s*historicky kontext|kontext autorovy tvorby|kontext|autor a doba|doba a kontext)/.test(lbl)) return { key: 'kontext', val: val };
      return null;
    }

    for (var idx = startExcerptIdx; idx < nonEmptyLines.length; idx++) {
      var pInfo = nonEmptyLines[idx];
      var line = pInfo.text;
      if (!line) continue;

      var partMatch = /^\s*(?:(I{1,3}|[123])\.?\s*)?[čc][aá]st(?:\s*[:–—.-].*)?$/i.exec(line);
      if (partMatch && line.length <= 55) {
        var marker = partMatch[1] ? partMatch[1].toUpperCase() : '';
        if (marker === 'I' || marker === '1') section = 'part1';
        else if (marker === 'II' || marker === '2') section = 'part2';
        else if (marker === 'III' || marker === '3') section = 'part3';
        else section = section === 'excerpt' ? 'part1' : section === 'part1' ? 'part2' : 'part3';
        part3Sub = '';
        lastSingleField = null;
        continue;
      }

      var field = detectField(line);
      if (field) {
        lastSingleField = null;
        if (field.key === 'vynatek') {
          if (field.val) excerptParas.push(field.val);
          continue;
        }
        if (field.key === 'zasazeni' || field.key === 'tema' || field.key === 'motivy' || field.key === 'casoprostor' || field.key === 'kompozice' || field.key === 'druh' || field.key === 'zanr' || field.key === 'druhZanr') {
          if (section === 'excerpt') section = 'part1';
          if (field.key === 'motivy') {
            cast1.motivy = splitCommaListClean(field.val);
          } else if (field.key === 'druhZanr') {
            var dzParts = field.val.split(/[,;/]+/);
            cast1.druh = (dzParts[0] || '').trim();
            cast1.zanr = (dzParts.slice(1).join(', ') || '').trim();
          } else {
            cast1[field.key] = field.val;
            lastSingleField = { target: cast1, key: field.key };
          }
          continue;
        }
        if (field.key === 'vypravec' || field.key === 'postavy' || field.key === 'vypraveciZpusoby' || field.key === 'typyPromluv' || field.key === 'versovaVystavba') {
          if (section === 'excerpt' || section === 'part1') section = 'part2';
          if (field.key === 'postavy') {
            cast2.postavyText = field.val;
            var rawChars = field.val.split(/[,;]+/);
            cast2.postavy = rawChars.map(function (c) {
              var seg = c.trim();
              if (!seg) return null;
              var sp = /^(.+?)\s+[–—-]\s+(.+)$/.exec(seg);
              return sp ? { jmeno: sp[1].trim(), popis: sp[2].trim() } : { jmeno: seg, popis: '' };
            }).filter(Boolean);
          } else {
            cast2[field.key] = field.val;
            lastSingleField = { target: cast2, key: field.key };
          }
          continue;
        }
        if (field.key === 'jazyk' || field.key === 'tropy' || field.key === 'kontext') {
          section = 'part3';
          part3Sub = field.key;
          if (field.val) {
            var cleanVal = stripBulletPrefix(field.val);
            if (cleanVal) {
              if (part3Sub === 'jazyk') cast3.jazyk.push(cleanVal);
              else if (part3Sub === 'tropy') cast3.tropyFigury.push(cleanVal);
              else kontextRawLines.push(cleanVal);
            }
          }
          continue;
        }
      }

      if (section === 'excerpt') {
        excerptParas.push(line);
      } else if (section === 'part3') {
        var itemClean = stripBulletPrefix(line);
        if (!itemClean) continue;
        if (part3Sub === 'jazyk') cast3.jazyk.push(itemClean);
        else if (part3Sub === 'tropy') cast3.tropyFigury.push(itemClean);
        else kontextRawLines.push(itemClean);
      } else if (lastSingleField && lastSingleField.target) {
        var prevVal = lastSingleField.target[lastSingleField.key];
        lastSingleField.target[lastSingleField.key] = prevVal ? (prevVal + ' ' + line) : line;
      }
    }

    cast3.kontext = parseKontextLines(kontextRawLines);

    return {
      fileName: fileName ? String(fileName) : '',
      titleLine: titleLine,
      workId: matchedWork ? matchedWork.id : null,
      matchedWork: matchedWork || null,
      vynatek: excerptParas.join('\n\n').trim(),
      cast1: cast1,
      cast2: cast2,
      cast3: cast3,
      rawParagraphs: nonEmptyLines.map(function (x) { return x.text; })
    };
  }

  /* ---------- Kontrola chyb v rozboru studenta ---------- */
  function detectLiteraryMovementsInText(txt) {
    var n = normText(txt);
    var defs = [
      { key: 'klasicismus', label: 'klasicismus', re: /\bklasicism\w*|\bklasicist\w*/ },
      { key: 'osvicenstvi', label: 'osvícenství', re: /\bosvicen\w*/ },
      { key: 'romantismus', label: 'romantismus', re: /\bromantism\w*|\bromantick\w*/ },
      { key: 'preromantismus', label: 'preromantismus', re: /\bpreromant\w*/ },
      { key: 'realismus', label: 'realismus', re: /\brealism\w*|\brealist\w*/ },
      { key: 'naturalismus', label: 'naturalismus', re: /\bnaturalism\w*|\bnaturalist\w*/ },
      { key: 'symbolismus', label: 'symbolismus', re: /\bsymbolism\w*/ },
      { key: 'dekadence', label: 'dekadence', re: /\bdekadenc\w*|\bdekadent\w*/ },
      { key: 'impresionismus', label: 'impresionismus', re: /\bimpresion\w*/ },
      { key: 'expresionismus', label: 'expresionismus', re: /\bexpresion\w*/ },
      { key: 'surrealismus', label: 'surrealismus', re: /\bsurreal\w*/ },
      { key: 'poetismus', label: 'poetismus', re: /\bpoetism\w*/ },
      { key: 'existencialismus', label: 'existencialismus', re: /\bexistencial\w*/ },
      { key: 'renesance', label: 'renesance', re: /\brenesanc\w*|\brenesant\w*/ },
      { key: 'baroko', label: 'baroko', re: /\bbarok\w*/ },
      { key: 'humanismus', label: 'humanismus', re: /\bhumanism\w*/ },
      { key: 'antika', label: 'antika', re: /\bantik\w*|\bantick\w*/ },
      { key: 'postmodernismus', label: 'postmodernismus', re: /\bpostmodern\w*/ }
    ];
    var found = [];
    for (var i = 0; i < defs.length; i++) {
      if (defs[i].re.test(n)) found.push(defs[i]);
    }
    return found;
  }

  function cjCheckRozborMistakes(parsed, workId) {
    var warnings = [];
    if (!parsed || typeof parsed !== 'object') {
      return { hasMistakes: false, warnings: warnings };
    }
    var targetId = Number(workId || parsed.workId || 0);
    var canonical = targetId > 0 ? getCanonicalRozbor(targetId) : null;
    var c1 = parsed.cast1 || {};
    var c2 = parsed.cast2 || {};
    var c3 = parsed.cast3 || {};
    var ctx = c3.kontext || {};

    // 1. Literární druh vs. žánr (a forma)
    var userDruh = String(c1.druh || '').trim();
    var userDruhNorm = normText(userDruh);
    var canonicalDruh = canonical && canonical.cast1 ? canonical.cast1.druh : '';
    var canonicalForma = canonical && canonical.cast1 ? canonical.cast1.forma : '';
    var genreWordsRe = /\b(roman\w*|povidk\w*|novel\w*|basen\w*|basn\w*|balad\w*|tragedi\w*|komedi\w*|epos\w*|bajk\w*|poem\w*|sonet\w*|pohadk\w*|kronik\w*|legend\w*|esej\w*|fejeton\w*)\b/;
    var formWordsRe = /\b(proz\w*|poezi\w*|vers\w*)\b/;

    if (userDruh) {
      if (genreWordsRe.test(userDruhNorm)) {
        warnings.push({
          id: 'druh-vs-zanr',
          severity: 'high',
          field: 'cast1.druh',
          label: 'Literární druh vs. žánr (I. část)',
          userValue: userDruh,
          canonicalValue: canonicalDruh ? (canonicalDruh + (canonicalForma ? ' (forma: ' + canonicalForma + ')' : '')) : 'epika / lyrika / drama',
          explanation: 'Pozor u maturity: „' + userDruh + '“ je literární žánr, ne literární druh! Literární druhy jsou jen tři: lyrika, epika, drama (případně lyricko-epika). Správně pro toto dílo: ' + (canonicalDruh || 'epika') + '.'
        });
      } else if (formWordsRe.test(userDruhNorm) && userDruhNorm.indexOf('epika') === -1 && userDruhNorm.indexOf('lyrika') === -1 && userDruhNorm.indexOf('drama') === -1) {
        warnings.push({
          id: 'druh-forma',
          severity: 'high',
          field: 'cast1.druh',
          label: 'Literární druh vs. forma (I. část)',
          userValue: userDruh,
          canonicalValue: canonicalDruh ? (canonicalDruh + ' (forma: ' + canonicalForma + ')') : 'epika / lyrika / drama',
          explanation: 'Pozor u maturity: „' + userDruh + '“ označuje literární formu (způsob zápisu), nikoli literární druh. Literární druh je: ' + (canonicalDruh || 'epika / lyrika / drama') + '.'
        });
      } else if (canonicalDruh && userDruhNorm.indexOf(normText(canonicalDruh)) === -1 && !(canonicalDruh === 'lyricko-epika' && /lyri/.test(userDruhNorm) && /epi/.test(userDruhNorm))) {
        warnings.push({
          id: 'druh-neshoda',
          severity: 'high',
          field: 'cast1.druh',
          label: 'Literární druh (I. část)',
          userValue: userDruh,
          canonicalValue: canonicalDruh,
          explanation: 'Uvedený literární druh neodpovídá zařazení díla. Správný literární druh je: ' + canonicalDruh + '.'
        });
      }
    }

    // 2. Pravopis / kontradikce v žánru a veršové výstavbě
    var userZanr = String(c1.zanr || '').trim();
    var userZanrNorm = normText(userZanr);
    var canonicalZanr = canonical && canonical.cast1 ? canonical.cast1.zanr : '';
    var typoChecks = [
      { re: /\bdobrodruzni\b/, wrong: 'dobrodružní', fix: 'dobrodružný román' },
      { re: /\bpsychologicki\b/, wrong: 'psychologickí', fix: 'psychologický' },
      { re: /\bhistoricki\b/, wrong: 'historickí', fix: 'historický' },
      { re: /\bspolecenski\b/, wrong: 'společenskí', fix: 'společenský' },
      { re: /\bsatiricki\b/, wrong: 'satirickí', fix: 'satirický' },
      { re: /\bfilosoficki\b|\bfilozoficki\b/, wrong: 'filozofickí', fix: 'filozofický' }
    ];
    for (var ti = 0; ti < typoChecks.length; ti++) {
      if (typoChecks[ti].re.test(userZanrNorm)) {
        warnings.push({
          id: 'zanr-pravopis',
          severity: 'medium',
          field: 'cast1.zanr',
          label: 'Literární žánr – pravopis a přesnost (I. část)',
          userValue: userZanr,
          canonicalValue: canonicalZanr || typoChecks[ti].fix,
          explanation: 'Pravopisná a terminologická oprava: místo „' + userZanr + '“ (tvrdý vzor mladý, ne jarní) piš „' + (canonicalZanr || typoChecks[ti].fix) + '“.'
        });
        break;
      }
    }
    if (canonical && canonical.cast1 && canonical.cast1.forma) {
      var cForma = canonical.cast1.forma;
      if (cForma === 'drama' && /\broman\b/.test(userZanrNorm)) {
        warnings.push({
          id: 'zanr-neshoda',
          severity: 'high',
          field: 'cast1.zanr',
          label: 'Literární žánr (I. část)',
          userValue: userZanr,
          canonicalValue: canonicalZanr,
          explanation: 'Toto dílo je drama, nikoli román. Správný žánr: ' + canonicalZanr + '.'
        });
      } else if (cForma === 'próza' && /\b(tragedie|komedie|basen|lyricka)\b/.test(userZanrNorm) && userZanrNorm.indexOf(normText(canonicalZanr)) === -1) {
        warnings.push({
          id: 'zanr-neshoda',
          severity: 'high',
          field: 'cast1.zanr',
          label: 'Literární žánr (I. část)',
          userValue: userZanr,
          canonicalValue: canonicalZanr,
          explanation: 'Uvedený žánr neodpovídá charakteru díla. Správně: ' + canonicalZanr + '.'
        });
      }
    }

    // 3. Vypravěč a vyprávěcí forma (ich-forma vs. er-forma)
    var vypBlob = [c2.vypravec || '', c2.vypraveciZpusoby || '', c2.typyPromluv || ''].join(' ');
    var vypNorm = normText(vypBlob);
    var userSaysIch = /\bich\b|ich-form|ich form|1\.\s*osob|prvni\s+osob|z ocich/.test(vypNorm);
    var userSaysEr = /\ber\b|er-form|er form|3\.\s*osob|treti\s+osob|vsevedouc|personaln/.test(vypNorm);

    if (canonical && canonical.cast2 && canonical.cast2.vypraveciForma) {
      var canForm = canonical.cast2.vypraveciForma;
      if (canForm === 'ich-forma' && userSaysEr && !userSaysIch) {
        warnings.push({
          id: 'vypravec-forma',
          severity: 'high',
          field: 'cast2.vypravec',
          label: 'Vyprávěcí forma (II. část)',
          userValue: (c2.vypraveciZpusoby || c2.vypravec || 'er-forma / 3. osoba'),
          canonicalValue: 'ich-forma (' + (canonical.cast2.vypravec || '1. osoba') + ')',
          explanation: 'Pozor: text je psán v ich-formě (1. osoba – „já jsem...“), nikoli v er-formě (3. osoba).'
        });
      } else if (canForm === 'er-forma' && userSaysIch && !userSaysEr) {
        warnings.push({
          id: 'vypravec-forma',
          severity: 'high',
          field: 'cast2.vypravec',
          label: 'Vyprávěcí forma (II. část)',
          userValue: (c2.vypraveciZpusoby || c2.vypravec || 'ich-forma / 1. osoba'),
          canonicalValue: 'er-forma (' + (canonical.cast2.vypravec || '3. osoba') + ')',
          explanation: 'Pozor: dílo je vyprávěno v er-formě (3. osoba), nikoli v ich-formě (1. osoba).'
        });
      } else if (canForm === 'dialog postav (drama)' && (userSaysIch || userSaysEr)) {
        warnings.push({
          id: 'vypravec-forma',
          severity: 'high',
          field: 'cast2.vypravec',
          label: 'Vypravěč u dramatu (II. část)',
          userValue: c2.vypravec || c2.vypraveciZpusoby,
          canonicalValue: 'Drama nemá vypravěče (děj nesou promluvy postav a scénické poznámky)',
          explanation: 'U dramatu nevystupuje klasický vypravěč v ich-formě ani er-formě – děj se odvíjí přímo v dialozích a monolozích postav.'
        });
      }
    }

    if (targetId === 14) {
      var p14Norm = normText([c2.vypravec || '', c2.postavyText || '', c2.vypraveciZpusoby || '', c2.typyPromluv || ''].join(' '));
      if (/\brobin\b/.test(p14Norm) && !/\brobinson\b/.test(p14Norm)) {
        warnings.push({
          id: 'vypravec-jmeno',
          severity: 'medium',
          field: 'cast2.vypravec',
          label: 'Jméno hlavního hrdiny a terminologie (II. část)',
          userValue: c2.vypravec || 'Robin Crusoe',
          canonicalValue: 'Robinson Crusoe (ich-forma)',
          explanation: 'Hlavní hrdina a vypravěč se jmenuje Robinson Crusoe (nikoli „Robin“). U maturity také uveď přesný termín „ich-forma“ místo hovorového „povídání v první osobě z očích“.'
        });
      }
      var postavyStr14 = c2.postavyText || (Array.isArray(c2.postavy) ? c2.postavy.map(function (p) { return typeof p === 'string' ? p : (p && p.jmeno || ''); }).filter(Boolean).join(', ') : '');
      var postavyNorm14 = normText(postavyStr14);
      var hasGepard = /\bgepard\w*/.test(postavyNorm14);
      var hasRobinOnly = /\brobin\b/.test(postavyNorm14) && !/\brobinson\b/.test(postavyNorm14);
      if (hasGepard || hasRobinOnly) {
        var canPostavy14 = canonical && canonical.cast2 && Array.isArray(canonical.cast2.postavy) && canonical.cast2.postavy.length
          ? canonical.cast2.postavy.map(function (p) { return p.jmeno; }).join(', ')
          : 'Robinson Crusoe, Pátek, Xury, domorodci na pobřeží';
        var parts14 = [];
        if (hasRobinOnly) parts14.push('hlavní hrdina se jmenuje Robinson Crusoe (nikoli „Robin“)');
        if (hasGepard) parts14.push('v ukázce vystupuje leopard (nikoli „gepardi“) a zvíře není literární postava');
        warnings.push({
          id: 'postavy-jmeno',
          severity: 'medium',
          field: 'cast2.postavy',
          label: 'Postavy ve výňatku (II. část)',
          userValue: postavyStr14 || 'Robin Crusoe, Černoši, Gepardi',
          canonicalValue: canPostavy14,
          explanation: 'Pozor na přesnost: ' + parts14.join('; ') + '.'
        });
      }
    }

    // Veršová výstavba vs. poezie / próza
    var userVers = String(c2.versovaVystavba || '').trim();
    var userVersNorm = normText(userVers);
    if (canonical && canonical.cast1 && canonical.cast1.forma === 'poezie') {
      if (!userVers || /^[-–—.\s]+$/.test(userVers) || /^(neni|zadna|zadny|proza)$/.test(userVersNorm)) {
        warnings.push({
          id: 'versova-vystavba',
          severity: 'high',
          field: 'cast2.versovaVystavba',
          label: 'Veršová výstavba (II. část)',
          userValue: userVers || '(neuvedeno)',
          canonicalValue: canonical.cast2.versovaVystavba || 'Veršované dílo',
          explanation: 'Toto dílo je psáno ve verších – u maturity je nutné rozebrat verš, stopu, strofu a rýmové schéma (' + (canonical.cast2.versovaVystavba || '') + ').'
        });
      }
    } else if (canonical && canonical.cast1 && canonical.cast1.forma === 'próza') {
      if (/\b(střídavý|stridavy|sdružený|sdruzeny|obkročný|obkrocny|alexandrin|trochej|jamb|daktyl)\b/.test(userVersNorm)) {
        warnings.push({
          id: 'versova-vystavba',
          severity: 'medium',
          field: 'cast2.versovaVystavba',
          label: 'Veršová výstavba u prózy (II. část)',
          userValue: userVers,
          canonicalValue: 'Není (psáno prózou)',
          explanation: 'Dílo je psáno prózou (nikoli ve verších), proto nemá rýmové schéma ani metrum.'
        });
      }
    }

    // 4. Literární směr a historický kontext (III. část)
    var userCtxBlob = [ctx.smer || '', ctx.stoleti || '', ctx.autorInfo || ''].concat(ctx.rawLines || []).join(' ');
    var userCtxNorm = normText(userCtxBlob);
    if (canonical && canonical.cast3 && canonical.cast3.kontext) {
      var canCtx = canonical.cast3.kontext;
      var canCtxNorm = normText([canCtx.smer || '', canCtx.autorInfo || '', canCtx.stoleti || ''].join(' '));
      var foundMoves = detectLiteraryMovementsInText(userCtxBlob);
      for (var mi = 0; mi < foundMoves.length; mi++) {
        var mv = foundMoves[mi];
        if (!mv.re.test(canCtxNorm)) {
          var smerExp = 'Uvedený literární směr („' + mv.label + '“) neodpovídá tomuto dílu. Správné zařazení: ' + (canCtx.smer || 'viz ověřený kontext') + '.';
          if (targetId === 14 && mv.key === 'klasicismus') {
            smerExp = 'Daniel Defoe nepatří ke klasicismu (který vázal drama a vysokou poezii přísnými antickými pravidly), ale do anglického osvícenství a počátků realistického dobrodružného románu 18. století.';
          }
          warnings.push({
            id: 'kontext-smer',
            severity: 'high',
            field: 'cast3.kontext.smer',
            label: 'Literární směr (III. část)',
            userValue: ctx.smer || mv.label,
            canonicalValue: canCtx.smer + (canCtx.stoleti ? ' (' + canCtx.stoleti + ')' : ''),
            explanation: smerExp
          });
          break;
        }
      }

      if (/\bkarel\s*iii\b/.test(userCtxNorm) && (targetId === 14 || /anglic|defoe|stuart/.test(userCtxNorm))) {
        warnings.push({
          id: 'kontext-historie',
          severity: 'high',
          field: 'cast3.kontext.autorInfo',
          label: 'Historický kontext a panovníci (III. část)',
          userValue: 'Karel III., období Stuartovců',
          canonicalValue: 'Přechod od Stuartovců (Vilém III., Anna Stuartovna do r. 1714) k Hannoverské dynastii (Jiří I., za jehož vlády r. 1719 román vyšel)',
          explanation: 'Historická nepřesnost: v Anglii po Stuartovcích (Vilém III. a královna Anna Stuartovna) nastoupil roku 1714 Jiří I. z Hannoverské dynastie. Karel III. byl španělský král, který vládl později (1759–1788).'
        });
      }
    }

    return {
      hasMistakes: warnings.length > 0,
      warnings: warnings
    };
  }

  /* ---------- Aplikace importu rozboru do store ---------- */
  function formatPostavyNote(postavy) {
    if (!Array.isArray(postavy) || !postavy.length) return '';
    return postavy.map(function (p) {
      return p.popis ? (p.jmeno + ' (' + p.popis + ')') : p.jmeno;
    }).join('; ');
  }

  function cjApplyRozborImport(parsed, opts) {
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Chybí zpracovaná data rozboru.');
    }
    var useFix = !(opts && opts.useCanonicalCorrections === false);
    var workId = Number((opts && opts.workId) || parsed.workId || 0);
    if (!isFinite(workId) || workId <= 0) {
      throw new Error('Nepodařilo se určit dílo ze školního seznamu. Vyber dílo ručně.');
    }

    var cj = ensureCjState();
    var canonical = getCanonicalRozbor(workId);
    var checkRes = cjCheckRozborMistakes(parsed, workId);
    var warnings = checkRes.warnings || [];
    var corrected = mergeParsedWithCanonical(parsed, canonical, true, warnings);
    var rawEffective = mergeParsedWithCanonical(parsed, canonical, false, warnings);
    var chosen = useFix ? corrected : rawEffective;

    var entry = ensureVynatekEntry(workId);
    if (parsed.vynatek && String(parsed.vynatek).trim()) {
      entry.text = String(parsed.vynatek).trim();
    } else if (!entry.text && chosen.vynatek) {
      entry.text = chosen.vynatek;
    }

    var stepValues = {
      'kontext-dila': chosen.cast1.zasazeni,
      'tema-motivy': [
        chosen.cast1.tema ? ('Téma: ' + chosen.cast1.tema) : '',
        chosen.cast1.motivy && chosen.cast1.motivy.length ? ('Motivy: ' + chosen.cast1.motivy.join(', ')) : ''
      ].filter(Boolean).join('\n'),
      'casoprostor': chosen.cast1.casoprostor,
      'kompozice': chosen.cast1.kompozice,
      'druh-zanr': [
        chosen.cast1.druh ? ('Literární druh: ' + chosen.cast1.druh) : '',
        chosen.cast1.forma ? ('Forma: ' + chosen.cast1.forma) : '',
        chosen.cast1.zanr ? ('Žánr: ' + chosen.cast1.zanr) : ''
      ].filter(Boolean).join(' · '),
      'vypravec-subjekt': [
        chosen.cast2.vypravec,
        chosen.cast2.vypraveciForma ? ('(' + chosen.cast2.vypraveciForma + ')') : ''
      ].filter(Boolean).join(' '),
      'postavy': formatPostavyNote(chosen.cast2.postavy),
      'vypraveci-zpusoby': [
        chosen.cast2.vypraveciZpusoby,
        chosen.cast2.typyPromluv ? ('Promluvy: ' + chosen.cast2.typyPromluv) : ''
      ].filter(Boolean).join('\n'),
      'jazyk-vrstvy': (chosen.cast3.jazyk || []).join('\n'),
      'tropy-figury': [
        (chosen.cast3.tropyFigury || []).join('\n'),
        chosen.cast2.versovaVystavba ? ('Veršová výstavba: ' + chosen.cast2.versovaVystavba) : ''
      ].filter(Boolean).join('\n'),
      'kontext-autora': [
        chosen.cast3.kontext.smer ? ('Směr: ' + chosen.cast3.kontext.smer) : '',
        chosen.cast3.kontext.stoleti ? ('Doba: ' + chosen.cast3.kontext.stoleti) : '',
        chosen.cast3.kontext.dalsiDila && chosen.cast3.kontext.dalsiDila.length ? ('Další díla: ' + chosen.cast3.kontext.dalsiDila.join(', ')) : '',
        chosen.cast3.kontext.soucasnici && chosen.cast3.kontext.soucasnici.length ? ('Současníci: ' + chosen.cast3.kontext.soucasnici.join(', ')) : '',
        chosen.cast3.kontext.autorInfo || ''
      ].filter(Boolean).join('\n')
    };

    var stepIds = Object.keys(stepValues);
    for (var si = 0; si < stepIds.length; si++) {
      var sid = stepIds[si];
      var val = String(stepValues[sid] || '').trim();
      if (val) {
        entry.notes[sid] = val;
        entry.checks[sid] = true;
      }
    }
    entry.updatedAt = new Date().toISOString();

    var record = {
      parsed: parsed,
      corrected: corrected,
      useCanonicalCorrections: useFix,
      warnings: warnings,
      updatedAt: entry.updatedAt,
      fileName: parsed.fileName || ''
    };
    cj.customRozbory[String(workId)] = record;
    saveNow();

    return {
      workId: workId,
      record: record,
      warnings: warnings,
      effective: chosen
    };
  }

  /* ---------- Render reportu importovaného rozboru ---------- */
  function cjRenderRozborImportReport(containerEl, workId, onAction) {
    injectStyles();
    if (!containerEl) return;
    clearEl(containerEl);

    var id = Number(workId);
    var data = cjGetRozbor(id);
    var rec = data.custom;
    if (!rec) return;

    var w = findWorkById(id);
    var workTitle = w ? (displayAuthor(w.autor) + ' – ' + w.nazev) : ('Dílo #' + id);
    var warnings = data.warnings || [];
    var useFix = rec.useCanonicalCorrections !== false;
    var excerptPreview = data.vynatekText || '';
    if (excerptPreview.length > 320) excerptPreview = excerptPreview.slice(0, 317).trim() + '…';

    var reportEl = h('section', {
      class: 'panel cj-rozbor-report',
      id: 'cj-rozbor-import-report',
      'aria-label': 'Výsledek importu maturitního rozboru'
    });

    var statusCls = !warnings.length ? 'is-ok' : useFix ? 'is-ok' : 'is-warn';
    var statusLabel = !warnings.length
      ? '✓ Bez zjištěných chyb'
      : useFix
        ? ('✓ ' + warnings.length + ' ' + (warnings.length === 1 ? 'chyba opravena' : warnings.length <= 4 ? 'chyby opraveny' : 'chyb opraveno') + ' dle ověřeného rozboru')
        : ('⚠ Nalezeno ' + warnings.length + ' ' + (warnings.length === 1 ? 'upozornění' : warnings.length <= 4 ? 'upozornění' : 'upozornění'));

    reportEl.appendChild(h('div', { class: 'cj-rules-head' },
      h('div', { class: 'cj-row-badges' },
        h('span', { class: 'tag tag-group', text: 'Spárováno: ' + pad2(id) + '. ' + workTitle }),
        rec.fileName ? h('span', { class: 'tag', text: rec.fileName }) : null
      ),
      h('span', { class: 'cj-status-pill ' + statusCls, id: 'cj-rozbor-import-status', text: statusLabel })
    ));

    if (excerptPreview) {
      reportEl.appendChild(h('div', { class: 'cj-trener-ex', id: 'cj-rozbor-excerpt-preview' },
        h('strong', { text: 'Ukázka výňatku: ' }),
        excerptPreview
      ));
    }

    if (warnings.length) {
      var warnList = h('div', { class: 'cj-mistake-list', id: 'cj-rozbor-warnings-list' });
      for (var wi = 0; wi < warnings.length; wi++) {
        var warn = warnings[wi];
        warnList.appendChild(h('article', {
          class: 'cj-mistake-alert' + (useFix ? ' is-resolved' : ''),
          id: 'cj-mistake-alert-' + wi
        },
          h('div', { class: 'cj-mistake-head' },
            h('strong', { text: warn.label || 'Upozornění' }),
            h('span', {
              class: 'tag ' + (useFix ? 'cj-badge-ok' : 'cj-badge-err'),
              text: useFix ? 'Opraveno pro kvíz' : 'Původní ze souboru'
            })
          ),
          h('div', { class: 'cj-mistake-diff' },
            h('span', { class: 'cj-mistake-user' }, h('strong', { text: 'V souboru: ' }), warn.userValue || '—'),
            h('span', { class: 'cj-mistake-canon' }, h('strong', { text: 'Ověřeně k maturitě: ' }), warn.canonicalValue || '—')
          ),
          h('p', { class: 'cj-mistake-exp', text: warn.explanation || '' })
        ));
      }
      reportEl.appendChild(warnList);

      reportEl.appendChild(h('div', { class: 'cj-import-actions' },
        h('button', {
          class: 'btn ' + (useFix ? 'btn-quiet' : 'btn-primary'),
          id: 'cj-rozbor-fix-mistakes-btn',
          type: 'button',
          'aria-pressed': useFix ? 'true' : 'false',
          onclick: function () {
            var nextFix = !useFix;
            if (rec.parsed) {
              cjApplyRozborImport(rec.parsed, { workId: id, useCanonicalCorrections: nextFix });
            } else {
              rec.useCanonicalCorrections = nextFix;
              saveNow();
            }
            cjRenderRozborImportReport(containerEl, id, onAction);
            toast(nextFix ? 'Chyby opraveny podle ověřeného maturitního rozboru.' : 'Použity původní hodnoty ze souboru.');
            if (typeof onAction === 'function') {
              onAction('toggle-fix', { workId: id, useCanonicalCorrections: nextFix });
            }
          }
        }, useFix ? 'Použít původní hodnoty ze souboru' : 'Opravit chyby podle ověřeného rozboru (doporučeno)')
      ));
    }

    var launchRow = h('div', { class: 'cj-diff-launch-row', id: 'cj-rozbor-import-launch' },
      h('a', {
        class: 'btn btn-primary btn-sm', id: 'cj-import-start-easy',
        href: '#/kviz/rozbor-' + id + '?diff=easy',
        onclick: function () {
          if (typeof onAction === 'function') onAction('start-quiz', { workId: id, difficulty: 'easy' });
        }
      }, 'Spustit Easy (základ)'),
      h('a', {
        class: 'btn btn-sm', id: 'cj-import-start-normal',
        href: '#/kviz/rozbor-' + id + '?diff=normal',
        onclick: function () {
          if (typeof onAction === 'function') onAction('start-quiz', { workId: id, difficulty: 'normal' });
        }
      }, 'Spustit Normal (I.–III. část)'),
      h('a', {
        class: 'btn btn-sm', id: 'cj-import-start-hard',
        href: '#/kviz/rozbor-' + id + '?diff=hard',
        onclick: function () {
          if (typeof onAction === 'function') onAction('start-quiz', { workId: id, difficulty: 'hard' });
        }
      }, 'Spustit Hard (zpaměti)')
    );
    reportEl.appendChild(launchRow);
    containerEl.appendChild(reportEl);
  }

  /* ---------- Generátor kvízu rozborů I.–III. část (Easy / Normal / Hard) ---------- */
  function shuffleList(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function shortText(s, maxLen) {
    var txt = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    if (!txt || txt.length <= (maxLen || 110)) return txt;
    return txt.slice(0, (maxLen || 110) - 1).trim() + '…';
  }

  function hasTextCollision(a, b) {
    var na = normText(a);
    var nb = normText(b);
    if (!na || !nb) return false;
    if (na === nb) return true;
    if (na.length >= 6 && nb.length >= 6 && (na.indexOf(nb) !== -1 || nb.indexOf(na) !== -1)) return true;
    var ta = na.split(' ').filter(function (x) { return x.length >= 3; });
    var tb = nb.split(' ').filter(function (x) { return x.length >= 3; });
    if (ta.length >= 2 && tb.length >= 2) {
      var hits = 0;
      for (var i = 0; i < ta.length; i++) {
        if (tb.indexOf(ta[i]) !== -1) hits++;
      }
      if (hits / Math.min(ta.length, tb.length) >= 0.7) return true;
    }
    return false;
  }

  function makeAbcdItem(id, qid, partLabel, rozborPart, otazka, vynatek, correctText, distractors, vysvetleni) {
    var opts = [correctText];
    var cleanDistractors = shuffleList(distractors || []);
    for (var i = 0; i < cleanDistractors.length && opts.length < 4; i++) {
      var cand = String(cleanDistractors[i] || '').trim();
      if (!cand) continue;
      var dup = false;
      for (var j = 0; j < opts.length; j++) {
        if (hasTextCollision(opts[j], cand)) { dup = true; break; }
      }
      if (!dup) opts.push(cand);
    }
    if (opts.length < 4) return null;
    var indexed = opts.map(function (t, idx) { return { t: t, ok: idx === 0 }; });
    var mixed = shuffleList(indexed);
    var spravne = 0;
    for (var k = 0; k < mixed.length; k++) {
      if (mixed[k].ok) { spravne = k; break; }
    }
    return {
      id: id,
      qid: qid,
      typ: 'abcd',
      partLabel: partLabel,
      rozborPart: rozborPart,
      otazka: otazka,
      vynatek: vynatek || '',
      moznosti: mixed.map(function (x) { return x.t; }),
      spravne: spravne,
      vysvetleni: vysvetleni || ''
    };
  }

  function getPostavyNames(r) {
    if (!r || !r.cast2 || !Array.isArray(r.cast2.postavy)) return [];
    return r.cast2.postavy.map(function (p) { return p && p.jmeno ? p.jmeno : ''; }).filter(Boolean);
  }

  function collectAllPoolRozbory() {
    var works = getWorks();
    var out = [];
    for (var i = 0; i < works.length; i++) {
      var r = getCanonicalRozbor(works[i].id);
      if (r) out.push(r);
    }
    return out;
  }

  function buildEasyQuestionsForWork(r, poolRozbory, singleWorkMode) {
    var items = [];
    var qid = r.id;
    var titleLabel = '„' + r.nazev + '“ (' + displayAuthor(r.autor) + ')';
    var exc = r.vynatek || '';

    // 1. Literární druh (trap: druh vs žánr!)
    var qDruh = makeAbcdItem(
      'rozbor-e-' + qid + '-druh', qid, 'I. část – Literární druh', 'I. část',
      'Do jakého literárního druhu (nikoli žánru!) patří dílo ' + titleLabel + '?',
      '',
      r.cast1.druh,
      ['epika', 'lyrika', 'drama', 'lyricko-epika'].filter(function (x) { return x !== r.cast1.druh; }).concat(['román (pozor – jde o žánr)', 'novela']),
      'Literární druhy jsou jen tři: lyrika, epika, drama (příp. lyricko-epika). Dílo ' + titleLabel + ' je ' + r.cast1.druh + ' (forma: ' + r.cast1.forma + ', žánr: ' + r.cast1.zanr + ').'
    );
    if (qDruh) items.push(qDruh);

    // 2. Pravda / Nepravda – druh vs. žánr trap
    if (r.cast1.zanr && !hasTextCollision(r.cast1.zanr, r.cast1.druh)) {
      var makeFalseTrap = (qid % 2 === 0) || singleWorkMode;
      items.push({
        id: 'rozbor-e-' + qid + '-trap',
        qid: qid,
        typ: 'pn',
        partLabel: 'I. část – Druh vs. žánr',
        rozborPart: 'I. část',
        otazka: makeFalseTrap
          ? ('Tvrzení: Literárním druhem díla ' + titleLabel + ' je „' + r.cast1.zanr + '“.')
          : ('Tvrzení: Literárním druhem díla ' + titleLabel + ' je ' + r.cast1.druh + ' a jeho žánr je ' + r.cast1.zanr + '.'),
        vynatek: '',
        spravne: !makeFalseTrap,
        vysvetleni: '„' + r.cast1.zanr + '“ je literární žánr. Správný literární druh je ' + r.cast1.druh + ' (forma: ' + r.cast1.forma + ').'
      });
    }

    // 3. Literární žánr
    if (r.cast1.zanr) {
      var zanrPool = poolRozbory.filter(function (o) { return o.id !== qid && o.cast1.zanr; }).map(function (o) { return o.cast1.zanr; });
      var qZanr = makeAbcdItem(
        'rozbor-e-' + qid + '-zanr', qid, 'I. část – Literární žánr', 'I. část',
        'Jaký je přesný literární žánr díla ' + titleLabel + '?',
        '',
        r.cast1.zanr,
        zanrPool.concat(['historický epos', 'antická tragédie', 'absurdní drama', 'sonet', 'balada']),
        'Správný literární žánr: ' + r.cast1.zanr + ' (literární druh: ' + r.cast1.druh + ').'
      );
      if (qZanr) items.push(qZanr);
    }

    // 4. Téma / časoprostor (s výňatkem)
    if (r.cast1.tema) {
      var temaPool = poolRozbory.filter(function (o) { return o.id !== qid && o.cast1.tema; }).map(function (o) { return shortText(o.cast1.tema, 115); });
      var qTema = makeAbcdItem(
        'rozbor-e-' + qid + '-tema', qid, 'I. část – Téma díla', 'I. část',
        'Co vystihuje ústřední téma díla ' + titleLabel + '?',
        exc,
        shortText(r.cast1.tema, 115),
        temaPool,
        'Ústřední téma: ' + r.cast1.tema
      );
      if (qTema) items.push(qTema);
    }

    if (r.cast1.casoprostor) {
      var cpPool = poolRozbory.filter(function (o) { return o.id !== qid && o.cast1.casoprostor; }).map(function (o) { return shortText(o.cast1.casoprostor, 105); });
      var qCp = makeAbcdItem(
        'rozbor-e-' + qid + '-cas', qid, 'I. část – Časoprostor', 'I. část',
        'Do jakého času a prostředí je zasazen děj díla ' + titleLabel + '?',
        exc,
        shortText(r.cast1.casoprostor, 105),
        cpPool.concat(['starověké Athény v 5. století př. n. l.', 'londýnská budoucnost v roce 1984', 'český venkov na počátku 19. století']),
        'Časoprostor: ' + r.cast1.casoprostor
      );
      if (qCp) items.push(qCp);
    }

    // 5. Vypravěč a forma (II. část)
    var qVyp = makeAbcdItem(
      'rozbor-e-' + qid + '-vypravec', qid, 'II. část – Vypravěč a forma', 'II. část',
      'Jaká vyprávěcí forma / typ mluvčího charakterizuje dílo ' + titleLabel + '?',
      exc,
      r.cast2.vypraveciForma,
      ['ich-forma', 'er-forma', 'lyrický subjekt', 'dialog postav (drama)', 'kombinovaná (ich-forma i er-forma)'].filter(function (x) { return x !== r.cast2.vypraveciForma; }),
      'Vypravěč / mluvčí: ' + (r.cast2.vypravec || r.cast2.vypraveciForma)
    );
    if (qVyp) items.push(qVyp);

    // 6. Hlavní postavy (II. část)
    var pNames = getPostavyNames(r);
    if (pNames.length) {
      var myPostavyStr = pNames.slice(0, 3).join(', ');
      var postPool = poolRozbory.filter(function (o) {
        if (o.id === qid) return false;
        var op = getPostavyNames(o);
        if (!op.length) return false;
        for (var pi = 0; pi < pNames.length; pi++) {
          for (var pj = 0; pj < op.length; pj++) {
            if (hasTextCollision(pNames[pi], op[pj])) return false;
          }
        }
        return true;
      }).map(function (o) { return getPostavyNames(o).slice(0, 3).join(', '); });
      var qPost = makeAbcdItem(
        'rozbor-e-' + qid + '-postavy', qid, 'II. část – Postavy', 'II. část',
        'Která trojice / skupina postav vystupuje v díle ' + titleLabel + '?',
        '',
        myPostavyStr,
        postPool,
        'Hlavní postavy díla ' + titleLabel + ': ' + myPostavyStr + '.'
      );
      if (qPost) items.push(qPost);
    }

    // 7. Literární směr a století (III. část)
    if (r.cast3.kontext && r.cast3.kontext.smer) {
      var smerAns = r.cast3.kontext.smer + (r.cast3.kontext.stoleti ? ' (' + r.cast3.kontext.stoleti + ')' : '');
      var smerPool = poolRozbory.filter(function (o) {
        return o.id !== qid && o.cast3.kontext && o.cast3.kontext.smer && !hasTextCollision(o.cast3.kontext.smer, r.cast3.kontext.smer);
      }).map(function (o) {
        return o.cast3.kontext.smer + (o.cast3.kontext.stoleti ? ' (' + o.cast3.kontext.stoleti + ')' : '');
      });
      var qSmer = makeAbcdItem(
        'rozbor-e-' + qid + '-smer', qid, 'III. část – Literární směr', 'III. část',
        'Do jakého literárního směru a období řadíme dílo ' + titleLabel + '?',
        '',
        smerAns,
        smerPool.concat(['klasicismus (17. století)', 'český poetismus (20. léta 20. století)', 'barokní duchovní literatura (17. století)']),
        'Literárněhistorický kontext: ' + smerAns + (r.cast3.kontext.autorInfo ? '. ' + shortText(r.cast3.kontext.autorInfo, 120) : '')
      );
      if (qSmer) items.push(qSmer);
    }

    // 8. Další díla autora (III. část)
    if (r.cast3.kontext && r.cast3.kontext.dalsiDila && r.cast3.kontext.dalsiDila.length) {
      var myOtherWork = r.cast3.kontext.dalsiDila[0];
      var otherWorkPool = poolRozbory.filter(function (o) {
        return o.id !== qid && normAuthorKey(o.autor) !== normAuthorKey(r.autor);
      }).map(function (o) { return o.nazev; });
      var qDalsi = makeAbcdItem(
        'rozbor-e-' + qid + '-dalsi', qid, 'III. část – Další tvorba autora', 'III. část',
        'Které z následujících děl napsal také ' + displayAuthor(r.autor) + '?',
        '',
        myOtherWork,
        otherWorkPool,
        displayAuthor(r.autor) + ' napsal kromě díla „' + r.nazev + '“ také: ' + r.cast3.kontext.dalsiDila.join(', ') + '.'
      );
      if (qDalsi) items.push(qDalsi);
    }

    // 9. P/N k vyprávěcí formě (pro jistotu aspoň 7–9 otázek při nácviku 1 díla)
    if (singleWorkMode && (r.cast2.vypraveciForma === 'ich-forma' || r.cast2.vypraveciForma === 'er-forma')) {
      var isIch = r.cast2.vypraveciForma === 'ich-forma';
      items.push({
        id: 'rozbor-e-' + qid + '-forma-pn',
        qid: qid,
        typ: 'pn',
        partLabel: 'II. část – Vyprávěcí forma',
        rozborPart: 'II. část',
        otazka: 'Tvrzení: Dílo ' + titleLabel + ' je psáno v er-formě (vyprávění ve 3. osobě).',
        vynatek: exc,
        spravne: !isIch,
        vysvetleni: isIch
          ? ('Nepravda: dílo je vyprávěno v ich-formě (1. osoba) – ' + (r.cast2.vypravec || '') + '.')
          : ('Pravda: dílo využívá er-formu (3. osoba) – ' + (r.cast2.vypravec || '') + '.')
      });
    }

    return items;
  }

  function makeChipList(correctTexts, distractorTexts) {
    var chips = [];
    var seen = [];
    var idx = 0;
    for (var i = 0; i < correctTexts.length; i++) {
      var ct = String(correctTexts[i] || '').trim();
      if (!ct) continue;
      var dup = false;
      for (var s = 0; s < seen.length; s++) {
        if (hasTextCollision(seen[s], ct)) { dup = true; break; }
      }
      if (!dup) {
        seen.push(ct);
        chips.push({ id: 'c-' + (++idx), text: ct, correct: true });
      }
    }
    var mixedDist = shuffleList(distractorTexts || []);
    for (var j = 0; j < mixedDist.length && chips.length < 7; j++) {
      var dt = String(mixedDist[j] || '').trim();
      if (!dt) continue;
      var dupD = false;
      for (var k = 0; k < seen.length; k++) {
        if (hasTextCollision(seen[k], dt)) { dupD = true; break; }
      }
      if (!dupD) {
        seen.push(dt);
        chips.push({ id: 'c-' + (++idx), text: dt, correct: false });
      }
    }
    return shuffleList(chips);
  }

  function buildNormalItemsForWork(r, poolRozbory, singleWorkMode) {
    var items = [];
    var qid = r.id;
    var titleLabel = '„' + r.nazev + '“ (' + displayAuthor(r.autor) + ')';
    var exc = r.vynatek || '';
    var others = shuffleList(poolRozbory.filter(function (o) { return o.id !== qid; }));

    // I. část rozbor-normal
    var c1Correct = [
      'Druh: ' + r.cast1.druh + ' (forma: ' + r.cast1.forma + ')',
      r.cast1.zanr ? ('Žánr: ' + r.cast1.zanr) : '',
      r.cast1.motivy && r.cast1.motivy.length
        ? ('Motivy: ' + r.cast1.motivy.slice(0, 3).join(', '))
        : (r.cast1.tema ? ('Téma: ' + shortText(r.cast1.tema, 68)) : ''),
      r.cast1.kompozice ? ('Kompozice: ' + shortText(r.cast1.kompozice, 68)) : ''
    ].filter(Boolean);

    var wrongDruhTrap = r.cast1.zanr && !hasTextCollision(r.cast1.zanr, r.cast1.druh)
      ? ('Druh: ' + r.cast1.zanr.split(/[ (]/)[0])
      : ('Druh: ' + (r.cast1.druh === 'epika' ? 'lyrika' : 'epika'));
    var c1Dist = [wrongDruhTrap];
    for (var i = 0; i < others.length && c1Dist.length < 5; i++) {
      var o1 = others[i];
      if (o1.cast1.zanr && !hasTextCollision(o1.cast1.zanr, r.cast1.zanr)) {
        c1Dist.push('Žánr: ' + o1.cast1.zanr);
      }
      if (o1.cast1.motivy && o1.cast1.motivy.length) {
        c1Dist.push('Motivy: ' + o1.cast1.motivy.slice(0, 3).join(', '));
      }
    }
    if (r.cast1.kompozice && normText(r.cast1.kompozice).indexOf('chronolog') !== -1) {
      c1Dist.push('Kompozice: přísně rámcová a čistě retrospektivní bez dějové linie');
    } else {
      c1Dist.push('Kompozice: volný lyrický proud bez časové posloupnosti');
    }

    items.push({
      id: 'rozbor-n-' + qid + '-p1',
      qid: qid,
      typ: 'rozbor-normal',
      partLabel: 'I. část – Téma, druh, žánr a kompozice',
      rozborPart: 'I. část',
      otazka: 'Vyber ze společné banky pojmů VŠECHNA správná tvrzení pro I. část rozboru díla ' + titleLabel + ':',
      vynatek: exc,
      chips: makeChipList(c1Correct, c1Dist),
      vysvetleni: 'I. část správně: druh ' + r.cast1.druh + ', forma ' + r.cast1.forma + ', žánr ' + r.cast1.zanr + '; téma: ' + shortText(r.cast1.tema, 120)
    });

    if (singleWorkMode) {
      var qZanrTrap = makeAbcdItem(
        'rozbor-n-' + qid + '-q1', qid, 'I. část – Ověření pojmu', 'I. část',
        'Které zařazení díla ' + titleLabel + ' je po terminologické stránce zcela správně?',
        '',
        'Druh: ' + r.cast1.druh + ' · forma: ' + r.cast1.forma + ' · žánr: ' + r.cast1.zanr,
        [
          'Druh: ' + (r.cast1.zanr || 'román') + ' · forma: ' + r.cast1.druh,
          'Druh: ' + (r.cast1.druh === 'lyrika' ? 'drama' : 'lyrika') + ' · žánr: ' + (r.cast1.zanr || 'balada'),
          'Druh: ' + r.cast1.forma + ' · žánr: lyricko-epický sonet'
        ],
        'Literární druh (' + r.cast1.druh + '), forma (' + r.cast1.forma + ') a žánr (' + r.cast1.zanr + ') je nutné u maturity přesně oddělovat.'
      );
      if (qZanrTrap) items.push(qZanrTrap);
    }

    // II. část rozbor-normal
    var pNames = getPostavyNames(r);
    var c2Correct = [
      'Forma vyprávění: ' + r.cast2.vypraveciForma,
      pNames.length ? ('Postavy: ' + pNames.slice(0, 3).join(', ')) : '',
      r.cast2.typyPromluv ? ('Promluvy: ' + shortText(r.cast2.typyPromluv, 68)) : '',
      r.cast2.versovaVystavba ? ('Verš: ' + shortText(r.cast2.versovaVystavba, 62)) : ''
    ].filter(Boolean);

    var wrongVypForm = r.cast2.vypraveciForma === 'ich-forma'
      ? 'Forma vyprávění: er-forma (3. osoba)'
      : r.cast2.vypraveciForma === 'er-forma'
        ? 'Forma vyprávění: ich-forma (1. osoba)'
        : 'Forma vyprávění: vševědoucí vypravěč v er-formě';
    var wrongVers = r.cast1.forma === 'próza'
      ? 'Verš: pravidelný dvanáctislabičný alexandrín se střídavým rýmem ABAB'
      : 'Verš: není (psáno čistě neuměleckou prózou)';
    var c2Dist = [wrongVypForm, wrongVers];
    for (var j = 0; j < others.length && c2Dist.length < 5; j++) {
      var o2 = others[j];
      var op2 = getPostavyNames(o2);
      if (op2.length) {
        var overlap = pNames.some(function (pn) { return op2.some(function (on) { return hasTextCollision(pn, on); }); });
        if (!overlap) c2Dist.push('Postavy: ' + op2.slice(0, 3).join(', '));
      }
    }

    items.push({
      id: 'rozbor-n-' + qid + '-p2',
      qid: qid,
      typ: 'rozbor-normal',
      partLabel: 'II. část – Vypravěč, postavy a promluvy',
      rozborPart: 'II. část',
      otazka: 'Vyber z banky pojmů správné prvky II. části rozboru díla ' + titleLabel + ':',
      vynatek: exc,
      chips: makeChipList(c2Correct, c2Dist),
      vysvetleni: 'II. část: ' + (r.cast2.vypravec || r.cast2.vypraveciForma) + '. Hlavní postavy: ' + (pNames.join(', ') || '—') + '.'
    });

    if (singleWorkMode && pNames.length) {
      var postDist = others.filter(function (o) {
        var op = getPostavyNames(o);
        return op.length && !pNames.some(function (pn) { return op.some(function (on) { return hasTextCollision(pn, on); }); });
      }).map(function (o) { return getPostavyNames(o).slice(0, 3).join(', '); });
      var qPostN = makeAbcdItem(
        'rozbor-n-' + qid + '-q2', qid, 'II. část – Postavy a vypravěč', 'II. část',
        'Který popis přesně odpovídá vypravěči a postavám díla ' + titleLabel + '?',
        exc,
        r.cast2.vypraveciForma + ' · ' + pNames.slice(0, 3).join(', '),
        postDist.slice(0, 3).map(function (pd) {
          return (r.cast2.vypraveciForma === 'ich-forma' ? 'er-forma' : 'ich-forma') + ' · ' + pd;
        }),
        'Vyprávěcí forma: ' + r.cast2.vypraveciForma + '; postavy: ' + pNames.join(', ') + '.'
      );
      if (qPostN) items.push(qPostN);
    }

    // III. část rozbor-normal
    var c3Correct = [
      r.cast3.kontext.smer ? ('Směr: ' + r.cast3.kontext.smer + (r.cast3.kontext.stoleti ? ' (' + r.cast3.kontext.stoleti + ')' : '')) : '',
      r.cast3.jazyk && r.cast3.jazyk.length ? ('Jazyk: ' + shortText(r.cast3.jazyk[0], 68)) : '',
      r.cast3.tropyFigury && r.cast3.tropyFigury.length ? ('Tropy/figury: ' + shortText(r.cast3.tropyFigury[0], 68)) : '',
      r.cast3.kontext.dalsiDila && r.cast3.kontext.dalsiDila.length ? ('Další díla: ' + r.cast3.kontext.dalsiDila.slice(0, 2).join(', ')) : ''
    ].filter(Boolean);

    var c3Dist = [];
    if (qid === 14) {
      c3Dist.push('Směr: klasicismus (doba vlády španělského krále Karla III.)');
    }
    for (var k = 0; k < others.length && c3Dist.length < 5; k++) {
      var o3 = others[k];
      if (o3.cast3.kontext && o3.cast3.kontext.smer && !hasTextCollision(o3.cast3.kontext.smer, r.cast3.kontext.smer)) {
        c3Dist.push('Směr: ' + o3.cast3.kontext.smer + (o3.cast3.kontext.stoleti ? ' (' + o3.cast3.kontext.stoleti + ')' : ''));
      }
      if (o3.cast3.kontext && o3.cast3.kontext.dalsiDila && o3.cast3.kontext.dalsiDila.length && normAuthorKey(o3.autor) !== normAuthorKey(r.autor)) {
        c3Dist.push('Další díla: ' + o3.cast3.kontext.dalsiDila.slice(0, 2).join(', '));
      }
    }

    items.push({
      id: 'rozbor-n-' + qid + '-p3',
      qid: qid,
      typ: 'rozbor-normal',
      partLabel: 'III. část – Jazyk, tropy a literární kontext',
      rozborPart: 'III. část',
      otazka: 'Vyber z banky pojmů správné rysy jazyka a kontextu pro dílo ' + titleLabel + ':',
      vynatek: exc,
      chips: makeChipList(c3Correct, c3Dist),
      vysvetleni: 'III. část: ' + (r.cast3.kontext.smer || '') + (r.cast3.kontext.stoleti ? ' (' + r.cast3.kontext.stoleti + ')' : '') +
        (r.cast3.kontext.soucasnici && r.cast3.kontext.soucasnici.length ? '. Současníci: ' + r.cast3.kontext.soucasnici.join(', ') + '.' : '')
    });

    if (singleWorkMode && r.cast3.kontext && r.cast3.kontext.soucasnici && r.cast3.kontext.soucasnici.length) {
      var soucAns = r.cast3.kontext.soucasnici.slice(0, 3).join(', ');
      var soucPool = others.filter(function (o) {
        return o.cast3.kontext && o.cast3.kontext.soucasnici && o.cast3.kontext.soucasnici.length && !hasTextCollision(o.cast3.kontext.soucasnici.join(' '), soucAns);
      }).map(function (o) { return o.cast3.kontext.soucasnici.slice(0, 3).join(', '); });
      var qSouc = makeAbcdItem(
        'rozbor-n-' + qid + '-q3', qid, 'III. část – Literární současníci', 'III. část',
        'Která skupina autorů patří mezi dobové současníky k dílu ' + titleLabel + '?',
        '',
        soucAns,
        soucPool.concat(['Karel Čapek, Jaroslav Hašek, Vladislav Vančura']),
        'Současníci autora: ' + soucAns + '.'
      );
      if (qSouc) items.push(qSouc);
    }

    return items;
  }

  function extractKeywordsForField(text, maxCount) {
    var norm = stripDiacritics(text).toLowerCase().replace(/[^a-z0-9\s-]/g, ' ');
    var stop = Object.create(null);
    var stopList = ['jsou', 'jeho', 'jeji', 'svuj', 'jako', 'ktery', 'ktera', 'ktere', 'podle', 'mezi', 'pred', 'nebo', 'take', 'pouze', 'hlavne', 'casto', 'dilu', 'dilo', 'dila', 'autor', 'autora', 'forma', 'psano', 'psany', 'text', 'vynatek', 'ukazka', 'jazyk', 'tropy', 'figury', 'smer', 'stoleti', 'dalsi', 'soucasnici', 'neni', 'jsme', 'byl', 'byla', 'bylo', 'budou', 'velmi', 'tedy', 'ale', 'proto', 'vsech', 'vsechny', 'kolem', 'později', 'pozdeji', 'doby', 'doba', 'vznik'];
    for (var si = 0; si < stopList.length; si++) stop[stopList[si]] = true;
    var rawToks = norm.split(/\s+/).filter(Boolean);
    var out = [];
    for (var i = 0; i < rawToks.length; i++) {
      var t = rawToks[i];
      if (t.length < 4 || stop[t]) continue;
      if (out.indexOf(t) === -1) out.push(t);
      if (out.length >= (maxCount || 5)) break;
    }
    return out;
  }

  function buildHardFieldDruh(r) {
    var d = r.cast1.druh;
    var alt = [[d]];
    if (d === 'epika') alt.push(['epik']);
    else if (d === 'lyrika') alt.push(['lyrik']);
    else if (d === 'lyricko-epika') alt.push(['lyrickoepika'], ['lyricko', 'epika']);
    return {
      key: 'druh',
      label: 'Literární druh a forma (I. část)',
      placeholder: 'Např. epika, próza (pozor: nepiš žánr jako román nebo povídka!)',
      canonical: d + ' (forma: ' + r.cast1.forma + ')',
      keywords: [d],
      altKeywords: alt
    };
  }

  function buildHardFieldZanr(r) {
    var kws = extractKeywordsForField(r.cast1.zanr, 3);
    if (!kws.length && r.cast1.zanr) kws = [normText(r.cast1.zanr)];
    return {
      key: 'zanr',
      label: 'Literární žánr (I. část)',
      placeholder: 'Např. dobrodružný román, balada, tragédie…',
      canonical: r.cast1.zanr,
      keywords: kws
    };
  }

  function buildHardFieldTemaMotivy(r) {
    var combined = [r.cast1.tema, (r.cast1.motivy || []).join(', '), r.cast1.casoprostor].filter(Boolean).join(' · ');
    var kwSrc = [r.cast1.tema, (r.cast1.motivy || []).slice(0, 3).join(' '), r.cast1.casoprostor].join(' ');
    return {
      key: 'temaMotivy',
      label: 'Téma, motivy a časoprostor (I. část)',
      placeholder: 'Hlavní téma, konkrétní motivy a čas/místo děje…',
      canonical: combined,
      keywords: extractKeywordsForField(kwSrc, 6)
    };
  }

  function buildHardFieldKompoziceVers(r, includeVers) {
    var canon = includeVers
      ? [r.cast1.kompozice, r.cast2.versovaVystavba ? ('Verš: ' + r.cast2.versovaVystavba) : ''].filter(Boolean).join(' · ')
      : (r.cast1.kompozice || r.cast1.zasazeni);
    var kws = extractKeywordsForField(r.cast1.kompozice + ' ' + (includeVers ? r.cast2.versovaVystavba : ''), 4);
    if (!kws.length && r.cast1.zasazeni) kws = extractKeywordsForField(r.cast1.zasazeni, 3);
    return {
      key: includeVers ? 'kompoziceVers' : 'kompozice',
      label: includeVers ? 'Kompozice a veršová výstavba' : 'Kompozice a zasazení výňatku (I. část)',
      placeholder: includeVers ? 'Chronologická / retrospektivní, rým a verš u poezie…' : 'Chronologická / retrospektivní / rámcová a zařazení v díle…',
      canonical: canon,
      keywords: kws
    };
  }

  function buildHardFieldVypravec(r) {
    var form = r.cast2.vypraveciForma;
    var alt = [];
    if (form === 'ich-forma') alt.push(['ich'], ['ich', 'forma'], ['prvni', 'osob'], ['1', 'osob']);
    else if (form === 'er-forma') alt.push(['er', 'forma'], ['er', 'form'], ['erform'], ['treti', 'osob'], ['3', 'osob'], ['vsevedouc'], ['personaln']);
    else if (form === 'lyrický subjekt') alt.push(['lyrick', 'subjekt']);
    else if (form === 'dialog postav (drama)') alt.push(['dialog'], ['bez', 'vypravec'], ['scenic']);
    else alt.push(['kombinovan'], ['ich'], ['er', 'forma']);

    var primaryKws = extractKeywordsForField(r.cast2.vypravec + ' ' + r.cast2.typyPromluv, 3);
    if (form === 'ich-forma') primaryKws = ['ich-forma'];
    else if (form === 'er-forma') primaryKws = ['er-forma'];

    return {
      key: 'vypravecPromluvy',
      label: 'Vypravěč, vyprávěcí způsoby a typy promluv (II. část)',
      placeholder: 'Ich-forma / er-forma, monolog / dialog / přímá řeč…',
      canonical: [r.cast2.vypraveciForma, r.cast2.vypravec, r.cast2.typyPromluv].filter(Boolean).join(' · '),
      keywords: primaryKws,
      altKeywords: alt
    };
  }

  function buildHardFieldPostavy(r) {
    var names = getPostavyNames(r);
    var kws = [];
    for (var i = 0; i < names.length && kws.length < 4; i++) {
      var toks = extractKeywordsForField(names[i], 2);
      for (var t = 0; t < toks.length; t++) {
        if (kws.indexOf(toks[t]) === -1) kws.push(toks[t]);
      }
    }
    return {
      key: 'postavy',
      label: 'Hlavní postavy (II. část)',
      placeholder: 'Uveď alespoň 2–3 hlavní postavy díla…',
      canonical: r.cast2.postavy.map(function (p) { return p.popis ? (p.jmeno + ' – ' + p.popis) : p.jmeno; }).join('; '),
      keywords: kws
    };
  }

  function buildHardFieldKontextJazyk(r) {
    var kws = extractKeywordsForField(
      [
        r.cast3.kontext.smer,
        (r.cast3.kontext.dalsiDila || []).slice(0, 2).join(' '),
        (r.cast3.kontext.soucasnici || []).slice(0, 2).join(' '),
        (r.cast3.jazyk || []).slice(0, 2).join(' '),
        (r.cast3.tropyFigury || []).slice(0, 2).join(' ')
      ].join(' '),
      6
    );
    var canon = [
      r.cast3.kontext.smer ? ('Směr: ' + r.cast3.kontext.smer + (r.cast3.kontext.stoleti ? ' (' + r.cast3.kontext.stoleti + ')' : '')) : '',
      r.cast3.jazyk && r.cast3.jazyk.length ? ('Jazyk: ' + r.cast3.jazyk.slice(0, 2).join('; ')) : '',
      r.cast3.tropyFigury && r.cast3.tropyFigury.length ? ('Tropy: ' + r.cast3.tropyFigury.slice(0, 2).join('; ')) : '',
      r.cast3.kontext.dalsiDila && r.cast3.kontext.dalsiDila.length ? ('Další díla: ' + r.cast3.kontext.dalsiDila.join(', ')) : '',
      r.cast3.kontext.soucasnici && r.cast3.kontext.soucasnici.length ? ('Současníci: ' + r.cast3.kontext.soucasnici.join(', ')) : ''
    ].filter(Boolean).join(' · ');

    return {
      key: 'kontextJazyk',
      label: 'Jazyk, tropy a literárněhistorický kontext (III. část)',
      placeholder: 'Spisovnost/archaismy, tropy, směr, století, další díla a současníci…',
      canonical: canon,
      keywords: kws
    };
  }

  function buildHardCardsForWork(r, singleWorkMode) {
    var qid = r.id;
    var titleLabel = '„' + r.nazev + '“ (' + displayAuthor(r.autor) + ')';
    var exc = r.vynatek || '';

    if (singleWorkMode) {
      return [
        {
          id: 'rozbor-h-' + qid + '-p1',
          qid: qid,
          typ: 'rozbor-hard',
          partLabel: 'I. část – Dílo, téma, druh a žánr',
          rozborPart: 'I. část',
          otazka: 'Napiš zpaměti I. část maturitního rozboru pro dílo ' + titleLabel + ':',
          vynatek: exc,
          fields: [
            buildHardFieldDruh(r),
            buildHardFieldZanr(r),
            buildHardFieldTemaMotivy(r),
            buildHardFieldKompoziceVers(r, false)
          ],
          vysvetleni: 'I. část: ' + r.cast1.druh + ' (' + r.cast1.forma + '), ' + r.cast1.zanr + '; téma: ' + r.cast1.tema
        },
        {
          id: 'rozbor-h-' + qid + '-p2',
          qid: qid,
          typ: 'rozbor-hard',
          partLabel: 'II. část – Vypravěč, postavy a promluvy',
          rozborPart: 'II. část',
          otazka: 'Napiš zpaměti II. část maturitního rozboru pro dílo ' + titleLabel + ':',
          vynatek: exc,
          fields: [
            buildHardFieldVypravec(r),
            buildHardFieldPostavy(r),
            {
              key: 'versovaVystavba',
              label: 'Veršová výstavba (II. část)',
              placeholder: 'U prózy „není / próza“, u poezie verš, stopa a rým…',
              canonical: r.cast2.versovaVystavba || 'Není (psáno prózou)',
              keywords: r.cast1.forma === 'próza'
                ? ['proza']
                : extractKeywordsForField(r.cast2.versovaVystavba || 'vers rym', 3),
              altKeywords: r.cast1.forma === 'próza' ? [['proza'], ['neni'], ['bez', 'vers'], ['zadn']] : undefined
            }
          ],
          vysvetleni: 'II. část: ' + r.cast2.vypraveciForma + '; postavy: ' + getPostavyNames(r).join(', ')
        },
        {
          id: 'rozbor-h-' + qid + '-p3',
          qid: qid,
          typ: 'rozbor-hard',
          partLabel: 'III. část – Jazyk, tropy a literární kontext',
          rozborPart: 'III. část',
          otazka: 'Napiš zpaměti III. část maturitního rozboru pro dílo ' + titleLabel + ':',
          vynatek: exc,
          fields: [
            {
              key: 'jazykTropy',
              label: 'Jazykové prostředky, tropy a figury (III. část)',
              placeholder: 'Jazykové vrstvy (spisovná, archaismy, nářečí…) a tropy/figury…',
              canonical: [(r.cast3.jazyk || []).join('; '), (r.cast3.tropyFigury || []).join('; ')].filter(Boolean).join(' · '),
              keywords: extractKeywordsForField((r.cast3.jazyk || []).join(' ') + ' ' + (r.cast3.tropyFigury || []).join(' '), 4)
            },
            {
              key: 'kontext',
              label: 'Literární směr, století, další díla a současníci (III. část)',
              placeholder: 'Směr, století, další 1–2 díla autora a současníci…',
              canonical: [
                r.cast3.kontext.smer + (r.cast3.kontext.stoleti ? ' (' + r.cast3.kontext.stoleti + ')' : ''),
                r.cast3.kontext.dalsiDila && r.cast3.kontext.dalsiDila.length ? ('Další díla: ' + r.cast3.kontext.dalsiDila.join(', ')) : '',
                r.cast3.kontext.soucasnici && r.cast3.kontext.soucasnici.length ? ('Současníci: ' + r.cast3.kontext.soucasnici.join(', ')) : ''
              ].filter(Boolean).join(' · '),
              keywords: extractKeywordsForField([r.cast3.kontext.smer, (r.cast3.kontext.dalsiDila || []).slice(0, 2).join(' '), (r.cast3.kontext.soucasnici || []).slice(0, 2).join(' ')].join(' '), 5)
            }
          ],
          vysvetleni: 'III. část: ' + r.cast3.kontext.smer + ' (' + r.cast3.kontext.stoleti + ').'
        }
      ];
    }

    return [{
      id: 'rozbor-h-' + qid + '-full',
      qid: qid,
      typ: 'rozbor-hard',
      partLabel: 'Kompletní I.–III. část zpaměti',
      rozborPart: 'I.–III. část',
      otazka: 'Vyplň zpaměti kompletní maturitní rozbor (I.–III. část) pro dílo ' + titleLabel + ':',
      vynatek: exc,
      fields: [
        buildHardFieldDruh(r),
        buildHardFieldZanr(r),
        buildHardFieldTemaMotivy(r),
        buildHardFieldKompoziceVers(r, true),
        buildHardFieldVypravec(r),
        buildHardFieldPostavy(r),
        buildHardFieldKontextJazyk(r)
      ],
      vysvetleni: titleLabel + ' – ' + r.cast1.druh + ', ' + r.cast1.zanr + ', ' + r.cast2.vypraveciForma + ', ' + r.cast3.kontext.smer + '.'
    }];
  }

  function resolveDeckWorkIds(scope) {
    var cj = ensureCjState();
    var works = getWorks();
    if (typeof scope === 'number' && isFinite(scope) && scope >= 1) {
      return [Math.floor(scope)];
    }
    if (typeof scope === 'string' && /^\d+$/.test(scope.trim())) {
      var num = parseInt(scope.trim(), 10);
      if (num >= 1) return [num];
    }
    if (scope === 'custom') {
      return Object.keys(cj.customRozbory || {})
        .map(function (k) { return parseInt(k, 10); })
        .filter(function (n) { return isFinite(n) && n >= 1 && n <= 117; })
        .sort(function (a, b) { return a - b; });
    }
    if (scope === 'seznam') {
      return cjMyWorkIds(cj);
    }
    return works.map(function (w) { return w.id; });
  }

  function cjBuildRozborQuizDeck(opts) {
    var cfg = opts && typeof opts === 'object' ? opts : {};
    var diff = normalizeQuizDifficulty(cfg.difficulty);
    var scope = cfg.scope != null ? cfg.scope : 'seznam';
    var len = Math.max(1, Number(cfg.len) || 10);

    var targetIds = resolveDeckWorkIds(scope);
    if (!targetIds.length) return [];

    var singleWorkMode = targetIds.length === 1;
    var poolRozbory = collectAllPoolRozbory();
    var selectedRozbory = [];
    for (var i = 0; i < targetIds.length; i++) {
      var data = cjGetRozbor(targetIds[i]);
      if (data && data.effective) selectedRozbory.push(data.effective);
    }
    if (!selectedRozbory.length) return [];

    var deck = [];
    if (diff === 'easy') {
      var workOrder = shuffleList(selectedRozbory);
      for (var ei = 0; ei < workOrder.length; ei++) {
        var eItems = buildEasyQuestionsForWork(workOrder[ei], poolRozbory, singleWorkMode);
        deck = deck.concat(singleWorkMode ? eItems : shuffleList(eItems));
      }
      if (!singleWorkMode) deck = shuffleList(deck);
      return singleWorkMode ? deck.slice(0, Math.max(len, 8)) : deck.slice(0, len);
    }

    if (diff === 'normal') {
      var nOrder = shuffleList(selectedRozbory);
      for (var ni = 0; ni < nOrder.length; ni++) {
        var nItems = buildNormalItemsForWork(nOrder[ni], poolRozbory, singleWorkMode);
        deck = deck.concat(nItems);
      }
      if (!singleWorkMode) deck = shuffleList(deck);
      return singleWorkMode ? deck.slice(0, Math.max(len, 6)) : deck.slice(0, len);
    }

    // Hard mode
    var hOrder = shuffleList(selectedRozbory);
    for (var hi = 0; hi < hOrder.length; hi++) {
      var hItems = buildHardCardsForWork(hOrder[hi], singleWorkMode);
      deck = deck.concat(hItems);
    }
    return singleWorkMode ? deck : deck.slice(0, len);
  }

  /* ---------- Vyhodnocení Hard karty zpaměti ---------- */
  function normEvalStr(s) {
    return stripDiacritics(s)
      .toLowerCase()
      .replace(/[–—−]/g, '-')
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function stemNormalize(tok) {
    var s = String(tok || '');
    s = s.replace(/ck([yeia]|ou|eho|emu|ym|ych|ymi)?$/, 'k$1');
    return s;
  }

  function evalTokenMatch(userTok, kwTok) {
    if (!userTok || !kwTok) return false;
    if (userTok === kwTok) return true;
    var su = stemNormalize(userTok);
    var sk = stemNormalize(kwTok);
    if (su === sk) return true;
    if (kwTok.length <= 2) return userTok === kwTok;
    if (userTok.length >= 4 && kwTok.length >= 4) {
      if (su.slice(0, 5) === sk.slice(0, 5)) return true;
      if (su.indexOf(sk) === 0 || sk.indexOf(su) === 0) {
        var ratio = Math.min(su.length, sk.length) / Math.max(su.length, sk.length);
        if (ratio >= 0.55) return true;
      }
      if (strSimilarity(su, sk) >= 0.74) return true;
    }
    return false;
  }

  function doesUserMatchPhrase(userNorm, userTokens, phrase) {
    var pNorm = normEvalStr(phrase);
    if (!pNorm) return false;
    if (userNorm.indexOf(pNorm) !== -1) return true;
    var pTokens = pNorm.split(/\s+/).filter(Boolean);
    if (!pTokens.length) return false;
    for (var i = 0; i < pTokens.length; i++) {
      var pt = pTokens[i];
      var hit = false;
      for (var j = 0; j < userTokens.length; j++) {
        if (evalTokenMatch(userTokens[j], pt)) { hit = true; break; }
      }
      if (!hit) return false;
    }
    return true;
  }

  function cjEvaluateHardCard(item, userValuesByKey) {
    var fields = item && Array.isArray(item.fields) ? item.fields : [];
    var vals = userValuesByKey && typeof userValuesByKey === 'object' ? userValuesByKey : {};
    var fieldResults = {};
    var okCount = 0;
    var partialCount = 0;

    for (var fi = 0; fi < fields.length; fi++) {
      var fld = fields[fi];
      var key = fld.key;
      var rawAns = String(vals[key] == null ? '' : vals[key]).trim();
      var userNorm = normEvalStr(rawAns);
      var userTokens = userNorm ? userNorm.split(/\s+/).filter(Boolean) : [];
      var kws = Array.isArray(fld.keywords) ? fld.keywords.filter(Boolean) : [];
      var altGroups = Array.isArray(fld.altKeywords) ? fld.altKeywords : [];

      if (!userNorm) {
        fieldResults[key] = {
          status: 'wrong',
          matched: [],
          missing: kws.slice(),
          canonical: fld.canonical || ''
        };
        continue;
      }

      // Speciální kontrola: záměna žánru za literární druh u pole 'druh'
      if (key === 'druh') {
        var hasCorrectDruh = false;
        for (var ak = 0; ak < altGroups.length; ak++) {
          var grp = altGroups[ak];
          if (Array.isArray(grp) && grp.every(function (p) { return doesUserMatchPhrase(userNorm, userTokens, p); })) {
            hasCorrectDruh = true;
            break;
          }
        }
        if (!hasCorrectDruh && kws.length) {
          hasCorrectDruh = kws.every(function (kw) { return doesUserMatchPhrase(userNorm, userTokens, kw); });
        }
        if (!hasCorrectDruh && /\b(roman|povidk|novel|basen|balad|tragedi|komedi|epos|bajk)\w*\b/.test(userNorm)) {
          fieldResults[key] = {
            status: 'wrong',
            matched: [],
            missing: [kws[0] + ' (pozor: uvedený pojem je literární žánr, ne druh!)'],
            canonical: fld.canonical || ''
          };
          continue;
        }
      }

      var matched = [];
      var missing = [];
      for (var ki = 0; ki < kws.length; ki++) {
        var kw = kws[ki];
        if (doesUserMatchPhrase(userNorm, userTokens, kw)) matched.push(kw);
        else missing.push(kw);
      }

      var altMatched = false;
      if (altGroups.length) {
        for (var ai = 0; ai < altGroups.length; ai++) {
          var ag = altGroups[ai];
          if (Array.isArray(ag) && ag.length && ag.every(function (p) { return doesUserMatchPhrase(userNorm, userTokens, p); })) {
            altMatched = true;
            if (!matched.length) matched.push(ag.join(' '));
            break;
          }
        }
      }

      var status = 'wrong';
      if (altMatched || (kws.length > 0 && matched.length >= Math.max(1, Math.ceil(kws.length * 0.65)))) {
        status = 'ok';
        missing = [];
        okCount++;
      } else if (matched.length > 0) {
        status = 'partial';
        partialCount++;
      } else if (!kws.length && rawAns.length >= 6) {
        status = 'ok';
        okCount++;
      }

      fieldResults[key] = {
        status: status,
        matched: matched,
        missing: missing,
        canonical: fld.canonical || ''
      };
    }

    var totalFields = fields.length;
    var scorePct = totalFields > 0 ? Math.round(((okCount + 0.5 * partialCount) / totalFields) * 100) : 0;
    return {
      isCorrect: scorePct >= 65,
      okCount: okCount,
      partialCount: partialCount,
      totalFields: totalFields,
      scorePct: scorePct,
      fieldResults: fieldResults
    };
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
      '.cj-badge-ok{background:var(--ok-soft);color:var(--term-ok-ink,var(--ok))}',
      '.cj-badge-warn{background:var(--warn-soft);color:var(--term-wait-ink,var(--warn))}',
      '.cj-badge-err{background:var(--danger-soft);color:var(--term-err-ink,var(--danger))}',
      '.cj-trener-top,.cj-trener-rozbor-card{display:flex;flex-direction:column;gap:12px}',
      '.cj-trener-rozbor-card{margin-top:16px}',
      '.cj-trener-work-row{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end}',
      '.cj-trener-work-row .cj-field{flex:1 1 260px}',
      '.cj-trener-actions,.cj-diff-launch-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
      '.cj-rozbor-report{display:flex;flex-direction:column;gap:12px;margin-top:8px;background:var(--bg);border:1px solid var(--line-strong)}',
      '.cj-mistake-list{display:flex;flex-direction:column;gap:8px}',
      '.cj-mistake-alert{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:var(--radius-sm);border:1px solid color-mix(in srgb,var(--danger) 42%,var(--line));background:var(--danger-soft);color:var(--ink)}',
      '.cj-mistake-alert.is-resolved{border-color:color-mix(in srgb,var(--warn) 42%,var(--line));background:var(--warn-soft)}',
      '.cj-mistake-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}',
      '.cj-mistake-diff{display:flex;flex-direction:column;gap:3px;font-size:13.5px;color:var(--ink)}',
      '.cj-mistake-user{color:var(--term-err-ink,var(--danger))}',
      '.cj-mistake-canon{color:var(--term-ok-ink,var(--ok))}',
      '.cj-mistake-exp{margin:0;font-size:13.5px;color:var(--ink);line-height:1.45}',
      '.cj-rozbor-summary-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px;margin-top:8px}',
      '.cj-rozbor-part{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:var(--radius-sm);border:1px solid var(--line);background:var(--bg)}',
      '.cj-rozbor-part h3{margin:0;font-size:14px;color:var(--accent)}',
      '.cj-rozbor-dl{margin:0;display:flex;flex-direction:column;gap:5px;font-size:13px}',
      '.cj-rozbor-dl div{display:flex;flex-direction:column;gap:1px}',
      '.cj-rozbor-dl dt{font-weight:700;color:var(--ink-2);font-size:12px}',
      '.cj-rozbor-dl dd{margin:0;color:var(--ink);overflow-wrap:anywhere}',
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

    var rozborStatusPill = h('span', { class: 'cj-status-pill is-ok', id: 'cj-trener-rozbor-status' });
    var rozborImportBox = h('div', { class: 'cj-trener-import-box', id: 'cj-trener-import-box', hidden: true });
    var rozborSummaryBody = h('div', { class: 'cj-rozbor-summary-grid', id: 'cj-trener-rozbor-summary-grid' });
    var initRozborData = cjGetRozbor(selectedId);
    var rozborSummaryEl = h('details', {
      class: 'peek-panel',
      id: 'cj-trener-rozbor-summary',
      open: Boolean(initRozborData && initRozborData.hasCustom)
    },
      h('summary', { id: 'cj-trener-rozbor-summary-title', text: 'Souhrn maturitního rozboru (I.–III. část)' }),
      rozborSummaryBody
    );

    function appendDlItem(dl, label, val) {
      var clean = String(val == null ? '' : val).trim();
      if (!clean) return;
      dl.appendChild(h('div', null,
        h('dt', { text: label }),
        h('dd', { text: clean })
      ));
    }

    function paintRozborCard() {
      var data = cjGetRozbor(selectedId);
      var eff = data && data.effective;
      var warns = (data && Array.isArray(data.warnings)) ? data.warnings : [];
      var hasCustom = Boolean(data && data.hasCustom);
      var useFix = !hasCustom || !data.custom || data.custom.useCanonicalCorrections !== false;

      if (hasCustom) {
        if (!warns.length) {
          rozborStatusPill.textContent = 'Vlastní .docx bez chyb';
          rozborStatusPill.className = 'cj-status-pill is-ok';
        } else if (useFix) {
          rozborStatusPill.textContent = 'Vlastní .docx · ' + warns.length + ' ' + (warns.length === 1 ? 'chyba opravena' : warns.length <= 4 ? 'chyby opraveny' : 'chyb opraveno');
          rozborStatusPill.className = 'cj-status-pill is-ok';
        } else {
          rozborStatusPill.textContent = 'Vlastní .docx · ' + warns.length + ' upozornění';
          rozborStatusPill.className = 'cj-status-pill is-warn';
        }
      } else if (eff) {
        rozborStatusPill.textContent = 'Ověřený rozbor připraven';
        rozborStatusPill.className = 'cj-status-pill is-ok';
      } else {
        rozborStatusPill.textContent = 'Rozbor zatím chybí';
        rozborStatusPill.className = 'cj-status-pill is-warn';
      }

      clearEl(rozborSummaryBody);
      if (!eff) {
        rozborSummaryBody.appendChild(h('p', {
          class: 'muted-hint',
          text: 'Pro toto dílo zatím není uložený strukturovaný rozbor I.–III. části. Nahraj vlastní .docx soubor.'
        }));
        return;
      }

      var dl1 = h('dl', { class: 'cj-rozbor-dl' });
      appendDlItem(dl1, 'Zasazení výňatku', eff.cast1.zasazeni);
      appendDlItem(dl1, 'Téma', eff.cast1.tema);
      appendDlItem(dl1, 'Motivy', (eff.cast1.motivy || []).join(', '));
      appendDlItem(dl1, 'Časoprostor', eff.cast1.casoprostor);
      appendDlItem(dl1, 'Kompozice', eff.cast1.kompozice);
      appendDlItem(dl1, 'Literární druh', eff.cast1.druh);
      appendDlItem(dl1, 'Literární forma', eff.cast1.forma);
      appendDlItem(dl1, 'Literární žánr', eff.cast1.zanr);

      var dl2 = h('dl', { class: 'cj-rozbor-dl' });
      appendDlItem(dl2, 'Vypravěč / subjekt', eff.cast2.vypravec);
      appendDlItem(dl2, 'Vyprávěcí forma', eff.cast2.vypraveciForma);
      appendDlItem(dl2, 'Hlavní postavy', formatPostavyNote(eff.cast2.postavy));
      appendDlItem(dl2, 'Vyprávěcí způsoby', eff.cast2.vypraveciZpusoby);
      appendDlItem(dl2, 'Typy promluv', eff.cast2.typyPromluv);
      appendDlItem(dl2, 'Veršová výstavba', eff.cast2.versovaVystavba);

      var ctx = eff.cast3.kontext || {};
      var dl3 = h('dl', { class: 'cj-rozbor-dl' });
      appendDlItem(dl3, 'Jazykové prostředky', (eff.cast3.jazyk || []).join('; '));
      appendDlItem(dl3, 'Tropy a figury', (eff.cast3.tropyFigury || []).join('; '));
      appendDlItem(dl3, 'Literární směr', ctx.smer);
      appendDlItem(dl3, 'Století / doba', ctx.stoleti);
      appendDlItem(dl3, 'O autorovi', ctx.autorInfo);
      appendDlItem(dl3, 'Další díla', (ctx.dalsiDila || []).join(', '));
      appendDlItem(dl3, 'Současníci', (ctx.soucasnici || []).join(', '));

      rozborSummaryBody.appendChild(h('section', { class: 'cj-rozbor-part', id: 'cj-trener-rozbor-part-1' },
        h('h3', { text: 'I. část – Dílo a výňatek' }),
        dl1
      ));
      rozborSummaryBody.appendChild(h('section', { class: 'cj-rozbor-part', id: 'cj-trener-rozbor-part-2' },
        h('h3', { text: 'II. část – Vypravěč a postavy' }),
        dl2
      ));
      rozborSummaryBody.appendChild(h('section', { class: 'cj-rozbor-part', id: 'cj-trener-rozbor-part-3' },
        h('h3', { text: 'III. část – Jazyk a kontext' }),
        dl3
      ));
    }

    function syncTrenerFieldsFromEntry() {
      excerptTa.value = entry.text;
      autosizeTa(excerptTa);
      for (var i = 0; i < steps.length; i++) {
        var stp = steps[i];
        var sid = String(stp.id || i).replace(/[^a-zA-Z0-9_-]/g, '-');
        var chkEl = document.getElementById('cj-trener-chk-' + sid);
        var cardEl = document.getElementById('cj-trener-step-' + sid);
        var noteEl = document.getElementById('cj-trener-note-' + sid);
        var isDone = Boolean(entry.checks[stp.id]);
        if (chkEl) chkEl.checked = isDone;
        if (cardEl) cardEl.classList.toggle('is-done', isDone);
        if (noteEl) {
          noteEl.value = entry.notes[stp.id] || '';
          autosizeTa(noteEl);
        }
      }
      updateProgress();
    }

    function renderTrenerReport() {
      var data = cjGetRozbor(selectedId);
      if (data && data.hasCustom) {
        rozborImportBox.hidden = false;
        cjRenderRozborImportReport(rozborImportBox, selectedId, function (action) {
          if (action === 'toggle-fix') {
            paintRozborCard();
            syncTrenerFieldsFromEntry();
          }
        });
      } else {
        clearEl(rozborImportBox);
        rozborImportBox.hidden = true;
      }
    }

    var uploadRozborInput = h('input', {
      type: 'file',
      id: 'cj-trener-upload-rozbor-input',
      accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      hidden: true,
      onchange: function (ev) {
        var file = ev.target && ev.target.files ? ev.target.files[0] : null;
        if (ev.target) ev.target.value = '';
        if (!file) return;
        file.arrayBuffer().then(function (buf) {
          return cjParseRozborDocx(buf, file.name);
        }).then(function (parsed) {
          if (!parsed) {
            toast('Soubor „' + file.name + '“ se nepodařilo přečíst.', 'error');
            return;
          }
          if (!parsed.workId) parsed.workId = selectedId;
          var res = cjApplyRozborImport(parsed, { workId: parsed.workId, useCanonicalCorrections: true });
          var matched = findWorkById(res.workId);
          var label = matched ? matched.nazev : ('Dílo #' + res.workId);
          var warnCnt = res.warnings ? res.warnings.length : 0;
          if (res.workId !== selectedId) {
            navigateTo('#/trener/' + res.workId);
          }
          viewTrener(target, res.workId);
          toast('Rozbor díla „' + label + '“ byl nahrán' + (warnCnt ? ' (nalezeno ' + warnCnt + ' upozornění ke kontrole).' : ' bez nalezených chyb.'));
        }).catch(function (err) {
          toast('Import rozboru .docx selhal: ' + (err && err.message ? err.message : String(err)), 'error');
        });
      }
    });

    var uploadRozborBtn = h('button', {
      class: 'btn btn-sm',
      id: 'cj-trener-upload-rozbor-btn',
      type: 'button',
      onclick: function () { uploadRozborInput.click(); }
    }, 'Nahrát rozbor .docx');

    var rozborCard = h('section', {
      class: 'panel cj-trener-rozbor-card',
      id: 'cj-trener-rozbor-card',
      'aria-labelledby': 'cj-trener-rozbor-heading'
    },
      h('div', { class: 'panel-head' },
        h('h2', { id: 'cj-trener-rozbor-heading', text: 'Maturitní rozbor (I.–III. část) & Nahrání .docx' }),
        rozborStatusPill
      ),
      h('div', { class: 'cj-diff-launch-row', id: 'cj-trener-quiz-launch' },
        h('a', { class: 'btn btn-primary btn-sm', id: 'cj-trener-quiz-easy', href: '#/kviz/rozbor-' + selectedId + '?diff=easy', text: 'Kvíz Easy (základ)' }),
        h('a', { class: 'btn btn-sm', id: 'cj-trener-quiz-normal', href: '#/kviz/rozbor-' + selectedId + '?diff=normal', text: 'Kvíz Normal (I.–III. část)' }),
        h('a', { class: 'btn btn-sm', id: 'cj-trener-quiz-hard', href: '#/kviz/rozbor-' + selectedId + '?diff=hard', text: 'Kvíz Hard (zpaměti)' }),
        uploadRozborBtn,
        uploadRozborInput
      ),
      rozborImportBox,
      rozborSummaryEl
    );

    paintRozborCard();
    renderTrenerReport();

    updateProgress();
    target.appendChild(headSection);
    target.appendChild(workPanel);
    target.appendChild(rozborCard);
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
  root.cjGetRozbor = cjGetRozbor;
  root.cjParseRozborDocx = cjParseRozborDocx;
  root.cjCheckRozborMistakes = cjCheckRozborMistakes;
  root.cjApplyRozborImport = cjApplyRozborImport;
  root.cjRenderRozborImportReport = cjRenderRozborImportReport;
  root.cjBuildRozborQuizDeck = cjBuildRozborQuizDeck;
  root.cjEvaluateHardCard = cjEvaluateHardCard;
  root.CjCetba = {
    effectiveRulesMode: cjEffectiveRulesMode,
    validateSeznam: cjValidateSeznam,
    myWorkIds: cjMyWorkIds,
    parseDocxForm: parseDocxForm,
    buildFormDocx: buildFormDocx,
    exportFormDocx: exportFormDocx,
    matchWorkFromText: matchWorkFromText,
    buildSampleWorks: buildSampleWorks,
    getRozbor: cjGetRozbor,
    parseRozborDocx: cjParseRozborDocx,
    checkRozborMistakes: cjCheckRozborMistakes,
    applyRozborImport: cjApplyRozborImport,
    renderRozborImportReport: cjRenderRozborImportReport,
    buildRozborQuizDeck: cjBuildRozborQuizDeck,
    evaluateHardCard: cjEvaluateHardCard
  };
})(typeof window !== 'undefined' ? window : globalThis);
