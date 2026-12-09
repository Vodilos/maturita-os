/* Maturita OS – aplikace (vanilla JS, offline). Části: utils, úložiště, IndexedDB, nahrávání, router, pohledy. */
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
const GROUPS = ['Obecné', 'DOS', 'Windows', 'Linux', 'Mobil'];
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
   Úložiště (localStorage) – úpravy, poznámky, pokrok, pokusy
   ====================================================================== */
const LS_KEY = 'mos.data.v1';
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }

function emptyQuizStore() {
  return { stats: {}, edits: {}, custom: {}, deleted: [], last: { len: 10, mode: 'mix' } };
}
function emptyStore() { return { v: 1, edits: {}, notes: {}, progress: {}, attempts: [], quiz: emptyQuizStore() }; }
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
function sanitizeStore(o) {
  const s = emptyStore();
  if (!o || typeof o !== 'object') return s;
  if (o.edits && typeof o.edits === 'object') s.edits = o.edits;
  if (o.notes && typeof o.notes === 'object') s.notes = o.notes;
  if (o.progress && typeof o.progress === 'object') s.progress = o.progress;
  if (Array.isArray(o.attempts)) s.attempts = o.attempts.filter((a) => a && typeof a === 'object' && a.qid != null);
  s.quiz = sanitizeQuizStore(o.quiz);
  return s;
}
let store;
try { store = sanitizeStore(JSON.parse(lsGet(LS_KEY) || 'null')); } catch (e) { store = emptyStore(); }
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

/* ---------- Otázky ---------- */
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
const BASE = (window.QUESTIONS || []).filter((q) => q && q.id != null).map((q) => ({
  id: Number(q.id),
  skupina: q.skupina || 'Obecné',
  nazev: String(q.nazev || ''),
  bloky: (Array.isArray(q.bloky) ? q.bloky : []).map(normBlock),
  doplnujici: Array.isArray(q.doplnujici) ? q.doplnujici.map(String) : []
})).sort((a, b) => a.id - b.id);

function baseQ(id) { return BASE.find((q) => q.id === id); }
function isEdited(id) { return !!store.edits[id]; }
/** Efektivní otázka (s úpravami uživatele). clean=true odstraní prázdné řádky (pro export, zkoušku). */
function eff(id, clean) {
  const b = baseQ(id);
  if (!b) return null;
  const e = store.edits[id] || {};
  let bloky = Array.isArray(e.bloky) ? e.bloky.map(normBlock) : clone(b.bloky);
  let dopl = Array.isArray(e.doplnujici) ? e.doplnujici.map(String) : clone(b.doplnujici);
  if (clean) {
    const nz = (s) => s.trim() !== '';
    bloky = bloky.map((x) => ({ nadpis: x.nadpis, minuty: x.minuty, body: x.body.filter(nz), priklady: x.priklady.filter(nz) }));
    dopl = dopl.filter(nz);
  }
  return { id: b.id, skupina: b.skupina, nazev: b.nazev, bloky: bloky, doplnujici: dopl, poznamky: store.notes[id] || '' };
}
function statusOf(id) { const p = store.progress[id]; return p && p.status ? p.status : 'nenacviceno'; }
function setStatus(id, s) { store.progress[id] = Object.assign({}, store.progress[id], { status: s }); saveSoon(); }
function statusLabel(k) { const s = STATUSES.find((x) => x.key === k); return s ? s.label : k; }
function attemptsOf(id) { return store.attempts.filter((a) => a.qid === id).sort((a, b) => String(a.date).localeCompare(String(b.date))); }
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

