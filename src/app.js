/* Maturita IT (OS a AS) – aplikace (vanilla JS, offline). Části: utils, úložiště, předměty, IndexedDB, nahrávání, router, pohledy. */
(function () {
'use strict';

/* ======================================================================
   Pomocné funkce
   ====================================================================== */
const STATUSES = [
  { key: 'nenacviceno', label: 'Nenacvičeno', short: 'Nenacvičeno' },
  { key: 'nacvicuji', label: 'Nacvičuji', short: 'Nacvičuji' },
  { key: 'umim', label: 'Umím', short: 'Umím' }
];
const TOTAL_SEC = 15 * 60;
const TOL_SEC = 20;

const $ = (s, r) => (r || document).querySelector(s);
const clone = (o) => JSON.parse(JSON.stringify(o));

function h(tag, props) {
  const el = document.createElement(tag);
  if (props) {
    for (const k of Object.keys(props)) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'hidden' || k === 'selected') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
  }
  for (let i = 2; i < arguments.length; i++) append(el, arguments[i]);
  return el;
}
function append(el, kid) {
  if (kid == null || kid === false) return;
  if (Array.isArray(kid)) kid.forEach((k) => append(el, k));
  else if (kid instanceof Node) el.appendChild(kid);
  else el.appendChild(document.createTextNode(String(kid)));
}
function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }

function isInsideClosedBacktick(str, targetIdx) {
  let i = 0;
  while (i < str.length) {
    const start = str.indexOf('`', i);
    if (start === -1 || start >= targetIdx) return false;
    const end = str.indexOf('`', start + 1);
    if (end === -1) return false;
    if (end > targetIdx) return true;
    i = end + 1;
  }
  return false;
}

function findLeadInEnd(str) {
  let pos = 0;
  while (pos <= 60) {
    const idx = str.indexOf(': ', pos);
    if (idx === -1 || idx > 60) return -1;
    if (idx >= 2) {
      const prefix = str.slice(0, idx);
      if (!/[\r\n]/.test(prefix) && !isInsideClosedBacktick(str, idx)) {
        const cleanPrefix = prefix.replace(/`/g, '').trim();
        if (
          cleanPrefix.length >= 2 &&
          !/:\/\//.test(cleanPrefix) &&
          !/^mailto:/i.test(cleanPrefix) &&
          str.slice(idx + 2, idx + 4) !== '//' &&
          !/^\d{1,2}:\d{2}/.test(cleanPrefix)
        ) {
          return idx;
        }
      }
    }
    pos = idx + 2;
  }
  return -1;
}

function appendInlineCode(parent, str) {
  let i = 0;
  while (i < str.length) {
    const start = str.indexOf('`', i);
    if (start === -1) {
      if (i < str.length) parent.appendChild(document.createTextNode(str.slice(i)));
      break;
    }
    const end = str.indexOf('`', start + 1);
    if (end === -1) {
      parent.appendChild(document.createTextNode(str.slice(i)));
      break;
    }
    if (start > i) parent.appendChild(document.createTextNode(str.slice(i, start)));
    if (end === start + 1) {
      parent.appendChild(document.createTextNode('``'));
    } else {
      parent.appendChild(h('code', { class: 'inline-code', text: str.slice(start + 1, end) }));
    }
    i = end + 1;
  }
}

function renderRich(text, opts) {
  const s = String(text == null ? '' : text);
  const frag = document.createDocumentFragment();
  const allowLeadIn = !opts || opts.leadIn !== false;
  const colonIdx = allowLeadIn ? findLeadInEnd(s) : -1;
  if (colonIdx !== -1) {
    const strong = h('strong', { class: 'lead-in' });
    appendInlineCode(strong, s.slice(0, colonIdx + 1));
    frag.appendChild(strong);
    appendInlineCode(frag, s.slice(colonIdx + 1));
  } else {
    appendInlineCode(frag, s);
  }
  return frag;
}

function pad(n) { return n < 10 ? '0' + n : String(n); }
function fmtClock(sec) {
  sec = Math.max(0, Math.round(sec));
  return Math.floor(sec / 60) + ':' + pad(sec % 60);
}
function fmtSigned(sec) {
  const r = Math.round(sec);
  return (r < 0 ? '+' : '') + fmtClock(Math.abs(r));
}
function fmtLong(sec) {
  sec = Math.round(sec);
  if (sec < 3600) return fmtClock(sec);
  const hh = Math.floor(sec / 3600), mm = Math.floor((sec % 3600) / 60);
  return hh + ' h ' + pad(mm) + ' min';
}
function fmtMin(m) { return String(Math.round(m * 10) / 10).replace('.', ',') + ' min'; }
function fmtDate(iso) {
  try {
    return new Date(iso).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch (e) { return iso; }
}
function plural(n, f) { return n + ' ' + (n === 1 ? f[0] : n >= 2 && n <= 4 ? f[1] : f[2]); }
function pad2(n) { return n < 10 ? '0' + n : String(n); }
function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function debounce(fn, ms) {
  let t;
  const d = function () { clearTimeout(t); t = setTimeout(fn, ms); };
  d.flush = function () { if (t) { clearTimeout(t); t = null; fn(); } };
  return d;
}
function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = h('a', { id: uid('dl_'), href: url, download: name });
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 10000);
}
function autosize(ta) {
  ta.style.height = 'auto';
  if (ta.scrollHeight) ta.style.height = ta.scrollHeight + 2 + 'px';
}
function fitAll(root) {
  (root || document).querySelectorAll('textarea.auto').forEach(autosize);
}
let fitTimer;
window.addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(() => fitAll(), 120); });

/* ======================================================================
   Toasty a dialogy
   ====================================================================== */
function toast(msg, kind) {
  const box = $('#toasts');
  const t = h('div', { class: 'toast' + (kind ? ' toast-' + kind : ''), text: msg });
  box.appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, kind === 'error' ? 6000 : 3200);
}

function confirmDialog(o) {
  return new Promise((resolve) => {
    if (typeof HTMLDialogElement === 'undefined') { resolve(window.confirm(o.title + '\n' + (o.text || ''))); return; }
    const dlg = h('dialog', { class: 'dialog', id: 'confirm-dialog', 'aria-labelledby': 'confirm-title' },
      h('form', { method: 'dialog', class: 'dialog-body' },
        h('h2', { id: 'confirm-title', class: 'dialog-title', text: o.title }),
        o.text ? h('p', { class: 'dialog-text', text: o.text }) : null,
        h('div', { class: 'dialog-actions' },
          h('button', { class: 'btn', id: 'confirm-cancel', type: 'submit', value: 'no', text: o.cancel || 'Zrušit' }),
          h('button', { class: 'btn ' + (o.danger ? 'btn-danger' : 'btn-primary'), id: 'confirm-ok', type: 'submit', value: 'yes', text: o.ok || 'Potvrdit' }))));
    dlg.addEventListener('close', () => { const r = dlg.returnValue === 'yes'; dlg.remove(); resolve(r); });
    document.body.appendChild(dlg);
    dlg.showModal();
    $('#confirm-cancel', dlg).focus();
  });
}

/* ======================================================================
   Úložiště (localStorage) – úpravy, poznámky, pokrok, pokusy (OS i AS)
   ====================================================================== */
const LS_KEY = 'mos.data.v1';
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }

function emptyQuizStore() {
  return { stats: {}, edits: {}, custom: {}, deleted: [], last: { len: 10, mode: 'mix' } };
}
function emptySubjectStore() {
  return { edits: {}, notes: {}, progress: {}, attempts: [], quiz: emptyQuizStore() };
}
function emptyStore() {
  return { v: 2, activeSubject: 'os', subjects: { os: emptySubjectStore(), as: emptySubjectStore() } };
}
function sanitizeQuizStat(st) {
  if (!st || typeof st !== 'object') return null;
  const box = Math.max(0, Math.min(5, Math.floor(Number(st.box) || 0)));
  const seen = Math.max(0, Math.floor(Number(st.seen) || 0));
  const wrong = Math.max(0, Math.floor(Number(st.wrong) || 0));
  const due = typeof st.due === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(st.due) ? st.due : null;
  return { box: box, due: due, seen: seen, wrong: wrong };
}
function sanitizeQuizItem(it, fallbackQid) {
  if (!it || typeof it !== 'object') return null;
  const typ = it.typ === 'abcd' || it.typ === 'pn' || it.typ === 'karta' ? it.typ : null;
  if (!typ || it.id == null) return null;
  const qid = Number(it.qid != null ? it.qid : fallbackQid);
  if (!isFinite(qid) || qid <= 0) return null;
  const blokRaw = it.blok;
  const blok = blokRaw != null && blokRaw !== '' && isFinite(Number(blokRaw)) && Number(blokRaw) >= 0
    ? Math.floor(Number(blokRaw))
    : null;
  const out = {
    id: String(it.id),
    qid: qid,
    typ: typ,
    otazka: String(it.otazka == null ? '' : it.otazka),
    vysvetleni: String(it.vysvetleni == null ? '' : it.vysvetleni),
    blok: blok
  };
  if (typ === 'abcd') {
    const opts = Array.isArray(it.moznosti) ? it.moznosti.slice(0, 4).map((x) => String(x == null ? '' : x)) : [];
    while (opts.length < 4) opts.push('');
    const sp = Math.floor(Number(it.spravne));
    out.moznosti = opts;
    out.spravne = isFinite(sp) && sp >= 0 && sp <= 3 ? sp : 0;
  } else if (typ === 'pn') {
    out.spravne = Boolean(it.spravne);
  } else {
    out.odpoved = String(it.odpoved == null ? '' : it.odpoved);
  }
  return out;
}
function sanitizeQuizStore(q) {
  const res = emptyQuizStore();
  if (!q || typeof q !== 'object') return res;
  if (q.stats && typeof q.stats === 'object') {
    Object.keys(q.stats).forEach((id) => {
      const st = sanitizeQuizStat(q.stats[id]);
      if (st) res.stats[id] = st;
    });
  }
  if (q.edits && typeof q.edits === 'object') {
    Object.keys(q.edits).forEach((id) => {
      const raw = q.edits[id];
      const item = sanitizeQuizItem(Object.assign({ id: id }, raw), raw && raw.qid);
      if (item) res.edits[id] = item;
    });
  }
  if (q.custom && typeof q.custom === 'object') {
    Object.keys(q.custom).forEach((k) => {
      const qid = Number(k);
      const arr = q.custom[k];
      if (!isFinite(qid) || !Array.isArray(arr)) return;
      const clean = arr.map((it) => sanitizeQuizItem(it, qid)).filter(Boolean);
      if (clean.length) res.custom[qid] = clean;
    });
  }
  if (Array.isArray(q.deleted)) {
    const seen = new Set();
    q.deleted.forEach((id) => {
      if (id == null) return;
      const s = String(id);
      if (!seen.has(s)) { seen.add(s); res.deleted.push(s); }
    });
  }
  if (q.last && typeof q.last === 'object') {
    const len = Number(q.last.len);
    res.last.len = len === 5 || len === 10 || len === 20 ? len : 10;
    if (typeof q.last.mode === 'string' && q.last.mode) res.last.mode = q.last.mode;
  }
  return res;
}
function sanitizeSubjectStore(o) {
  const s = emptySubjectStore();
  if (!o || typeof o !== 'object') return s;
  if (o.edits && typeof o.edits === 'object') s.edits = o.edits;
  if (o.notes && typeof o.notes === 'object') s.notes = o.notes;
  if (o.progress && typeof o.progress === 'object') s.progress = o.progress;
  if (Array.isArray(o.attempts)) s.attempts = o.attempts.filter((a) => a && typeof a === 'object' && a.qid != null);
  s.quiz = sanitizeQuizStore(o.quiz);
  return s;
}
function sanitizeStore(o) {
  const s = emptyStore();
  if (!o || typeof o !== 'object') return s;
  s.activeSubject = o.activeSubject === 'as' ? 'as' : 'os';
  if (o.subjects && typeof o.subjects === 'object') {
    s.subjects.os = sanitizeSubjectStore(o.subjects.os);
    s.subjects.as = sanitizeSubjectStore(o.subjects.as);
  } else if (o.edits || o.notes || o.progress || o.attempts || o.quiz) {
    // Zpětná kompatibilita: původní v1 úložiště/záloha patří předmětu OS
    s.subjects.os = sanitizeSubjectStore(o);
  }
  return s;
}
let store;
try {
  const parsedInit = JSON.parse(lsGet(LS_KEY) || 'null');
  store = sanitizeStore(parsedInit);
  if (parsedInit && typeof parsedInit === 'object' && !parsedInit.subjects && (parsedInit.edits || parsedInit.notes || parsedInit.progress || parsedInit.attempts || parsedInit.quiz)) {
    lsSet(LS_KEY, JSON.stringify(store));
  }
} catch (e) { store = emptyStore(); }
let saveWarned = false;
function saveNow() {
  const ok = lsSet(LS_KEY, JSON.stringify(store));
  if (!ok && !saveWarned) { saveWarned = true; toast('Data se nepodařilo uložit do prohlížeče (úložiště je zakázané nebo plné).', 'error'); }
}
const saveSoon = debounce(saveNow, 250);
window.addEventListener('pagehide', () => saveSoon.flush());
window.addEventListener('beforeunload', (e) => {
  saveSoon.flush();
  if (exam && (exam.phase === 'prep' || exam.phase === 'speech')) { e.preventDefault(); e.returnValue = ''; }
});

/* ---------- Předměty a otázky ---------- */
function normBlock(b) {
  b = b || {};
  const m = parseFloat(String(b.minuty).replace(',', '.'));
  return {
    nadpis: String(b.nadpis == null ? '' : b.nadpis),
    minuty: isFinite(m) && m > 0 ? m : 1,
    body: Array.isArray(b.body) ? b.body.map(String) : [],
    priklady: Array.isArray(b.priklady) ? b.priklady.map(String) : []
  };
}
function buildQuestions(raw) {
  return (Array.isArray(raw) ? raw : []).filter((q) => q && q.id != null).map((q) => ({
    id: Number(q.id),
    skupina: q.skupina || 'Obecné',
    nazev: String(q.nazev || ''),
    bloky: (Array.isArray(q.bloky) ? q.bloky : []).map(normBlock),
    doplnujici: Array.isArray(q.doplnujici) ? q.doplnujici.map(String) : []
  })).sort((a, b) => a.id - b.id);
}
function buildQuizMap(raw) {
  const map = {};
  (Array.isArray(raw) ? raw : []).forEach((entry) => {
    if (!entry || entry.qid == null || !Array.isArray(entry.items)) return;
    const qid = Number(entry.qid);
    if (!isFinite(qid) || qid <= 0) return;
    if (!map[qid]) map[qid] = [];
    const seenIds = new Set(map[qid].map((x) => x.id));
    entry.items.forEach((it) => {
      const clean = sanitizeQuizItem(it, qid);
      if (clean && !seenIds.has(clean.id)) {
        seenIds.add(clean.id);
        map[qid].push(clean);
      }
    });
  });
  return map;
}

const SUBJECTS = {
  os: {
    key: 'os',
    code: 'OS',
    name: 'Operační systémy',
    groups: ['Obecné', 'DOS', 'Windows', 'Linux', 'Mobil'],
    questions: buildQuestions(window.QUESTIONS),
    quiz: Array.isArray(window.QUIZ) ? window.QUIZ : [],
    quizMap: buildQuizMap(window.QUIZ)
  },
  as: {
    key: 'as',
    code: 'AS',
    name: 'Aplikační software',
    groups: ['Obecné', 'Word & DTP', 'Excel', 'Access', 'PowerPoint', 'Web & Média'],
    questions: buildQuestions(window.AS_QUESTIONS),
    quiz: Array.isArray(window.AS_QUIZ) ? window.AS_QUIZ : [],
    quizMap: buildQuizMap(window.AS_QUIZ)
  }
};

const AS_GUIDE_BY_QID = (function () {
  const map = {};
  const raw = Array.isArray(window.AS_GUIDES) ? window.AS_GUIDES : [];
  raw.forEach((g) => {
    if (!g || g.qid == null) return;
    const qid = Number(g.qid);
    if (isFinite(qid) && qid > 0) map[qid] = g;
  });
  return map;
})();

function activeSubjectKey() { return store && store.activeSubject === 'as' ? 'as' : 'os'; }
function curSubj() { return SUBJECTS[activeSubjectKey()]; }
function subjStore() {
  const k = activeSubjectKey();
  if (!store.subjects) store.subjects = { os: emptySubjectStore(), as: emptySubjectStore() };
  if (!store.subjects[k]) store.subjects[k] = emptySubjectStore();
  return store.subjects[k];
}
function BASE() { return curSubj().questions; }
function GROUPS() { return curSubj().groups; }
function BASE_QUIZ_BY_QID() { return curSubj().quizMap; }
function guideFor(qid) { return activeSubjectKey() === 'as' ? (AS_GUIDE_BY_QID[qid] || null) : null; }

function baseQ(id) { return BASE().find((q) => q.id === id); }
function isEdited(id) { return !!subjStore().edits[id]; }
/** Efektivní otázka (s úpravami uživatele). clean=true odstraní prázdné řádky (pro export, zkoušku). */
function eff(id, clean) {
  const b = baseQ(id);
  if (!b) return null;
  const st = subjStore();
  const e = st.edits[id] || {};
  let bloky = Array.isArray(e.bloky) ? e.bloky.map(normBlock) : clone(b.bloky);
  let dopl = Array.isArray(e.doplnujici) ? e.doplnujici.map(String) : clone(b.doplnujici);
  if (clean) {
    const nz = (s) => s.trim() !== '';
    bloky = bloky.map((x) => ({ nadpis: x.nadpis, minuty: x.minuty, body: x.body.filter(nz), priklady: x.priklady.filter(nz) }));
    dopl = dopl.filter(nz);
  }
  return { id: b.id, skupina: b.skupina, nazev: b.nazev, bloky: bloky, doplnujici: dopl, poznamky: st.notes[id] || '' };
}
function exportQ(id) {
  const q = eff(id, true);
  if (!q) return null;
  const s = curSubj();
  return Object.assign({}, q, { kod: s.code, predmet: s.name });
}
function statusOf(id) { const p = subjStore().progress[id]; return p && p.status ? p.status : 'nenacviceno'; }
function setStatus(id, s) { subjStore().progress[id] = Object.assign({}, subjStore().progress[id], { status: s }); saveSoon(); }
function statusLabel(k) { const s = STATUSES.find((x) => x.key === k); return s ? s.label : k; }
function attemptsOf(id) { return subjStore().attempts.filter((a) => a.qid === id).sort((a, b) => String(a.date).localeCompare(String(b.date))); }
function qStats(id) {
  const at = attemptsOf(id);
  const last = at[at.length - 1] || null;
  let bestRating = 0, bestDur = null;
  at.forEach((a) => {
    if (a.rating > bestRating) bestRating = a.rating;
    if (a.duration > 0 && (bestDur == null || Math.abs(a.duration - TOTAL_SEC) < Math.abs(bestDur - TOTAL_SEC))) bestDur = a.duration;
  });
  return { n: at.length, last: last, lastRating: last ? last.rating : 0, bestRating: bestRating, lastDur: last ? last.duration : null, bestDur: bestDur };
}
function blockHue(i, n) { return n <= 1 ? 196 : Math.round(200 - (i * 165) / (n - 1)); }
function totalMin(bloky) { return bloky.reduce((s, b) => s + (Number(b.minuty) || 0), 0); }

/* ---------- Kvíz a Leitnerovo opakování ---------- */
const LEITNER_INTERVALS = [0, 1, 2, 4, 8, 16];
const QUIZ_LENGTHS = [5, 10, 20];

function localDateStr(d) {
  const dt = d || new Date();
  return dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate());
}
function addDays(ymd, days) {
  const parts = String(ymd).split('-').map(Number);
  const dt = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
  dt.setDate(dt.getDate() + days);
  return localDateStr(dt);
}