const BASE_QUIZ_BY_QID = (function () {
  const map = {};
  const raw = Array.isArray(window.QUIZ) ? window.QUIZ : [];
  raw.forEach((entry) => {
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
})();

function baseQuizFor(qid) { return BASE_QUIZ_BY_QID[qid] || []; }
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
  const del = new Set(store.quiz.deleted || []);
  const out = [];
  baseQuizFor(qid).forEach((it) => {
    if (del.has(it.id)) return;
    const ed = store.quiz.edits[it.id];
    if (ed) out.push(Object.assign({}, clone(ed), { id: it.id, qid: qid, isCustom: false, isEdited: true }));
    else out.push(Object.assign({}, clone(it), { isCustom: false, isEdited: false }));
  });
  const cust = store.quiz.custom[qid];
  if (Array.isArray(cust)) {
    cust.forEach((it) => {
      if (!del.has(it.id)) out.push(Object.assign({}, clone(it), { qid: qid, isCustom: true, isEdited: false }));
    });
  }
  return out;
}
function allQuizQids() {
  const set = new Set();
  BASE.forEach((q) => set.add(q.id));
  Object.keys(BASE_QUIZ_BY_QID).forEach((k) => set.add(Number(k)));
  Object.keys(store.quiz.custom || {}).forEach((k) => set.add(Number(k)));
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
  const st = store.quiz.stats && store.quiz.stats[id];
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
  store.quiz.stats[id] = st;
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
  const baseIds = new Set(baseQuizFor(qid).map((it) => it.id));
  if ((store.quiz.deleted || []).some((id) => baseIds.has(id))) return true;
  if (Object.keys(store.quiz.edits || {}).some((id) => baseIds.has(id))) return true;
  if (Array.isArray(store.quiz.custom[qid]) && store.quiz.custom[qid].length > 0) return true;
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
  const rec = Object.assign({ qid: qid, created: new Date().toISOString(), duration: res.duration, mime: res.mime, size: res.blob.size, blob: res.blob }, extra || {});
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
function setTitle(t) { document.title = t ? t + ' · Maturita OS' : 'Maturita z operačních systémů – příprava a zkouška nanečisto'; }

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
   Přehled 20 otázek
   ====================================================================== */
const filterState = { group: 'all', status: 'all', q: '' };

function asciiSlug(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function summaryCounts() {
  const c = { nenacviceno: 0, nacvicuji: 0, umim: 0 };
  BASE.forEach((q) => { c[statusOf(q.id)] = (c[statusOf(q.id)] || 0) + 1; });
  return c;
}

function viewOverview() {
  setTitle('');
  const counts = summaryCounts();
  const total = BASE.length;
  const pctUmim = total ? (counts.umim / total) * 100 : 0;
  const pctNac = total ? (counts.nacvicuji / total) * 100 : 0;

  const header = h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: 'Příprava k maturitní zkoušce · 15 min příprava + 15 min projev' }),
      h('h1', { text: 'Maturitní okruhy – Operační systémy' })
    ),
    h('div', { class: 'page-head-actions' },
      h('a', { class: 'btn btn-primary', id: 'btn-overview-exam', href: '#/zkouska', text: 'Spustit zkoušku nanečisto' }),
      window.Export ? h('button', {
        class: 'btn', id: 'btn-export-zip', type: 'button',
        onclick: async (ev) => {
          const btn = ev.currentTarget;
          if (!BASE.length) { toast('Žádné otázky k exportu.', 'error'); return; }
          btn.disabled = true;
          const orig = btn.textContent;
          btn.textContent = 'Připravuji ZIP…';
          try {
            const qs = BASE.map((q) => eff(q.id, true));
            const blob = await window.Export.toZip(qs);
            download(blob, 'Maturita_OS_vsech_' + BASE.length + '_otazek.zip');
            toast('ZIP archiv všech otázek byl stažen.');
          } catch (err) {
            toast('Export ZIP selhal: ' + (err && err.message || err), 'error');
          } finally {
            btn.disabled = false;
            btn.textContent = orig;
          }
        }
      }, 'Stáhnout všech 20 (ZIP)') : null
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
        h('span', { class: 'metric-val', id: 'sum-pokusy', text: String(store.attempts.length) }),
        h('span', { class: 'metric-lbl', text: plural(store.attempts.length, ['pokus celkem', 'pokusy celkem', 'pokusů celkem']).replace(/^\d+\s+/, '') })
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
  GROUPS.forEach((g) => {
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
  STATUSES.forEach((s) => {
    stBtns.push(h('button', {
      class: 'chip' + (filterState.status === s.key ? ' active' : ''),
      id: 'filter-status-' + s.key, type: 'button',
      'data-status': s.key,
      onclick: () => { filterState.status = s.key; updateFilterUI(); renderList(); }
    }, s.label));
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
      const s = b.dataset.status || 'all';
      b.classList.toggle('active', filterState.status === s);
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
    if (!BASE.length) {
      filterCount.textContent = '0 otázek';
      list.appendChild(h('li', { class: 'empty' },
        h('h2', { text: 'Zatím nejsou načtené žádné otázky' }),
        h('p', { text: 'Zkontroluj soubory ve složce content/ a spusť znovu python3 build.py.' })
      ));
      return;
    }
    const qLower = filterState.q.trim().toLowerCase();
    const filtered = BASE.filter((q) => {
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
    filterCount.textContent = 'Zobrazeno ' + filtered.length + ' z ' + BASE.length;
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
      }, STATUSES.map((s) => h('option', { value: s.key, selected: s.key === st, text: s.label })));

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
    store.edits[id] = {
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
      delete store.edits[id];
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
            const q = eff(id, true);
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
            const q = eff(id, true);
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
    value: store.notes[id] || '',
    placeholder: 'Vlastní taháky, mnemotechnické pomůcky, definice… (uloží se i do DOCX/MD exportu)',
    'aria-label': 'Moje poznámky k otázce',
    oninput: (ev) => {
      store.notes[id] = ev.target.value;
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
  const idx = BASE.findIndex((q) => q.id === id);
  const prevQ = idx > 0 ? BASE[idx - 1] : null;
  const nextQ = idx >= 0 && idx < BASE.length - 1 ? BASE[idx + 1] : null;
  const pager = h('nav', { class: 'detail-pager', 'aria-label': 'Přechod mezi otázkami' },
    prevQ ? h('a', { class: 'btn', id: 'btn-prev-question', href: '#/otazka/' + prevQ.id, text: '← ' + pad2(prevQ.id) + '. ' + prevQ.nazev }) : h('span'),
    nextQ ? h('a', { class: 'btn', id: 'btn-next-question', href: '#/otazka/' + nextQ.id, text: pad2(nextQ.id) + '. ' + nextQ.nazev + ' →' }) : h('span')
  );

  main.appendChild(head);
  main.appendChild(timelineSec);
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
  if (!BASE.length) return null;
  const weights = BASE.map((q) => {
    const st = statusOf(q.id);
    let w = st === 'nenacviceno' ? 5 : st === 'nacvicuji' ? 3 : 1;
    if (BASE.length > 1 && q.id === lastDrawnId) w *= 0.15;
    return w;
  });
  const sum = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * sum;
  for (let i = 0; i < BASE.length; i++) {
    r -= weights[i];
    if (r <= 0) { lastDrawnId = BASE[i].id; return BASE[i].id; }
  }
  lastDrawnId = BASE[0].id;
  return BASE[0].id;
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
  if (!BASE.length) {
    main.appendChild(h('section', { class: 'empty' }, h('h1', { text: 'Nejsou načtené žádné otázky' }), h('a', { class: 'btn btn-primary', id: 'btn-exam-empty-back', href: '#/', text: 'Zpět na přehled' })));
    return;
  }

  // Pokud běží zkouška a nepřišlo jiné presetQid, navážeme na ni
  if (!exam || exam.phase === 'saved' || (presetQid && baseQ(presetQid) && exam.qid !== presetQid && exam.phase === 'setup')) {
    const initId = (presetQid && baseQ(presetQid)) ? presetQid : drawQuestion();
    exam = {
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
    }, BASE.map((item) => h('option', {
      value: String(item.id), selected: item.id === exam.qid,
      text: pad2(item.id) + '. ' + item.nazev + ' (' + statusLabel(statusOf(item.id)) + ')'
    })));

    const recToggle = h('input', {
      type: 'checkbox', id: 'exam-rec-toggle', checked: exam.recordMic,
      onchange: (ev) => { exam.recordMic = ev.target.checked; }
    });

    main.appendChild(h('section', { class: 'page-head' },
      h('div', { class: 'page-head-copy' },
        h('p', { class: 'eyebrow', text: 'Simulace maturitní zkoušky' }),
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
            const saved = await saveRecording(res, exam.qid, { source: 'exam' });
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
              store.attempts.push({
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
function viewProgress() {
  setTitle('Pokrok a statistiky');
  const counts = summaryCounts();
  const totalAttempts = store.attempts.length;
  const rated = store.attempts.filter((a) => a.rating > 0);
  const avgRating = rated.length ? (rated.reduce((s, a) => s + a.rating, 0) / rated.length).toFixed(1).replace('.', ',') : '—';
  const totalPracticeSec = store.attempts.reduce((s, a) => s + (Number(a.duration) || 0), 0);

  const importInput = h('input', {
    type: 'file', id: 'input-json-import', accept: 'application/json,.json', hidden: true,
    onchange: async (ev) => {
      const file = ev.target.files && ev.target.files[0];
      ev.target.value = '';
      if (!file) return;
      try {
        const txt = await file.text();
        const parsed = JSON.parse(txt);
        if (!parsed || typeof parsed !== 'object' || (!parsed.progress && !parsed.attempts && !parsed.edits && !parsed.notes && !parsed.quiz)) {
          toast('Soubor nevypadá jako platná záloha aplikace Maturita OS.', 'error');
          return;
        }
        const ok = await confirmDialog({
          title: 'Obnovit data ze zálohy?',
          text: 'Aktuální úpravy osnov, poznámky, stavy, historie pokusů a výsledky kvízů budou nahrazeny daty ze souboru „' + file.name + '“. Zvukové nahrávky zůstanou nedotčené.',
          ok: 'Importovat',
          danger: true
        });
        if (!ok) return;
        store = sanitizeStore(parsed);
        saveNow();
        toast('Data byla úspěšně importována.');
        viewProgressRender();
      } catch (err) {
        toast('Nepodařilo se načíst JSON: ' + (err && err.message || err), 'error');
      }
    }
  });

  function viewProgressRender() {
    clear(main);
    const c = summaryCounts();
    const attCnt = store.attempts.length;
    const rt = store.attempts.filter((a) => a.rating > 0);
    const avg = rt.length ? (rt.reduce((s, a) => s + a.rating, 0) / rt.length).toFixed(1).replace('.', ',') : '—';
    const totSec = store.attempts.reduce((s, a) => s + (Number(a.duration) || 0), 0);
    const globalQz = computeQuizSummary(allEffQuizItems());

    main.appendChild(h('section', { class: 'page-head' },
      h('div', { class: 'page-head-copy' },
        h('p', { class: 'eyebrow', text: 'Přehled nacvičení a historie zkoušek' }),
        h('h1', { text: 'Pokrok a statistiky' })
      )
    ));

    main.appendChild(h('section', { class: 'panel stats-grid', 'aria-label': 'Souhrnné statistiky' },
      h('div', { class: 'metric' }, h('span', { class: 'metric-val', id: 'prog-sum-umim', text: c.umim + ' / ' + BASE.length }), h('span', { class: 'metric-lbl', text: 'Otázek umím' })),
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
        h('p', { class: 'muted-hint', text: 'Exportuje všechny vlastní úpravy osnov, poznámky, stavy otázek, historii pokusů a pokrok v kvízu. Hlasové nahrávky se do JSON neukládají.' })
      ),
      h('div', { class: 'backup-actions' },
        h('button', {
          class: 'btn btn-primary', id: 'btn-json-export', type: 'button',
          onclick: () => {
            const payload = Object.assign({ exportedAt: new Date().toISOString() }, store);
            const stamp = new Date().toISOString().slice(0, 10);
            download(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), 'maturita-os-zaloha-' + stamp + '.json');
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
              text: 'Smaže úpravy osnov, poznámky, stavy, historii pokusů a výsledky kvízů. Hlasové nahrávky zůstávají v záložce Nahrávky.',
              ok: 'Vymazat vše',
              danger: true
            });
            if (!ok) return;
            store = emptyStore();
            saveNow();
            toast('Data byla vymazána.');
            viewProgressRender();
          }
        }, 'Vymazat data')
      )
    ));

    const list = h('div', { class: 'prog-list', id: 'progress-list' });
    BASE.forEach((q) => {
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
          if (uEl) uEl.textContent = sc.umim + ' / ' + BASE.length;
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

  void counts; void totalAttempts; void avgRating; void totalPracticeSec;
  viewProgressRender();
}

/* ======================================================================
   Hlasové nahrávky (IndexedDB)
   ====================================================================== */
function viewRecordings() {
  setTitle('Hlasové nahrávky');
  const urls = [];
  let rec = null;
  let recTick = 0;

  onLeave(() => {
    clearInterval(recTick);
    if (rec && rec.active) rec.cancel();
    urls.forEach((u) => URL.revokeObjectURL(u));
  });

  const qSel = h('select', { class: 'input', id: 'rec-qid', 'aria-label': 'Vyber otázku pro nahrávku' },
    BASE.map((q) => h('option', { value: String(q.id), text: pad2(q.id) + '. ' + q.nazev }))
  );
  const timerEl = h('span', { class: 'rec-timer', id: 'rec-timer', text: '0:00' });
  const errBox = h('div', { class: 'alert alert-warn', id: 'rec-error', role: 'alert', hidden: true });
  const recBtn = h('button', { class: 'btn btn-primary', id: 'btn-rec-toggle', type: 'button', text: 'Spustit nahrávání' });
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
          await saveRecording(res, Number(qSel.value) || 1, { source: 'manual' });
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
      const recs = await DB.all();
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
                onclick: () => download(r.blob, 'OS_otazka_' + pad2(r.qid) + '_' + String(r.id) + '.' + recExt(r.mime || ''))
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
      h('p', { class: 'eyebrow', text: 'Uloženo lokálně v prohlížeči (IndexedDB)' }),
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
  const allItems = allEffQuizItems();
  const globalSum = computeQuizSummary(allItems);
  const wrongItems = getWrongQuizItems();

  const header = h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: 'Procvičování znalostí · Leitnerovo opakování' }),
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

  let curLen = store.quiz.last && QUIZ_LENGTHS.includes(store.quiz.last.len) ? store.quiz.last.len : 10;
  const lenBtns = QUIZ_LENGTHS.map((n) => h('button', {
    class: 'chip' + (curLen === n ? ' active' : ''),
    id: 'quiz-len-' + n,
    type: 'button',
    'aria-pressed': curLen === n ? 'true' : 'false',
    onclick: () => {
      curLen = n;
      store.quiz.last.len = n;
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
        h('h2', { text: 'Mix všech 20 okruhů' }),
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

  const qids = allQuizQids();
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

  store.quiz.last.mode = String(mode);
  saveSoon();

  const modeTitle = mode === 'mix'
    ? 'Mix všech 20 okruhů'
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
    const len = store.quiz.last && QUIZ_LENGTHS.includes(store.quiz.last.len) ? store.quiz.last.len : 10;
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
            const baseIds = new Set(baseQuizFor(topicId).map((it) => it.id));
            baseIds.forEach((id) => { delete store.quiz.edits[id]; });
            store.quiz.deleted = (store.quiz.deleted || []).filter((id) => !baseIds.has(id));
            delete store.quiz.custom[topicId];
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
            if (!Array.isArray(store.quiz.custom[topicId])) store.quiz.custom[topicId] = [];
            store.quiz.custom[topicId].push(newItem);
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
                if (item.isCustom) {
                  const arr = store.quiz.custom[topicId] || [];
                  const pos = arr.findIndex((c) => c.id === item.id);
                  if (pos !== -1) arr[pos] = Object.assign({ id: item.id, qid: topicId }, payload);
                } else {
                  store.quiz.edits[item.id] = Object.assign({ id: item.id, qid: topicId }, payload);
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
                  if (item.isCustom) {
                    store.quiz.custom[topicId] = (store.quiz.custom[topicId] || []).filter((c) => c.id !== item.id);
                  } else {
                    if (!Array.isArray(store.quiz.deleted)) store.quiz.deleted = [];
                    if (!store.quiz.deleted.includes(item.id)) store.quiz.deleted.push(item.id);
                    delete store.quiz.edits[item.id];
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