function baseQuizFor(qid) { return BASE_QUIZ_BY_QID()[qid] || []; }
function quizTypeLabel(typ) {
  if (typ === 'abcd') return 'ABCD';
  if (typ === 'pn') return 'Pravda / Nepravda';
  return 'Kartička';
}
function quizCorrectText(item) {
  if (!item) return '';
  if (item.typ === 'abcd') return (item.moznosti && item.moznosti[item.spravne]) || '';
  if (item.typ === 'pn') return item.spravne ? 'Pravda' : 'Nepravda';
  return item.odpoved || '';
}
function effQuizItems(qid) {
  const qz = subjStore().quiz;
  const del = new Set(qz.deleted || []);
  const out = [];
  baseQuizFor(qid).forEach((it) => {
    if (del.has(it.id)) return;
    const ed = qz.edits[it.id];
    if (ed) out.push(Object.assign({}, clone(ed), { id: it.id, qid: qid, isCustom: false, isEdited: true }));
    else out.push(Object.assign({}, clone(it), { isCustom: false, isEdited: false }));
  });
  const cust = qz.custom[qid];
  if (Array.isArray(cust)) {
    cust.forEach((it) => {
      if (!del.has(it.id)) out.push(Object.assign({}, clone(it), { qid: qid, isCustom: true, isEdited: false }));
    });
  }
  return out;
}
function allQuizQids() {
  const set = new Set();
  BASE().forEach((q) => set.add(q.id));
  Object.keys(BASE_QUIZ_BY_QID()).forEach((k) => set.add(Number(k)));
  Object.keys(subjStore().quiz.custom || {}).forEach((k) => set.add(Number(k)));
  return Array.from(set).filter((n) => isFinite(n) && n > 0).sort((a, b) => a - b);
}
function allEffQuizItems() {
  const out = [];
  allQuizQids().forEach((qid) => {
    effQuizItems(qid).forEach((it) => out.push(it));
  });
  return out;
}
function quizStat(id) {
  const qz = subjStore().quiz;
  const st = qz.stats && qz.stats[id];
  return st ? { box: Number(st.box) || 0, due: st.due || null, seen: Number(st.seen) || 0, wrong: Number(st.wrong) || 0 } : { box: 0, due: null, seen: 0, wrong: 0 };
}
function recordQuizAnswer(id, isCorrect) {
  const today = localDateStr();
  const st = quizStat(id);
  if (isCorrect) {
    st.box = Math.min(5, st.box + 1);
    st.due = addDays(today, LEITNER_INTERVALS[st.box]);
    st.seen += 1;
  } else {
    st.box = 0;
    st.due = today;
    st.seen += 1;
    st.wrong += 1;
  }
  subjStore().quiz.stats[id] = st;
  saveNow();
  return st;
}
function shuffleArr(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function selectQuizItems(pool, limit) {
  const today = localDateStr();
  const due = [];
  const unseen = [];
  const rest = [];
  pool.forEach((it) => {
    const st = quizStat(it.id);
    if (st.seen === 0) unseen.push(it);
    else if (st.due && st.due <= today) due.push(it);
    else rest.push(it);
  });
  const sortByBox = (arr) => shuffleArr(arr).sort((a, b) => quizStat(a.id).box - quizStat(b.id).box);
  const ordered = sortByBox(due).concat(shuffleArr(unseen)).concat(sortByBox(rest));
  return ordered.slice(0, Math.max(1, limit || 10));
}
function getWrongQuizItems() {
  const all = allEffQuizItems();
  const active = all.filter((it) => {
    const st = quizStat(it.id);
    return st.wrong > 0 && st.box < 3;
  });
  if (active.length) return active;
  return all.filter((it) => quizStat(it.id).wrong > 0);
}
function computeQuizSummary(items) {
  const today = localDateStr();
  let seenItems = 0, totalSeen = 0, totalWrong = 0, mastered = 0, due = 0;
  items.forEach((it) => {
    const st = quizStat(it.id);
    if (st.seen > 0) {
      seenItems += 1;
      totalSeen += st.seen;
      totalWrong += st.wrong;
      if (st.box >= 3) mastered += 1;
      if (st.due && st.due <= today) due += 1;
    }
  });
  const accuracy = totalSeen > 0 ? Math.round((Math.max(0, totalSeen - totalWrong) / totalSeen) * 100) : null;
  return { total: items.length, seenItems: seenItems, totalSeen: totalSeen, totalWrong: totalWrong, mastered: mastered, due: due, accuracy: accuracy };
}
function hasTopicQuizChanges(qid) {
  const qz = subjStore().quiz;
  const baseIds = new Set(baseQuizFor(qid).map((it) => it.id));
  if ((qz.deleted || []).some((id) => baseIds.has(id))) return true;
  if (Object.keys(qz.edits || {}).some((id) => baseIds.has(id))) return true;
  if (Array.isArray(qz.custom[qid]) && qz.custom[qid].length > 0) return true;
  return false;
}

/* ======================================================================
   IndexedDB – nahrávky
   ====================================================================== */
const DB = {
  db: null,
  available: !!window.indexedDB,
  open() {
    if (this.db) return Promise.resolve(this.db);
    if (!this.available) return Promise.reject(new Error('IndexedDB není dostupná'));
    return new Promise((resolve, reject) => {
      let req;
      try { req = indexedDB.open('maturita-os', 1); } catch (e) { reject(e); return; }
      req.onupgradeneeded = () => {
        const st = req.result.createObjectStore('recs', { keyPath: 'id', autoIncrement: true });
        st.createIndex('qid', 'qid');
      };
      req.onsuccess = () => { this.db = req.result; resolve(this.db); };
      req.onerror = () => reject(req.error || new Error('IndexedDB chyba'));
    });
  },
  run(mode, fn) {
    return this.open().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction('recs', mode);
      const r = fn(tx.objectStore('recs'));
      tx.oncomplete = () => resolve(r && r.result);
      tx.onerror = tx.onabort = () => reject(tx.error || new Error('IndexedDB transakce selhala'));
    }));
  },
  add(rec) { return this.run('readwrite', (s) => s.add(rec)); },
  all() { return this.run('readonly', (s) => s.getAll()).then((a) => (a || []).sort((x, y) => String(y.created).localeCompare(String(x.created)))); },
  del(id) { return this.run('readwrite', (s) => s.delete(id)); }
};

/* ======================================================================
   Nahrávání hlasu
   ====================================================================== */
function micErrorMessage(err) {
  const n = err && (err.name || err.code);
  if (n === 'unsupported') return 'Nahrávání hlasu tento prohlížeč nepodporuje. Zkus aktuální Chrome, Edge nebo Firefox.';
  if (n === 'NotAllowedError' || n === 'SecurityError' || n === 'PermissionDeniedError') return 'Přístup k mikrofonu je zamítnutý. Povol mikrofon v nastavení prohlížeče (ikona zámku u adresy) a zkus to znovu.';
  if (n === 'NotFoundError' || n === 'DevicesNotFoundError' || n === 'OverconstrainedError') return 'Nenašel jsem žádný mikrofon. Připoj mikrofon nebo sluchátka s mikrofonem a zkus to znovu.';
  if (n === 'NotReadableError' || n === 'AbortError') return 'Mikrofon je právě používaný jinou aplikací nebo se ho nepodařilo spustit.';
  return 'Mikrofon se nepodařilo spustit' + (err && err.message ? ' (' + err.message + ')' : '') + '. Zkouška poběží bez nahrávání.';
}
function pickMime() {
  if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
  const c = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
  for (let i = 0; i < c.length; i++) { try { if (MediaRecorder.isTypeSupported(c[i])) return c[i]; } catch (e) { /* ignore */ } }
  return '';
}
function createRecorder() {
  let stream = null, mr = null, chunks = [], t0 = 0, acc = 0, running = false, mime = '';
  const api = {
    get active() { return !!mr && mr.state !== 'inactive'; },
    async start() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
        const e = new Error('unsupported'); e.code = 'unsupported'; throw e;
      }
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mime = pickMime();
      try { mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined); } catch (e) { api.cancel(); throw e; }
      chunks = [];
      mr.ondataavailable = (ev) => { if (ev.data && ev.data.size) chunks.push(ev.data); };
      mr.start(1000);
      t0 = performance.now(); acc = 0; running = true;
    },
    pause() { if (mr && mr.state === 'recording') { mr.pause(); acc += performance.now() - t0; running = false; } },
    resume() { if (mr && mr.state === 'paused') { mr.resume(); t0 = performance.now(); running = true; } },
    elapsed() { return (acc + (running ? performance.now() - t0 : 0)) / 1000; },
    stop() {
      return new Promise((resolve) => {
        if (!mr || mr.state === 'inactive') { resolve(null); return; }
        const dur = api.elapsed();
        mr.onstop = () => {
          if (stream) stream.getTracks().forEach((t) => t.stop());
          const type = (mr && mr.mimeType) || mime || 'audio/webm';
          const blob = new Blob(chunks, { type: type });
          mr = null; stream = null; running = false;
          resolve(blob.size ? { blob: blob, duration: dur, mime: type } : null);
        };
        try { mr.stop(); } catch (e) { resolve(null); }
      });
    },
    cancel() {
      try { if (mr && mr.state !== 'inactive') { mr.onstop = null; mr.stop(); } } catch (e) { /* ignore */ }
      if (stream) stream.getTracks().forEach((t) => t.stop());
      mr = null; stream = null; running = false;
    }
  };
  return api;
}
async function saveRecording(res, qid, extra) {
  const rec = Object.assign(
    { subject: activeSubjectKey(), qid: qid, created: new Date().toISOString(), duration: res.duration, mime: res.mime, size: res.blob.size, blob: res.blob },
    extra || {}
  );
  rec.id = await DB.add(rec);
  return rec;
}
function recExt(mime) { return /mp4/.test(mime) ? 'm4a' : /ogg/.test(mime) ? 'ogg' : 'webm'; }

/* ======================================================================
   Motiv
   ====================================================================== */
function currentTheme() {
  const t = document.documentElement.dataset.theme;
  if (t === 'light' || t === 'dark') return t;
  return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function paintThemeButton() {
  const t = currentTheme();
  const b = $('#theme-toggle');
  $('#theme-toggle-label').textContent = t === 'dark' ? 'Světlý' : 'Tmavý';
  b.setAttribute('aria-label', t === 'dark' ? 'Přepnout na světlý motiv' : 'Přepnout na tmavý motiv');
}
$('#theme-toggle').addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  lsSet('mos.theme', next);
  paintThemeButton();
});
if (window.matchMedia) {
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const f = () => paintThemeButton();
  if (mq.addEventListener) mq.addEventListener('change', f); else if (mq.addListener) mq.addListener(f);
}
paintThemeButton();

/* ======================================================================
   Rychlost (?speed=N) a zvuk
   ====================================================================== */
const SPEED = (function () {
  try {
    const v = parseFloat(new URLSearchParams(location.search).get('speed'));
    return isFinite(v) && v > 0 ? Math.min(v, 1000) : 1;
  } catch (e) { return 1; }
})();
if (SPEED !== 1) {
  const b = $('#speed-banner');
  b.textContent = 'Testovací režim: časovače běží ' + SPEED + '× rychleji.';
  b.hidden = false;
}
let audioCtx = null;
function beep(times, freq) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    for (let i = 0; i < times; i++) {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      const t = audioCtx.currentTime + i * 0.28;
      o.type = 'sine'; o.frequency.value = freq || 740;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t + 0.22);
    }
  } catch (e) { /* zvuk je volitelný */ }
}

/* ======================================================================
   Router
   ====================================================================== */
let cleanups = [];
function onLeave(fn) { cleanups.push(fn); }
function parseRoute() {
  const hash = (location.hash || '#/').replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);
  return { name: parts[0] || 'prehled', arg: parts[1], sub: parts[2] };
}
const main = $('#app');
let routeName = '';
function setTitle(t) {
  const s = curSubj();
  document.title = t ? t + ' · Maturita ' + s.code : 'Maturita ' + s.code + ' – ' + s.name + ' – příprava a zkouška nanečisto';
}

function paintSubjectUI() {
  const s = curSubj();
  const mark = $('#brand-mark');
  const subname = $('#brand-subname');
  const link = $('#brand-link');
  if (mark) mark.textContent = s.code;
  if (subname) subname.textContent = s.name;
  if (link) link.setAttribute('aria-label', 'Maturita ' + s.code + ' – přehled otázek');
  document.querySelectorAll('#subject-switch .subject-btn').forEach((btn) => {
    const active = btn.dataset.subj === s.key;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

async function switchSubject(nextKey) {
  if (nextKey !== 'os' && nextKey !== 'as') return;
  if (nextKey === activeSubjectKey()) return;
  if (exam && (exam.phase === 'prep' || exam.phase === 'speech')) {
    const ok = await confirmDialog({
      title: 'Přepnout předmět a ukončit zkoušku?',
      text: 'Probíhající zkouška nanečisto bude ukončena a pokus se neuloží.',
      ok: 'Přepnout předmět',
      danger: true
    });
    if (!ok) return;
  }
  examStopLoops();
  if (exam && exam.rec && exam.rec.active) exam.rec.cancel();
  if (exam && exam.previewUrl) { URL.revokeObjectURL(exam.previewUrl); exam.previewUrl = null; }
  exam = null;
  lastDrawnId = null;

  filterState.group = 'all';
  filterState.q = '';
  store.activeSubject = nextKey;
  saveNow();
  paintSubjectUI();

  const r = parseRoute();
  if (r.name === 'otazka') {
    location.hash = '#/';
    return;
  }
  if (r.name === 'kviz' && r.arg && r.arg !== 'mix' && r.arg !== 'chyby') {
    location.hash = '#/kviz';
    return;
  }
  if (r.name === 'zkouska' && r.arg) {
    location.hash = '#/zkouska';
    return;
  }
  route();
}

document.querySelectorAll('#subject-switch .subject-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchSubject(btn.dataset.subj));
});
paintSubjectUI();

function route() {
  const prev = routeName;
  cleanups.forEach((f) => { try { f(); } catch (e) { /* ignore */ } });
  cleanups = [];
  const r = parseRoute();
  if (prev === 'zkouska' && r.name !== 'zkouska') examLeave();
  routeName = r.name;
  document.querySelectorAll('.nav-link').forEach((a) => {
    const on = a.dataset.route === (r.name === 'otazka' ? 'prehled' : r.name);
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  clear(main);
  main.className = 'main view-' + r.name;
  try {
    if (r.name === 'otazka') viewDetail(parseInt(r.arg, 10));
    else if (r.name === 'zkouska') viewExam(r.arg ? parseInt(r.arg, 10) : null);
    else if (r.name === 'kviz') {
      if (!r.arg) viewQuizLobby();
      else if (r.arg === 'mix' || r.arg === 'chyby') viewQuizPlay(r.arg);
      else if (r.sub === 'sprava') viewQuizManage(parseInt(r.arg, 10));
      else viewQuizPlay(parseInt(r.arg, 10));
    }
    else if (r.name === 'pokrok') viewProgress();
    else if (r.name === 'nahravky') viewRecordings();
    else viewOverview();
  } catch (err) {
    console.error(err);
    main.appendChild(h('section', { class: 'empty' }, h('h1', { text: 'Něco se pokazilo' }), h('p', { text: String(err && err.message || err) })));
  }
  fitAll(main);
  requestAnimationFrame(() => fitAll(main));
  if (prev !== r.name || r.name === 'otazka' || r.name === 'kviz') window.scrollTo(0, 0);
  const t = $('h1', main);
  if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
}
window.addEventListener('hashchange', route);

/* ======================================================================
   Přehled otázek aktivního předmětu
   ====================================================================== */
const filterState = { group: 'all', status: 'all', q: '' };

function asciiSlug(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function summaryCounts() {
  const c = { nenacviceno: 0, nacvicuji: 0, umim: 0 };
  BASE().forEach((q) => { c[statusOf(q.id)] = (c[statusOf(q.id)] || 0) + 1; });
  return c;
}

function viewOverview() {
  setTitle('');
  const s = curSubj();
  const questions = BASE();
  const counts = summaryCounts();
  const total = questions.length;
  const pctUmim = total ? (counts.umim / total) * 100 : 0;
  const pctNac = total ? (counts.nacvicuji / total) * 100 : 0;
  const attemptsCount = subjStore().attempts.length;
  const zipBtnLabel = total >= 5
    ? 'Stáhnout všech ' + total + ' (ZIP)'
    : total >= 2
      ? 'Stáhnout všechny ' + total + ' (ZIP)'
      : total === 1
        ? 'Stáhnout 1 otázku (ZIP)'
        : 'Stáhnout vše (ZIP)';

  const header = h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: 'Přehled ' + total + (total === 1 ? ' otázky' : ' otázek') + ' · 15 min příprava + 15 min projev' }),
      h('h1', { text: 'Maturitní okruhy – ' + s.name })
    ),
    h('div', { class: 'page-head-actions' },
      h('a', { class: 'btn btn-primary', id: 'btn-overview-exam', href: '#/zkouska', text: 'Spustit zkoušku nanečisto' }),
      window.Export ? h('button', {
        class: 'btn', id: 'btn-export-zip', type: 'button',
        onclick: async (ev) => {
          const btn = ev.currentTarget;
          const listNow = BASE();
          if (!listNow.length) { toast('Žádné otázky k exportu.', 'error'); return; }
          btn.disabled = true;
          const orig = btn.textContent;
          btn.textContent = 'Připravuji ZIP…';
          try {
            const qs = listNow.map((q) => exportQ(q.id));
            const blob = await window.Export.toZip(qs);
            download(blob, 'maturita-' + s.key + '-vsechny-otazky.zip');
            toast('ZIP archiv všech otázek byl stažen.');
          } catch (err) {
            toast('Export ZIP selhal: ' + (err && err.message || err), 'error');
          } finally {
            btn.disabled = false;
            btn.textContent = orig;
          }
        }
      }, zipBtnLabel) : null
    )
  );

  const summary = h('section', { class: 'panel overview-summary', 'aria-label': 'Souhrn přípravy' },
    h('div', { class: 'summary-metrics' },
      h('div', { class: 'metric' },
        h('span', { class: 'metric-val', id: 'sum-umim', text: String(counts.umim) }),
        h('span', { class: 'metric-lbl', text: 'Umím z ' + total })
      ),
      h('div', { class: 'metric' },
        h('span', { class: 'metric-val', id: 'sum-nacvicuji', text: String(counts.nacvicuji) }),
        h('span', { class: 'metric-lbl', text: 'Nacvičuji' })
      ),
      h('div', { class: 'metric' },
        h('span', { class: 'metric-val', id: 'sum-nenacviceno', text: String(counts.nenacviceno) }),
        h('span', { class: 'metric-lbl', text: 'Nenacvičeno' })
      ),
      h('div', { class: 'metric' },
        h('span', { class: 'metric-val', id: 'sum-pokusy', text: String(attemptsCount) }),
        h('span', { class: 'metric-lbl', text: plural(attemptsCount, ['pokus celkem', 'pokusy celkem', 'pokusů celkem']).replace(/^\d+\s+/, '') })
      )
    ),
    h('div', { class: 'meter', role: 'img', 'aria-label': 'Pokrok: ' + counts.umim + ' umím, ' + counts.nacvicuji + ' nacvičuji, ' + counts.nenacviceno + ' nenacvičeno' },
      h('span', { class: 'meter-seg meter-umim', style: 'width:' + pctUmim + '%' }),
      h('span', { class: 'meter-seg meter-nacvicuji', style: 'width:' + pctNac + '%' })
    )
  );

  const searchInput = h('input', {
    class: 'input search-input', id: 'filter-search', type: 'search',
    placeholder: 'Hledat v názvu nebo bodech osnovy…',
    'aria-label': 'Hledat v otázkách',
    value: filterState.q,
    oninput: (ev) => { filterState.q = ev.target.value; renderList(); }
  });

  const grpBtns = [h('button', {
    class: 'chip' + (filterState.group === 'all' ? ' active' : ''),
    id: 'filter-group-all', type: 'button',
    onclick: () => { filterState.group = 'all'; updateFilterUI(); renderList(); }
  }, 'Všechny okruhy')];
  GROUPS().forEach((g) => {
    grpBtns.push(h('button', {
      class: 'chip' + (filterState.group === g ? ' active' : ''),
      id: 'filter-group-' + asciiSlug(g), type: 'button',
      'data-group': g,
      onclick: () => { filterState.group = g; updateFilterUI(); renderList(); }
    }, g));
  });

  const stBtns = [h('button', {
    class: 'chip' + (filterState.status === 'all' ? ' active' : ''),
    id: 'filter-status-all', type: 'button',
    onclick: () => { filterState.status = 'all'; updateFilterUI(); renderList(); }
  }, 'Všechny stavy')];
  STATUSES.forEach((stItem) => {
    stBtns.push(h('button', {
      class: 'chip' + (filterState.status === stItem.key ? ' active' : ''),
      id: 'filter-status-' + stItem.key, type: 'button',
      'data-status': stItem.key,
      onclick: () => { filterState.status = stItem.key; updateFilterUI(); renderList(); }
    }, stItem.label));
  });

  const filterCount = h('p', { class: 'filter-count', id: 'filter-count' });

  const filters = h('section', { class: 'filters', 'aria-label': 'Filtrování otázek' },
    h('div', { class: 'filter-top' }, searchInput, filterCount),
    h('div', { class: 'filter-rows' },
      h('div', { class: 'chip-row', role: 'group', 'aria-label': 'Skupina' }, grpBtns),
      h('div', { class: 'chip-row', role: 'group', 'aria-label': 'Stav přípravy' }, stBtns)
    )
  );

  const list = h('ol', { class: 'q-list', id: 'question-list' });

  function updateFilterUI() {
    filters.querySelectorAll('[id^="filter-group-"]').forEach((b) => {
      const g = b.dataset.group || 'all';
      b.classList.toggle('active', filterState.group === g);
    });
    filters.querySelectorAll('[id^="filter-status-"]').forEach((b) => {
      const stKey = b.dataset.status || 'all';
      b.classList.toggle('active', filterState.status === stKey);
    });
  }

  function refreshSummary() {
    const c = summaryCounts();
    $('#sum-umim').textContent = String(c.umim);
    $('#sum-nacvicuji').textContent = String(c.nacvicuji);
    $('#sum-nenacviceno').textContent = String(c.nenacviceno);
    const meter = $('.meter', summary);
    meter.children[0].style.width = (total ? (c.umim / total) * 100 : 0) + '%';
    meter.children[1].style.width = (total ? (c.nacvicuji / total) * 100 : 0) + '%';
  }

  function renderList() {
    clear(list);
    if (!questions.length) {
      filterCount.textContent = '0 otázek';
      list.appendChild(h('li', { class: 'empty' },
        h('h2', { text: 'Zatím nejsou načtené žádné otázky' }),
        h('p', { text: 'Zkontroluj soubory ve složce content/ a spusť znovu python3 build.py.' })
      ));
      return;
    }
    const qLower = filterState.q.trim().toLowerCase();
    const filtered = questions.filter((q) => {
      if (filterState.group !== 'all' && q.skupina !== filterState.group) return false;
      if (filterState.status !== 'all' && statusOf(q.id) !== filterState.status) return false;
      if (qLower) {
        const eq = eff(q.id, true);
        const hayRaw = [eq.id, eq.nazev, eq.skupina, eq.poznamky]
          .concat(eq.bloky.map((b) => b.nadpis + ' ' + b.body.join(' ') + ' ' + b.priklady.join(' ')))
          .concat(eq.doplnujici || [])
          .join(' ').toLowerCase();
        const hay = hayRaw + ' ' + hayRaw.replace(/`/g, '');
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
    filterCount.textContent = 'Zobrazeno ' + filtered.length + ' z ' + questions.length;
    if (!filtered.length) {
      list.appendChild(h('li', { class: 'empty' },
        h('h2', { text: 'Žádná otázka neodpovídá filtru' }),
        h('button', {
          class: 'btn', id: 'btn-reset-filters', type: 'button',
          onclick: () => { filterState.group = 'all'; filterState.status = 'all'; filterState.q = ''; searchInput.value = ''; updateFilterUI(); renderList(); }
        }, 'Zrušit filtry')
      ));
      return;
    }

    filtered.forEach((base) => {
      const q = eff(base.id, true);
      const st = statusOf(q.id);
      const stats = qStats(q.id);
      const mins = totalMin(q.bloky);
      const edited = isEdited(q.id);

      const sel = h('select', {
        class: 'status-select status-' + st,
        id: 'q-status-' + q.id,
        'aria-label': 'Stav otázky ' + q.id,
        onchange: (ev) => {
          const val = ev.target.value;
          setStatus(q.id, val);
          ev.target.className = 'status-select status-' + val;
          refreshSummary();
          if (filterState.status !== 'all') renderList();
        }
      }, STATUSES.map((stItem) => h('option', { value: stItem.key, selected: stItem.key === st, text: stItem.label })));

      const metaParts = [
        plural(q.bloky.length, ['blok', 'bloky', 'bloků']) + ' · ' + fmtMin(mins),
        stats.n ? plural(stats.n, ['pokus', 'pokusy', 'pokusů']) : 'bez pokusu'
      ];
      if (stats.lastRating) metaParts.push('naposledy ' + stats.lastRating + '/5');

      list.appendChild(h('li', { class: 'q-item', id: 'q-item-' + q.id },
        h('a', { class: 'q-main', id: 'q-link-' + q.id, href: '#/otazka/' + q.id },
          h('span', { class: 'q-num', text: pad2(q.id) }),
          h('span', { class: 'q-body' },
            h('span', { class: 'q-tags' },
              h('span', { class: 'tag tag-group', text: q.skupina }),
              edited ? h('span', { class: 'tag tag-edited', text: 'Upraveno' }) : null
            ),
            h('span', { class: 'q-title', text: q.nazev }),
            h('span', { class: 'q-meta', text: metaParts.join(' · ') })
          )
        ),
        h('div', { class: 'q-side' },
          sel,
          h('a', { class: 'btn btn-quiet btn-sm', id: 'q-exam-' + q.id, href: '#/zkouska/' + q.id, text: 'Zkouška' })
        )
      ));
    });
  }

  main.appendChild(header);
  main.appendChild(summary);
  main.appendChild(filters);
  main.appendChild(list);
  renderList();
}

/* ======================================================================
   Vizuální průvodce programem (AS – Kde to v programu najít)
   ====================================================================== */
const GUIDE_ICON_SVG = {
  page: '<path d="M4 2h6l3 3v9H4z"/><path d="M10 2v3h3"/>',
  rotate: '<path d="M13 8a5 5 0 1 1-1.5-3.5"/><path d="M13 2v3h-3"/>',
  cols: '<rect x="2" y="3" width="5" height="10" rx="1"/><rect x="9" y="3" width="5" height="10" rx="1"/>',
  font: '<path d="M3 13 7 3h2l4 10"/><path d="M4.5 9.5h7"/><path d="M2 14.5h12"/>',
  para: '<path d="M10 3v10"/><path d="M12.5 3v10"/><path d="M10 3H7a2.5 2.5 0 0 0 0 5h3"/>',
  style: '<path d="M3 12.5c1.5-2 3-2 4.5 0S10.5 14 13 11"/><path d="M8.5 3 13 7.5 6.5 14H2V9.5z"/>',
  table: '<rect x="2" y="3" width="12" height="10" rx="1"/><path d="M2 6.5h12M2 10h12M6 6.5V13M10 6.5V13"/>',
  image: '<rect x="2" y="3" width="12" height="10" rx="1"/><circle cx="5.5" cy="6.2" r="1.1"/><path d="m3 12 3.5-3.5 2.5 2.5 2-2 2 3"/>',
  link: '<path d="M6.5 9.5 9.5 6.5"/><path d="M7.5 11.5 5.5 13.5a2.1 2.1 0 0 1-3-3l2-2"/><path d="M8.5 4.5 10.5 2.5a2.1 2.1 0 0 1 3 3l-2 2"/>',
  toc: '<path d="M3 4h1M6 4h7M3 8h1M6 8h7M3 12h1M6 12h5"/>',
  mail: '<rect x="2" y="3.5" width="12" height="9" rx="1.2"/><path d="m2.5 4.5 5.5 4 5.5-4"/>',
  check: '<circle cx="8" cy="8" r="6"/><path d="m5.5 8 1.8 1.8L11 6"/>',
  find: '<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3.2 3.2"/>',
  formula: '<path d="M12.5 3H4l4.5 5L4 13h8.5"/>',
  fx: '<path d="M4.5 13V6a2.5 2.5 0 0 1 2.5-2.5h1"/><path d="M3 8h4"/><path d="m9 7 4 6M13 7l-4 6"/>',
  filter: '<path d="M2.5 3h11L9.5 8.2V13l-3-1.5V8.2z"/>',
  sort: '<path d="M5 3v10M2.8 10.5 5 13l2.2-2.5"/><path d="M11 13V3M8.8 5.5 11 3l2.2 2.5"/>',
  chart: '<path d="M2.5 13.5h11"/><rect x="3.5" y="8" width="2.2" height="5.5"/><rect x="7" y="5" width="2.2" height="8.5"/><rect x="10.5" y="3" width="2.2" height="10.5"/>',
  pivot: '<rect x="2.5" y="2.5" width="11" height="11" rx="1"/><path d="M2.5 6.5h11M6.5 2.5v11"/><path d="M11.5 11.5h-2v-2"/>',
  lock: '<rect x="3.5" y="7" width="9" height="6.5" rx="1.2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/>',
  print: '<path d="M4.5 6V2.5h7V6"/><rect x="2" y="6" width="12" height="5" rx="1"/><path d="M4.5 9.5h7v4h-7z"/>',
  shield: '<path d="M8 2 13 4v4c0 3.2-2.2 5.2-5 6-2.8-.8-5-2.8-5-6V4z"/><path d="m5.8 8 1.5 1.5L10.5 6.5"/>',
  help: '<circle cx="8" cy="8" r="6"/><path d="M6.2 6.2a1.8 1.8 0 0 1 3.3 1c0 1.2-1.5 1.5-1.5 2.5"/><circle cx="8" cy="11.8" r="0.5"/>',
  grid: '<rect x="2.5" y="2.5" width="11" height="11" rx="1"/><path d="M6.2 2.5v11M9.8 2.5v11M2.5 6.2h11M2.5 9.8h11"/>',
  layers: '<path d="m8 2.5 5.5 3-5.5 3-5.5-3z"/><path d="m2.5 8 5.5 3 5.5-3"/><path d="m2.5 10.5 5.5 3 5.5-3"/>',
  type: '<path d="M3 4V3h10v1M8 3v10M5.5 13h5"/>',
  frame: '<rect x="2.5" y="2.5" width="11" height="11" rx="1"/><path d="m2.5 2.5 11 11M13.5 2.5l-11 11"/>',
  db: '<ellipse cx="8" cy="4.2" rx="5" ry="1.8"/><path d="M3 4.2v7.6c0 1 2.2 1.8 5 1.8s5-.8 5-1.8V4.2"/><path d="M3 8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8"/>',
  query: '<rect x="2" y="2.5" width="8.5" height="8" rx="1"/><path d="M2 5.5h8.5"/><circle cx="11" cy="11" r="2.3"/><path d="m12.8 12.8 1.5 1.5"/>',
  form: '<rect x="2" y="2.5" width="12" height="11" rx="1.2"/><path d="M2 5.5h12M4.5 8h2M8 8h3.5M4.5 10.8h2M8 10.8h3.5"/>',
  report: '<path d="M3.5 2h9v12h-9z"/><path d="M5.5 5h5M5.5 8h3M5.5 11h5"/>',
  rel: '<rect x="2" y="2.5" width="4.5" height="3.5" rx="0.8"/><rect x="9.5" y="2.5" width="4.5" height="3.5" rx="0.8"/><rect x="5.8" y="10" width="4.5" height="3.5" rx="0.8"/><path d="M6.5 4.2h3M4.2 6v2.5h3.8v1.5M11.8 6v2.5H8"/>',
  wizard: '<path d="m3 13 7.5-7.5"/><path d="M10.5 2.5v2M9.5 3.5h2M13 6.5v2M12 7.5h2M6 2.5v1.5M5.2 3.2h1.6"/>',
  video: '<rect x="2" y="4" width="8.5" height="8" rx="1.2"/><path d="m10.5 6.8 3.5-2v6.4l-3.5-2z"/>',
  audio: '<path d="M3 6.5h2.5L9 3.5v9L5.5 9.5H3z"/><path d="M11.5 5.5a3.5 3.5 0 0 1 0 5"/><path d="M13 4a5.5 5.5 0 0 1 0 8"/>',
  cut: '<circle cx="4.5" cy="11.5" r="1.8"/><circle cx="11.5" cy="11.5" r="1.8"/><path d="M5.8 10.2 12 3M10.2 10.2 4 3"/>',
  fxvid: '<path d="M2.5 5h11M2.5 11h11"/><circle cx="6" cy="5" r="1.5"/><circle cx="10.5" cy="11" r="1.5"/>',
  globe: '<circle cx="8" cy="8" r="5.5"/><ellipse cx="8" cy="8" rx="2.5" ry="5.5"/><path d="M2.8 6h10.4M2.8 10h10.4"/>',
  bookmark: '<path d="M4.5 2.5h7v11L8 10.8 4.5 13.5z"/>',
  incognito: '<path d="M2 8.5h12"/><path d="M4 8.5 5.2 4h5.6L12 8.5"/><circle cx="5.3" cy="11.5" r="1.7"/><circle cx="10.7" cy="11.5" r="1.7"/><path d="M7 11.5h2"/>',
  ext: '<path d="M3 5h3a1.5 1.5 0 0 1 3 0h3v3a1.5 1.5 0 0 1 0 3v3H3v-3a1.5 1.5 0 0 0 0-3z"/>',
  note: '<path d="M3.5 2.5h9v8l-3 3h-6z"/><path d="M9.5 13.5v-3h3M5.5 6h5M5.5 8.5h4"/>',
  tag: '<path d="M2.5 8V3h5l6 6-5 5z"/><circle cx="5.5" cy="5.5" r="0.8"/>',
  slide: '<rect x="2" y="3" width="12" height="8" rx="1"/><path d="M8 11v2.5M5.5 13.5h5"/>',
  anim: '<path d="m8 2.5 1.6 3.5 3.9.5-2.8 2.7.7 3.8L8 11.2 4.6 13l.7-3.8L2.5 6.5l3.9-.5z"/>',
  play: '<path d="m4.5 3 8.5 5-8.5 5z"/>'
};

function svgIcon(name) {
  const wrap = h('span', { class: 'ui-tool-ico', 'aria-hidden': 'true' });
  const body = GUIDE_ICON_SVG[name] || GUIDE_ICON_SVG.page;
  wrap.innerHTML = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  return wrap;
}

function renderUiGuide(guide) {
  const tabs = Array.isArray(guide.tabs) ? guide.tabs : [];
  const callouts = Array.isArray(guide.callouts) ? guide.callouts.slice().sort((a, b) => Number(a.pin) - Number(b.pin)) : [];
  const layout = ['ribbon', 'panels', 'database', 'timeline', 'browser', 'window'].includes(guide.layout) ? guide.layout : 'ribbon';

  let activeTab = tabs.findIndex((t) => t && t.active);
  if (activeTab < 0) activeTab = 0;
  let activePin = null;

  const pinToTab = {};
  const tabPins = tabs.map((t, ti) => {
    const pins = [];
    (Array.isArray(t && t.groups) ? t.groups : []).forEach((g) => {
      (Array.isArray(g && g.items) ? g.items : []).forEach((it) => {
        if (it && it.pin != null) {
          pins.push(it.pin);
          if (pinToTab[it.pin] == null) pinToTab[it.pin] = ti;
        }
      });
    });
    return pins;
  });

  const tabsBar = tabs.length ? h('div', { class: 'ui-tabs', id: 'ui-guide-tabs', role: 'tablist', 'aria-label': 'Karty programu' }) : null;
  const ribbonEl = tabs.length ? h('div', { class: 'ui-ribbon', id: 'ui-guide-ribbon', role: 'tabpanel' }) : null;

  const panel = h('section', { class: 'panel ui-guide-panel', id: 'detail-ui-guide', 'aria-labelledby': 'ui-guide-heading' },
    h('div', { class: 'panel-head' },
      h('h2', { id: 'ui-guide-heading', text: 'Kde to v programu najít – vizuální průvodce' }),
      guide.program ? h('span', { class: 'tag tag-group', id: 'ui-guide-program', text: guide.program }) : null
    ),
    h('p', { class: 'muted-hint ui-guide-hint', text: 'Klikni na kartu programu nebo očíslovaný bod (1–' + (callouts.length || 1) + ') pro zvýraznění umístění prvku.' })
  );

  function paintHighlight() {
    panel.querySelectorAll('[data-pin]').forEach((el) => {
      const p = Number(el.dataset.pin);
      const on = activePin != null && p === activePin;
      el.classList.toggle('is-highlighted', on);
      if (el.classList.contains('ui-callout')) {
        el.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
  }

  function selectPin(pin) {
    activePin = Number(pin);
    const targetTab = pinToTab[activePin];
    if (targetTab != null && targetTab !== activeTab) {
      activeTab = targetTab;
      paintTabsAndRibbon();
    }
    paintHighlight();
  }

  function paintTabsAndRibbon() {
    if (!tabsBar || !ribbonEl) return;
    clear(tabsBar);
    tabs.forEach((t, ti) => {
      const isSel = ti === activeTab;
      const pins = tabPins[ti] || [];
      tabsBar.appendChild(h('button', {
        class: 'ui-tab',
        id: 'ui-guide-tab-' + ti,
        type: 'button',
        role: 'tab',
        'aria-selected': isSel ? 'true' : 'false',
        onclick: () => {
          activeTab = ti;
          paintTabsAndRibbon();
          paintHighlight();
        }
      },
        h('span', { text: (t && t.name) || 'Karta' }),
        pins.length ? h('span', {
          class: 'ui-tab-badge',
          title: 'Obsahuje body: ' + pins.join(', '),
          text: String(pins.length)
        }) : null
      ));
    });

    clear(ribbonEl);
    const curTab = tabs[activeTab];
    const groups = Array.isArray(curTab && curTab.groups) ? curTab.groups : [];
    const groupsWrap = h('div', { class: 'ui-groups' });
    groups.forEach((g, gi) => {
      const itemsWrap = h('div', { class: 'ui-group-items' });
      (Array.isArray(g && g.items) ? g.items : []).forEach((it, ii) => {
        if (!it) return;
        const hasPin = it.pin != null;
        const tag = hasPin ? 'button' : 'div';
        const props = {
          class: 'ui-tool' + (hasPin ? ' has-pin' : ''),
          id: 'ui-guide-tool-' + activeTab + '-' + gi + '-' + ii
        };
        if (hasPin) {
          props.type = 'button';
          props['data-pin'] = String(it.pin);
          props.onclick = () => selectPin(it.pin);
        }
        itemsWrap.appendChild(h(tag, props,
          svgIcon(it.icon),
          h('span', { class: 'ui-tool-lbl', text: it.label || '' }),
          hasPin ? h('span', { class: 'ui-pin', text: String(it.pin) }) : null
        ));
      });
      groupsWrap.appendChild(h('div', { class: 'ui-group' },
        itemsWrap,
        g && g.name ? h('div', { class: 'ui-group-name', text: g.name }) : null
      ));
    });
    ribbonEl.appendChild(groupsWrap);
  }

  let barEl = null;
  if (guide.bar && (guide.bar.label || guide.bar.text)) {
    const b = guide.bar;
    const hasPin = b.pin != null;
    const props = { class: 'ui-bar' + (hasPin ? ' has-pin' : ''), id: 'ui-guide-bar' };
    if (hasPin) {
      props.type = 'button';
      props['data-pin'] = String(b.pin);
      props.onclick = () => selectPin(b.pin);
    }
    barEl = h(hasPin ? 'button' : 'div', props,
      b.label ? h('span', { class: 'ui-bar-label', text: b.label }) : null,
      h('span', { class: 'ui-bar-text', text: b.text || '' }),
      hasPin ? h('span', { class: 'ui-pin', text: String(b.pin) }) : null
    );
  }

  let wsEl = null;
  if (guide.workspace && typeof guide.workspace === 'object') {
    const ws = guide.workspace;
    const sides = ['left', 'center', 'right'].filter((k) => ws[k] && Array.isArray(ws[k].items));
    if (sides.length) {
      const hasL = sides.includes('left');
      const hasR = sides.includes('right');
      const wsCls = 'ui-workspace ' + (hasL && hasR ? 'ui-ws-lcr' : hasL ? 'ui-ws-lc' : hasR ? 'ui-ws-cr' : 'ui-ws-c');
      wsEl = h('div', { class: wsCls, id: 'ui-guide-workspace' },
        sides.map((side) => {
          const pane = ws[side];
          return h('div', { class: 'ui-pane ui-pane-' + side, id: 'ui-guide-pane-' + side },
            pane.title ? h('div', { class: 'ui-pane-head', text: pane.title }) : null,
            h('div', { class: 'ui-pane-list' },
              pane.items.map((it, ii) => {
                if (!it) return null;
                const hasPin = it.pin != null;
                const props = {
                  class: 'ui-pane-item' + (hasPin ? ' has-pin' : ''),
                  id: 'ui-guide-ws-' + side + '-' + ii
                };
                if (hasPin) {
                  props.type = 'button';
                  props['data-pin'] = String(it.pin);
                  props.onclick = () => selectPin(it.pin);
                }
                return h(hasPin ? 'button' : 'div', props,
                  h('span', { text: it.label || '' }),
                  hasPin ? h('span', { class: 'ui-pin', text: String(it.pin) }) : null
                );
              })
            )
          );
        })
      );
    }
  }

  const mockup = h('div', { class: 'ui-mockup ui-layout-' + layout, id: 'ui-guide-mockup' },
    h('div', { class: 'ui-win-bar' },
      h('span', { class: 'ui-win-dots', 'aria-hidden': 'true' }, h('span'), h('span'), h('span')),
      h('span', { class: 'ui-win-title', text: guide.windowTitle || guide.program || 'Okno programu' }),
      guide.program ? h('span', { class: 'ui-win-prog', text: guide.program }) : null
    ),
    tabsBar,
    ribbonEl,
    barEl,
    wsEl
  );

  paintTabsAndRibbon();
  panel.appendChild(mockup);

  if (callouts.length) {
    const seenIds = new Set();
    const list = h('ol', { class: 'ui-callout-list', id: 'ui-guide-callouts' },
      callouts.map((c, ci) => {
        let cid = 'ui-guide-callout-' + c.pin;
        if (seenIds.has(cid)) cid += '-' + ci;
        seenIds.add(cid);
        return h('li', null,
          h('button', {
            class: 'ui-callout',
            id: cid,
            type: 'button',
            'data-pin': String(c.pin),
            'aria-pressed': 'false',
            onclick: () => selectPin(c.pin)
          },
            h('span', { class: 'ui-pin', text: String(c.pin) }),
            h('span', { class: 'ui-callout-body' },
              h('span', { class: 'ui-callout-top' },
                h('code', { class: 'inline-code ui-callout-path', text: c.path || '' }),
                c.shortcut ? h('kbd', { class: 'ui-kbd', text: c.shortcut }) : null
              ),
              c.desc ? h('span', { class: 'ui-callout-desc', text: c.desc }) : null
            )
          )
        );
      })
    );
    panel.appendChild(h('div', { class: 'ui-callouts' }, list));
  }

  return panel;
}

/* ======================================================================
   Detail otázky (editable osnova + časová osa + poznámky + export)
   ====================================================================== */
function viewDetail(id) {
  const base = baseQ(id);
  if (!base) {
    setTitle('Otázka nenalezena');
    main.appendChild(h('section', { class: 'empty' },
      h('h1', { text: 'Otázka č. ' + (isFinite(id) ? id : '?') + ' neexistuje' }),
      h('a', { class: 'btn btn-primary', id: 'btn-notfound-back', href: '#/', text: 'Zpět na přehled' })
    ));
    return;
  }
  setTitle(pad2(base.id) + ' ' + base.nazev);

  // Pracovní kopie pro editaci (prázdné položky zůstanou viditelné dokud uživatel píše)
  function getWorking() { return eff(id, false); }
  function commitEdit(data) {
    subjStore().edits[id] = {
      bloky: data.bloky.map(normBlock),
      doplnujici: data.doplnujici.map(String)
    };
    saveSoon();
    paintTimeline();
    paintEditedState();
    paintPreview();
  }

  let data = getWorking();

  const backLink = h('a', { class: 'back-link', id: 'btn-back-overview', href: '#/', text: '← Přehled otázek' });
  const editedBadge = h('span', { class: 'tag tag-edited', id: 'detail-edited-badge', text: 'Vlastní úpravy', hidden: !isEdited(id) });

  const statusSel = h('select', {
    class: 'status-select status-' + statusOf(id), id: 'detail-status',
    'aria-label': 'Stav znalosti otázky',
    onchange: (ev) => {
      const val = ev.target.value;
      setStatus(id, val);
      ev.target.className = 'status-select status-' + val;
      toast('Stav změněn na „' + statusLabel(val) + '“.');
    }
  }, STATUSES.map((s) => h('option', { value: s.key, selected: s.key === statusOf(id), text: s.label })));

  const resetBtn = h('button', {
    class: 'btn btn-quiet', id: 'btn-reset-question', type: 'button',
    disabled: !isEdited(id),
    onclick: async () => {
      const ok = await confirmDialog({
        title: 'Obnovit původní osnovu?',
        text: 'Zahodí se všechny úpravy časových bloků, bodů, příkladů a doplňujících otázek u otázky č. ' + id + '. Tvoje vlastní poznámky zůstanou zachované.',
        ok: 'Obnovit původní',
        danger: true
      });
      if (!ok) return;
      delete subjStore().edits[id];
      saveNow();
      data = getWorking();
      renderBlocks();
      renderFollowups();
      paintTimeline();
      paintEditedState();
      paintPreview();
      fitAll(main);
      toast('Původní osnova byla obnovena.');
    }
  }, 'Obnovit původní');

  function paintEditedState() {
    const ed = isEdited(id);
    editedBadge.hidden = !ed;
    resetBtn.disabled = !ed;
  }

  const detailQz = computeQuizSummary(effQuizItems(id));
  const head = h('section', { class: 'detail-head' },
    backLink,
    h('div', { class: 'detail-title-row' },
      h('div', { class: 'detail-tags' },
        h('span', { class: 'tag tag-num', text: 'Otázka ' + pad2(base.id) }),
        h('span', { class: 'tag tag-group', text: base.skupina }),
        editedBadge,
        detailQz.totalSeen > 0 ? h('span', {
          class: 'tag tag-quiz-acc', id: 'detail-quiz-accuracy',
          text: 'Kvíz: ' + detailQz.accuracy + ' %' + (detailQz.due > 0 ? ' · ' + detailQz.due + ' k op.' : '')
        }) : null
      ),
      h('h1', { text: base.nazev })
    ),
    h('div', { class: 'detail-toolbar' },
      statusSel,
      h('a', { class: 'btn btn-primary', id: 'btn-detail-exam', href: '#/zkouska/' + id, text: 'Zkouška z této otázky' }),
      h('a', { class: 'btn', id: 'btn-detail-quiz', href: '#/kviz/' + id, text: 'Kvíz z tohoto okruhu' }),
      window.Export ? h('button', {
        class: 'btn', id: 'btn-export-docx', type: 'button',
        onclick: async (ev) => {
          const btn = ev.currentTarget;
          btn.disabled = true;
          const orig = btn.textContent;
          btn.textContent = 'Připravuji .docx…';
          try {
            const q = exportQ(id);
            const blob = await window.Export.toDocx(q);
            download(blob, window.Export.filename(q, 'docx'));
            toast('Soubor .docx byl stažen.');
          } catch (err) {
            toast('Export DOCX selhal: ' + (err && err.message || err), 'error');
          } finally {
            btn.disabled = false;
            btn.textContent = orig;
          }
        }
      }, 'Stáhnout .docx') : null,
      window.Export ? h('button', {
        class: 'btn', id: 'btn-export-md', type: 'button',
        onclick: () => {
          try {
            const q = exportQ(id);
            const md = (window.Export.toMd || window.Export.toTxt)(q);
            download(new Blob([md], { type: 'text/markdown;charset=utf-8' }), window.Export.filename(q, 'md'));
            toast('Soubor .md byl stažen.');
          } catch (err) {
            toast('Export MD selhal: ' + (err && err.message || err), 'error');
          }
        }
      }, 'Stáhnout .md') : null,
      resetBtn
    )
  );

  /* Časová osa */
  const totalBadge = h('span', { class: 'total-badge', id: 'detail-total-min' });
  const timelineBar = h('div', { class: 'timeline-bar', id: 'detail-timeline-bar', role: 'list', 'aria-label': 'Časové rozložení osnovy' });
  const timelineLegend = h('div', { class: 'timeline-legend', id: 'detail-timeline-legend' });
  const timelineSec = h('section', { class: 'panel timeline-panel', id: 'detail-timeline' },
    h('div', { class: 'panel-head' },
      h('h2', { text: 'Časová osa projevu' }),
      totalBadge
    ),
    timelineBar,
    timelineLegend
  );

  function paintTimeline() {
    clear(timelineBar);
    clear(timelineLegend);
    const sum = totalMin(data.bloky);
    const diff = Math.round((sum - 15) * 10) / 10;
    totalBadge.textContent = 'Celkem: ' + fmtMin(sum) + (diff === 0 ? ' (přesně na 15 min)' : ' · cíl je 15 min');
    totalBadge.className = 'total-badge' + (diff === 0 ? ' ok' : ' warn');

    let cum = 0;
    data.bloky.forEach((b, i) => {
      const m = Number(b.minuty) || 0;
      const start = fmtClock(cum * 60);
      cum += m;
      const end = fmtClock(cum * 60);
      const hue = blockHue(i, data.bloky.length);
      const seg = h('button', {
        class: 'tl-seg' + (m <= 0.75 ? ' tl-seg-narrow' : ''), id: 'tl-seg-' + i, type: 'button',
        style: 'flex-grow:' + Math.max(m, 0.2) + ';--seg-h:' + hue,
        title: start + '–' + end + ' · ' + (b.nadpis || 'Blok ' + (i + 1)) + ' (' + fmtMin(m) + ')',
        onclick: () => {
          const target = $('#block-card-' + i);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
        h('span', { class: 'tl-seg-num', text: String(i + 1) }),
        h('span', { class: 'tl-seg-min', text: fmtMin(m).replace(' min', 'm') })
      );
      timelineBar.appendChild(seg);
      timelineLegend.appendChild(h('span', { class: 'tl-leg-item' },
        h('span', { class: 'tl-swatch', style: '--seg-h:' + hue }),
        h('span', { text: start + '–' + end + ' ' + (b.nadpis || 'Blok ' + (i + 1)) })
      ));
    });
  }

  /* Čtenářský náhled osnovy (rozbalitelný) */
  const previewBody = h('div', { class: 'detail-preview-body', id: 'detail-preview-body' });
  const previewPanel = h('details', { class: 'panel detail-preview-panel', id: 'detail-preview-panel' },
    h('summary', { id: 'detail-preview-summary', text: 'Čtenářský náhled osnovy (formátovaný výpis pro učení)' }),
    previewBody
  );
  previewPanel.addEventListener('toggle', () => {
    if (previewPanel.open) paintPreview();
  });

  function paintPreview() {
    clear(previewBody);
    const q = eff(id, true);
    let cum = 0;
    const blocksEl = h('div', { class: 'preview-blocks' });
    q.bloky.forEach((b, i) => {
      const startSec = cum * 60;
      cum += Number(b.minuty) || 0;
      const endSec = cum * 60;
      const hue = blockHue(i, q.bloky.length);
      blocksEl.appendChild(h('section', { class: 'preview-block' },
        h('div', { class: 'exam-block-head' },
          h('span', { class: 'tl-swatch', style: '--seg-h:' + hue, 'aria-hidden': 'true' }),
          h('span', { class: 'block-time', text: fmtClock(startSec) + '–' + fmtClock(endSec) }),
          h('h3', { class: 'preview-block-title', text: (i + 1) + '. ' + (b.nadpis || 'Blok ' + (i + 1)) })
        ),
        b.body.length ? h('ul', { class: 'exam-points' }, b.body.map((pt) => h('li', null, renderRich(pt)))) : null,
        b.priklady.length ? h('div', { class: 'exam-examples' },
          h('div', { class: 'exam-examples-label', text: 'Příklady a důkazy:' }),
          h('ul', { class: 'exam-examples-list' }, b.priklady.map((ex) => h('li', null, renderRich(ex))))
        ) : null
      ));
    });
    previewBody.appendChild(blocksEl);
    if (q.doplnujici.length) {
      previewBody.appendChild(h('section', { class: 'preview-section' },
        h('h3', { class: 'preview-sec-title', text: 'Doplňující otázky zkušební komise' }),
        h('ol', { class: 'preview-followups' }, q.doplnujici.map((fq) => h('li', null, renderRich(fq))))
      ));
    }
    if (q.poznamky.trim()) {
      previewBody.appendChild(h('section', { class: 'preview-section' },
        h('h3', { class: 'preview-sec-title', text: 'Moje poznámky' }),
        h('p', { class: 'pre-text', text: q.poznamky.replace(/\s+$/, '') })
      ));
    }
  }

  /* Bloky osnovy */
  const blocksWrap = h('div', { class: 'blocks-wrap', id: 'detail-blocks' });

  function renderBlocks() {
    clear(blocksWrap);
    let cum = 0;
    data.bloky.forEach((b, i) => {
      const startSec = cum * 60;
      cum += Number(b.minuty) || 0;
      const endSec = cum * 60;
      const hue = blockHue(i, data.bloky.length);

      const titleIn = h('input', {
        class: 'input block-title-input', id: 'block-title-' + i, type: 'text',
        value: b.nadpis, placeholder: 'Název bloku', 'aria-label': 'Název bloku ' + (i + 1),
        oninput: (ev) => { b.nadpis = ev.target.value; commitEdit(data); }
      });

      const minIn = h('input', {
        class: 'input block-min-input', id: 'block-min-' + i, type: 'number',
        min: '0.5', max: '15', step: '0.5', value: String(b.minuty),
        'aria-label': 'Minuty pro blok ' + (i + 1),
        onchange: (ev) => {
          const val = parseFloat(ev.target.value);
          b.minuty = isFinite(val) && val >= 0.5 ? Math.min(15, Math.round(val * 2) / 2) : 0.5;
          ev.target.value = String(b.minuty);
          commitEdit(data);
          renderBlocks();
        }
      });

      const pointsList = h('div', { class: 'edit-list', id: 'block-' + i + '-points' });
      b.body.forEach((pt, j) => {
        const ta = h('textarea', {
          class: 'input auto', id: 'block-' + i + '-point-' + j, rows: '1',
          value: pt, placeholder: 'Klíčová myšlenka…', 'aria-label': 'Bod ' + (j + 1) + ' v bloku ' + (i + 1),
          oninput: (ev) => { b.body[j] = ev.target.value; autosize(ev.target); commitEdit(data); }
        });
        pointsList.appendChild(h('div', { class: 'edit-row' },
          h('span', { class: 'edit-idx', 'aria-hidden': 'true', text: (j + 1) + '.' }),
          ta,
          h('button', {
            class: 'icon-btn icon-del', id: 'block-' + i + '-point-del-' + j, type: 'button',
            'aria-label': 'Odstranit bod ' + (j + 1), title: 'Odstranit bod',
            onclick: () => { b.body.splice(j, 1); commitEdit(data); renderBlocks(); fitAll(blocksWrap); }
          }, '×')
        ));
      });

      const exList = h('div', { class: 'edit-list', id: 'block-' + i + '-examples' });
      b.priklady.forEach((ex, j) => {
        const ta = h('textarea', {
          class: 'input auto', id: 'block-' + i + '-ex-' + j, rows: '1',
          value: ex, placeholder: 'Konkrétní příklad, příkaz, srovnání…', 'aria-label': 'Příklad ' + (j + 1) + ' v bloku ' + (i + 1),
          oninput: (ev) => { b.priklady[j] = ev.target.value; autosize(ev.target); commitEdit(data); }
        });
        exList.appendChild(h('div', { class: 'edit-row' },
          h('span', { class: 'edit-idx edit-idx-ex', 'aria-hidden': 'true', text: '→' }),
          ta,
          h('button', {
            class: 'icon-btn icon-del', id: 'block-' + i + '-ex-del-' + j, type: 'button',
            'aria-label': 'Odstranit příklad ' + (j + 1), title: 'Odstranit příklad',
            onclick: () => { b.priklady.splice(j, 1); commitEdit(data); renderBlocks(); fitAll(blocksWrap); }
          }, '×')
        ));
      });

      const card = h('article', { class: 'panel block-card', id: 'block-card-' + i, style: '--seg-h:' + hue },
        h('div', { class: 'block-head' },
          h('span', { class: 'tl-swatch', style: '--seg-h:' + hue, 'aria-hidden': 'true' }),
          h('span', { class: 'block-time', text: fmtClock(startSec) + '–' + fmtClock(endSec) }),
          titleIn,
          h('label', { class: 'min-wrap', for: 'block-min-' + i },
            minIn,
            h('span', { class: 'min-unit', text: 'min' })
          ),
          h('div', { class: 'block-move' },
            h('button', {
              class: 'icon-btn', id: 'block-up-' + i, type: 'button', disabled: i === 0,
              'aria-label': 'Posunout blok výše', title: 'Posunout výše',
              onclick: () => { const tmp = data.bloky[i - 1]; data.bloky[i - 1] = data.bloky[i]; data.bloky[i] = tmp; commitEdit(data); renderBlocks(); fitAll(blocksWrap); }
            }, '↑'),
            h('button', {
              class: 'icon-btn', id: 'block-down-' + i, type: 'button', disabled: i === data.bloky.length - 1,
              'aria-label': 'Posunout blok níže', title: 'Posunout níže',
              onclick: () => { const tmp = data.bloky[i + 1]; data.bloky[i + 1] = data.bloky[i]; data.bloky[i] = tmp; commitEdit(data); renderBlocks(); fitAll(blocksWrap); }
            }, '↓'),
            h('button', {
              class: 'icon-btn icon-del', id: 'block-del-' + i, type: 'button', disabled: data.bloky.length <= 1,
              'aria-label': 'Smazat blok ' + (i + 1), title: 'Smazat blok',
              onclick: () => { data.bloky.splice(i, 1); commitEdit(data); renderBlocks(); fitAll(blocksWrap); }
            }, '×')
          )
        ),
        h('div', { class: 'block-section' },
          h('div', { class: 'subhead-row' },
            h('h3', null, 'Body výkladu ', h('span', { class: 'subhead-count', text: '(' + b.body.length + ')' })),
            h('button', {
              class: 'btn btn-quiet btn-xs', id: 'block-' + i + '-point-add', type: 'button',
              onclick: () => { b.body.push(''); commitEdit(data); renderBlocks(); fitAll(blocksWrap); const el = $('#block-' + i + '-point-' + (b.body.length - 1)); if (el) el.focus(); }
            }, '+ Přidat bod')
          ),
          pointsList
        ),
        h('div', { class: 'block-section' },
          h('div', { class: 'subhead-row' },
            h('h3', null, 'Příklady a důkazy ', h('span', { class: 'subhead-count', text: '(' + b.priklady.length + ')' })),
            h('button', {
              class: 'btn btn-quiet btn-xs', id: 'block-' + i + '-ex-add', type: 'button',
              onclick: () => { b.priklady.push(''); commitEdit(data); renderBlocks(); fitAll(blocksWrap); const el = $('#block-' + i + '-ex-' + (b.priklady.length - 1)); if (el) el.focus(); }
            }, '+ Přidat příklad')
          ),
          exList
        )
      );
      blocksWrap.appendChild(card);
    });
  }

  const addBlockBtn = h('button', {
    class: 'btn', id: 'btn-add-block', type: 'button',
    onclick: () => {
      data.bloky.push({ nadpis: 'Nový blok', minuty: 1, body: [''], priklady: [] });
      commitEdit(data);
      renderBlocks();
      fitAll(blocksWrap);
      const el = $('#block-title-' + (data.bloky.length - 1));
      if (el) el.focus();
    }
  }, '+ Přidat časový blok');

  /* Doplňující otázky */
  const followList = h('div', { class: 'edit-list', id: 'detail-followups' });
  function renderFollowups() {
    clear(followList);
    data.doplnujici.forEach((fq, i) => {
      followList.appendChild(h('div', { class: 'edit-row' },
        h('span', { class: 'edit-idx', 'aria-hidden': 'true', text: (i + 1) + '.' }),
        h('textarea', {
          class: 'input auto', id: 'followup-' + i, rows: '1',
          value: fq, placeholder: 'Otázka zkušební komise…', 'aria-label': 'Doplňující otázka ' + (i + 1),
          oninput: (ev) => { data.doplnujici[i] = ev.target.value; autosize(ev.target); commitEdit(data); }
        }),
        h('button', {
          class: 'icon-btn icon-del', id: 'followup-del-' + i, type: 'button',
          'aria-label': 'Odstranit doplňující otázku ' + (i + 1), title: 'Odstranit',
          onclick: () => { data.doplnujici.splice(i, 1); commitEdit(data); renderFollowups(); fitAll(followList); }
        }, '×')
      ));
    });
  }
  const followSec = h('section', { class: 'panel', id: 'detail-followup-panel' },
    h('div', { class: 'panel-head' },
      h('h2', { text: 'Doplňující otázky zkušební komise' }),
      h('button', {
        class: 'btn btn-quiet btn-xs', id: 'btn-add-followup', type: 'button',
        onclick: () => { data.doplnujici.push(''); commitEdit(data); renderFollowups(); fitAll(followList); const el = $('#followup-' + (data.doplnujici.length - 1)); if (el) el.focus(); }
      }, '+ Přidat otázku')
    ),
    followList
  );

  /* Poznámky */
  const notesArea = h('textarea', {
    class: 'input auto notes-area', id: 'detail-notes', rows: '4',
    value: subjStore().notes[id] || '',
    placeholder: 'Vlastní taháky, mnemotechnické pomůcky, definice… (uloží se i do DOCX/MD exportu)',
    'aria-label': 'Moje poznámky k otázce',
    oninput: (ev) => {
      subjStore().notes[id] = ev.target.value;
      autosize(ev.target);
      saveSoon();
      if (previewPanel.open) paintPreview();
    }
  });
  const notesSec = h('section', { class: 'panel', id: 'detail-notes-panel' },
    h('div', { class: 'panel-head' },
      h('h2', { text: 'Moje poznámky' }),
      h('span', { class: 'muted-hint', text: 'Automaticky se ukládá do prohlížeče' })
    ),
    notesArea
  );

  /* Navigace předchozí / další otázka */
  const questions = BASE();
  const idx = questions.findIndex((q) => q.id === id);
  const prevQ = idx > 0 ? questions[idx - 1] : null;
  const nextQ = idx >= 0 && idx < questions.length - 1 ? questions[idx + 1] : null;
  const pager = h('nav', { class: 'detail-pager', 'aria-label': 'Přechod mezi otázkami' },
    prevQ ? h('a', { class: 'btn', id: 'btn-prev-question', href: '#/otazka/' + prevQ.id, text: '← ' + pad2(prevQ.id) + '. ' + prevQ.nazev }) : h('span'),
    nextQ ? h('a', { class: 'btn', id: 'btn-next-question', href: '#/otazka/' + nextQ.id, text: pad2(nextQ.id) + '. ' + nextQ.nazev + ' →' }) : h('span')
  );

  const guide = guideFor(id);

  main.appendChild(head);
  main.appendChild(timelineSec);
  if (guide) main.appendChild(renderUiGuide(guide));
  main.appendChild(previewPanel);
  main.appendChild(blocksWrap);
  main.appendChild(h('div', { class: 'add-block-row' }, addBlockBtn));
  main.appendChild(followSec);
  main.appendChild(notesSec);
  main.appendChild(pager);

  paintTimeline();
  paintPreview();
  renderBlocks();
  renderFollowups();
}

/* ======================================================================
   Režim Zkouška (losování -> 15:00 příprava -> 15:00 řeč -> otázky -> hodnocení)
   ====================================================================== */
let exam = null;
let lastDrawnId = null;

function drawQuestion() {
  const questions = BASE();
  if (!questions.length) return null;
  const weights = questions.map((q) => {
    const st = statusOf(q.id);
    let w = st === 'nenacviceno' ? 5 : st === 'nacvicuji' ? 3 : 1;
    if (questions.length > 1 && q.id === lastDrawnId) w *= 0.15;
    return w;
  });
  const sum = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * sum;
  for (let i = 0; i < questions.length; i++) {
    r -= weights[i];
    if (r <= 0) { lastDrawnId = questions[i].id; return questions[i].id; }
  }
  lastDrawnId = questions[0].id;
  return questions[0].id;
}

function examStopLoops() {
  if (exam && exam.raf) { cancelAnimationFrame(exam.raf); exam.raf = 0; }
  if (exam && exam.tick) { clearInterval(exam.tick); exam.tick = 0; }
}

function examLeave() {
  if (!exam) return;
  examStopLoops();
  if (exam.rec && exam.rec.active) exam.rec.cancel();
  if (exam.previewUrl) { URL.revokeObjectURL(exam.previewUrl); exam.previewUrl = null; }
  if (exam.phase !== 'prep' && exam.phase !== 'speech') exam = null;
  else {
    // Pokud uživatel odešel uprostřed zkoušky bez potvrzení, zastavíme časovač (při návratu na #/zkouska může pokračovat nebo začít znovu)
    exam.paused = true;
  }
}

function viewExam(presetQid) {
  setTitle('Zkouška nanečisto');
  const questions = BASE();
  if (!questions.length) {
    main.appendChild(h('section', { class: 'empty' }, h('h1', { text: 'Nejsou načtené žádné otázky' }), h('a', { class: 'btn btn-primary', id: 'btn-exam-empty-back', href: '#/', text: 'Zpět na přehled' })));
    return;
  }

  const subjKey = activeSubjectKey();
  // Pokud běží zkouška a nepřišlo jiné presetQid, navážeme na ni
  if (!exam || exam.subject !== subjKey || exam.phase === 'saved' || (presetQid && baseQ(presetQid) && exam.qid !== presetQid && exam.phase === 'setup')) {
    const initId = (presetQid && baseQ(presetQid)) ? presetQid : drawQuestion();
    exam = {
      subject: subjKey,
      phase: 'setup',
      qid: initId,
      recordMic: false,
      paused: false,
      prepElapsed: 0,
      speechElapsed: 0,
      prepNotes: '',
      activeBlock: 0,
      rec: null,
      recResult: null,
      recError: '',
      savedRecId: null,
      previewUrl: null,
      rating: 4,
      improve: '',
      checkedFollowups: {},
      raf: 0,
      tick: 0,
      lastTs: 0
    };
  } else if (presetQid && baseQ(presetQid) && exam.phase === 'setup') {
    exam.qid = presetQid;
  }

  function paint() {
    clear(main);
    examStopLoops();
    if (exam.phase === 'setup') paintSetup();
    else if (exam.phase === 'prep') paintPrep();
    else if (exam.phase === 'speech') paintSpeech();
    else if (exam.phase === 'followup') paintFollowup();
    else if (exam.phase === 'saved') paintSaved();
    fitAll(main);
  }

  /* ---- 1. Losování / Setup ---- */
  function paintSetup() {
    const q = eff(exam.qid, true);
    const st = statusOf(q.id);
    const stats = qStats(q.id);

    const selectQ = h('select', {
      class: 'input', id: 'exam-select-q', 'aria-label': 'Vybrat konkrétní otázku',
      onchange: (ev) => { exam.qid = Number(ev.target.value); paint(); }
    }, questions.map((item) => h('option', {
      value: String(item.id), selected: item.id === exam.qid,
      text: pad2(item.id) + '. ' + item.nazev + ' (' + statusLabel(statusOf(item.id)) + ')'
    })));

    const recToggle = h('input', {
      type: 'checkbox', id: 'exam-rec-toggle', checked: exam.recordMic,
      onchange: (ev) => { exam.recordMic = ev.target.checked; }
    });

    main.appendChild(h('section', { class: 'page-head' },
      h('div', { class: 'page-head-copy' },
        h('p', { class: 'eyebrow', text: 'Simulace maturitní zkoušky · ' + curSubj().name }),
        h('h1', { text: 'Zkouška nanečisto' })
      )
    ));

    main.appendChild(h('section', { class: 'panel exam-draw-panel', id: 'exam-setup-panel' },
      h('div', { class: 'exam-draw-head' },
        h('div', null,
          h('span', { class: 'tag tag-num', text: 'Vylosovaná otázka ' + pad2(q.id) }),
          h('span', { class: 'tag tag-group', text: q.skupina }),
          h('span', { class: 'tag tag-status-' + st, text: statusLabel(st) })
        ),
        h('button', {
          class: 'btn', id: 'btn-exam-redraw', type: 'button',
          onclick: () => { exam.qid = drawQuestion(); paint(); toast('Vylosována otázka č. ' + exam.qid + '.'); }
        }, 'Vylosovat jinou')
      ),
      h('h2', { class: 'exam-topic-title', id: 'exam-topic-title', text: q.nazev }),
      h('p', { class: 'muted-hint', text: 'Losování přednostně vybírá otázky se stavem „Nenacvičeno“ a „Nacvičuji“. ' + (stats.n ? 'Tuto otázku už máš nacvičenou ' + plural(stats.n, ['krát', 'krát', 'krát']) + '.' : 'Tuto otázku jsi ještě nezkoušel/a.') }),
      h('div', { class: 'exam-select-row' },
        h('label', { for: 'exam-select-q', text: 'Nebo vyber konkrétní číslo:' }),
        selectQ
      ),
      h('label', { class: 'check-row', for: 'exam-rec-toggle' },
        recToggle,
        h('span', null,
          h('strong', { text: 'Nahrávat mluvenou část mikrofonem' }),
          h('small', { text: 'Zvuková stopa se uloží offline do záložky Nahrávky pro zpětný poslech.' })
        )
      ),
      h('div', { class: 'exam-actions' },
        h('button', {
          class: 'btn btn-primary btn-lg', id: 'btn-exam-start-prep', type: 'button',
          onclick: () => {
            exam.phase = 'prep';
            exam.prepElapsed = 0;
            exam.speechElapsed = 0;
            exam.prepNotes = '';
            exam.paused = false;
            exam.recResult = null;
            exam.recError = '';
            exam.savedRecId = null;
            paint();
          }
        }, 'Zahájit přípravu (15:00)'),
        h('button', {
          class: 'btn btn-lg', id: 'btn-exam-start-speech', type: 'button',
          onclick: () => startSpeechPhase()
        }, 'Přeskočit přípravu a začít mluvit')
      )
    ));
  }

  /* ---- 2. Příprava na potítku (15:00) ---- */
  function paintPrep() {
    const q = eff(exam.qid, true);
    const timerEl = h('div', { class: 'exam-clock', id: 'exam-timer', text: fmtClock(TOTAL_SEC - exam.prepElapsed) });
    const barFill = h('div', { class: 'exam-bar-fill' });
    const pauseBtn = h('button', {
      class: 'btn', id: 'btn-exam-pause', type: 'button',
      text: exam.paused ? 'Pokračovat' : 'Pozastavit',
      onclick: () => {
        exam.paused = !exam.paused;
        exam.lastTs = performance.now();
        pauseBtn.textContent = exam.paused ? 'Pokračovat' : 'Pozastavit';
        timerEl.classList.toggle('is-paused', exam.paused);
      }
    });

    const notesTa = h('textarea', {
      class: 'input auto notes-area exam-paper', id: 'exam-prep-notes', rows: '8',
      value: exam.prepNotes,
      placeholder: 'Piš si poznámky jako na papír na potítku – body, pojmy, příklady, časovou kostru…',
      'aria-label': 'Poznámky na potítku',
      oninput: (ev) => { exam.prepNotes = ev.target.value; autosize(ev.target); }
    });

    const outlinePeek = h('details', { class: 'panel peek-panel', id: 'exam-prep-outline-peek' },
      h('summary', { id: 'exam-prep-outline-summary', text: 'Nahlédnout do osnovy (nápověda při nácviku)' }),
      h('ul', { class: 'peek-list' }, q.bloky.map((b) => h('li', { class: 'peek-block' },
        h('strong', { class: 'peek-block-title', text: b.nadpis + ' (' + fmtMin(b.minuty) + ')' }),
        b.body.length ? h('ul', { class: 'peek-points' }, b.body.map((pt) => h('li', null, renderRich(pt)))) : null,
        b.priklady.length ? h('div', { class: 'peek-examples' },
          h('span', { class: 'peek-ex-label', text: 'Příklady:' }),
          h('ul', { class: 'peek-ex-list' }, b.priklady.map((ex) => h('li', null, renderRich(ex))))
        ) : null
      )))
    );

    main.appendChild(h('section', { class: 'exam-stage', id: 'exam-prep-stage' },
      h('div', { class: 'exam-top-meta' },
        h('span', { class: 'tag tag-num', text: 'Příprava · Otázka ' + pad2(q.id) }),
        h('span', { class: 'tag tag-group', text: q.skupina })
      ),
      h('h1', { class: 'exam-h1', text: q.nazev }),
      h('div', { class: 'panel timer-panel' },
        h('div', { class: 'timer-caption', text: 'Zbývající čas na přípravu' }),
        timerEl,
        h('div', { class: 'exam-bar' }, barFill),
        h('div', { class: 'timer-controls' },
          pauseBtn,
          h('button', { class: 'btn btn-primary', id: 'btn-exam-skip-prep', type: 'button', onclick: () => startSpeechPhase() }, 'Přejít k řeči →'),
          h('button', { class: 'btn btn-quiet', id: 'btn-exam-abort', type: 'button', onclick: abortExam }, 'Ukončit zkoušku')
        )
      ),
      h('section', { class: 'panel' },
        h('label', { class: 'field-label', for: 'exam-prep-notes', text: 'Potítko – tvoje poznámky' }),
        notesTa
      ),
      outlinePeek
    ));

    exam.lastTs = performance.now();
    function updatePrepUI() {
      const rem = Math.max(0, TOTAL_SEC - exam.prepElapsed);
      timerEl.textContent = fmtClock(rem);
      barFill.style.width = Math.min(100, (exam.prepElapsed / TOTAL_SEC) * 100) + '%';
    }
    updatePrepUI();

    function tickLoop(now) {
      if (!exam || exam.phase !== 'prep') return;
      if (!exam.paused) {
        const dt = Math.min(0.25, Math.max(0, (now - exam.lastTs) / 1000)) * SPEED;
        exam.prepElapsed += dt;
        if (exam.prepElapsed >= TOTAL_SEC) {
          exam.prepElapsed = TOTAL_SEC;
          updatePrepUI();
          beep(2, 660);
          toast('Čas přípravy vypršel. Začíná ústní projev!');
          startSpeechPhase();
          return;
        }
        updatePrepUI();
      }
      exam.lastTs = now;
      exam.raf = requestAnimationFrame(tickLoop);
    }
    exam.raf = requestAnimationFrame(tickLoop);
  }

  /* ---- Přechod do fáze řeči ---- */
  async function startSpeechPhase() {
    examStopLoops();
    exam.phase = 'speech';
    exam.speechElapsed = 0;
    exam.activeBlock = 0;
    exam.paused = false;
    exam.recResult = null;
    exam.recError = '';
    exam.savedRecId = null;

    if (exam.recordMic) {
      exam.rec = createRecorder();
      try {
        await exam.rec.start();
      } catch (err) {
        exam.recError = micErrorMessage(err);
        exam.rec = null;
        toast(exam.recError, 'error');
      }
    }
    paint();
  }

  /* ---- 3. Ústní projev (15:00) ---- */
  function paintSpeech() {
    const q = eff(exam.qid, true);
    const bloky = q.bloky.length ? q.bloky : [{ nadpis: 'Výklad', minuty: 15, body: [], priklady: [] }];
    const ranges = [];
    let cum = 0;
    bloky.forEach((b) => {
      const s = cum * 60;
      const dur = (Number(b.minuty) || 0) * 60;
      cum += Number(b.minuty) || 0;
      ranges.push({ start: s, end: cum * 60, dur: dur });
    });
    const planTotalSec = Math.max(1, cum * 60);

    const timerEl = h('div', { class: 'exam-clock', id: 'exam-timer', text: fmtClock(TOTAL_SEC) });
    const elapsedEl = h('div', { class: 'exam-elapsed', id: 'exam-elapsed', text: 'Uplynulo: 0:00 / 15:00' });
    const paceEl = h('div', { class: 'pace-banner pace-ok', id: 'exam-pace', role: 'status', text: 'Jsi v tempu' });
    const playhead = h('div', { class: 'tl-playhead', id: 'exam-playhead' });

    const recStatusEl = exam.rec && exam.rec.active
      ? h('div', { class: 'rec-status', id: 'exam-rec-status', text: 'Mikrofon nahrává…' })
      : exam.recError
        ? h('div', { class: 'alert alert-warn', id: 'exam-mic-error', role: 'alert', text: exam.recError })
        : null;

    const pauseBtn = h('button', {
      class: 'btn', id: 'btn-exam-pause', type: 'button',
      text: exam.paused ? 'Pokračovat' : 'Pozastavit',
      onclick: () => {
        exam.paused = !exam.paused;
        exam.lastTs = performance.now();
        pauseBtn.textContent = exam.paused ? 'Pokračovat' : 'Pozastavit';
        timerEl.classList.toggle('is-paused', exam.paused);
        if (exam.rec) { if (exam.paused) exam.rec.pause(); else exam.rec.resume(); }
      }
    });

    const finishBtn = h('button', {
      class: 'btn btn-primary', id: 'btn-exam-finish-speech', type: 'button',
      onclick: () => finishSpeechPhase()
    }, 'Ukončit řeč a přejít k otázkám');

    const prevBlkBtn = h('button', {
      class: 'btn btn-sm', id: 'btn-exam-prev-block', type: 'button',
      onclick: () => { if (exam.activeBlock > 0) { exam.activeBlock--; updateSpeechUI(); } }
    }, '← Předchozí blok');
    const nextBlkBtn = h('button', {
      class: 'btn btn-sm btn-primary', id: 'btn-exam-next-block', type: 'button',
      onclick: () => { if (exam.activeBlock < bloky.length - 1) { exam.activeBlock++; updateSpeechUI(); } }
    }, 'Další blok →');

    const tlBar = h('div', { class: 'timeline-bar exam-tl-bar', id: 'exam-timeline-bar' },
      bloky.map((b, i) => {
        const m = Number(b.minuty) || 0;
        return h('button', {
          class: 'tl-seg' + (m <= 0.75 ? ' tl-seg-narrow' : ''), id: 'exam-tl-seg-' + i, type: 'button',
          title: fmtClock(ranges[i].start) + '–' + fmtClock(ranges[i].end) + ' · ' + b.nadpis,
          style: 'flex-grow:' + Math.max(m, 0.2) + ';--seg-h:' + blockHue(i, bloky.length),
          onclick: () => { exam.activeBlock = i; updateSpeechUI(); }
        }, h('span', { class: 'tl-seg-num', text: String(i + 1) }), h('span', { class: 'tl-seg-min', text: fmtMin(b.minuty).replace(' min', 'm') }));
      }),
      playhead
    );

    const blockCards = bloky.map((b, i) => {
      const r = ranges[i];
      const hue = blockHue(i, bloky.length);
      return h('article', {
        class: 'panel exam-block', id: 'exam-block-' + i,
        onclick: () => { exam.activeBlock = i; updateSpeechUI(); }
      },
        h('div', { class: 'exam-block-head' },
          h('span', { class: 'tl-swatch', style: '--seg-h:' + hue, 'aria-hidden': 'true' }),
          h('span', { class: 'block-time', text: fmtClock(r.start) + '–' + fmtClock(r.end) }),
          h('h2', { text: (i + 1) + '. ' + b.nadpis }),
          h('span', { class: 'exam-block-badge', id: 'exam-block-badge-' + i })
        ),
        b.body.length ? h('ul', { class: 'exam-points' }, b.body.map((pt) => h('li', null, renderRich(pt)))) : null,
        b.priklady.length ? h('div', { class: 'exam-examples' },
          h('div', { class: 'exam-examples-label', text: 'Příklady a důkazy:' }),
          h('ul', { class: 'exam-examples-list' }, b.priklady.map((ex) => h('li', null, renderRich(ex))))
        ) : null
      );
    });

    main.appendChild(h('section', { class: 'exam-stage', id: 'exam-speech-stage' },
      h('div', { class: 'exam-top-meta' },
        h('span', { class: 'tag tag-num', text: 'Ústní projev · Otázka ' + pad2(q.id) }),
        h('span', { class: 'tag tag-group', text: q.skupina }),
        recStatusEl
      ),
      h('h1', { class: 'exam-h1', text: q.nazev }),
      h('div', { class: 'panel timer-panel' },
        h('div', { class: 'timer-split' },
          h('div', null,
            h('div', { class: 'timer-caption', text: 'Zbývá do konce limitu' }),
            timerEl,
            elapsedEl
          ),
          paceEl
        ),
        tlBar,
        h('div', { class: 'timer-controls' },
          prevBlkBtn,
          nextBlkBtn,
          pauseBtn,
          finishBtn,
          h('button', { class: 'btn btn-quiet', id: 'btn-exam-abort', type: 'button', onclick: abortExam }, 'Ukončit')
        )
      ),
      exam.prepNotes.trim() ? h('section', { class: 'panel exam-notes-recall', id: 'exam-speech-notes' },
        h('h2', { text: 'Tvoje poznámky z potítka' }),
        h('p', { class: 'pre-text', text: exam.prepNotes })
      ) : null,
      h('div', { class: 'exam-blocks-list', id: 'exam-blocks-list' }, blockCards)
    ));

    function clockBlockIdx(t) {
      for (let i = 0; i < ranges.length; i++) {
        if (t < ranges[i].end) return i;
      }
      return ranges.length - 1;
    }

    function updateSpeechUI() {
      const t = exam.speechElapsed;
      const rem = Math.max(0, TOTAL_SEC - t);
      timerEl.textContent = fmtClock(rem);
      elapsedEl.textContent = 'Uplynulo: ' + fmtClock(t) + ' / 15:00';
      playhead.style.left = Math.min(100, (t / planTotalSec) * 100) + '%';

      const cur = ranges[exam.activeBlock] || ranges[0];
      const clkIdx = clockBlockIdx(t);

      if (t > cur.end + TOL_SEC) {
        paceEl.className = 'pace-banner pace-behind';
        paceEl.textContent = 'Jsi pozadu o ' + fmtClock(t - cur.end) + ' (podle plánu už měl běžet blok ' + (clkIdx + 1) + ')';
      } else if (t < cur.start - TOL_SEC) {
        paceEl.className = 'pace-banner pace-ahead';
        paceEl.textContent = 'Předbíháš o ' + fmtClock(cur.start - t) + ' (blok ' + (exam.activeBlock + 1) + ' začíná v ' + fmtClock(cur.start) + ')';
      } else {
        paceEl.className = 'pace-banner pace-ok';
        paceEl.textContent = 'Jsi v tempu · blok ' + (exam.activeBlock + 1) + ' z ' + bloky.length;
      }

      prevBlkBtn.disabled = exam.activeBlock <= 0;
      nextBlkBtn.disabled = exam.activeBlock >= bloky.length - 1;

      bloky.forEach((_, i) => {
        const card = $('#exam-block-' + i);
        const seg = $('#exam-tl-seg-' + i);
        const badge = $('#exam-block-badge-' + i);
        const isCurrent = i === exam.activeBlock;
        const isClock = i === clkIdx;
        if (card) {
          card.classList.toggle('is-active', isCurrent);
          card.classList.toggle('is-done', i < exam.activeBlock);
          card.classList.toggle('is-clock', isClock && !isCurrent);
        }
        if (seg) seg.classList.toggle('is-active', isCurrent);
        if (badge) {
          badge.textContent = isCurrent ? 'Právě mluvíš' : isClock ? 'Podle času' : i < exam.activeBlock ? 'Hotovo' : '';
        }
      });
    }
    updateSpeechUI();

    exam.lastTs = performance.now();
    function tickLoop(now) {
      if (!exam || exam.phase !== 'speech') return;
      if (!exam.paused) {
        const dt = Math.min(0.25, Math.max(0, (now - exam.lastTs) / 1000)) * SPEED;
        exam.speechElapsed += dt;
        if (exam.speechElapsed >= TOTAL_SEC) {
          exam.speechElapsed = TOTAL_SEC;
          updateSpeechUI();
          beep(3, 880);
          toast('Čas 15:00 vypršel. Následují doplňující otázky komise.');
          finishSpeechPhase();
          return;
        }
        updateSpeechUI();
      }
      exam.lastTs = now;
      exam.raf = requestAnimationFrame(tickLoop);
    }
    exam.raf = requestAnimationFrame(tickLoop);
  }

  async function finishSpeechPhase() {
    examStopLoops();
    if (exam.rec && exam.rec.active) {
      try {
        const res = await exam.rec.stop();
        exam.recResult = res;
        if (res) {
          try {
            const saved = await saveRecording(res, exam.qid, { source: 'exam', subject: exam.subject || activeSubjectKey() });
            exam.savedRecId = saved.id;
            exam.previewUrl = URL.createObjectURL(res.blob);
          } catch (dbErr) {
            toast('Nahrávku se nepodařilo uložit do IndexedDB: ' + (dbErr && dbErr.message || dbErr), 'error');
          }
        }
      } catch (err) {
        toast('Ukončení nahrávání selhalo.', 'error');
      }
      exam.rec = null;
    }
    exam.phase = 'followup';
    paint();
  }

  async function abortExam() {
    const ok = await confirmDialog({
      title: 'Ukončit probíhající zkoušku?',
      text: 'Pokus nebude uložen do statistik.',
      ok: 'Ukončit',
      danger: true
    });
    if (!ok) return;
    examStopLoops();
    if (exam.rec && exam.rec.active) exam.rec.cancel();
    exam = null;
    location.hash = '#/';
  }

  /* ---- 4. Doplňující otázky & Sebehodnocení ---- */
  function paintFollowup() {
    const q = eff(exam.qid, true);
    const durSec = Math.round(exam.speechElapsed);

    const followCards = q.doplnujici.length
      ? q.doplnujici.map((fq, i) => {
        const chk = h('input', {
          type: 'checkbox', id: 'exam-followup-chk-' + i, checked: !!exam.checkedFollowups[i],
          onchange: (ev) => { exam.checkedFollowups[i] = ev.target.checked; }
        });
        return h('label', { class: 'followup-card', for: 'exam-followup-chk-' + i },
          chk,
          h('span', { class: 'followup-text' }, renderRich(fq))
        );
      })
      : [h('p', { class: 'muted-hint', text: 'U této otázky nejsou žádné doplňující otázky.' })];

    const rateLabels = ['1 · Slabé', '2 · S mezerami', '3 · Dobré', '4 · Velmi dobré', '5 · Výborné'];
    const rateBtns = [1, 2, 3, 4, 5].map((val) => h('button', {
      class: 'rate-btn' + (exam.rating === val ? ' active' : ''),
      id: 'exam-rate-' + val, type: 'button',
      'aria-pressed': exam.rating === val ? 'true' : 'false',
      onclick: () => {
        exam.rating = val;
        [1, 2, 3, 4, 5].forEach((n) => {
          const b = $('#exam-rate-' + n);
          b.classList.toggle('active', n === val);
          b.setAttribute('aria-pressed', n === val ? 'true' : 'false');
        });
      }
    }, rateLabels[val - 1]));

    const improveTa = h('textarea', {
      class: 'input auto', id: 'exam-improve-note', rows: '3',
      value: exam.improve,
      placeholder: 'Které pojmy nebo příklady příště doplnit? Kde jsi ztratil/a čas?',
      'aria-label': 'Co zlepšit příště',
      oninput: (ev) => { exam.improve = ev.target.value; autosize(ev.target); }
    });

    const curSt = statusOf(q.id);
    const nextStDefault = curSt === 'nenacviceno' ? 'nacvicuji' : curSt;
    let nextSt = nextStDefault;
    const statusSel = h('select', {
      class: 'input', id: 'exam-next-status', 'aria-label': 'Nový stav otázky',
      onchange: (ev) => { nextSt = ev.target.value; }
    }, STATUSES.map((s) => h('option', { value: s.key, selected: s.key === nextStDefault, text: s.label })));

    main.appendChild(h('section', { class: 'exam-stage', id: 'exam-followup-stage' },
      h('div', { class: 'exam-top-meta' },
        h('span', { class: 'tag tag-num', text: 'Otázka ' + pad2(q.id) }),
        h('span', { class: 'tag', text: 'Délka projevu: ' + fmtClock(durSec) })
      ),
      h('h1', { text: 'Doplňující otázky a sebehodnocení' }),
      h('p', { class: 'muted-hint', text: q.nazev }),

      exam.previewUrl ? h('section', { class: 'panel' },
        h('h2', { text: 'Poslech vlastní nahrávky' }),
        h('audio', { id: 'exam-audio-preview', controls: true, src: exam.previewUrl })
      ) : null,

      h('section', { class: 'panel' },
        h('h2', { text: 'Zkušební komise se ptá' }),
        h('p', { class: 'muted-hint', text: 'Zkus nahlas odpovědět na doplňující otázky a odškrtni si ty, které jsi zvládl/a.' }),
        h('div', { class: 'followup-list', id: 'exam-followup-list' }, followCards)
      ),

      h('section', { class: 'panel' },
        h('h2', { text: 'Jak se ti dařilo?' }),
        h('div', { class: 'rate-row', role: 'group', 'aria-label': 'Sebehodnocení 1 až 5' }, rateBtns),
        h('label', { class: 'field-label', for: 'exam-improve-note', text: 'Co příště zlepšit' }),
        improveTa,
        h('div', { class: 'exam-status-pick' },
          h('label', { for: 'exam-next-status', text: 'Nastavit stav otázky na:' }),
          statusSel
        ),
        h('div', { class: 'exam-actions' },
          h('button', {
            class: 'btn btn-primary btn-lg', id: 'btn-exam-save', type: 'button',
            onclick: () => {
              subjStore().attempts.push({
                id: uid('att_'),
                qid: q.id,
                date: new Date().toISOString(),
                duration: durSec,
                rating: exam.rating,
                status: nextSt,
                improve: exam.improve.trim(),
                prepNotes: exam.prepNotes.trim(),
                recId: exam.savedRecId || null
              });
              setStatus(q.id, nextSt);
              saveNow();
              exam.phase = 'saved';
              toast('Pokus byl uložen do statistik.');
              paint();
            }
          }, 'Uložit pokus'),
          h('button', {
            class: 'btn btn-quiet', id: 'btn-exam-discard', type: 'button',
            onclick: () => { exam = null; location.hash = '#/'; }
          }, 'Zahodit a jít na přehled')
        )
      )
    ));
  }

  /* ---- 5. Uloženo ---- */
  function paintSaved() {
    const q = eff(exam.qid, true);
    const qid = q.id;
    main.appendChild(h('section', { class: 'panel empty', id: 'exam-saved-panel' },
      h('h1', { text: 'Zkouška uložena' }),
      h('p', { text: 'Otázka ' + pad2(qid) + ' (' + q.nazev + ') · hodnocení ' + exam.rating + '/5 · délka ' + fmtClock(exam.speechElapsed) + '.' }),
      h('div', { class: 'exam-actions' },
        h('button', {
          class: 'btn btn-primary', id: 'btn-exam-again', type: 'button',
          onclick: () => { exam = null; viewExam(null); }
        }, 'Vylosovat další zkoušku'),
        h('a', { class: 'btn', id: 'btn-exam-to-detail', href: '#/otazka/' + qid, text: 'Upravit osnovu otázky' }),
        h('a', { class: 'btn', id: 'btn-exam-to-progress', href: '#/pokrok', text: 'Zobrazit pokrok' })
      )
    ));
  }

  paint();
}

/* ======================================================================
   Pokrok, statistiky a JSON záloha
   ====================================================================== */
function isValidBackupObject(o) {
  if (!o || typeof o !== 'object') return false;
  if (o.subjects && typeof o.subjects === 'object' && (o.subjects.os || o.subjects.as)) return true;
  if (o.progress || o.attempts || o.edits || o.notes || o.quiz) return true;
  return false;
}

function viewProgress() {
  const importInput = h('input', {
    type: 'file', id: 'input-json-import', accept: 'application/json,.json', hidden: true,
    onchange: async (ev) => {
      const file = ev.target.files && ev.target.files[0];
      ev.target.value = '';
      if (!file) return;
      try {
        const txt = await file.text();
        const parsed = JSON.parse(txt);
        if (!isValidBackupObject(parsed)) {
          toast('Soubor nevypadá jako platná záloha aplikace Maturita IT.', 'error');
          return;
        }
        const ok = await confirmDialog({
          title: 'Obnovit data ze zálohy?',
          text: 'Aktuální úpravy osnov, poznámky, stavy, historie pokusů a výsledky kvízů (OS i AS) budou nahrazeny daty ze souboru „' + file.name + '“. Zvukové nahrávky zůstanou nedotčené.',
          ok: 'Importovat',
          danger: true
        });
        if (!ok) return;
        store = sanitizeStore(parsed);
        saveNow();
        filterState.group = 'all';
        filterState.q = '';
        exam = null;
        lastDrawnId = null;
        paintSubjectUI();
        toast('Data byla úspěšně importována.');
        viewProgressRender();
      } catch (err) {
        toast('Nepodařilo se načíst JSON: ' + (err && err.message || err), 'error');
      }
    }
  });

  function viewProgressRender() {
    setTitle('Pokrok a statistiky');
    clear(main);
    const sSubj = curSubj();
    const questions = BASE();
    const stData = subjStore();
    const c = summaryCounts();
    const attCnt = stData.attempts.length;
    const rt = stData.attempts.filter((a) => a.rating > 0);
    const avg = rt.length ? (rt.reduce((s, a) => s + a.rating, 0) / rt.length).toFixed(1).replace('.', ',') : '—';
    const totSec = stData.attempts.reduce((s, a) => s + (Number(a.duration) || 0), 0);
    const globalQz = computeQuizSummary(allEffQuizItems());

    main.appendChild(h('section', { class: 'page-head' },
      h('div', { class: 'page-head-copy' },
        h('p', { class: 'eyebrow', text: 'Přehled nacvičení a historie zkoušek · ' + sSubj.name }),
        h('h1', { text: 'Pokrok a statistiky' })
      )
    ));

    main.appendChild(h('section', { class: 'panel stats-grid', 'aria-label': 'Souhrnné statistiky' },
      h('div', { class: 'metric' }, h('span', { class: 'metric-val', id: 'prog-sum-umim', text: c.umim + ' / ' + questions.length }), h('span', { class: 'metric-lbl', text: 'Otázek umím' })),
      h('div', { class: 'metric' }, h('span', { class: 'metric-val', id: 'prog-sum-nacvicuji', text: String(c.nacvicuji) }), h('span', { class: 'metric-lbl', text: 'Nacvičuji' })),
      h('div', { class: 'metric' }, h('span', { class: 'metric-val', text: String(attCnt) }), h('span', { class: 'metric-lbl', text: 'Zkoušek nanečisto' })),
      h('div', { class: 'metric' }, h('span', { class: 'metric-val', text: avg === '—' ? avg : avg + ' / 5' }), h('span', { class: 'metric-lbl', text: 'Průměrné hodnocení' })),
      h('div', { class: 'metric' }, h('span', { class: 'metric-val', text: fmtLong(totSec) }), h('span', { class: 'metric-lbl', text: 'Čas celkem' })),
      h('div', { class: 'metric' }, h('span', { class: 'metric-val', id: 'prog-sum-quiz-acc', text: globalQz.accuracy != null ? globalQz.accuracy + ' %' : '—' }), h('span', { class: 'metric-lbl', text: 'Úspěšnost v kvízu' })),
      h('div', { class: 'metric' }, h('span', { class: 'metric-val', id: 'prog-sum-quiz-mastered', text: globalQz.mastered + ' / ' + globalQz.due }), h('span', { class: 'metric-lbl', text: 'Kvíz zvládnuto / k op.' }))
    ));

    main.appendChild(h('section', { class: 'panel backup-panel', id: 'backup-panel' },
      h('div', { class: 'backup-copy' },
        h('h2', { text: 'Záloha a přenos dat (JSON)' }),
        h('p', { class: 'muted-hint', text: 'Exportuje všechny vlastní úpravy osnov, poznámky, stavy otázek, historii pokusů a pokrok v kvízu pro oba předměty (OS i AS). Hlasové nahrávky se do JSON neukládají.' })
      ),
      h('div', { class: 'backup-actions' },
        h('button', {
          class: 'btn btn-primary', id: 'btn-json-export', type: 'button',
          onclick: () => {
            const payload = Object.assign({ exportedAt: new Date().toISOString() }, store);
            const stamp = new Date().toISOString().slice(0, 10);
            download(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), 'maturita-it-zaloha-' + stamp + '.json');
            toast('Záloha JSON byla stažena.');
          }
        }, 'Exportovat data (JSON)'),
        h('label', {
          class: 'btn', id: 'btn-json-import-label', for: 'input-json-import', tabindex: '0', text: 'Importovat data (JSON)',
          onkeydown: (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); importInput.click(); } }
        }),
        importInput,
        h('button', {
          class: 'btn btn-quiet', id: 'btn-clear-data', type: 'button',
          onclick: async () => {
            const ok = await confirmDialog({
              title: 'Vymazat všechna uložená data?',
              text: 'Smaže úpravy osnov, poznámky, stavy, historii pokusů a výsledky kvízů u obou předmětů (OS i AS). Hlasové nahrávky zůstávají v záložce Nahrávky.',
              ok: 'Vymazat vše',
              danger: true
            });
            if (!ok) return;
            store = emptyStore();
            saveNow();
            filterState.group = 'all';
            filterState.q = '';
            exam = null;
            lastDrawnId = null;
            paintSubjectUI();
            toast('Data byla vymazána.');
            viewProgressRender();
          }
        }, 'Vymazat data')
      )
    ));

    const list = h('div', { class: 'prog-list', id: 'progress-list' });
    questions.forEach((q) => {
      const st = statusOf(q.id);
      const s = qStats(q.id);
      const qz = computeQuizSummary(effQuizItems(q.id));
      const atts = attemptsOf(q.id).slice().reverse();
      const histBox = h('div', { class: 'prog-history', id: 'prog-history-' + q.id, hidden: true });
      if (atts.length) {
        atts.forEach((a) => {
          histBox.appendChild(h('div', { class: 'attempt-row' },
            h('div', { class: 'attempt-meta' },
              h('strong', { text: fmtDate(a.date) }),
              h('span', { text: 'Délka: ' + fmtClock(a.duration || 0) }),
              h('span', { text: 'Hodnocení: ' + (a.rating || '—') + '/5' })
            ),
            a.improve ? h('p', { class: 'attempt-note', text: 'Co zlepšit: ' + a.improve }) : null,
            a.prepNotes ? h('p', { class: 'attempt-note muted-hint', text: 'Potítko: ' + a.prepNotes }) : null
          ));
        });
      }

      const sel = h('select', {
        class: 'status-select status-' + st, id: 'prog-status-' + q.id,
        'aria-label': 'Stav otázky ' + q.id,
        onchange: (ev) => {
          setStatus(q.id, ev.target.value);
          ev.target.className = 'status-select status-' + ev.target.value;
          saveNow();
          const sc = summaryCounts();
          const uEl = $('#prog-sum-umim'), nEl = $('#prog-sum-nacvicuji');
          if (uEl) uEl.textContent = sc.umim + ' / ' + questions.length;
          if (nEl) nEl.textContent = String(sc.nacvicuji);
        }
      }, STATUSES.map((item) => h('option', { value: item.key, selected: item.key === st, text: item.label })));

      list.appendChild(h('article', { class: 'panel prog-row', id: 'prog-row-' + q.id },
        h('div', { class: 'prog-main' },
          h('a', { class: 'prog-title', id: 'prog-link-' + q.id, href: '#/otazka/' + q.id },
            h('span', { class: 'q-num', text: pad2(q.id) }),
            h('span', { text: q.nazev })
          ),
          h('div', { class: 'prog-stats' },
            h('span', { text: plural(s.n, ['pokus', 'pokusy', 'pokusů']) }),
            h('span', { text: 'Nejlepší hodn.: ' + (s.bestRating ? s.bestRating + '/5' : '—') }),
            h('span', { text: 'Nejlepší čas: ' + (s.bestDur != null ? fmtClock(s.bestDur) : '—') }),
            h('span', { text: 'Poslední čas: ' + (s.lastDur != null ? fmtClock(s.lastDur) : '—') }),
            s.last ? h('span', { text: 'Naposledy: ' + fmtDate(s.last.date) }) : null,
            h('span', {
              id: 'prog-quiz-' + q.id,
              text: 'Kvíz: ' + (qz.accuracy != null ? qz.accuracy + ' % (' + qz.mastered + '/' + qz.total + ' zvládnuto' + (qz.due > 0 ? ', ' + qz.due + ' k op.' : '') + ')' : '—')
            })
          )
        ),
        h('div', { class: 'prog-actions' },
          sel,
          atts.length ? h('button', {
            class: 'btn btn-quiet btn-sm', id: 'prog-expand-' + q.id, type: 'button',
            'aria-expanded': 'false',
            onclick: (ev) => {
              const open = histBox.hidden;
              histBox.hidden = !open;
              ev.currentTarget.setAttribute('aria-expanded', String(open));
              ev.currentTarget.textContent = open ? 'Skrýt pokusy' : 'Pokusy (' + atts.length + ')';
            }
          }, 'Pokusy (' + atts.length + ')') : null
        ),
        histBox
      ));
    });
    main.appendChild(list);
  }

  viewProgressRender();
}

/* ======================================================================
   Hlasové nahrávky (IndexedDB)
   ====================================================================== */
function viewRecordings() {
  setTitle('Hlasové nahrávky');
  const sSubj = curSubj();
  const questions = BASE();
  const urls = [];
  let rec = null;
  let recTick = 0;

  onLeave(() => {
    clearInterval(recTick);
    if (rec && rec.active) rec.cancel();
    urls.forEach((u) => URL.revokeObjectURL(u));
  });

  const qSel = h('select', { class: 'input', id: 'rec-qid', 'aria-label': 'Vyber otázku pro nahrávku', disabled: !questions.length },
    questions.length
      ? questions.map((q) => h('option', { value: String(q.id), text: pad2(q.id) + '. ' + q.nazev }))
      : [h('option', { value: '', text: 'Nejsou načtené žádné otázky' })]
  );
  const timerEl = h('span', { class: 'rec-timer', id: 'rec-timer', text: '0:00' });
  const errBox = h('div', { class: 'alert alert-warn', id: 'rec-error', role: 'alert', hidden: true });
  const recBtn = h('button', { class: 'btn btn-primary', id: 'btn-rec-toggle', type: 'button', text: 'Spustit nahrávání', disabled: !questions.length });
  const listEl = h('div', { class: 'rec-list', id: 'recordings-list' });

  recBtn.addEventListener('click', async () => {
    errBox.hidden = true;
    if (rec && rec.active) {
      clearInterval(recTick);
      recBtn.disabled = true;
      const res = await rec.stop();
      rec = null;
      recBtn.disabled = false;
      recBtn.textContent = 'Spustit nahrávání';
      recBtn.classList.remove('btn-danger');
      timerEl.textContent = '0:00';
      if (res) {
        try {
          await saveRecording(res, Number(qSel.value) || 1, { source: 'manual', subject: sSubj.key });
          toast('Nahrávka byla uložena.');
          loadList();
        } catch (err) {
          errBox.textContent = 'Nahrávku se nepodařilo uložit: ' + (err && err.message || err);
          errBox.hidden = false;
        }
      }
      return;
    }

    rec = createRecorder();
    try {
      await rec.start();
      recBtn.textContent = 'Zastavit a uložit';
      recBtn.classList.add('btn-danger');
      recTick = setInterval(() => { if (rec) timerEl.textContent = fmtClock(rec.elapsed()); }, 250);
    } catch (err) {
      rec = null;
      errBox.textContent = micErrorMessage(err);
      errBox.hidden = false;
    }
  });

  async function loadList() {
    clear(listEl);
    urls.splice(0).forEach((u) => URL.revokeObjectURL(u));
    try {
      const allRecs = await DB.all();
      const recs = allRecs.filter((r) => (r.subject || 'os') === sSubj.key);
      if (!recs.length) {
        listEl.appendChild(h('section', { class: 'panel empty' },
          h('h2', { text: 'Zatím žádné nahrávky' }),
          h('p', { text: 'Můžeš nahrát vlastní přednes přímo tady nahoře, nebo zapnout mikrofon před spuštěním Zkoušky nanečisto.' })
        ));
        return;
      }
      recs.forEach((r) => {
        const q = baseQ(r.qid);
        const url = URL.createObjectURL(r.blob);
        urls.push(url);
        const kb = Math.round((r.size || 0) / 1024);
        const sizeStr = kb >= 1024 ? (kb / 1024).toFixed(1).replace('.', ',') + ' MB' : kb + ' kB';

        listEl.appendChild(h('article', { class: 'panel rec-card', id: 'rec-card-' + r.id },
          h('div', { class: 'rec-head' },
            h('div', null,
              h('span', { class: 'tag tag-num', text: q ? 'Otázka ' + pad2(q.id) : 'Otázka' }),
              h('h2', { class: 'rec-title', text: q ? q.nazev : 'Neznámá otázka' }),
              h('p', { class: 'muted-hint', text: fmtDate(r.created) + ' · délka ' + fmtClock(r.duration || 0) + ' · ' + sizeStr })
            ),
            h('div', { class: 'rec-actions' },
              h('button', {
                class: 'btn btn-sm', id: 'rec-dl-' + r.id, type: 'button',
                onclick: () => download(r.blob, sSubj.code + '_otazka_' + pad2(r.qid) + '_' + String(r.id) + '.' + recExt(r.mime || ''))
              }, 'Stáhnout'),
              h('button', {
                class: 'btn btn-quiet btn-sm', id: 'rec-del-' + r.id, type: 'button',
                onclick: async () => {
                  const ok = await confirmDialog({ title: 'Smazat nahrávku?', text: 'Nahrávka bude trvale odstraněna z prohlížeče.', ok: 'Smazat', danger: true });
                  if (!ok) return;
                  await DB.del(r.id);
                  toast('Nahrávka smazána.');
                  loadList();
                }
              }, 'Smazat')
            )
          ),
          h('audio', { id: 'rec-audio-' + r.id, controls: true, src: url })
        ));
      });
    } catch (err) {
      listEl.appendChild(h('div', { class: 'alert alert-warn', text: 'Nepodařilo se otevřít úložiště nahrávek (IndexedDB): ' + (err && err.message || err) }));
    }
  }

  main.appendChild(h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: 'Uloženo lokálně v prohlížeči (IndexedDB) · ' + sSubj.name }),
      h('h1', { text: 'Hlasové nahrávky' })
    )
  ));

  main.appendChild(h('section', { class: 'panel rec-studio', id: 'rec-studio' },
    h('h2', { text: 'Rychlé nahrání přednesu' }),
    h('div', { class: 'rec-controls' }, qSel, recBtn, timerEl),
    errBox
  ));

  main.appendChild(listEl);
  loadList();
}

/* ======================================================================
   Kvíz – Lobby, Hra (Leitner), Správa otázek
   ====================================================================== */
function quizFormatTopicTitle(qid) {
  const b = baseQ(qid);
  return b ? pad2(b.id) + ' · ' + b.nazev : 'Okruh ' + pad2(qid);
}

function viewQuizLobby() {
  setTitle('Kvíz');
  const sSubj = curSubj();
  const qzStore = subjStore().quiz;
  const qids = allQuizQids();
  const topicCount = qids.length || BASE().length;
  const mixTitle = topicCount ? 'Mix všech ' + topicCount + ' okruhů' : 'Mix všech okruhů';
  const allItems = allEffQuizItems();
  const globalSum = computeQuizSummary(allItems);
  const wrongItems = getWrongQuizItems();

  const header = h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: 'Procvičování znalostí · Leitnerovo opakování · ' + sSubj.name }),
      h('h1', { text: 'Kvíz' })
    )
  );

  const summary = h('section', { class: 'panel stats-grid quiz-lobby-summary', id: 'quiz-lobby-summary', 'aria-label': 'Souhrn kvízu' },
    h('div', { class: 'metric' },
      h('span', { class: 'metric-val', id: 'quiz-sum-total', text: String(globalSum.total) }),
      h('span', { class: 'metric-lbl', text: 'Otázek celkem' })
    ),
    h('div', { class: 'metric' },
      h('span', { class: 'metric-val', id: 'quiz-sum-due', text: String(globalSum.due) }),
      h('span', { class: 'metric-lbl', text: 'K opakování dnes' })
    ),
    h('div', { class: 'metric' },
      h('span', { class: 'metric-val', id: 'quiz-sum-mastered', text: String(globalSum.mastered) }),
      h('span', { class: 'metric-lbl', text: 'Zvládnuto (box ≥ 3)' })
    ),
    h('div', { class: 'metric' },
      h('span', { class: 'metric-val', id: 'quiz-sum-acc', text: globalSum.accuracy != null ? globalSum.accuracy + ' %' : '—' }),
      h('span', { class: 'metric-lbl', text: 'Celková úspěšnost' })
    )
  );

  let curLen = qzStore.last && QUIZ_LENGTHS.includes(qzStore.last.len) ? qzStore.last.len : 10;
  const lenBtns = QUIZ_LENGTHS.map((n) => h('button', {
    class: 'chip' + (curLen === n ? ' active' : ''),
    id: 'quiz-len-' + n,
    type: 'button',
    'aria-pressed': curLen === n ? 'true' : 'false',
    onclick: () => {
      curLen = n;
      subjStore().quiz.last.len = n;
      saveNow();
      QUIZ_LENGTHS.forEach((x) => {
        const b = $('#quiz-len-' + x);
        if (b) {
          b.classList.toggle('active', x === n);
          b.setAttribute('aria-pressed', x === n ? 'true' : 'false');
        }
      });
    }
  }, n + ' otázek'));

  const lenPanel = h('section', { class: 'panel quiz-len-panel', id: 'quiz-len-panel' },
    h('div', { class: 'quiz-len-row' },
      h('div', null,
        h('h2', { text: 'Délka kvízu' }),
        h('p', { class: 'muted-hint', text: 'Přednostně se vybírají otázky k zopakování, poté dosud neprocvičené.' })
      ),
      h('div', { class: 'chip-row', role: 'group', 'aria-label': 'Počet otázek v kvízu' }, lenBtns)
    )
  );

  const quickGrid = h('section', { class: 'quiz-quick-grid', id: 'quiz-quick-grid', 'aria-label': 'Rychlé režimy kvízu' },
    h('article', { class: 'panel quiz-quick-card', id: 'quiz-card-mix' },
      h('div', { class: 'quiz-quick-copy' },
        h('span', { class: 'tag tag-group', text: 'Všechny okruhy' }),
        h('h2', { text: mixTitle }),
        h('p', {
          class: 'muted-hint',
          text: allItems.length
            ? plural(allItems.length, ['otázka', 'otázky', 'otázek']) + (globalSum.due > 0 ? ' · ' + globalSum.due + ' k opakování dnes' : '')
            : 'Zatím nejsou načtené žádné otázky.'
        })
      ),
      allItems.length
        ? h('a', { class: 'btn btn-primary', id: 'quiz-start-mix', href: '#/kviz/mix', text: 'Spustit mix' })
        : h('button', { class: 'btn btn-primary', id: 'quiz-start-mix', type: 'button', disabled: true, text: 'Spustit mix' })
    ),
    h('article', { class: 'panel quiz-quick-card' + (wrongItems.length === 0 ? ' is-disabled' : ''), id: 'quiz-card-chyby' },
      h('div', { class: 'quiz-quick-copy' },
        h('span', { class: 'tag ' + (wrongItems.length > 0 ? 'tag-edited' : ''), text: 'Procvičení chyb' }),
        h('h2', { id: 'quiz-chyby-title', text: 'Jen moje chyby (' + wrongItems.length + ')' }),
        h('p', {
          class: 'muted-hint',
          text: wrongItems.length
            ? plural(wrongItems.length, ['otázka', 'otázky', 'otázek']) + ' k zopakování ze slabších odpovědí.'
            : 'Zatím nemáš žádné chybné odpovědi k procvičení.'
        })
      ),
      wrongItems.length > 0
        ? h('a', { class: 'btn btn-primary', id: 'quiz-start-chyby', href: '#/kviz/chyby', text: 'Procvičit chyby' })
        : h('button', { class: 'btn', id: 'quiz-start-chyby', type: 'button', disabled: true, text: 'Procvičit chyby' })
    )
  );

  const emptyWarn = allItems.length === 0 ? h('section', { class: 'panel empty', id: 'quiz-empty-banner' },
    h('h2', { text: 'Zatím nejsou načtené výchozí otázky kvízu' }),
    h('p', { text: 'Můžeš přidat vlastní otázky u libovolného okruhu přes tlačítko „Upravit otázky“.' })
  ) : null;

  const topicGrid = h('section', { class: 'quiz-topic-grid', id: 'quiz-topic-grid', 'aria-label': 'Okruhy kvízu' });
  qids.forEach((qid) => {
    const b = baseQ(qid);
    const items = effQuizItems(qid);
    const qz = computeQuizSummary(items);
    const metaParts = [plural(qz.total, ['otázka', 'otázky', 'otázek'])];
    if (qz.totalSeen > 0) metaParts.push('Úspěšnost: ' + qz.accuracy + ' %');

    topicGrid.appendChild(h('article', { class: 'panel quiz-topic-card', id: 'quiz-topic-card-' + qid },
      h('div', { class: 'quiz-topic-head' },
        h('span', { class: 'q-num', text: pad2(qid) }),
        h('div', { class: 'quiz-topic-info' },
          h('div', { class: 'quiz-topic-tags' },
            b ? h('span', { class: 'tag tag-group', text: b.skupina }) : null,
            qz.due > 0 ? h('span', { class: 'tag tag-edited', text: 'K opakování: ' + qz.due }) : null
          ),
          h('h2', { class: 'quiz-topic-title', text: b ? b.nazev : 'Okruh ' + pad2(qid) }),
          h('p', { class: 'q-meta', text: metaParts.join(' · ') })
        )
      ),
      h('div', { class: 'quiz-topic-actions' },
        qz.total > 0
          ? h('a', { class: 'btn btn-primary btn-sm', id: 'quiz-topic-start-' + qid, href: '#/kviz/' + qid, text: 'Spustit kvíz' })
          : h('button', { class: 'btn btn-primary btn-sm', id: 'quiz-topic-start-' + qid, type: 'button', disabled: true, text: 'Spustit kvíz' }),
        h('a', { class: 'btn btn-quiet btn-sm', id: 'quiz-topic-manage-' + qid, href: '#/kviz/' + qid + '/sprava', text: 'Upravit otázky' })
      )
    ));
  });

  main.appendChild(header);
  main.appendChild(summary);
  main.appendChild(lenPanel);
  main.appendChild(quickGrid);
  if (emptyWarn) main.appendChild(emptyWarn);
  main.appendChild(topicGrid);
}

function viewQuizPlay(mode) {
  const isTopic = typeof mode === 'number';
  const topicBase = isTopic ? baseQ(mode) : null;
  if (isTopic && (!isFinite(mode) || (!topicBase && effQuizItems(mode).length === 0))) {
    setTitle('Okruh nenalezen');
    main.appendChild(h('section', { class: 'panel empty', id: 'quiz-notfound' },
      h('h1', { text: 'Okruh č. ' + (isFinite(mode) ? mode : '?') + ' neexistuje' }),
      h('a', { class: 'btn btn-primary', id: 'quiz-notfound-back', href: '#/kviz', text: 'Zpět na kvíz' })
    ));
    return;
  }

  subjStore().quiz.last.mode = String(mode);
  saveSoon();

  const topicCount = allQuizQids().length || BASE().length;
  const modeTitle = mode === 'mix'
    ? (topicCount ? 'Mix všech ' + topicCount + ' okruhů' : 'Mix všech okruhů')
    : mode === 'chyby'
      ? 'Jen moje chyby'
      : (topicBase ? pad2(topicBase.id) + '. ' + topicBase.nazev : 'Okruh ' + pad2(mode));

  setTitle('Kvíz · ' + modeTitle);

  function getPool() {
    if (mode === 'mix') return allEffQuizItems();
    if (mode === 'chyby') return getWrongQuizItems();
    return effQuizItems(mode);
  }

  const initialPool = getPool();
  if (!initialPool.length) {
    main.appendChild(h('section', { class: 'panel empty', id: 'quiz-play-empty' },
      h('h1', { text: modeTitle }),
      h('p', {
        text: mode === 'chyby'
          ? 'Zatím nemáš žádné chybné odpovědi k procvičení.'
          : 'Pro tento výběr zatím nejsou k dispozici žádné kvízové otázky.'
      }),
      h('div', { class: 'exam-actions quiz-empty-actions' },
        h('a', { class: 'btn btn-primary', id: 'quiz-empty-back', href: '#/kviz', text: 'Zpět na kvíz' }),
        isTopic && topicBase
          ? h('a', { class: 'btn', id: 'quiz-empty-manage', href: '#/kviz/' + mode + '/sprava', text: 'Přidat vlastní otázky' })
          : null
      )
    ));
    return;
  }

  let session = null;
  function startSession(customDeck) {
    const qzLast = subjStore().quiz.last;
    const len = qzLast && QUIZ_LENGTHS.includes(qzLast.len) ? qzLast.len : 10;
    const deck = customDeck && customDeck.length ? customDeck.slice() : selectQuizItems(getPool(), len);
    if (!deck.length) {
      toast('Nejsou dostupné žádné otázky pro nový kvíz.', 'error');
      location.hash = '#/kviz';
      return;
    }
    session = {
      deck: deck,
      idx: 0,
      results: [],
      answered: false,
      revealed: false,
      chosen: null,
      isCorrect: null,
      phase: 'play'
    };
    paint();
  }

  function answerAbcd(optIdx) {
    if (!session || session.phase !== 'play' || session.answered) return;
    const item = session.deck[session.idx];
    if (item.typ !== 'abcd' || optIdx < 0 || optIdx > 3) return;
    const ok = optIdx === item.spravne;
    session.answered = true;
    session.chosen = optIdx;
    session.isCorrect = ok;
    recordQuizAnswer(item.id, ok);
    session.results.push({
      item: item,
      isCorrect: ok,
      userAnswerText: (item.moznosti && item.moznosti[optIdx]) || '',
      correctAnswerText: quizCorrectText(item)
    });
    paint();
  }

  function answerPn(val) {
    if (!session || session.phase !== 'play' || session.answered) return;
    const item = session.deck[session.idx];
    if (item.typ !== 'pn') return;
    const ok = val === item.spravne;
    session.answered = true;
    session.chosen = val;
    session.isCorrect = ok;
    recordQuizAnswer(item.id, ok);
    session.results.push({
      item: item,
      isCorrect: ok,
      userAnswerText: val ? 'Pravda' : 'Nepravda',
      correctAnswerText: quizCorrectText(item)
    });
    paint();
  }

  function revealKarta() {
    if (!session || session.phase !== 'play' || session.answered || session.revealed) return;
    const item = session.deck[session.idx];
    if (item.typ !== 'karta') return;
    session.revealed = true;
    paint();
  }

  function gradeKarta(knew) {
    if (!session || session.phase !== 'play' || session.answered || !session.revealed) return;
    const item = session.deck[session.idx];
    if (item.typ !== 'karta') return;
    session.answered = true;
    session.chosen = knew;
    session.isCorrect = knew;
    recordQuizAnswer(item.id, knew);
    session.results.push({
      item: item,
      isCorrect: knew,
      userAnswerText: knew ? 'Věděl jsem' : 'Nevěděl jsem',
      correctAnswerText: quizCorrectText(item)
    });
    paint();
  }

  function nextStep() {
    if (!session || session.phase !== 'play' || !session.answered) return;
    if (session.idx + 1 < session.deck.length) {
      session.idx += 1;
      session.answered = false;
      session.revealed = false;
      session.chosen = null;
      session.isCorrect = null;
      paint();
    } else {
      session.phase = 'result';
      paint();
    }
  }

  function onKey(ev) {
    if (!session || session.phase !== 'play') return;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const target = ev.target;
    const tag = target && target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const item = session.deck[session.idx];
    if (!item) return;

    if (!session.answered) {
      if (item.typ === 'abcd' && ev.key >= '1' && ev.key <= '4') {
        ev.preventDefault();
        answerAbcd(Number(ev.key) - 1);
      } else if (item.typ === 'pn' && (ev.key === '1' || ev.key === '2')) {
        ev.preventDefault();
        answerPn(ev.key === '1');
      } else if (item.typ === 'karta') {
        if (!session.revealed && (ev.key === ' ' || ev.key === 'Enter')) {
          if (tag === 'A' || (tag === 'BUTTON' && target.id !== 'quiz-reveal-btn')) return;
          ev.preventDefault();
          revealKarta();
        } else if (session.revealed && (ev.key === '1' || ev.key === '2')) {
          ev.preventDefault();
          gradeKarta(ev.key === '1');
        }
      }
    } else {
      if (ev.key === 'ArrowRight' || (ev.key === 'Enter' && tag !== 'A' && (!target || target.id !== 'quiz-show-topic'))) {
        if (tag === 'BUTTON' && target.id !== 'quiz-next-btn' && ev.key === 'Enter') return;
        ev.preventDefault();
        nextStep();
      }
    }
  }
  document.addEventListener('keydown', onKey);
  onLeave(() => document.removeEventListener('keydown', onKey));

  function paint() {
    clear(main);
    if (session.phase === 'result') {
      paintResult();
    } else {
      paintQuestion();
    }
    fitAll(main);
  }

  function paintQuestion() {
    const item = session.deck[session.idx];
    const total = session.deck.length;
    const curNum = session.idx + 1;
    const pct = Math.round(((session.answered ? curNum : curNum - 1) / total) * 100);
    const qBase = baseQ(item.qid);
    const blockObj = qBase && item.blok != null && qBase.bloky[item.blok] ? qBase.bloky[item.blok] : null;

    const head = h('section', { class: 'quiz-play-head' },
      h('a', { class: 'back-link', id: 'quiz-back-lobby', href: '#/kviz', text: '← Zpět na kvíz' }),
      h('div', { class: 'quiz-head-row' },
        h('h1', { text: modeTitle }),
        h('span', { class: 'quiz-counter', id: 'quiz-counter', text: curNum + ' / ' + total })
      ),
      h('div', {
        class: 'quiz-progress', id: 'quiz-progress-bar',
        role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(session.answered ? curNum : curNum - 1)
      },
        h('div', { class: 'quiz-progress-fill', id: 'quiz-progress-fill', style: 'width:' + pct + '%' })
      )
    );

    const tags = h('div', { class: 'quiz-card-tags' },
      h('span', { class: 'tag tag-group', text: qBase ? pad2(qBase.id) + ' · ' + qBase.skupina : 'Okruh ' + pad2(item.qid) }),
      h('span', { class: 'tag', text: quizTypeLabel(item.typ) }),
      blockObj ? h('span', { class: 'tag', text: blockObj.nadpis }) : null
    );

    const promptEl = h('div', { class: 'quiz-prompt', id: 'quiz-prompt' }, renderRich(item.otazka, { leadIn: false }));

    const interaction = h('div', { class: 'quiz-interaction', id: 'quiz-interaction' });
    if (item.typ === 'abcd') {
      const optsWrap = h('div', { class: 'quiz-opts', id: 'quiz-abcd-opts', role: 'group', 'aria-label': 'Možnosti odpovědi' });
      (item.moznosti || []).forEach((opt, i) => {
        let cls = 'quiz-opt';
        if (session.answered) {
          if (i === item.spravne) cls += ' is-correct';
          else if (i === session.chosen) cls += ' is-wrong';
        }
        optsWrap.appendChild(h('button', {
          class: cls,
          id: 'quiz-opt-' + i,
          type: 'button',
          disabled: session.answered,
          onclick: () => answerAbcd(i)
        },
          h('span', { class: 'quiz-key', 'aria-hidden': 'true', text: String(i + 1) }),
          h('span', { class: 'quiz-opt-text' }, renderRich(opt, { leadIn: false }))
        ));
      });
      interaction.appendChild(optsWrap);
    } else if (item.typ === 'pn') {
      const pnOpts = [
        { val: true, id: 'quiz-pn-true', key: '1', label: 'Pravda' },
        { val: false, id: 'quiz-pn-false', key: '2', label: 'Nepravda' }
      ];
      const pnWrap = h('div', { class: 'quiz-pn-grid', id: 'quiz-pn-opts', role: 'group', 'aria-label': 'Pravda nebo Nepravda' });
      pnOpts.forEach((o) => {
        let cls = 'quiz-opt quiz-opt-pn';
        if (session.answered) {
          if (o.val === item.spravne) cls += ' is-correct';
          else if (o.val === session.chosen) cls += ' is-wrong';
        }
        pnWrap.appendChild(h('button', {
          class: cls,
          id: o.id,
          type: 'button',
          disabled: session.answered,
          onclick: () => answerPn(o.val)
        },
          h('span', { class: 'quiz-key', 'aria-hidden': 'true', text: o.key }),
          h('span', { class: 'quiz-opt-text', text: o.label })
        ));
      });
      interaction.appendChild(pnWrap);
    } else {
      if (!session.revealed) {
        interaction.appendChild(h('div', { class: 'quiz-karta-start' },
          h('button', {
            class: 'btn btn-primary btn-lg quiz-reveal-btn',
            id: 'quiz-reveal-btn',
            type: 'button',
            onclick: revealKarta
          }, 'Ukázat odpověď'),
          h('p', { class: 'muted-hint', text: 'Zkratka: Mezerník nebo Enter' })
        ));
      } else {
        interaction.appendChild(h('div', { class: 'quiz-karta-answer', id: 'quiz-karta-answer' },
          h('div', { class: 'quiz-karta-label', text: 'Odpověď' }),
          h('div', { class: 'quiz-karta-text' }, renderRich(item.odpoved))
        ));
        const gradeWrap = h('div', { class: 'quiz-pn-grid quiz-karta-grade', id: 'quiz-karta-grade', role: 'group', 'aria-label': 'Sebehodnocení kartičky' },
          h('button', {
            class: 'quiz-opt' + (session.answered && session.chosen === true ? ' is-correct' : ''),
            id: 'quiz-karta-ok',
            type: 'button',
            disabled: session.answered,
            onclick: () => gradeKarta(true)
          },
            h('span', { class: 'quiz-key', 'aria-hidden': 'true', text: '1' }),
            h('span', { class: 'quiz-opt-text', text: 'Věděl jsem' })
          ),
          h('button', {
            class: 'quiz-opt' + (session.answered && session.chosen === false ? ' is-wrong' : ''),
            id: 'quiz-karta-wrong',
            type: 'button',
            disabled: session.answered,
            onclick: () => gradeKarta(false)
          },
            h('span', { class: 'quiz-key', 'aria-hidden': 'true', text: '2' }),
            h('span', { class: 'quiz-opt-text', text: 'Nevěděl jsem' })
          )
        );
        interaction.appendChild(gradeWrap);
      }
    }

    let feedbackEl = null;
    if (session.answered) {
      const ok = session.isCorrect;
      feedbackEl = h('section', {
        class: 'quiz-feedback ' + (ok ? 'is-ok' : 'is-wrong'),
        id: 'quiz-feedback',
        role: 'status'
      },
        h('div', { class: 'quiz-feedback-title', id: 'quiz-feedback-title', text: ok ? 'Správně!' : (item.typ === 'karta' ? 'Označeno k zopakování' : 'Špatná odpověď') }),
        !ok && item.typ !== 'karta' ? h('p', { class: 'quiz-feedback-correct' },
          h('strong', { text: 'Správná odpověď: ' }),
          renderRich(quizCorrectText(item), { leadIn: false })
        ) : null,
        item.vysvetleni ? h('p', { class: 'quiz-feedback-exp', id: 'quiz-feedback-exp' }, renderRich(item.vysvetleni)) : null,
        h('div', { class: 'quiz-feedback-actions' },
          h('a', { class: 'btn btn-quiet', id: 'quiz-show-topic', href: '#/otazka/' + item.qid, text: 'Zobrazit v okruhu' }),
          h('button', {
            class: 'btn btn-primary', id: 'quiz-next-btn', type: 'button',
            onclick: nextStep
          }, curNum < total ? 'Další otázka →' : 'Zobrazit výsledky →')
        )
      );
    }

    main.appendChild(head);
    main.appendChild(h('article', { class: 'panel quiz-card', id: 'quiz-question-card' },
      tags,
      promptEl,
      interaction,
      feedbackEl
    ));
  }

  function paintResult() {
    const total = session.results.length;
    const correct = session.results.filter((r) => r.isCorrect).length;
    const missed = session.results.filter((r) => !r.isCorrect);
    const acc = total > 0 ? Math.round((correct / total) * 100) : 0;

    main.appendChild(h('section', { class: 'quiz-play-head' },
      h('a', { class: 'back-link', id: 'quiz-result-top-back', href: '#/kviz', text: '← Zpět na kvíz' }),
      h('p', { class: 'eyebrow', text: modeTitle }),
      h('h1', { text: 'Výsledek kvízu' })
    ));

    main.appendChild(h('section', { class: 'panel quiz-result-summary', id: 'quiz-result-summary' },
      h('div', { class: 'stats-grid' },
        h('div', { class: 'metric' },
          h('span', { class: 'metric-val', id: 'quiz-result-score', text: correct + ' / ' + total }),
          h('span', { class: 'metric-lbl', text: 'Správných odpovědí' })
        ),
        h('div', { class: 'metric' },
          h('span', { class: 'metric-val', id: 'quiz-result-accuracy', text: acc + ' %' }),
          h('span', { class: 'metric-lbl', text: 'Úspěšnost kola' })
        ),
        h('div', { class: 'metric' },
          h('span', { class: 'metric-val', id: 'quiz-result-missed-count', text: String(missed.length) }),
          h('span', { class: 'metric-lbl', text: 'Chyb k opakování' })
        )
      ),
      h('div', { class: 'meter', role: 'img', 'aria-label': 'Výsledek: ' + correct + ' správně, ' + missed.length + ' chybně' },
        h('span', { class: 'meter-seg meter-umim', style: 'width:' + acc + '%' }),
        h('span', { class: 'meter-seg meter-wrong', style: 'width:' + (100 - acc) + '%' })
      ),
      h('div', { class: 'quiz-result-actions' },
        missed.length > 0 ? h('button', {
          class: 'btn btn-primary', id: 'quiz-retry-missed', type: 'button',
          onclick: () => startSession(missed.map((m) => m.item))
        }, 'Opakovat chyby (' + missed.length + ')') : null,
        h('button', {
          class: 'btn ' + (missed.length === 0 ? 'btn-primary' : ''),
          id: 'quiz-new-session', type: 'button',
          onclick: () => startSession(null)
        }, 'Nový kvíz'),
        h('a', { class: 'btn btn-quiet', id: 'quiz-result-back', href: '#/kviz', text: 'Zpět na kvíz' })
      )
    ));

    if (missed.length > 0) {
      const list = h('section', { class: 'quiz-missed-section', id: 'quiz-missed-list' },
        h('h2', { class: 'quiz-missed-heading', text: 'Přehled chybných odpovědí (' + missed.length + ')' })
      );
      missed.forEach((m, i) => {
        const qb = baseQ(m.item.qid);
        list.appendChild(h('article', { class: 'panel quiz-missed-card', id: 'quiz-missed-' + i },
          h('div', { class: 'quiz-card-tags' },
            h('span', { class: 'tag tag-group', text: qb ? pad2(qb.id) + ' · ' + qb.skupina : 'Okruh ' + pad2(m.item.qid) }),
            h('span', { class: 'tag', text: quizTypeLabel(m.item.typ) })
          ),
          h('p', { class: 'quiz-missed-q' }, renderRich(m.item.otazka, { leadIn: false })),
          m.item.typ !== 'karta' ? h('p', { class: 'quiz-missed-line' },
            h('strong', { text: 'Tvoje odpověď: ' }),
            renderRich(m.userAnswerText, { leadIn: false })
          ) : null,
          h('p', { class: 'quiz-missed-line' },
            h('strong', { text: 'Správná odpověď: ' }),
            renderRich(m.correctAnswerText, { leadIn: false })
          ),
          m.item.vysvetleni ? h('p', { class: 'muted-hint quiz-missed-exp' }, renderRich(m.item.vysvetleni)) : null,
          h('div', { class: 'quiz-missed-foot' },
            h('a', { class: 'btn btn-quiet btn-sm', id: 'quiz-missed-topic-' + i, href: '#/otazka/' + m.item.qid, text: 'Zobrazit v okruhu' })
          )
        ));
      });
      main.appendChild(list);
    } else {
      main.appendChild(h('section', { class: 'panel empty', id: 'quiz-perfect-banner' },
        h('h2', { text: 'Skvělá práce!' }),
        h('p', { text: 'V tomto kole jsi odpověděl/a na všechny otázky správně.' })
      ));
    }
  }

  startSession(null);
}

function viewQuizManage(topicId) {
  const base = baseQ(topicId);
  if (!base) {
    setTitle('Okruh nenalezen');
    main.appendChild(h('section', { class: 'panel empty', id: 'quiz-manage-notfound' },
      h('h1', { text: 'Okruh č. ' + (isFinite(topicId) ? topicId : '?') + ' neexistuje' }),
      h('a', { class: 'btn btn-primary', id: 'quiz-manage-notfound-back', href: '#/kviz', text: 'Zpět na kvíz' })
    ));
    return;
  }

  setTitle('Správa otázek · ' + pad2(base.id) + ' ' + base.nazev);
  let addingOpen = false;
  let editingId = null;

  function buildItemForm(initial, opts) {
    const p = opts.prefix;
    const draft = {
      typ: (initial && initial.typ) || 'abcd',
      otazka: (initial && initial.otazka) || '',
      moznosti: initial && Array.isArray(initial.moznosti) ? initial.moznosti.slice(0, 4) : ['', '', '', ''],
      spravne: initial ? initial.spravne : 0,
      odpoved: (initial && initial.odpoved) || '',
      vysvetleni: (initial && initial.vysvetleni) || '',
      blok: initial && initial.blok != null ? String(initial.blok) : ''
    };
    while (draft.moznosti.length < 4) draft.moznosti.push('');

    const typSel = h('select', { class: 'input', id: p + '-typ', 'aria-label': 'Typ otázky' },
      h('option', { value: 'abcd', selected: draft.typ === 'abcd', text: 'ABCD (4 možnosti)' }),
      h('option', { value: 'pn', selected: draft.typ === 'pn', text: 'Pravda / Nepravda' }),
      h('option', { value: 'karta', selected: draft.typ === 'karta', text: 'Kartička (otázka / odpověď)' })
    );

    const blokSel = h('select', { class: 'input', id: p + '-blok', 'aria-label': 'Blok osnovy' },
      [h('option', { value: '', selected: draft.blok === '', text: 'Bez vazby na blok' })].concat(
        base.bloky.map((b, i) => h('option', { value: String(i), selected: draft.blok === String(i), text: (i + 1) + '. ' + b.nadpis }))
      )
    );
    blokSel.addEventListener('change', () => { draft.blok = blokSel.value; });

    const otazkaTa = h('textarea', {
      class: 'input auto', id: p + '-otazka', rows: '2',
      value: draft.otazka, placeholder: 'Text otázky nebo tvrzení (podporuje `inline kód`)…',
      oninput: (ev) => { draft.otazka = ev.target.value; autosize(ev.target); }
    });

    const vysvTa = h('textarea', {
      class: 'input auto', id: p + '-vysvetleni', rows: '2',
      value: draft.vysvetleni, placeholder: 'Stručné vysvětlení správné odpovědi (volitelné)…',
      oninput: (ev) => { draft.vysvetleni = ev.target.value; autosize(ev.target); }
    });

    const dynWrap = h('div', { class: 'quiz-form-dyn', id: p + '-dyn' });

    function renderDyn() {
      clear(dynWrap);
      if (draft.typ === 'abcd') {
        const spVal = typeof draft.spravne === 'number' && draft.spravne >= 0 && draft.spravne <= 3 ? draft.spravne : 0;
        draft.spravne = spVal;
        for (let i = 0; i < 4; i++) {
          const inp = h('input', {
            class: 'input', id: p + '-opt-' + i, type: 'text',
            value: draft.moznosti[i] || '', placeholder: 'Možnost ' + (i + 1),
            'aria-label': 'Možnost ' + (i + 1),
            oninput: (ev) => { draft.moznosti[i] = ev.target.value; }
          });
          dynWrap.appendChild(h('div', { class: 'quiz-form-field' },
            h('label', { class: 'field-label', for: p + '-opt-' + i, text: 'Možnost ' + (i + 1) }),
            inp
          ));
        }
        const spSel = h('select', {
          class: 'input', id: p + '-spravne', 'aria-label': 'Správná možnost',
          onchange: (ev) => { draft.spravne = Number(ev.target.value); }
        }, [0, 1, 2, 3].map((i) => h('option', { value: String(i), selected: spVal === i, text: 'Možnost ' + (i + 1) })));
        dynWrap.appendChild(h('div', { class: 'quiz-form-field' },
          h('label', { class: 'field-label', for: p + '-spravne', text: 'Správná odpověď' }),
          spSel
        ));
      } else if (draft.typ === 'pn') {
        const pnVal = typeof draft.spravne === 'boolean' ? draft.spravne : true;
        draft.spravne = pnVal;
        const pnSel = h('select', {
          class: 'input', id: p + '-pn', 'aria-label': 'Správná hodnota tvrzení',
          onchange: (ev) => { draft.spravne = ev.target.value === 'true'; }
        },
          h('option', { value: 'true', selected: pnVal === true, text: 'Pravda' }),
          h('option', { value: 'false', selected: pnVal === false, text: 'Nepravda' })
        );
        dynWrap.appendChild(h('div', { class: 'quiz-form-field' },
          h('label', { class: 'field-label', for: p + '-pn', text: 'Správná odpověď' }),
          pnSel
        ));
      } else {
        const odTa = h('textarea', {
          class: 'input auto', id: p + '-odpoved', rows: '2',
          value: draft.odpoved, placeholder: 'Správná odpověď na kartičku…',
          oninput: (ev) => { draft.odpoved = ev.target.value; autosize(ev.target); }
        });
        dynWrap.appendChild(h('div', { class: 'quiz-form-field' },
          h('label', { class: 'field-label', for: p + '-odpoved', text: 'Odpověď' }),
          odTa
        ));
      }
      fitAll(dynWrap);
    }

    typSel.addEventListener('change', () => {
      draft.typ = typSel.value;
      if (draft.typ === 'abcd') draft.spravne = typeof draft.spravne === 'number' ? draft.spravne : 0;
      else if (draft.typ === 'pn') draft.spravne = typeof draft.spravne === 'boolean' ? draft.spravne : true;
      renderDyn();
    });

    const form = h('form', {
      class: 'quiz-item-form', id: p + '-form',
      onsubmit: (ev) => {
        ev.preventDefault();
        if (!draft.otazka.trim()) {
          toast('Vyplň text otázky.', 'error');
          otazkaTa.focus();
          return;
        }
        if (draft.typ === 'abcd') {
          for (let i = 0; i < 4; i++) {
            if (!String(draft.moznosti[i] || '').trim()) {
              toast('Vyplň všechny 4 možnosti odpovědi.', 'error');
              const el = $('#' + p + '-opt-' + i);
              if (el) el.focus();
              return;
            }
          }
        } else if (draft.typ === 'karta' && !draft.odpoved.trim()) {
          toast('Vyplň odpověď kartičky.', 'error');
          const el = $('#' + p + '-odpoved');
          if (el) el.focus();
          return;
        }
        const payload = {
          typ: draft.typ,
          otazka: draft.otazka.trim(),
          vysvetleni: draft.vysvetleni.trim(),
          blok: draft.blok === '' ? null : Number(draft.blok)
        };
        if (draft.typ === 'abcd') {
          payload.moznosti = draft.moznosti.map((x) => x.trim());
          payload.spravne = Number(draft.spravne) || 0;
        } else if (draft.typ === 'pn') {
          payload.spravne = Boolean(draft.spravne);
        } else {
          payload.odpoved = draft.odpoved.trim();
        }
        opts.onSubmit(payload);
      }
    },
      h('div', { class: 'quiz-form-row' },
        h('div', { class: 'quiz-form-field' },
          h('label', { class: 'field-label', for: p + '-typ', text: 'Typ otázky' }),
          typSel
        ),
        h('div', { class: 'quiz-form-field' },
          h('label', { class: 'field-label', for: p + '-blok', text: 'Blok osnovy' }),
          blokSel
        )
      ),
      h('div', { class: 'quiz-form-field' },
        h('label', { class: 'field-label', for: p + '-otazka', text: 'Otázka / tvrzení' }),
        otazkaTa
      ),
      dynWrap,
      h('div', { class: 'quiz-form-field' },
        h('label', { class: 'field-label', for: p + '-vysvetleni', text: 'Vysvětlení (volitelné)' }),
        vysvTa
      ),
      h('div', { class: 'quiz-form-actions' },
        h('button', { class: 'btn btn-primary btn-sm', id: p + '-save', type: 'submit', text: opts.submitLabel || 'Uložit' }),
        h('button', { class: 'btn btn-quiet btn-sm', id: p + '-cancel', type: 'button', text: 'Zrušit', onclick: opts.onCancel })
      )
    );

    renderDyn();
    return form;
  }

  function render() {
    clear(main);
    const items = effQuizItems(topicId);
    const changed = hasTopicQuizChanges(topicId);

    const head = h('section', { class: 'detail-head' },
      h('a', { class: 'back-link', id: 'quiz-manage-back', href: '#/kviz', text: '← Zpět na kvíz' }),
      h('div', { class: 'detail-tags' },
        h('span', { class: 'tag tag-num', text: 'Okruh ' + pad2(base.id) }),
        h('span', { class: 'tag tag-group', text: base.skupina }),
        h('span', { class: 'tag', id: 'quiz-manage-count', text: plural(items.length, ['otázka', 'otázky', 'otázek']) })
      ),
      h('h1', { text: 'Správa otázek · ' + base.nazev }),
      h('div', { class: 'detail-toolbar' },
        items.length > 0
          ? h('a', { class: 'btn btn-primary', id: 'quiz-manage-play', href: '#/kviz/' + topicId, text: 'Spustit kvíz' })
          : h('button', { class: 'btn btn-primary', id: 'quiz-manage-play', type: 'button', disabled: true, text: 'Spustit kvíz' }),
        h('a', { class: 'btn', id: 'quiz-manage-outline', href: '#/otazka/' + topicId, text: 'Osnova okruhu' }),
        h('button', {
          class: 'btn', id: 'quiz-manage-add-toggle', type: 'button',
          onclick: () => {
            addingOpen = !addingOpen;
            editingId = null;
            render();
            if (addingOpen) {
              const ta = $('#quiz-add-otazka');
              if (ta) ta.focus();
            }
          }
        }, addingOpen ? 'Skrýt formulář' : '+ Přidat vlastní otázku'),
        h('button', {
          class: 'btn btn-quiet', id: 'quiz-manage-reset', type: 'button',
          disabled: !changed,
          onclick: async () => {
            const ok = await confirmDialog({
              title: 'Obnovit původní otázky okruhu?',
              text: 'Zahodí se všechny úpravy, obnoví se smazané výchozí otázky a odstraní se vlastní přidané otázky u okruhu č. ' + topicId + '.',
              ok: 'Obnovit původní',
              danger: true
            });
            if (!ok) return;
            const qzSt = subjStore().quiz;
            const baseIds = new Set(baseQuizFor(topicId).map((it) => it.id));
            baseIds.forEach((id) => { delete qzSt.edits[id]; });
            qzSt.deleted = (qzSt.deleted || []).filter((id) => !baseIds.has(id));
            delete qzSt.custom[topicId];
            saveNow();
            addingOpen = false;
            editingId = null;
            toast('Výchozí otázky okruhu byly obnoveny.');
            render();
          }
        }, 'Obnovit původní')
      )
    );

    main.appendChild(head);

    if (addingOpen) {
      main.appendChild(h('section', { class: 'panel quiz-add-panel', id: 'quiz-add-panel' },
        h('h2', { text: 'Nová vlastní otázka' }),
        buildItemForm(null, {
          prefix: 'quiz-add',
          submitLabel: 'Přidat otázku',
          onSubmit: (payload) => {
            const newItem = Object.assign({ id: uid('c' + topicId + '_'), qid: topicId }, payload);
            const qzSt = subjStore().quiz;
            if (!Array.isArray(qzSt.custom[topicId])) qzSt.custom[topicId] = [];
            qzSt.custom[topicId].push(newItem);
            saveNow();
            addingOpen = false;
            toast('Vlastní otázka byla přidána.');
            render();
          },
          onCancel: () => { addingOpen = false; render(); }
        })
      ));
    }

    const listEl = h('div', { class: 'quiz-manage-list', id: 'quiz-manage-list' });
    if (!items.length) {
      listEl.appendChild(h('section', { class: 'panel empty', id: 'quiz-manage-empty' },
        h('h2', { text: 'Žádné kvízové otázky' }),
        h('p', { text: 'Tento okruh zatím nemá žádné aktivní kvízové otázky. Přidej vlastní nebo obnov původní.' })
      ));
    } else {
      items.forEach((item, idx) => {
        const st = quizStat(item.id);
        const blockObj = item.blok != null && base.bloky[item.blok] ? base.bloky[item.blok] : null;
        const originLabel = item.isCustom ? 'Vlastní' : item.isEdited ? 'Upraveno' : 'Výchozí';
        const originCls = item.isCustom ? 'tag-group' : item.isEdited ? 'tag-edited' : '';

        if (editingId === item.id) {
          listEl.appendChild(h('article', { class: 'panel quiz-manage-card', id: 'quiz-manage-item-' + idx },
            h('div', { class: 'quiz-card-tags' },
              h('span', { class: 'tag tag-num', text: item.id }),
              h('span', { class: 'tag ' + originCls, text: originLabel })
            ),
            buildItemForm(item, {
              prefix: 'quiz-edit-' + idx,
              submitLabel: 'Uložit změny',
              onSubmit: (payload) => {
                const qzSt = subjStore().quiz;
                if (item.isCustom) {
                  const arr = qzSt.custom[topicId] || [];
                  const pos = arr.findIndex((c) => c.id === item.id);
                  if (pos !== -1) arr[pos] = Object.assign({ id: item.id, qid: topicId }, payload);
                } else {
                  qzSt.edits[item.id] = Object.assign({ id: item.id, qid: topicId }, payload);
                }
                saveNow();
                editingId = null;
                toast('Otázka byla uložena.');
                render();
              },
              onCancel: () => { editingId = null; render(); }
            })
          ));
          return;
        }

        const previewDetails = item.typ === 'abcd'
          ? h('ol', { class: 'quiz-manage-opts' }, (item.moznosti || []).map((opt, oi) =>
            h('li', { class: oi === item.spravne ? 'is-right' : '' }, renderRich(opt, { leadIn: false }))
          ))
          : h('p', { class: 'quiz-manage-ans' },
            h('strong', { text: 'Správná odpověď: ' }),
            renderRich(quizCorrectText(item), { leadIn: false })
          );

        listEl.appendChild(h('article', { class: 'panel quiz-manage-card', id: 'quiz-manage-item-' + idx },
          h('div', { class: 'quiz-manage-card-head' },
            h('div', { class: 'quiz-card-tags' },
              h('span', { class: 'tag tag-num', text: item.id }),
              h('span', { class: 'tag', text: quizTypeLabel(item.typ) }),
              h('span', { class: 'tag ' + originCls, text: originLabel }),
              blockObj ? h('span', { class: 'tag', text: blockObj.nadpis }) : null,
              st.seen > 0 ? h('span', { class: 'tag', text: 'Box ' + st.box + ' · ' + st.seen + '×' }) : null
            ),
            h('div', { class: 'quiz-manage-card-actions' },
              h('button', {
                class: 'btn btn-quiet btn-sm', id: 'quiz-item-edit-' + idx, type: 'button',
                onclick: () => {
                  editingId = item.id;
                  addingOpen = false;
                  render();
                }
              }, 'Upravit'),
              h('button', {
                class: 'btn btn-quiet btn-sm', id: 'quiz-item-del-' + idx, type: 'button',
                onclick: async () => {
                  const ok = await confirmDialog({
                    title: 'Smazat otázku z kvízu?',
                    text: item.isCustom
                      ? 'Vlastní otázka bude trvale odstraněna.'
                      : 'Výchozí otázka se skryje z kvízu. Kdykoli ji můžeš vrátit tlačítkem „Obnovit původní“.',
                    ok: 'Smazat',
                    danger: true
                  });
                  if (!ok) return;
                  const qzSt = subjStore().quiz;
                  if (item.isCustom) {
                    qzSt.custom[topicId] = (qzSt.custom[topicId] || []).filter((c) => c.id !== item.id);
                  } else {
                    if (!Array.isArray(qzSt.deleted)) qzSt.deleted = [];
                    if (!qzSt.deleted.includes(item.id)) qzSt.deleted.push(item.id);
                    delete qzSt.edits[item.id];
                  }
                  saveNow();
                  toast('Otázka byla smazána.');
                  render();
                }
              }, 'Smazat')
            )
          ),
          h('p', { class: 'quiz-manage-q' }, renderRich(item.otazka, { leadIn: false })),
          previewDetails,
          item.vysvetleni ? h('p', { class: 'muted-hint quiz-manage-exp' }, renderRich(item.vysvetleni)) : null
        ));
      });
    }

    main.appendChild(listEl);
    fitAll(main);
  }

  render();
}

/* ======================================================================
   Start
   ====================================================================== */
route();
})();
