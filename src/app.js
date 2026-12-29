/* Maturita (OS, AS, PRG a ČJ) – aplikace (vanilla JS, offline). Části: utils, úložiště, předměty, IndexedDB, nahrávání, router, IDE/editor, pohledy. */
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
  if (arguments.length > 2) {
    for (let i = 1; i < arguments.length; i++) append(el, arguments[i]);
    return;
  }
  if (kid == null || kid === false) return;
  if (Array.isArray(kid)) kid.forEach((k) => append(el, k));
  else if (kid instanceof Node) el.appendChild(kid);
  else el.appendChild(document.createTextNode(String(kid)));
}
function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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
function fmtClockFull(sec) {
  sec = Math.max(0, Math.round(sec));
  if (sec < 3600) return fmtClock(sec);
  const hh = Math.floor(sec / 3600);
  const mm = Math.floor((sec % 3600) / 60);
  const ss = sec % 60;
  return hh + ':' + pad(mm) + ':' + pad(ss);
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
  let t = 0;
  const d = function () {
    clearTimeout(t);
    t = setTimeout(() => { t = 0; fn(); }, ms);
  };
  d.cancel = function () { if (t) { clearTimeout(t); t = 0; } };
  d.flush = function () { if (t) { clearTimeout(t); t = 0; fn(); } };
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
function copyTextToClipboard(text, btn) {
  const strVal = String(text == null ? '' : text);
  const done = (ok) => {
    if (!ok) { toast('Nepodařilo se zkopírovat do schránky.', 'error'); return; }
    toast('Kód byl zkopírován do schránky.');
    if (btn) {
      const orig = btn.dataset.origLabel || btn.textContent;
      btn.dataset.origLabel = orig;
      btn.textContent = 'Zkopírováno ✓';
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => { btn.textContent = orig; }, 1600);
    }
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(strVal).then(() => done(true), () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = strVal;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        done(ok);
      } catch (e) { done(false); }
    });
  } else {
    try {
      const ta = document.createElement('textarea');
      ta.value = strVal;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      done(ok);
    } catch (e) { done(false); }
  }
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
function removeToastEl(el) {
  if (!el) return;
  clearTimeout(el._hideTimer);
  clearTimeout(el._rmTimer);
  el.remove();
}
function toast(msg, kind) {
  const box = $('#toasts');
  if (!box) return;
  const text = String(msg == null ? '' : msg);
  const last = box.lastElementChild;
  if (last && last.textContent === text) {
    removeToastEl(last);
  }
  while (box.children.length >= 3) {
    removeToastEl(box.firstElementChild);
  }
  const t = h('div', { class: 'toast' + (kind ? ' toast-' + kind : ''), text: text });
  box.appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  t._hideTimer = setTimeout(() => {
    t.classList.remove('in');
    t._rmTimer = setTimeout(() => removeToastEl(t), 300);
  }, kind === 'error' ? 6000 : 3200);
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

function promptFilenameDialog(o) {
  return new Promise((resolve) => {
    if (typeof HTMLDialogElement === 'undefined') {
      const val = window.prompt(o.title + (o.hint ? '\n' + o.hint : ''), o.initial || '');
      if (val == null) { resolve(null); return; }
      const err = o.validate ? o.validate(val.trim()) : '';
      if (err) { toast(err, 'error'); resolve(null); return; }
      resolve(val.trim());
      return;
    }
    const input = h('input', {
      class: 'input', id: 'ide-newfile-input', type: 'text',
      value: o.initial || '', placeholder: o.placeholder || 'např. styl.css, stranka.php, app.js',
      'aria-label': o.label || 'Název souboru'
    });
    const errEl = h('p', { class: 'dialog-err', id: 'ide-newfile-error', hidden: true });
    let result = null;
    const dlg = h('dialog', { class: 'dialog', id: 'ide-newfile-dialog', 'aria-labelledby': 'ide-newfile-title' },
      h('form', {
        class: 'dialog-body',
        onsubmit: (ev) => {
          ev.preventDefault();
          const clean = input.value.trim();
          const err = o.validate ? o.validate(clean) : '';
          if (err) {
            errEl.textContent = err;
            errEl.hidden = false;
            input.focus();
            return;
          }
          result = clean;
          dlg.close('ok');
        }
      },
        h('h2', { id: 'ide-newfile-title', class: 'dialog-title', text: o.title || 'Nový soubor' }),
        o.hint ? h('p', { class: 'dialog-text', text: o.hint }) : null,
        h('div', { class: 'dialog-field' }, input, errEl),
        h('div', { class: 'dialog-actions' },
          h('button', {
            class: 'btn', id: 'ide-newfile-cancel', type: 'button', text: 'Zrušit',
            onclick: () => { result = null; dlg.close('cancel'); }
          }),
          h('button', { class: 'btn btn-primary', id: 'ide-newfile-ok', type: 'submit', text: o.ok || 'Vytvořit soubor' })
        )
      )
    );
    input.addEventListener('input', () => { errEl.hidden = true; });
    dlg.addEventListener('close', () => { dlg.remove(); resolve(result); });
    document.body.appendChild(dlg);
    dlg.showModal();
    input.focus();
    input.select();
  });
}

/* ======================================================================
   Úložiště (localStorage) – úpravy, poznámky, pokrok, pokusy, kód (OS, AS, PRG) + Sandbox
   ====================================================================== */
const LS_KEY = 'mos.data.v1';
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }

const SANDBOX_TEMPLATES = {
  c: {
    activeFile: 'main.c',
    stdin: '1\n5\nn\n',
    files: {
      'main.c': [
        '/* Volne piskoviste – Jazyk C',
        ' * Ukazka konzoloveho programu s kontrolou vstupu a cyklem do-while */',
        '#include <stdio.h>',
        '#include <math.h>',
        '',
        'int main(void) {',
        '    int volba = 0;',
        '    double rozmer = 0.0;',
        '    char pokracovat = \'n\';',
        '',
        '    do {',
        '        printf("1 - Ctverec, 2 - Kruh\\nZadejte volbu: ");',
        '        if (scanf("%d", &volba) != 1 || (volba != 1 && volba != 2)) {',
        '            printf("Chyba: vyberte 1 nebo 2!\\n");',
        '            break;',
        '        }',
        '        printf("Zadejte kladny rozmer: ");',
        '        if (scanf("%lf", &rozmer) != 1 || rozmer <= 0.0) {',
        '            printf("Chyba: rozmer musi byt kladne cislo!\\n");',
        '            break;',
        '        }',
        '        if (volba == 1) {',
        '            printf("Ctverec: O = %.2f, S = %.2f\\n", 4.0 * rozmer, rozmer * rozmer);',
        '        } else {',
        '            printf("Kruh: O = %.2f, S = %.2f\\n", 2.0 * M_PI * rozmer, M_PI * rozmer * rozmer);',
        '        }',
        '        printf("Opakovat vypocet? (a/n): ");',
        '        if (scanf(" %c", &pokracovat) != 1) {',
        '            pokracovat = \'n\';',
        '        }',
        '    } while (pokracovat == \'a\' || pokracovat == \'A\');',
        '',
        '    return 0;',
        '}',
        ''
      ].join('\n')
    }
  },
  js: {
    activeFile: 'index.html',
    files: {
      'index.html': [
        '<!doctype html>',
        '<html lang="cs">',
        '<head>',
        '  <meta charset="utf-8">',
        '  <title>Volné pískoviště – HTML + JS</title>',
        '  <link rel="stylesheet" href="styl.css">',
        '</head>',
        '<body>',
        '  <main class="karta">',
        '    <h2>Geometrická kalkulačka (HTML + CSS + JS)</h2>',
        '    <form id="calc-form" novalidate>',
        '      <label for="tvar">Útvar:</label>',
        '      <select id="tvar">',
        '        <option value="ctverec">Čtverec (strana a)</option>',
        '        <option value="kruh">Kruh (poloměr r)</option>',
        '      </select>',
        '      <p id="vzorec" class="vzorec"></p>',
        '      <label for="hodnota">Rozměr:</label>',
        '      <input id="hodnota" type="text" value="5" placeholder="Zadejte kladné číslo">',
        '      <button type="submit">Vypočítat</button>',
        '    </form>',
        '    <div id="vystup" class="vystup"></div>',
        '  </main>',
        '  <script src="app.js"><' + '/script>',
        '</body>',
        '</html>',
        ''
      ].join('\n'),
      'styl.css': [
        '/* Styly pro pískoviště HTML + JS */',
        'body {',
        '  font-family: system-ui, sans-serif;',
        '  background: #f1f5f9;',
        '  color: #0f172a;',
        '  margin: 0;',
        '  padding: 20px;',
        '}',
        '.karta {',
        '  max-width: 480px;',
        '  margin: 0 auto;',
        '  background: #ffffff;',
        '  border: 1px solid #cbd5e1;',
        '  border-radius: 10px;',
        '  padding: 18px;',
        '}',
        'label { display: block; font-weight: 600; margin: 10px 0 4px; }',
        'select, input { width: 100%; padding: 8px 10px; box-sizing: border-box; border: 1px solid #94a3b8; border-radius: 6px; }',
        'button { margin-top: 12px; padding: 9px 16px; border: none; border-radius: 6px; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer; }',
        '.vzorec { background: #eff6ff; padding: 8px 10px; border-radius: 6px; font-family: monospace; }',
        '.vystup { margin-top: 12px; padding: 10px; border-radius: 6px; background: #f0fdf4; border: 1px solid #bbf7d0; }',
        ''
      ].join('\n'),
      'app.js': [
        '// Živý JavaScript v pískovišti',
        'const tvarEl = document.getElementById(\'tvar\');',
        'const hodnotaEl = document.getElementById(\'hodnota\');',
        'const vzorecEl = document.getElementById(\'vzorec\');',
        'const vystupEl = document.getElementById(\'vystup\');',
        'const formEl = document.getElementById(\'calc-form\');',
        '',
        'function aktualizujVzorec() {',
        '  vzorecEl.textContent = tvarEl.value === \'ctverec\'',
        '    ? \'Vzorec: O = 4 * a | S = a * a\'',
        '    : \'Vzorec: O = 2 * π * r | S = π * r²\';',
        '}',
        '',
        'function spocitej() {',
        '  const num = Number(hodnotaEl.value.trim().replace(\',\', \'.\'));',
        '  if (!hodnotaEl.value.trim() || isNaN(num) || num <= 0) {',
        '    vystupEl.textContent = \'Chyba: zadejte kladné číslo.\';',
        '    return;',
        '  }',
        '  if (tvarEl.value === \'ctverec\') {',
        '    vystupEl.textContent = \'Čtverec: O = \' + (4 * num).toFixed(2) + \', S = \' + (num * num).toFixed(2);',
        '  } else {',
        '    vystupEl.textContent = \'Kruh: O = \' + (2 * Math.PI * num).toFixed(2) + \', S = \' + (Math.PI * num * num).toFixed(2);',
        '  }',
        '  console.log(\'Výpočet:\', vystupEl.textContent);',
        '}',
        '',
        'tvarEl.addEventListener(\'change\', function () { aktualizujVzorec(); spocitej(); });',
        'formEl.addEventListener(\'submit\', function (e) { e.preventDefault(); spocitej(); });',
        'aktualizujVzorec();',
        'spocitej();',
        ''
      ].join('\n')
    }
  },
  web: {
    activeFile: 'index.html',
    files: {
      'index.html': [
        '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"',
        '  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">',
        '<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="cs" lang="cs">',
        '<head>',
        '  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />',
        '  <title>Volné pískoviště – Rozcestník XHTML + PHP</title>',
        '  <style type="text/css">',
        '    body { margin: 0; padding: 24px; background: #e8eef5; color: #1e293b; font-family: Arial, sans-serif; }',
        '    #stranka { max-width: 820px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; padding: 22px; }',
        '    .karty { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 16px; }',
        '    .karta { flex: 1 1 240px; border: 1px solid #cbd5e1; padding: 14px; background: #f8fafc; }',
        '    .karta img { display: block; width: 100%; height: auto; margin-bottom: 10px; }',
        '    .odkaz { display: inline-block; padding: 8px 14px; background: #2563eb; color: #fff; text-decoration: none; font-weight: bold; }',
        '  </style>',
        '</head>',
        '<body>',
        '  <div id="stranka">',
        '    <h1>Webové pískoviště (XHTML + CSS + PHP)</h1>',
        '    <p>Vyberte si variantu rozložení se sdíleným PHP menu a patičkou:</p>',
        '    <div class="karty">',
        '      <div class="karta">',
        '        <img src="obrazek1.svg" alt="Schéma pevné šířky" width="320" height="180" />',
        '        <h2>Varianta A (960 px)</h2>',
        '        <p><a class="odkaz" href="varianta-a.php">Otevřít Variantu A</a></p>',
        '      </div>',
        '      <div class="karta">',
        '        <img src="obrazek2.svg" alt="Schéma fluidní šířky" width="320" height="180" />',
        '        <h2>Varianta B (fluidní)</h2>',
        '        <p><a class="odkaz" href="varianta-b.php">Otevřít Variantu B</a></p>',
        '      </div>',
        '    </div>',
        '  </div>',
        '</body>',
        '</html>',
        ''
      ].join('\n'),
      'menu.php': [
        '<div id="menu">',
        '  <ul>',
        '    <li><a href="index.html">Rozcestník</a></li>',
        '    <li><a href="varianta-a.php">Varianta A</a></li>',
        '    <li><a href="varianta-b.php">Varianta B</a></li>',
        '  </ul>',
        '</div>',
        ''
      ].join('\n'),
      'paticka.php': [
        '<div id="paticka">',
        '  <p>&copy; <?php echo date(\'Y\'); ?> Jan Novák &ndash; Volné pískoviště</p>',
        '</div>',
        ''
      ].join('\n'),
      'varianta-a.php': [
        '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"',
        '  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">',
        '<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="cs" lang="cs">',
        '<head>',
        '  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />',
        '  <title>Varianta A – pevná šířka</title>',
        '  <link rel="stylesheet" type="text/css" href="styl-a.css" />',
        '</head>',
        '<body>',
        '  <div id="stranka">',
        '    <div id="hlavicka"><h1>Varianta A – pevný layout 960 px</h1></div>',
        '    <?php include \'menu.php\'; ?>',
        '    <div id="obsah">',
        '      <h2>Ukázka obsahu</h2>',
        '      <p>Tato stránka využívá pevnou šířku 960 px a vodorovné horní menu.</p>',
        '    </div>',
        '    <?php include \'paticka.php\'; ?>',
        '  </div>',
        '</body>',
        '</html>',
        ''
      ].join('\n'),
      'styl-a.css': [
        '/* Varianta A: pevná šířka 960 px + vodorovné horní menu */',
        'body { margin: 0; padding: 20px 0; background: #e8eef5; color: #1e293b; font-family: Arial, sans-serif; }',
        '#stranka { width: 960px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; }',
        '#hlavicka { background: #1e3a5f; color: #fff; padding: 20px 26px; }',
        '#hlavicka h1 { margin: 0; font-size: 24px; }',
        '#menu { background: #2563eb; padding: 0 18px; }',
        '#menu ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }',
        '#menu a { display: inline-block; padding: 10px 14px; color: #fff; text-decoration: none; font-weight: bold; }',
        '#menu a:hover { background: #1d4ed8; }',
        '#obsah { padding: 22px 26px; }',
        '#paticka { background: #f1f5f9; border-top: 2px solid #2563eb; padding: 12px 26px; font-size: 13px; color: #475569; }',
        ''
      ].join('\n'),
      'varianta-b.php': [
        '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"',
        '  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">',
        '<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="cs" lang="cs">',
        '<head>',
        '  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />',
        '  <title>Varianta B – fluidní šířka</title>',
        '  <link rel="stylesheet" type="text/css" href="styl-b.css" />',
        '</head>',
        '<body>',
        '  <div id="stranka">',
        '    <div id="hlavicka"><h1>Varianta B – fluidní šířka okna</h1></div>',
        '    <?php include \'menu.php\'; ?>',
        '    <div id="obsah">',
        '      <h2>Ukázka obsahu</h2>',
        '      <p>Stejný obsah v šířce 100 % okna se svislým bočním menu.</p>',
        '    </div>',
        '    <?php include \'paticka.php\'; ?>',
        '  </div>',
        '</body>',
        '</html>',
        ''
      ].join('\n'),
      'styl-b.css': [
        '/* Varianta B: fluidní šířka 100 % + svislé boční menu */',
        'body { margin: 0; background: #1a1815; color: #f5efe6; font-family: Georgia, serif; }',
        '#stranka { width: 100%; display: flex; flex-wrap: wrap; }',
        '#hlavicka { width: 100%; box-sizing: border-box; background: #0f3d2e; color: #fef3c7; padding: 20px 26px; border-bottom: 3px solid #d97706; }',
        '#hlavicka h1 { margin: 0; font-size: 24px; }',
        '#menu { width: 210px; flex: 0 0 210px; background: #26211c; border-right: 3px solid #d97706; padding: 12px 0; }',
        '#menu ul { list-style: none; margin: 0; padding: 0; }',
        '#menu a { display: block; padding: 10px 18px; color: #fcd34d; text-decoration: none; font-weight: bold; }',
        '#menu a:hover { background: #0f3d2e; color: #fff; }',
        '#obsah { flex: 1; min-width: 0; padding: 22px 26px; background: #201c17; }',
        '#paticka { width: 100%; box-sizing: border-box; background: #12100d; border-top: 2px solid #0f3d2e; padding: 12px 26px; font-size: 13px; color: #d6cfc2; }',
        ''
      ].join('\n')
    }
  }
};

function emptySandboxProject(kind) {
  const def = SANDBOX_TEMPLATES[kind] || SANDBOX_TEMPLATES.web;
  return clone(def);
}
function emptySandboxStore() {
  return {
    activeKind: 'web',
    projects: {
      c: emptySandboxProject('c'),
      js: emptySandboxProject('js'),
      web: emptySandboxProject('web')
    }
  };
}
function sanitizeSandboxProject(raw, kind) {
  const def = emptySandboxProject(kind);
  if (!raw || typeof raw !== 'object' || !raw.files || typeof raw.files !== 'object') return def;
  const files = {};
  Object.keys(raw.files).forEach((fn) => {
    if (fn && raw.files[fn] != null) files[String(fn)] = String(raw.files[fn]);
  });
  const names = Object.keys(files);
  if (!names.length) return def;
  const activeFile = typeof raw.activeFile === 'string' && Object.prototype.hasOwnProperty.call(files, raw.activeFile)
    ? raw.activeFile
    : names[0];
  const out = { activeFile: activeFile, files: files };
  if (kind === 'c' || typeof raw.stdin === 'string') {
    out.stdin = typeof raw.stdin === 'string' ? raw.stdin : (def.stdin || '');
  }
  return out;
}
function sanitizeSandboxStore(raw) {
  const s = emptySandboxStore();
  if (!raw || typeof raw !== 'object') return s;
  s.activeKind = (raw.activeKind === 'c' || raw.activeKind === 'js' || raw.activeKind === 'web') ? raw.activeKind : 'web';
  const projs = raw.projects && typeof raw.projects === 'object' ? raw.projects : {};
  s.projects.c = sanitizeSandboxProject(projs.c, 'c');
  s.projects.js = sanitizeSandboxProject(projs.js, 'js');
  s.projects.web = sanitizeSandboxProject(projs.web, 'web');
  return s;
}

function emptyQuizStore() {
  return { stats: {}, edits: {}, custom: {}, deleted: [], last: { len: 10, mode: 'mix', cards: false } };
}
function emptySubjectStore() {
  return { edits: {}, notes: {}, progress: {}, attempts: [], quiz: emptyQuizStore(), code: {} };
}
function emptyCjSeznam() {
  return Array.from({ length: 20 }, (_, i) => ({ row: i + 1, workId: null, custom: null }));
}
function emptyCjStore() {
  return {
    rulesMode: 'auto',
    maturitaRok: '2026/2027',
    jmeno: '',
    trida: '',
    odevzdano: false,
    seznam: emptyCjSeznam(),
    vynatky: {},
    quizDifficulty: 'easy',
    quizLobbyTab: 'rozbory',
    customRozbory: {}
  };
}
function sanitizeCjCustom(c) {
  if (!c || typeof c !== 'object') return null;
  const autor = String(c.autor == null ? '' : c.autor).trim();
  const nazev = String(c.nazev == null ? '' : c.nazev).trim();
  if (!autor && !nazev) return null;
  const lzRaw = String(c.lz == null ? '' : c.lz).trim().toUpperCase();
  const kRaw = String(c.k == null ? '' : c.k).trim().toUpperCase();
  return {
    autor: autor,
    nazev: nazev,
    lz: (lzRaw === 'PO' || lzRaw === 'PR' || lzRaw === 'DR') ? lzRaw : '',
    k: (kRaw === 'A' || kRaw === 'B' || kRaw === 'C' || kRaw === 'D') ? kRaw : ''
  };
}
function sanitizeCjStore(raw) {
  const s = emptyCjStore();
  if (!raw || typeof raw !== 'object') return s;
  s.rulesMode = (raw.rulesMode === 'old' || raw.rulesMode === 'new' || raw.rulesMode === 'auto') ? raw.rulesMode : 'auto';
  if (typeof raw.maturitaRok === 'string' && raw.maturitaRok.trim()) s.maturitaRok = raw.maturitaRok.trim();
  if (typeof raw.jmeno === 'string') s.jmeno = raw.jmeno;
  if (typeof raw.trida === 'string') s.trida = raw.trida;
  s.odevzdano = Boolean(raw.odevzdano);
  s.quizDifficulty = (raw.quizDifficulty === 'normal' || raw.quizDifficulty === 'hard') ? raw.quizDifficulty : 'easy';
  s.quizLobbyTab = raw.quizLobbyTab === 'okruhy' ? 'okruhy' : 'rozbory';
  if (Array.isArray(raw.seznam)) {
    const seznam = emptyCjSeznam();
    for (let i = 0; i < 20; i++) {
      const entry = raw.seznam[i];
      if (!entry || typeof entry !== 'object') continue;
      const wId = entry.workId != null && isFinite(Number(entry.workId)) && Number(entry.workId) >= 1
        ? Math.floor(Number(entry.workId))
        : null;
      const custom = wId ? null : sanitizeCjCustom(entry.custom);
      seznam[i] = { row: i + 1, workId: wId, custom: custom };
    }
    s.seznam = seznam;
  }
  if (raw.vynatky && typeof raw.vynatky === 'object') {
    Object.keys(raw.vynatky).forEach((k) => {
      const v = raw.vynatky[k];
      if (!v || typeof v !== 'object') return;
      s.vynatky[String(k)] = clone(v);
    });
  }
  if (raw.customRozbory && typeof raw.customRozbory === 'object' && !Array.isArray(raw.customRozbory)) {
    Object.keys(raw.customRozbory).forEach((k) => {
      const key = String(k).trim();
      const entry = raw.customRozbory[k];
      if (!key || !entry || typeof entry !== 'object' || Array.isArray(entry)) return;
      const cleanEntry = clone(entry);
      if (entry.parsed !== undefined) {
        cleanEntry.parsed = (entry.parsed && typeof entry.parsed === 'object' && !Array.isArray(entry.parsed)) ? clone(entry.parsed) : null;
      }
      if (entry.corrected !== undefined) {
        cleanEntry.corrected = (entry.corrected && typeof entry.corrected === 'object' && !Array.isArray(entry.corrected)) ? clone(entry.corrected) : null;
      }
      cleanEntry.useCanonicalCorrections = entry.useCanonicalCorrections !== false;
      cleanEntry.warnings = Array.isArray(entry.warnings) ? clone(entry.warnings).filter((w) => w != null) : [];
      cleanEntry.updatedAt = typeof entry.updatedAt === 'string' ? entry.updatedAt : '';
      cleanEntry.fileName = typeof entry.fileName === 'string' ? entry.fileName : '';
      s.customRozbory[key] = cleanEntry;
    });
  }
  return s;
}
function emptyStore() {
  return {
    v: 2,
    activeSubject: 'os',
    subjects: { os: emptySubjectStore(), as: emptySubjectStore(), prg: emptySubjectStore(), cj: emptySubjectStore() },
    sandbox: emptySandboxStore(),
    cj: emptyCjStore()
  };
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
  const rawTyp = (it.typ === 'kartička' || it.typ === 'karticka') ? 'karta' : it.typ;
  const typ = rawTyp === 'abcd' || rawTyp === 'pn' || rawTyp === 'karta' ? rawTyp : null;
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
    res.last.cards = Boolean(q.last.cards);
  }
  return res;
}
function sanitizeCodeStore(raw) {
  const res = {};
  if (!raw || typeof raw !== 'object') return res;
  Object.keys(raw).forEach((qidKey) => {
    const entry = raw[qidKey];
    if (!entry || typeof entry !== 'object') return;
    if (entry.files && typeof entry.files === 'object') {
      const files = {};
      Object.keys(entry.files).forEach((fn) => {
        if (entry.files[fn] != null) files[fn] = String(entry.files[fn]);
      });
      res[qidKey] = {
        mode: typeof entry.mode === 'string' ? entry.mode : 'custom',
        activeFile: typeof entry.activeFile === 'string' ? entry.activeFile : '',
        stdin: typeof entry.stdin === 'string' ? entry.stdin : '',
        files: files
      };
    } else {
      const files = {};
      Object.keys(entry).forEach((fn) => {
        if (typeof entry[fn] === 'string') files[fn] = entry[fn];
      });
      if (Object.keys(files).length) {
        res[qidKey] = { mode: 'custom', activeFile: '', stdin: '', files: files };
      }
    }
  });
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
  s.code = sanitizeCodeStore(o.code);
  return s;
}
function sanitizeStore(o) {
  const s = emptyStore();
  if (!o || typeof o !== 'object') return s;
  s.activeSubject = (o.activeSubject === 'as' || o.activeSubject === 'prg' || o.activeSubject === 'cj') ? o.activeSubject : 'os';
  if (o.subjects && typeof o.subjects === 'object') {
    s.subjects.os = sanitizeSubjectStore(o.subjects.os);
    s.subjects.as = sanitizeSubjectStore(o.subjects.as);
    s.subjects.prg = sanitizeSubjectStore(o.subjects.prg);
    s.subjects.cj = sanitizeSubjectStore(o.subjects.cj);
  } else if (o.edits || o.notes || o.progress || o.attempts || o.quiz) {
    // Zpětná kompatibilita: původní v1 úložiště/záloha patří předmětu OS
    s.subjects.os = sanitizeSubjectStore(o);
  }
  s.sandbox = sanitizeSandboxStore(o.sandbox);
  s.cj = sanitizeCjStore(o.cj);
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
let saveSoon;
function saveNow() {
  if (saveSoon) saveSoon.cancel();
  const ok = lsSet(LS_KEY, JSON.stringify(store));
  if (!ok && !saveWarned) { saveWarned = true; toast('Data se nepodařilo uložit do prohlížeče (úložiště je zakázané nebo plné).', 'error'); }
}
saveSoon = debounce(saveNow, 250);
window.addEventListener('pagehide', () => saveSoon.flush());
window.addEventListener('beforeunload', (e) => {
  saveSoon.flush();
  if (exam && (exam.phase === 'prep' || exam.phase === 'speech' || exam.phase === 'practical')) { e.preventDefault(); e.returnValue = ''; }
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
function normIde(ide) {
  if (!ide || typeof ide !== 'object') return null;
  return {
    engine: String(ide.engine || ''),
    zadani: String(ide.zadani || ''),
    vzorce: Array.isArray(ide.vzorce) ? ide.vzorce.map(String) : [],
    defaultStdin: ide.defaultStdin != null ? String(ide.defaultStdin) : '',
    soubory: (Array.isArray(ide.soubory) ? ide.soubory : []).filter(Boolean).map((f) => ({
      nazev: String(f.nazev || 'main.txt'),
      jazyk: String(f.jazyk || ''),
      prazdny: f.prazdny != null ? String(f.prazdny) : '',
      kostra: f.kostra != null ? String(f.kostra) : '',
      vzor: f.vzor != null ? String(f.vzor) : ''
    }))
  };
}
function normDilo(d, fallbackId) {
  if (!d || typeof d !== 'object') return null;
  return {
    id: Number(d.id != null ? d.id : fallbackId),
    autor: String(d.autor || ''),
    nazev: String(d.nazev || ''),
    preklad: String(d.preklad || ''),
    rv: String(d.rv || ''),
    lz: String(d.lz || ''),
    k: String(d.k || '')
  };
}
function buildQuestions(raw) {
  return (Array.isArray(raw) ? raw : []).filter((q) => q && q.id != null).map((q) => ({
    id: Number(q.id),
    skupina: q.skupina || 'Obecné',
    nazev: String(q.nazev || ''),
    dilo: normDilo(q.dilo, q.id),
    bloky: (Array.isArray(q.bloky) ? q.bloky : []).map(normBlock),
    ukazky: Array.isArray(q.ukazky) ? q.ukazky.filter(Boolean).map((u) => ({
      blok: u.blok != null && isFinite(Number(u.blok)) ? Math.floor(Number(u.blok)) : 0,
      titulek: String(u.titulek || ''),
      jazyk: String(u.jazyk || ''),
      kod: String(u.kod || '')
    })) : [],
    ide: normIde(q.ide),
    checklist: Array.isArray(q.checklist) ? q.checklist.map(String) : [],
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

const CJ_DILO_BY_ID = {};
(Array.isArray(window.CJ_DILA) ? window.CJ_DILA : []).forEach((d) => {
  if (d && d.id != null) CJ_DILO_BY_ID[Number(d.id)] = normDilo(d, d.id);
});
const CJ_QUESTIONS_NORM = buildQuestions(window.CJ_QUESTIONS).map((q) => {
  if (!q.dilo && CJ_DILO_BY_ID[q.id]) q.dilo = clone(CJ_DILO_BY_ID[q.id]);
  return q;
});

const SUBJECTS = {
  os: {
    key: 'os',
    code: 'OS',
    name: 'Operační systémy',
    isPractical: false,
    defaultExamMin: 15,
    groups: ['Obecné', 'DOS', 'Windows', 'Linux', 'Mobil'],
    questions: buildQuestions(window.QUESTIONS),
    quiz: Array.isArray(window.QUIZ) ? window.QUIZ : [],
    quizMap: buildQuizMap(window.QUIZ)
  },
  as: {
    key: 'as',
    code: 'AS',
    name: 'Aplikační software',
    isPractical: false,
    defaultExamMin: 15,
    groups: ['Obecné', 'Word & DTP', 'Excel', 'Access', 'PowerPoint', 'Web & Média'],
    questions: buildQuestions(window.AS_QUESTIONS),
    quiz: Array.isArray(window.AS_QUIZ) ? window.AS_QUIZ : [],
    quizMap: buildQuizMap(window.AS_QUIZ)
  },
  prg: {
    key: 'prg',
    code: 'PRG',
    name: 'Programování',
    isPractical: true,
    defaultExamMin: 240,
    groups: ['C – výpočty', 'JS – výpočty', 'XHTML & CSS', 'PHP & Web'],
    questions: buildQuestions(window.PRG_QUESTIONS),
    quiz: Array.isArray(window.PRG_QUIZ) ? window.PRG_QUIZ : [],
    quizMap: buildQuizMap(window.PRG_QUIZ)
  },
  cj: {
    key: 'cj',
    code: 'ČJ',
    name: 'Český jazyk a literatura',
    isPractical: false,
    isLiterature: true,
    defaultExamMin: 15,
    prepMin: 20,
    groups: ['A – do konce 18. st.', 'B – 19. st.', 'C – světová 20./21. st.', 'D – česká 20./21. st.', 'Teorie'],
    questions: CJ_QUESTIONS_NORM,
    quiz: Array.isArray(window.CJ_QUIZ) ? window.CJ_QUIZ : [],
    quizMap: buildQuizMap(window.CJ_QUIZ)
  }
};

function indexGuides(raw) {
  const map = {};
  (Array.isArray(raw) ? raw : []).forEach((g) => {
    if (!g || g.qid == null) return;
    const qid = Number(g.qid);
    if (isFinite(qid) && qid > 0) map[qid] = g;
  });
  return map;
}
const AS_GUIDE_BY_QID = indexGuides(window.AS_GUIDES);
const PRG_GUIDE_BY_QID = indexGuides(window.PRG_GUIDES);

function activeSubjectKey() {
  const k = store && store.activeSubject;
  return (k === 'as' || k === 'prg' || k === 'cj') ? k : 'os';
}
function curSubj() { return SUBJECTS[activeSubjectKey()]; }
function subjStore(optKey) {
  const k = (optKey === 'os' || optKey === 'as' || optKey === 'prg' || optKey === 'cj') ? optKey : activeSubjectKey();
  if (!store.subjects) store.subjects = { os: emptySubjectStore(), as: emptySubjectStore(), prg: emptySubjectStore(), cj: emptySubjectStore() };
  if (!store.subjects[k]) store.subjects[k] = emptySubjectStore();
  if (!store.cj) store.cj = emptyCjStore();
  return store.subjects[k];
}
function BASE() { return curSubj().questions; }
function GROUPS() { return curSubj().groups; }
function BASE_QUIZ_BY_QID() { return curSubj().quizMap; }
function guideFor(qid) {
  const k = activeSubjectKey();
  if (k === 'as') return AS_GUIDE_BY_QID[qid] || null;
  if (k === 'prg') return PRG_GUIDE_BY_QID[qid] || null;
  return null;
}

function baseQ(id, optKey) {
  const s = (optKey && SUBJECTS[optKey]) ? SUBJECTS[optKey] : curSubj();
  return s.questions.find((q) => q.id === id);
}
function isEdited(id) { return !!subjStore().edits[id]; }
/** Efektivní otázka (s úpravami uživatele). clean=true odstraní prázdné řádky (pro export, zkoušku). */
function eff(id, clean, optKey) {
  const b = baseQ(id, optKey);
  if (!b) return null;
  const st = subjStore(optKey);
  const e = st.edits[id] || {};
  let bloky = Array.isArray(e.bloky) ? e.bloky.map(normBlock) : clone(b.bloky);
  let dopl = Array.isArray(e.doplnujici) ? e.doplnujici.map(String) : clone(b.doplnujici);
  if (clean) {
    const nz = (s) => s.trim() !== '';
    bloky = bloky.map((x) => ({ nadpis: x.nadpis, minuty: x.minuty, body: x.body.filter(nz), priklady: x.priklady.filter(nz) }));
    dopl = dopl.filter(nz);
  }
  return {
    id: b.id,
    skupina: b.skupina,
    nazev: b.nazev,
    dilo: b.dilo ? clone(b.dilo) : null,
    bloky: bloky,
    ukazky: clone(b.ukazky || []),
    ide: b.ide ? clone(b.ide) : null,
    checklist: clone(b.checklist || []),
    doplnujici: dopl,
    poznamky: st.notes[id] || ''
  };
}
function exportQ(id) {
  const q = eff(id, true);
  if (!q) return null;
  const s = curSubj();
  const predmet = s.key === 'cj' ? 'Český jazyk a literatura – ústní zkouška' : s.name;
  return Object.assign({}, q, { kod: s.code, predmet: predmet });
}
function cjLzLabel(lz) {
  if (lz === 'PO') return 'Poezie';
  if (lz === 'PR') return 'Próza';
  if (lz === 'DR') return 'Drama';
  return lz || '';
}
function getCjMyWorkIdSet() {
  if (!store.cj) store.cj = emptyCjStore();
  if (typeof window.cjMyWorkIds === 'function') {
    return new Set((window.cjMyWorkIds(store.cj) || []).map(Number).filter((n) => isFinite(n) && n > 0));
  }
  const set = new Set();
  (Array.isArray(store.cj.seznam) ? store.cj.seznam : []).forEach((row) => {
    if (row && row.workId != null && isFinite(Number(row.workId))) set.add(Number(row.workId));
  });
  return set;
}
function cjGradeFromPoints(pts) {
  const p = Math.max(0, Math.min(28, Math.round(Number(pts) || 0)));
  if (p >= 25) return { points: p, grade: 1, label: 'výborný', full: '1 (výborný)', rating: 5, selfKey: 'vyborne', selfLabel: 'Výborné' };
  if (p >= 21) return { points: p, grade: 2, label: 'chvalitebný', full: '2 (chvalitebný)', rating: 4, selfKey: 'dobre', selfLabel: 'Dobré' };
  if (p >= 17) return { points: p, grade: 3, label: 'dobrý', full: '3 (dobrý)', rating: 3, selfKey: 'dobre', selfLabel: 'Dobré' };
  if (p >= 13) return { points: p, grade: 4, label: 'dostatečný', full: '4 (dostatečný)', rating: 2, selfKey: 'slabe', selfLabel: 'Slabé' };
  return { points: p, grade: 5, label: 'nedostatečný', full: '5 (nedostatečný)', rating: 1, selfKey: 'slabe', selfLabel: 'Slabé' };
}
function statusOf(id) { const p = subjStore().progress[id]; return p && p.status ? p.status : 'nenacviceno'; }
function setStatus(id, s) { subjStore().progress[id] = Object.assign({}, subjStore().progress[id], { status: s }); saveSoon(); }
function statusLabel(k) { const s = STATUSES.find((x) => x.key === k); return s ? s.label : k; }
function attemptsOf(id) { return subjStore().attempts.filter((a) => a.qid === id).sort((a, b) => String(a.date).localeCompare(String(b.date))); }
function qStats(id) {
  const at = attemptsOf(id);
  const last = at[at.length - 1] || null;
  const targetSec = (curSubj().defaultExamMin || 15) * 60;
  let bestRating = 0, bestDur = null;
  at.forEach((a) => {
    if (a.rating > bestRating) bestRating = a.rating;
    if (a.duration > 0 && (bestDur == null || Math.abs(a.duration - targetSec) < Math.abs(bestDur - targetSec))) bestDur = a.duration;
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
  if (typ === 'rozbor-normal') return 'Skládání pojmů';
  if (typ === 'rozbor-hard') return 'Rozbor zpaměti';
  return 'Kartička';
}
function quizCorrectText(item) {
  if (!item) return '';
  if (item.typ === 'abcd') return (item.moznosti && item.moznosti[item.spravne]) || '';
  if (item.typ === 'pn') return item.spravne ? 'Pravda' : 'Nepravda';
  if (item.typ === 'rozbor-normal') {
    return (Array.isArray(item.chips) ? item.chips : [])
      .filter((c) => c && c.correct)
      .map((c) => c.text)
      .join(', ');
  }
  if (item.typ === 'rozbor-hard') {
    return (Array.isArray(item.fields) ? item.fields : [])
      .map((f) => (f.label ? f.label + ': ' : '') + (f.canonical || ''))
      .join(' · ');
  }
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
  if (id == null || id === '') return null;
  const key = String(id);
  const today = localDateStr();
  const st = quizStat(key);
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
  subjStore().quiz.stats[key] = st;
  saveNow();
  if (typeof paintBottomNavBadges === 'function') paintBottomNavBadges();
  return st;
}
function renderRozborReportInto(importBoxEl, workId, onAction) {
  if (!importBoxEl) return;
  clear(importBoxEl);
  if (typeof window.cjRenderRozborImportReport !== 'function') {
    importBoxEl.hidden = true;
    return;
  }
  window.cjRenderRozborImportReport(importBoxEl, workId, function (actionInfo, payload) {
    if (typeof onAction === 'function') onAction(actionInfo, workId, payload);
  });
  importBoxEl.hidden = !importBoxEl.firstChild;
}
async function handleRozborDocxUpload(file, importBoxEl, opts) {
  if (!file) return;
  if (
    typeof window.cjParseRozborDocx !== 'function' ||
    typeof window.cjCheckRozborMistakes !== 'function' ||
    typeof window.cjApplyRozborImport !== 'function'
  ) {
    toast('Modul pro kontrolu rozborů .docx (src/cetba.js) není načtený.', 'error');
    return;
  }
  try {
    const buf = await file.arrayBuffer();
    const parsed = await window.cjParseRozborDocx(buf, file.name);
    if (!parsed) {
      toast('Soubor „' + file.name + '“ se nepodařilo přečíst.', 'error');
      return;
    }
    if (!parsed.workId && opts && opts.fallbackWorkId) {
      parsed.workId = opts.fallbackWorkId;
    }
    if (!parsed.workId) {
      toast('V dokumentu „' + file.name + '“ se nepodařilo automaticky rozpoznat dílo ze seznamu 117 děl.', 'error');
      return;
    }
    const mistakes = window.cjCheckRozborMistakes(parsed, parsed.workId);
    window.cjApplyRozborImport(parsed, { useCanonicalCorrections: true });
    if (importBoxEl) {
      renderRozborReportInto(importBoxEl, parsed.workId, opts && opts.onReportAction);
    }
    if (opts && typeof opts.onApplied === 'function') {
      opts.onApplied(parsed.workId, mistakes);
    }
    const w = baseQ(parsed.workId, 'cj') || CJ_DILO_BY_ID[parsed.workId];
    const wLabel = w ? w.nazev : ('Dílo #' + parsed.workId);
    const warnCount = mistakes && Array.isArray(mistakes.warnings) ? mistakes.warnings.length : 0;
    toast('Rozbor díla „' + wLabel + '“ byl nahrán' + (warnCount ? ' (nalezeno ' + warnCount + ' upozornění ke kontrole).' : ' bez nalezených chyb.'));
  } catch (err) {
    toast('Import rozboru .docx selhal: ' + (err && err.message ? err.message : String(err)), 'error');
  }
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
  del(id) { return this.run('readwrite', (s) => s.delete(id)); },
  countBySubject(subjKey) {
    if (!this.available) return Promise.resolve(0);
    return this.open().then((db) => new Promise((resolve) => {
      let n = 0;
      let settled = false;
      const done = (val) => {
        if (!settled) {
          settled = true;
          resolve(val);
        }
      };
      try {
        const tx = db.transaction('recs', 'readonly');
        const st = tx.objectStore('recs');
        const req = st.openCursor();
        tx.oncomplete = () => done(n);
        tx.onerror = tx.onabort = () => done(0);
        req.onerror = () => done(0);
        req.onsuccess = () => {
          try {
            const cur = req.result;
            if (!cur) return;
            if (((cur.value && cur.value.subject) || 'os') === subjKey) n += 1;
            cur.continue();
          } catch (e) {
            done(0);
          }
        };
      } catch (e) {
        done(0);
      }
    })).catch(() => 0);
  }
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
   Router & navigace
   ====================================================================== */
let exam = null;
let lastDrawnId = null;
let cleanups = [];
function onLeave(fn) { cleanups.push(fn); }
function parseRoute() {
  const rawHash = (location.hash || '#/').replace(/^#\/?/, '');
  const qIdx = rawHash.indexOf('?');
  const pathOnly = qIdx !== -1 ? rawHash.slice(0, qIdx) : rawHash;
  const queryStr = qIdx !== -1 ? rawHash.slice(qIdx + 1) : '';
  const parts = pathOnly.split('/').filter(Boolean);
  let params = null;
  if (queryStr) {
    try { params = new URLSearchParams(queryStr); } catch (e) { params = null; }
  }
  return { name: parts[0] || 'prehled', arg: parts[1], sub: parts[2], query: queryStr, params: params };
}
const main = $('#app');
let routeName = '';
function setTitle(t) {
  const s = curSubj();
  document.title = t ? t + ' · Maturita ' + s.code : 'Maturita ' + s.code + ' – ' + s.name + ' – příprava a zkouška nanečisto';
}

function paintBottomNavBadges() {
  const subjKey = activeSubjectKey();
  const kvizBadge = $('#bnav-badge-kviz');
  if (kvizBadge) {
    let due = 0;
    try {
      const sum = computeQuizSummary(allEffQuizItems());
      due = sum && sum.due ? sum.due : 0;
    } catch (e) { due = 0; }
    if (due > 0) {
      kvizBadge.textContent = due > 99 ? '99+' : String(due);
      kvizBadge.hidden = false;
    } else {
      kvizBadge.textContent = '';
      kvizBadge.hidden = true;
    }
  }
  const zkBadge = $('#bnav-badge-zkouska');
  if (zkBadge) {
    const examLive = !!(exam && (exam.phase === 'prep' || exam.phase === 'speech' || exam.phase === 'practical'));
    zkBadge.hidden = !examLive;
  }
  const cetbaBadge = $('#bnav-badge-cetba');
  if (cetbaBadge) {
    if (subjKey === 'cj') {
      const cjState = store.cj || emptyCjStore();
      let filled = 0;
      if (typeof window.cjValidateSeznam === 'function') {
        const val = window.cjValidateSeznam(cjState);
        if (val && val.filled != null) filled = val.filled;
      } else {
        const arr = Array.isArray(cjState.seznam) ? cjState.seznam : [];
        filled = arr.filter((r) => r && (r.workId || (r.custom && (r.custom.autor || r.custom.nazev)))).length;
      }
      cetbaBadge.textContent = filled >= 20 ? '20✓' : (filled + '/20');
      cetbaBadge.hidden = false;
    } else {
      cetbaBadge.textContent = '';
      cetbaBadge.hidden = true;
    }
  }
}
window.paintBottomNavBadges = paintBottomNavBadges;

function paintSubjectUI() {
  const s = curSubj();
  document.documentElement.dataset.subject = s.key;
  const mark = $('#brand-mark');
  const subname = $('#brand-subname');
  const link = $('#brand-link');
  if (mark) mark.textContent = s.code;
  if (subname) subname.textContent = s.name;
  if (link) link.setAttribute('aria-label', 'Maturita ' + s.code + ' – přehled otázek');

  const navMap = {
    os: 'prikazy',
    as: 'pruvodce',
    prg: 'editor',
    cj: 'cetba'
  };
  const activeTool = navMap[s.key] || 'prikazy';
  ['prikazy', 'pruvodce', 'editor', 'cetba'].forEach((k) => {
    const hide = k !== activeTool;
    const topEl = $('#nav-' + k);
    const botEl = $('#bnav-' + k);
    if (topEl) topEl.hidden = hide;
    if (botEl) botEl.hidden = hide;
  });

  document.querySelectorAll('#subject-switch .subject-btn').forEach((btn) => {
    const active = btn.dataset.subj === s.key;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  paintBottomNavBadges();
}

async function switchSubject(nextKey) {
  if (nextKey !== 'os' && nextKey !== 'as' && nextKey !== 'prg' && nextKey !== 'cj') return;
  if (nextKey === activeSubjectKey()) return;
  if (exam && (exam.phase === 'prep' || exam.phase === 'speech' || exam.phase === 'practical')) {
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
  filterState.status = 'all';
  filterState.q = '';
  filterState.cjScope = 'all';
  filterState.cjLz = 'all';
  quizFilterState.scope = 'all';
  quizFilterState.q = '';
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
  if ((r.name === 'cetba' || r.name === 'trener') && nextKey !== 'cj') {
    location.hash = '#/';
    return;
  }
  if (r.name === 'prikazy' && nextKey !== 'os') {
    location.hash = '#/';
    return;
  }
  if (r.name === 'pruvodce' && nextKey !== 'as') {
    location.hash = '#/';
    return;
  }
  if (r.name === 'editor' && nextKey !== 'prg') {
    location.hash = '#/';
    return;
  }
  route();
}

function bindBottomNavBounce() {
  document.querySelectorAll('.bottom-nav-link').forEach((link) => {
    if (link.dataset.bounceBound) return;
    link.dataset.bounceBound = '1';
    link.addEventListener('click', () => {
      link.classList.remove('is-bouncing');
      void link.offsetWidth;
      link.classList.add('is-bouncing');
      clearTimeout(link._bounceTimer);
      link._bounceTimer = setTimeout(() => {
        link.classList.remove('is-bouncing');
      }, 320);
    });
  });
}

function renderWrongSubjectCard(targetKey, title, desc, btnId, btnLabel) {
  setTitle(title);
  main.appendChild(h('section', { class: 'panel empty', id: 'wrong-subject-card' },
    h('h1', { text: title }),
    h('p', { text: desc }),
    h('div', { class: 'exam-actions quiz-empty-actions' },
      h('button', {
        class: 'btn btn-primary',
        id: btnId,
        type: 'button',
        onclick: () => switchSubject(targetKey)
      }, btnLabel),
      h('a', { class: 'btn', id: 'btn-wrong-subject-home', href: '#/', text: 'Zpět na přehled' })
    )
  ));
}

document.querySelectorAll('#subject-switch .subject-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchSubject(btn.dataset.subj));
});
paintSubjectUI();
bindBottomNavBounce();

function route() {
  const prev = routeName;
  cleanups.forEach((f) => { try { f(); } catch (e) { /* ignore */ } });
  cleanups = [];
  const r = parseRoute();
  const argClean = r.arg ? String(r.arg).split('?')[0] : undefined;
  const isRozborRoute = r.name === 'kviz' && typeof argClean === 'string' && argClean.indexOf('rozbor-') === 0;
  if (prev === 'zkouska' && r.name !== 'zkouska') examLeave();
  if ((r.name === 'cetba' || r.name === 'trener' || isRozborRoute) && activeSubjectKey() !== 'cj') {
    store.activeSubject = 'cj';
    saveSoon();
    paintSubjectUI();
  }
  routeName = r.name;
  const activeNavKey = r.name === 'otazka' ? 'prehled' : r.name === 'trener' ? 'cetba' : r.name === 'nahravky' ? 'pokrok' : r.name;
  document.querySelectorAll('.nav-link').forEach((a) => {
    const on = a.dataset.route === activeNavKey;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  document.querySelectorAll('.bottom-nav-link').forEach((a) => {
    const on = a.dataset.route === activeNavKey;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  clear(main);
  main.className = 'main view-' + r.name;
  try {
    if (r.name === 'otazka') viewDetail(parseInt(argClean, 10));
    else if (r.name === 'zkouska') viewExam(argClean ? parseInt(argClean, 10) : null);
    else if (r.name === 'prikazy') {
      if (activeSubjectKey() !== 'os') {
        renderWrongSubjectCard(
          'os',
          'Příkazy jsou pro Operační systémy (OS)',
          'Aktuálně máš vybraný předmět ' + curSubj().name + '. Přepni na OS pro zobrazení taháku příkazů.',
          'btn-switch-to-os-prikazy',
          'Přepnout na OS a otevřít Příkazy'
        );
      } else {
        viewOsCommands();
      }
    }
    else if (r.name === 'pruvodce') {
      if (activeSubjectKey() !== 'as') {
        renderWrongSubjectCard(
          'as',
          'Průvodce je pro Aplikační software (AS)',
          'Aktuálně máš vybraný předmět ' + curSubj().name + '. Přepni na AS pro zobrazení taháku zkratek a 23 map prostředí.',
          'btn-switch-to-as-pruvodce',
          'Přepnout na AS a otevřít Průvodce'
        );
      } else {
        viewAsGuides();
      }
    }
    else if (r.name === 'editor') {
      if (activeSubjectKey() !== 'prg') {
        renderWrongSubjectCard(
          'prg',
          'Editor kódu je pro Programování (PRG)',
          'Aktuálně máš vybraný předmět ' + curSubj().name + '. Přepni na PRG pro otevření živého editoru kódu.',
          'btn-switch-to-prg-editor',
          'Přepnout na PRG a otevřít Editor'
        );
      } else {
        viewEditor(argClean ? parseInt(argClean, 10) : null);
      }
    }
    else if (r.name === 'cetba') {
      if (typeof window.viewCetba === 'function') {
        window.viewCetba(main);
      } else if (document.readyState === 'loading') {
        setTitle('Četba');
        main.appendChild(h('section', { class: 'panel empty' }, h('h1', { text: 'Načítání formuláře četby…' })));
      } else {
        setTitle('Četba');
        main.appendChild(h('section', { class: 'panel empty' },
          h('h1', { text: 'Modul Četba není načten' }),
          h('p', { text: 'Zkontroluj soubor src/cetba.js a přestav aplikaci pomocí python3 build.py.' }),
          h('a', { class: 'btn btn-primary', href: '#/', text: 'Zpět na přehled' })
        ));
      }
    }
    else if (r.name === 'trener') {
      const tid = argClean ? parseInt(argClean, 10) : null;
      if (typeof window.viewTrener === 'function') {
        window.viewTrener(main, isFinite(tid) && tid > 0 ? tid : null);
      } else if (document.readyState === 'loading') {
        setTitle('Trenér rozboru výňatku');
        main.appendChild(h('section', { class: 'panel empty' }, h('h1', { text: 'Načítání trenéra výňatků…' })));
      } else {
        setTitle('Trenér rozboru výňatku');
        main.appendChild(h('section', { class: 'panel empty' },
          h('h1', { text: 'Modul Trenér výňatků není načten' }),
          h('p', { text: 'Zkontroluj soubor src/cetba.js a přestav aplikaci pomocí python3 build.py.' }),
          h('a', { class: 'btn btn-primary', href: '#/', text: 'Zpět na přehled' })
        ));
      }
    }
    else if (r.name === 'kviz') {
      const diffParam = r.params ? String(r.params.get('diff') || '').trim().toLowerCase() : '';
      if (diffParam === 'easy' || diffParam === 'normal' || diffParam === 'hard') {
        if (!store.cj) store.cj = emptyCjStore();
        if (store.cj.quizDifficulty !== diffParam) {
          store.cj.quizDifficulty = diffParam;
          saveNow();
        }
      }
      if (!argClean) viewQuizLobby();
      else if (
        argClean === 'mix' ||
        argClean === 'chyby' ||
        argClean === 'seznam' ||
        argClean === 'teorie' ||
        argClean.indexOf('rozbor-') === 0
      ) viewQuizPlay(argClean);
      else if (r.sub === 'sprava') viewQuizManage(parseInt(argClean, 10));
      else viewQuizPlay(parseInt(argClean, 10));
    }
    else if (r.name === 'pokrok') viewProgress();
    else if (r.name === 'nahravky') viewRecordings();
    else viewOverview();
  } catch (err) {
    console.error(err);
    main.appendChild(h('section', { class: 'empty' }, h('h1', { text: 'Něco se pokazilo' }), h('p', { text: String(err && err.message || err) })));
  }
  paintBottomNavBadges();
  fitAll(main);
  requestAnimationFrame(() => fitAll(main));
  if (prev !== r.name || r.name === 'otazka' || r.name === 'kviz' || r.name === 'editor' || r.name === 'prikazy' || r.name === 'pruvodce' || r.name === 'cetba' || r.name === 'trener') window.scrollTo(0, 0);
  const t = $('h1', main);
  if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
}
window.addEventListener('hashchange', route);

/* ======================================================================
   Přehled otázek aktivního předmětu
   ====================================================================== */
const filterState = { group: 'all', status: 'all', q: '', cjScope: 'all', cjLz: 'all', drawerOpen: false };
const quizFilterState = { scope: 'all', q: '' };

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
  const isLit = !!s.isLiterature;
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

  const worksList = isLit ? questions.filter((q) => q.dilo || q.id <= 117) : [];
  const theoryList = isLit ? questions.filter((q) => q.skupina === 'Teorie' || q.id >= 201) : [];

  const eyebrowText = s.isPractical
    ? 'Přehled ' + total + (total === 1 ? ' otázky' : ' otázek') + ' · Praktická příprava · volitelný čas u PC (výchozí ' + (s.defaultExamMin || 240) + ' min)'
    : isLit
      ? 'Přehled ' + worksList.length + ' literárních děl a ' + theoryList.length + ' okruhů teorie · 20 min příprava + 15 min ústní zkouška'
      : 'Přehled ' + total + (total === 1 ? ' otázky' : ' otázek') + ' · 15 min příprava + 15 min projev';

  const header = h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: eyebrowText }),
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

  let cjBanner = null;
  const myWorkIds = isLit ? getCjMyWorkIdSet() : new Set();
  if (isLit) {
    const cjState = store.cj || emptyCjStore();
    const val = typeof window.cjValidateSeznam === 'function' ? window.cjValidateSeznam(cjState) : null;
    const seznamArr = Array.isArray(cjState.seznam) ? cjState.seznam : [];
    const filledCnt = val && val.filled != null
      ? val.filled
      : seznamArr.filter((r) => r && (r.workId || (r.custom && (r.custom.autor || r.custom.nazev)))).length;
    const isOk = !!(val && val.ok);
    const valText = val
      ? (isOk
        ? (val.mode === 'new' ? 'Nová pravidla' : 'Stávající pravidla')
        : (val.errors && val.errors.length ? val.errors[0] + (val.errors.length > 1 ? ' (+' + (val.errors.length - 1) + ' další)' : '') : 'Doplň chybějící požadavky seznamu.'))
      : (filledCnt === 20 ? 'Připraveno ke kontrole.' : 'Vyber díla ve formuláři Četba.');

    cjBanner = h('div', { class: 'cj-overview-banner', id: 'cj-overview-banner', role: 'region', 'aria-label': 'Stav seznamu četby' },
      h('div', { class: 'cj-banner-copy' },
        h('div', { class: 'cj-banner-title-row' },
          h('h2', { id: 'cj-overview-list-title', text: 'Můj seznam: ' + filledCnt + '/20 děl' }),
          h('span', {
            class: 'tag ' + (isOk ? 'tag-status-umim' : 'tag-edited'),
            id: 'cj-overview-val-badge',
            text: isOk ? 'Splňuje pravidla ✓' : 'Nesplňuje pravidla'
          }),
          cjState.odevzdano ? h('span', { class: 'tag tag-group', text: 'Odevzdáno řediteli' }) : null
        ),
        h('p', { class: 'muted-hint', id: 'cj-overview-val-hint', text: valText })
      ),
      h('div', { class: 'cj-banner-actions' },
        h('a', { class: 'btn btn-primary btn-sm', id: 'btn-cj-goto-cetba', href: '#/cetba' }, 'Formulář četby ', uiSvg('arrow-right')),
        h('a', { class: 'btn btn-sm', id: 'btn-cj-goto-trener', href: '#/trener' }, 'Trenér výňatku ', uiSvg('arrow-right'))
      )
    );
  }

  const summary = h('section', { class: 'panel overview-strip overview-summary', 'aria-label': 'Souhrn přípravy' },
    h('div', { class: 'overview-strip-top' },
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
      )
    ),
    h('div', { class: 'meter', role: 'img', 'aria-label': 'Pokrok: ' + counts.umim + ' umím, ' + counts.nacvicuji + ' nacvičuji, ' + counts.nenacviceno + ' nenacvičeno' },
      h('span', { class: 'meter-seg meter-umim', style: 'width:' + pctUmim + '%' }),
      h('span', { class: 'meter-seg meter-nacvicuji', style: 'width:' + pctNac + '%' })
    ),
    cjBanner
  );

  const heatmapCountsEl = h('span', { class: 'tag heatmap-counts', id: 'overview-heatmap-counts' });
  const heatmapGrid = h('div', { class: 'heatmap-grid', id: 'overview-heatmap-grid' });
  const cjSeznam = isLit && store.cj && Array.isArray(store.cj.seznam) && store.cj.seznam.length === 20
    ? store.cj.seznam
    : (isLit ? emptyCjSeznam() : []);

  function paintHeatmapCounts(c) {
    if (isLit) {
      let umimSlots = 0;
      cjSeznam.forEach((row) => {
        if (row && row.workId && statusOf(Number(row.workId)) === 'umim') umimSlots += 1;
      });
      heatmapCountsEl.textContent = umimSlots + ' / 20 v seznamu';
      heatmapCountsEl.className = 'tag ' + (umimSlots === 20 ? 'tag-status-umim' : 'heatmap-counts');
    } else {
      heatmapCountsEl.textContent = c.umim + ' / ' + total + ' umím';
      heatmapCountsEl.className = 'tag ' + (total > 0 && c.umim === total ? 'tag-status-umim' : 'heatmap-counts');
    }
  }

  if (isLit) {
    for (let i = 0; i < 20; i++) {
      const row = cjSeznam[i];
      const slotNum = i + 1;
      if (row && row.workId) {
        const wId = Number(row.workId);
        const w = baseQ(wId);
        const st = statusOf(wId);
        const sym = st === 'umim' ? '✓' : st === 'nacvicuji' ? '~' : '–';
        heatmapGrid.appendChild(h('a', {
          class: 'heat-cell is-' + st,
          id: 'heat-slot-' + slotNum,
          href: '#/otazka/' + wId,
          'data-qid': String(wId),
          'data-slot': pad2(slotNum),
          title: 'Pozice ' + pad2(slotNum) + ' · Dílo č. ' + wId + (w ? ': ' + w.nazev : '') + ' (' + statusLabel(st) + ')',
          'aria-label': 'Pozice ' + slotNum + ', dílo ' + wId + (w ? ' ' + w.nazev : '') + ' – ' + statusLabel(st)
        },
          h('span', { class: 'heat-num', text: pad2(slotNum) + '/' + wId }),
          h('span', { class: 'heat-mark', 'aria-hidden': 'true', text: sym })
        ));
      } else if (row && row.custom && (row.custom.autor || row.custom.nazev)) {
        const customLbl = [row.custom.autor, row.custom.nazev].filter(Boolean).join(': ');
        heatmapGrid.appendChild(h('a', {
          class: 'heat-cell is-nenacviceno',
          id: 'heat-slot-' + slotNum,
          href: '#/cetba',
          title: 'Pozice ' + pad2(slotNum) + ' · Vlastní dílo: ' + customLbl,
          'aria-label': 'Pozice ' + slotNum + ', vlastní dílo ' + customLbl + ' – upravit v Četbě'
        },
          h('span', { class: 'heat-num', text: pad2(slotNum) }),
          h('span', { class: 'heat-mark', 'aria-hidden': 'true', text: '–' })
        ));
      } else {
        heatmapGrid.appendChild(h('a', {
          class: 'heat-cell is-empty',
          id: 'heat-slot-' + slotNum,
          href: '#/cetba',
          title: 'Pozice ' + pad2(slotNum) + ' · Volný slot v seznamu četby (vybrat dílo)',
          'aria-label': 'Pozice ' + slotNum + ' v seznamu četby je volná – vybrat dílo'
        },
          h('span', { class: 'heat-num', text: pad2(slotNum) }),
          h('span', { class: 'heat-mark', 'aria-hidden': 'true', text: '+' })
        ));
      }
    }
  } else {
    questions.forEach((q) => {
      const st = statusOf(q.id);
      const sym = st === 'umim' ? '✓' : st === 'nacvicuji' ? '~' : '–';
      heatmapGrid.appendChild(h('a', {
        class: 'heat-cell is-' + st,
        id: 'heat-cell-' + q.id,
        href: '#/otazka/' + q.id,
        'data-qid': String(q.id),
        title: pad2(q.id) + '. ' + q.nazev + ' (' + statusLabel(st) + ')',
        'aria-label': 'Otázka ' + q.id + ': ' + q.nazev + ' – ' + statusLabel(st)
      },
        h('span', { class: 'heat-num', text: pad2(q.id) }),
        h('span', { class: 'heat-mark', 'aria-hidden': 'true', text: sym })
      ));
    });
  }
  paintHeatmapCounts(counts);

  const heatmapLegend = h('div', { class: 'heatmap-legend', 'aria-label': 'Legenda mapy zvládnutí' },
    h('span', { class: 'heatmap-leg-item is-umim' }, h('span', { class: 'heatmap-leg-mark', 'aria-hidden': 'true', text: '✓' }), h('span', { text: 'Umím' })),
    h('span', { class: 'heatmap-leg-item is-nacvicuji' }, h('span', { class: 'heatmap-leg-mark', 'aria-hidden': 'true', text: '~' }), h('span', { text: 'Nacvičuji' })),
    h('span', { class: 'heatmap-leg-item is-nenacviceno' }, h('span', { class: 'heatmap-leg-mark', 'aria-hidden': 'true', text: '–' }), h('span', { text: 'Nenacvičeno' })),
    isLit ? h('span', { class: 'heatmap-leg-item is-empty' }, h('span', { class: 'heatmap-leg-mark', 'aria-hidden': 'true', text: '+' }), h('span', { text: 'Volný slot' })) : null
  );

  const heatmapPanel = h('section', { class: 'panel overview-heatmap', id: 'overview-heatmap', 'aria-labelledby': 'overview-heatmap-heading' },
    h('div', { class: 'panel-head heatmap-head' },
      h('h2', { id: 'overview-heatmap-heading', text: 'Mapa zvládnutí' }),
      heatmapCountsEl
    ),
    heatmapLegend,
    heatmapGrid
  );

  const searchInput = h('input', {
    class: 'input search-input', id: 'filter-search', type: 'search',
    placeholder: isLit ? 'Hledat autora, název díla, téma nebo pojem…' : 'Hledat v názvu nebo bodech osnovy…',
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
      onclick: () => {
        filterState.group = g;
        if (isLit) {
          if (g === 'Teorie') {
            filterState.cjLz = 'all';
            if (filterState.cjScope === 'works' || filterState.cjScope === 'my20') filterState.cjScope = 'all';
          } else if (filterState.cjScope === 'theory') {
            filterState.cjScope = 'all';
          }
        }
        updateFilterUI();
        renderList();
      }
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

  let cjScopeRow = null;
  let cjLzRow = null;
  if (isLit) {
    const scopeDefs = [
      { key: 'all', label: 'Vše (' + total + ')' },
      { key: 'works', label: 'Všechna díla (' + worksList.length + ')' },
      { key: 'my20', label: 'Můj seznam (' + myWorkIds.size + '/20)' },
      { key: 'theory', label: 'Teorie (' + theoryList.length + ')' }
    ];
    cjScopeRow = h('div', { class: 'chip-row quick-chips', id: 'cj-filter-scope-row', role: 'group', 'aria-label': 'Rozsah seznamu ČJ' },
      scopeDefs.map((sd) => h('button', {
        class: 'chip' + (filterState.cjScope === sd.key ? ' active' : ''),
        id: 'filter-cj-scope-' + sd.key,
        type: 'button',
        'data-cj-scope': sd.key,
        onclick: () => {
          filterState.cjScope = sd.key;
          if (sd.key === 'theory') {
            filterState.cjLz = 'all';
            if (filterState.group !== 'all' && filterState.group !== 'Teorie') filterState.group = 'all';
          } else if ((sd.key === 'works' || sd.key === 'my20') && filterState.group === 'Teorie') {
            filterState.group = 'all';
          }
          updateFilterUI();
          renderList();
        }
      }, sd.label))
    );

    const lzDefs = [
      { key: 'all', label: 'Všechny žánry' },
      { key: 'PO', label: 'PO · Poezie' },
      { key: 'PR', label: 'PR · Próza' },
      { key: 'DR', label: 'DR · Drama' }
    ];
    cjLzRow = h('div', { class: 'chip-row', id: 'cj-filter-lz-row', role: 'group', 'aria-label': 'Literární druh a žánr' },
      lzDefs.map((ld) => h('button', {
        class: 'chip' + (filterState.cjLz === ld.key ? ' active' : ''),
        id: 'filter-cj-lz-' + ld.key,
        type: 'button',
        'data-cj-lz': ld.key,
        onclick: () => {
          filterState.cjLz = ld.key;
          if (ld.key !== 'all') {
            if (filterState.cjScope === 'theory') filterState.cjScope = 'works';
            if (filterState.group === 'Teorie') filterState.group = 'all';
          }
          updateFilterUI();
          renderList();
        }
      }, ld.label))
    );
  }

  const grpRow = h('div', { class: 'chip-row' + (isLit ? '' : ' quick-chips'), role: 'group', 'aria-label': 'Skupina' }, grpBtns);
  const statusRow = h('div', { class: 'chip-row', role: 'group', 'aria-label': 'Stav přípravy' }, stBtns);
  const quickChipsRow = isLit ? cjScopeRow : grpRow;

  const filterDrawer = h('div', { class: 'filter-drawer', id: 'filter-drawer', hidden: !filterState.drawerOpen },
    isLit ? h('div', { class: 'filter-drawer-group' },
      h('span', { class: 'filter-drawer-label', text: 'Okruh / období' }),
      grpRow
    ) : null,
    isLit ? h('div', { class: 'filter-drawer-group' },
      h('span', { class: 'filter-drawer-label', text: 'Literární druh / žánr' }),
      cjLzRow
    ) : null,
    h('div', { class: 'filter-drawer-group' },
      h('span', { class: 'filter-drawer-label', text: 'Stav přípravy' }),
      statusRow
    )
  );

  const filterBadge = h('span', { class: 'filter-badge', id: 'filter-active-badge', hidden: true });
  const toggleFiltersBtn = h('button', {
    class: 'btn btn-sm filter-toggle-btn' + (filterState.drawerOpen ? ' is-open' : ''),
    id: 'btn-toggle-filters',
    type: 'button',
    'aria-expanded': filterState.drawerOpen ? 'true' : 'false',
    'aria-controls': 'filter-drawer',
    onclick: () => {
      filterState.drawerOpen = !filterState.drawerOpen;
      filterDrawer.hidden = !filterState.drawerOpen;
      updateFilterUI();
    }
  }, h('span', { text: 'Filtry' }), filterBadge);

  const filterCount = h('p', { class: 'filter-count', id: 'filter-count' });

  const filters = h('section', { class: 'filters', 'aria-label': 'Filtrování otázek' },
    h('div', { class: 'filter-top' }, searchInput, toggleFiltersBtn, filterCount),
    quickChipsRow,
    filterDrawer
  );

  const list = h('ol', { class: 'q-list', id: 'question-list' });

  function getDrawerActiveCount() {
    let n = 0;
    if (filterState.status !== 'all') n += 1;
    if (isLit) {
      if (filterState.group !== 'all') n += 1;
      if (filterState.cjLz !== 'all') n += 1;
    }
    return n;
  }

  function updateFilterUI() {
    filters.querySelectorAll('[id^="filter-group-"]').forEach((b) => {
      const g = b.dataset.group || 'all';
      b.classList.toggle('active', filterState.group === g);
    });
    filters.querySelectorAll('[id^="filter-status-"]').forEach((b) => {
      const stKey = b.dataset.status || 'all';
      b.classList.toggle('active', filterState.status === stKey);
    });
    filters.querySelectorAll('[data-cj-scope]').forEach((b) => {
      b.classList.toggle('active', filterState.cjScope === b.dataset.cjScope);
    });
    filters.querySelectorAll('[data-cj-lz]').forEach((b) => {
      b.classList.toggle('active', filterState.cjLz === b.dataset.cjLz);
    });
    const activeN = getDrawerActiveCount();
    filterBadge.textContent = String(activeN);
    filterBadge.hidden = activeN === 0;
    toggleFiltersBtn.classList.toggle('has-active', activeN > 0);
    toggleFiltersBtn.classList.toggle('is-open', !!filterState.drawerOpen);
    toggleFiltersBtn.setAttribute('aria-expanded', filterState.drawerOpen ? 'true' : 'false');
    toggleFiltersBtn.setAttribute('aria-label', activeN > 0 ? 'Další filtry (' + activeN + ' aktivní)' : 'Další filtry');
  }
  updateFilterUI();

  function refreshSummary() {
    const c = summaryCounts();
    $('#sum-umim').textContent = String(c.umim);
    $('#sum-nacvicuji').textContent = String(c.nacvicuji);
    $('#sum-nenacviceno').textContent = String(c.nenacviceno);
    const meter = $('.meter', summary);
    meter.children[0].style.width = (total ? (c.umim / total) * 100 : 0) + '%';
    meter.children[1].style.width = (total ? (c.nacvicuji / total) * 100 : 0) + '%';
    heatmapGrid.querySelectorAll('[data-qid]').forEach((tile) => {
      const qid = Number(tile.dataset.qid);
      const st = statusOf(qid);
      const sym = st === 'umim' ? '✓' : st === 'nacvicuji' ? '~' : '–';
      tile.className = 'heat-cell is-' + st;
      const markEl = $('.heat-mark', tile);
      if (markEl) markEl.textContent = sym;
      const qb = baseQ(qid);
      if (qb) {
        tile.title = (tile.dataset.slot ? 'Pozice ' + tile.dataset.slot + ' · Dílo č. ' + qid + ': ' : pad2(qid) + '. ') + qb.nazev + ' (' + statusLabel(st) + ')';
        tile.setAttribute('aria-label', (tile.dataset.slot ? 'Pozice ' + Number(tile.dataset.slot) + ', dílo ' + qid + ' ' : 'Otázka ' + qid + ': ') + qb.nazev + ' – ' + statusLabel(st));
      }
    });
    paintHeatmapCounts(c);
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
      if (isLit) {
        if (filterState.cjScope === 'works' && !(q.dilo || q.id <= 117)) return false;
        if (filterState.cjScope === 'my20' && !myWorkIds.has(q.id)) return false;
        if (filterState.cjScope === 'theory' && q.skupina !== 'Teorie' && q.id < 201) return false;
        if (filterState.cjLz !== 'all' && (!q.dilo || q.dilo.lz !== filterState.cjLz)) return false;
      }
      if (filterState.group !== 'all' && q.skupina !== filterState.group) return false;
      if (filterState.status !== 'all' && statusOf(q.id) !== filterState.status) return false;
      if (qLower) {
        const eq = eff(q.id, true);
        const diloParts = eq.dilo ? [eq.dilo.autor, eq.dilo.nazev, eq.dilo.preklad, eq.dilo.rv, eq.dilo.lz, eq.dilo.k] : [];
        const hayRaw = [eq.id, eq.nazev, eq.skupina, eq.poznamky]
          .concat(diloParts)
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
        h('h2', { text: isLit && filterState.cjScope === 'my20' && myWorkIds.size === 0 ? 'Tvůj seznam četby je zatím prázdný' : 'Žádná otázka neodpovídá filtru' }),
        h('div', { class: 'exam-actions quiz-empty-actions' },
          isLit && filterState.cjScope === 'my20' && myWorkIds.size === 0
            ? h('a', { class: 'btn btn-primary', href: '#/cetba', text: 'Vybrat 20 děl v záložce Četba' })
            : null,
          h('button', {
            class: 'btn', id: 'btn-reset-filters', type: 'button',
            onclick: () => {
              filterState.group = 'all';
              filterState.status = 'all';
              filterState.q = '';
              filterState.cjScope = 'all';
              filterState.cjLz = 'all';
              searchInput.value = '';
              updateFilterUI();
              renderList();
            }
          }, 'Zrušit filtry')
        )
      ));
      return;
    }

    filtered.forEach((base) => {
      const q = eff(base.id, true);
      const st = statusOf(q.id);
      const stats = qStats(q.id);
      const mins = totalMin(q.bloky);
      const edited = isEdited(q.id);
      const inMyList = isLit && myWorkIds.has(q.id);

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
      if (q.dilo && q.dilo.rv) metaParts.unshift('vyd. ' + q.dilo.rv);
      if (stats.lastRating) metaParts.push('naposledy ' + stats.lastRating + '/5');

      const tagsEl = q.dilo
        ? h('span', { class: 'q-tags' },
            h('span', { class: 'tag tag-group', title: q.skupina, text: q.dilo.k || q.skupina }),
            q.dilo.lz ? h('span', { class: 'tag tag-cj-lz', title: cjLzLabel(q.dilo.lz), text: q.dilo.lz }) : null,
            inMyList ? h('span', { class: 'tag tag-cj-my', text: '★ Můj seznam' }) : null,
            edited ? h('span', { class: 'tag tag-edited', text: 'Upraveno' }) : null
          )
        : h('span', { class: 'q-tags' },
            h('span', { class: 'tag tag-group', text: q.skupina }),
            edited ? h('span', { class: 'tag tag-edited', text: 'Upraveno' }) : null
          );

      list.appendChild(h('li', { class: 'q-item', id: 'q-item-' + q.id },
        h('a', { class: 'q-main', id: 'q-link-' + q.id, href: '#/otazka/' + q.id },
          h('span', { class: 'q-num', text: pad2(q.id) }),
          h('span', { class: 'q-body' },
            tagsEl,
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
  main.appendChild(heatmapPanel);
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
  wrap.innerHTML = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  return wrap;
}

const UI_ICON_SVG = {
  'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'close': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  'flip': '<path d="M3 12a9 9 0 0 1 15.364-6.364L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.364 6.364L3 16"/><path d="M3 21v-5h5"/>',
  'lock': '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'lightbulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  'chart': '<rect x="4" y="12" width="4" height="8" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="16" y="4" width="4" height="16" rx="1"/>',
  'mic': '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/><path d="M8.5 21h7"/>'
};

function uiSvg(name, extraCls) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'btn-ico' + (extraCls ? ' ' + extraCls : ''));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.85');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = UI_ICON_SVG[name] || UI_ICON_SVG['arrow-right'];
  return svg;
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
   Inline vizuální obrázky v textu bloků (AS + PRG) a ukázky kódu (PRG)
   ====================================================================== */
function findPinInGuide(guide, targetPin) {
  const tabs = Array.isArray(guide && guide.tabs) ? guide.tabs : [];
  for (let ti = 0; ti < tabs.length; ti++) {
    const t = tabs[ti];
    const groups = Array.isArray(t && t.groups) ? t.groups : [];
    for (let gi = 0; gi < groups.length; gi++) {
      const g = groups[gi];
      const items = Array.isArray(g && g.items) ? g.items : [];
      for (let ii = 0; ii < items.length; ii++) {
        if (items[ii] && items[ii].pin === targetPin) {
          return { kind: 'tab', tab: t, group: g, items: items, itemIdx: ii, item: items[ii] };
        }
      }
    }
  }
  if (guide && guide.bar && guide.bar.pin === targetPin) {
    return { kind: 'bar', bar: guide.bar };
  }
  const ws = guide && guide.workspace;
  if (ws && typeof ws === 'object') {
    const sides = ['left', 'center', 'right'];
    for (let si = 0; si < sides.length; si++) {
      const pane = ws[sides[si]];
      const items = Array.isArray(pane && pane.items) ? pane.items : [];
      for (let ii = 0; ii < items.length; ii++) {
        if (items[ii] && items[ii].pin === targetPin) {
          return { kind: 'workspace', side: sides[si], pane: pane, item: items[ii] };
        }
      }
    }
  }
  return null;
}

function renderBlockInlineVisual(guide, blockIdx, qid, idPrefix) {
  if (!guide || !Array.isArray(guide.callouts) || !guide.callouts.length) return null;
  const callouts = guide.callouts.slice().sort((a, b) => Number(a.pin) - Number(b.pin));
  const callout = callouts[blockIdx % callouts.length];
  if (!callout) return null;
  const pin = callout.pin;
  const loc = findPinInGuide(guide, pin);
  const activeTab = (Array.isArray(guide.tabs) ? guide.tabs : []).find((t) => t && t.active) || (guide.tabs && guide.tabs[0]) || null;

  const crumbParts = [];
  if (loc && loc.kind === 'tab') {
    if (loc.tab && loc.tab.name) crumbParts.push(loc.tab.name);
    if (loc.group && loc.group.name) crumbParts.push(loc.group.name);
  } else if (loc && loc.kind === 'workspace') {
    if (loc.pane && loc.pane.title) crumbParts.push(loc.pane.title);
  } else if (loc && loc.kind === 'bar') {
    if (loc.bar && loc.bar.label) crumbParts.push(loc.bar.label);
  } else if (activeTab && activeTab.name) {
    crumbParts.push(activeTab.name);
  }

  const bodyNodes = [];
  if (loc && loc.kind === 'tab') {
    const allItems = loc.items || [];
    let start = Math.max(0, loc.itemIdx - 1);
    let slice = allItems.slice(start, start + 4);
    if (slice.length < 4 && start > 0) {
      start = Math.max(0, allItems.length - 4);
      slice = allItems.slice(start, start + 4);
    }
    bodyNodes.push(h('div', { class: 'inline-fig-tools' }, slice.map((it) => {
      const match = it.pin === pin;
      return h('span', { class: 'inline-fig-tool' + (match ? ' is-highlighted' : '') },
        svgIcon(it.icon),
        h('span', { class: 'inline-fig-tool-lbl', text: it.label || '' }),
        match ? h('span', { class: 'ui-pin', text: String(pin) }) : null
      );
    })));
    if (guide.bar && (guide.bar.label || guide.bar.text)) {
      bodyNodes.push(h('div', { class: 'inline-fig-bar' },
        guide.bar.label ? h('span', { class: 'inline-fig-bar-lbl', text: guide.bar.label }) : null,
        h('span', { class: 'inline-fig-bar-txt', text: guide.bar.text || '' })
      ));
    }
  } else if (loc && loc.kind === 'bar') {
    bodyNodes.push(h('div', { class: 'inline-fig-bar is-highlighted' },
      loc.bar.label ? h('span', { class: 'inline-fig-bar-lbl', text: loc.bar.label }) : null,
      h('span', { class: 'inline-fig-bar-txt', text: loc.bar.text || '' }),
      h('span', { class: 'ui-pin', text: String(pin) })
    ));
  } else if (loc && loc.kind === 'workspace') {
    const paneItems = (loc.pane.items || []).slice(0, 4);
    bodyNodes.push(h('div', { class: 'inline-fig-ws' },
      loc.pane.title ? h('div', { class: 'inline-fig-ws-title', text: loc.pane.title }) : null,
      h('div', { class: 'inline-fig-ws-items' }, paneItems.map((it) => {
        const match = it.pin === pin;
        return h('div', { class: 'inline-fig-ws-item' + (match ? ' is-highlighted' : '') },
          h('span', { text: it.label || '' }),
          match ? h('span', { class: 'ui-pin', text: String(pin) }) : null
        );
      }))
    ));
  } else if (guide.workspace && guide.workspace.center) {
    const cPane = guide.workspace.center;
    bodyNodes.push(h('div', { class: 'inline-fig-ws' },
      cPane.title ? h('div', { class: 'inline-fig-ws-title', text: cPane.title }) : null,
      h('div', { class: 'inline-fig-ws-items' }, (cPane.items || []).slice(0, 2).map((it) =>
        h('div', { class: 'inline-fig-ws-item' }, h('span', { text: it.label || '' }))
      ))
    ));
  }

  const figId = (idPrefix || 'inline-fig') + '-' + qid + '-' + blockIdx;
  return h('figure', { class: 'inline-block-figure', id: figId },
    h('div', { class: 'inline-fig-frame' },
      h('div', { class: 'inline-fig-win' },
        h('span', { class: 'inline-fig-win-l' },
          h('span', { class: 'ui-win-dots', 'aria-hidden': 'true' }, h('span'), h('span'), h('span')),
          h('span', { class: 'inline-fig-prog', text: guide.program || guide.windowTitle || 'Ukázka' })
        ),
        crumbParts.length ? h('span', { class: 'inline-fig-crumb', text: crumbParts.join(' › ') }) : null
      ),
      h('div', { class: 'inline-fig-body' }, bodyNodes)
    ),
    h('figcaption', { class: 'inline-fig-cap' },
      h('span', { class: 'ui-pin', text: String(pin) }),
      h('span', { class: 'inline-fig-cap-body' },
        h('span', { class: 'inline-fig-cap-top' },
          h('code', { class: 'inline-code inline-fig-path', text: callout.path || '' }),
          callout.shortcut ? h('kbd', { class: 'ui-kbd', text: callout.shortcut }) : null
        ),
        callout.desc ? h('span', { class: 'inline-fig-desc', text: callout.desc }) : null
      )
    )
  );
}

function renderBlockCodeCards(q, blockIdx) {
  const list = Array.isArray(q && q.ukazky) ? q.ukazky.filter((u) => Number(u.blok) === blockIdx && u.kod) : [];
  if (!list.length) return [];
  return list.map((u) => h('div', { class: 'inline-code-card' },
    h('div', { class: 'inline-code-head' },
      h('div', { class: 'inline-code-meta' },
        u.jazyk ? h('span', { class: 'inline-code-lang', text: String(u.jazyk).toUpperCase() }) : null,
        u.titulek ? h('span', { class: 'inline-code-title', text: u.titulek }) : null
      ),
      h('button', {
        class: 'btn btn-quiet btn-xs inline-code-copy',
        type: 'button',
        onclick: (ev) => copyTextToClipboard(u.kod, ev.currentTarget)
      }, 'Kopírovat kód')
    ),
    h('pre', { class: 'inline-code-pre' },
      h('code', { text: u.kod })
    )
  ));
}

/* ======================================================================
   Klientský interpret jazyka C (runCProgram)
   ====================================================================== */
function runCProgram(code, stdinText, opts) {
  const src = String(code == null ? '' : code);
  const interactive = !!(opts && opts.interactive === true);
  const inputQueue = interactive && Array.isArray(opts.inputQueue) ? opts.inputQueue : null;
  let queueIdx = 0;
  const segments = [];
  let flushedOutLen = 0;
  let stdin = interactive ? '' : String(stdinText == null ? '' : stdinText).replace(/\r\n?/g, '\n');
  if (!interactive && stdin.length > 0 && !stdin.endsWith('\n')) stdin += '\n';

  const macros = {};
  const C_TYPES = new Set(['void', 'int', 'float', 'double', 'char', 'long', 'short', 'unsigned', 'signed', 'bool', '_Bool']);
  const C_QUALS = new Set(['const', 'static', 'volatile', 'register', 'extern', 'inline']);

  function unescapeChar(ch) {
    if (ch === 'n') return '\n';
    if (ch === 't') return '\t';
    if (ch === 'r') return '\r';
    if (ch === '0') return '\0';
    if (ch === '\\') return '\\';
    if (ch === '\'') return '\'';
    if (ch === '"') return '"';
    if (ch === 'a') return '\x07';
    if (ch === 'b') return '\b';
    return ch;
  }

  function tokenizeRaw(input, expandMacros, fixedLine, includedSet) {
    const out = [];
    let i = 0;
    let curLine = fixedLine || 1;
    const n = input.length;
    const seenInc = includedSet || new Set();
    while (i < n) {
      const ch = input[i];
      if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
        if (ch === '\n' && !fixedLine) curLine++;
        i++;
        continue;
      }
      if (ch === '/' && input[i + 1] === '/') {
        while (i < n && input[i] !== '\n') i++;
        continue;
      }
      if (ch === '/' && input[i + 1] === '*') {
        i += 2;
        while (i < n && !(input[i] === '*' && input[i + 1] === '/')) {
          if (input[i] === '\n' && !fixedLine) curLine++;
          i++;
        }
        if (i + 1 < n) i += 2; else i = n;
        continue;
      }
      if (ch === '#') {
        const dirLine = curLine;
        let line = '';
        i++;
        while (i < n && input[i] !== '\n') {
          if (input[i] === '\\' && input[i + 1] === '\n') {
            i += 2;
            if (!fixedLine) curLine++;
            line += ' ';
            continue;
          }
          line += input[i++];
        }
        const dm = /^\s*define\s+([A-Za-z_]\w*)(?:\s+(.*))?$/.exec(line);
        if (dm) {
          const name = dm[1];
          const body = (dm[2] || '').replace(/\/\/.*$/, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
          macros[name] = body || '1';
        } else if (opts && opts.files) {
          const inc = /^\s*include\s+"([^"]+)"/.exec(line);
          if (inc && opts.files[inc[1]] != null && !seenInc.has(inc[1])) {
            seenInc.add(inc[1]);
            const sub = tokenizeRaw(String(opts.files[inc[1]]), true, dirLine, seenInc);
            if (sub && sub.error) return sub;
            sub.forEach((tk) => out.push(tk));
          }
        }
        continue;
      }
      if (ch === '"') {
        const tokLine = curLine;
        i++;
        let val = '';
        while (i < n && input[i] !== '"') {
          if (input[i] === '\n' && !fixedLine) curLine++;
          if (input[i] === '\\' && i + 1 < n) {
            i++;
            if (input[i] === '\n' && !fixedLine) curLine++;
            val += unescapeChar(input[i++]);
          } else {
            val += input[i++];
          }
        }
        if (input[i] === '"') i++;
        if (out.length && out[out.length - 1].type === 'str') {
          out[out.length - 1].value += val;
        } else {
          out.push({ type: 'str', value: val, line: tokLine });
        }
        continue;
      }
      if (ch === '\'') {
        const tokLine = curLine;
        i++;
        let val = 0;
        if (input[i] === '\\' && i + 1 < n) {
          i++;
          if (input[i] === '\n' && !fixedLine) curLine++;
          val = unescapeChar(input[i++]).charCodeAt(0);
        } else if (i < n) {
          if (input[i] === '\n' && !fixedLine) curLine++;
          val = input[i++].charCodeAt(0);
        }
        if (input[i] === '\'') i++;
        out.push({ type: 'num', value: val, isFloat: false, isChar: true, line: tokLine });
        continue;
      }
      if ((ch >= '0' && ch <= '9') || (ch === '.' && input[i + 1] >= '0' && input[i + 1] <= '9')) {
        const tokLine = curLine;
        const rest = input.slice(i);
        const hm = /^0[xX][0-9a-fA-F]+[uUlL]*/.exec(rest);
        if (hm) {
          i += hm[0].length;
          out.push({ type: 'num', value: parseInt(hm[0], 16), isFloat: false, line: tokLine });
          continue;
        }
        const fm = /^(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?[fFlLuU]*/.exec(rest);
        if (fm) {
          const raw = fm[0];
          i += raw.length;
          const clean = raw.replace(/[fFlLuU]+$/, '');
          const isFloat = /[.eE]/.test(clean) || /[fF]$/.test(raw);
          out.push({ type: 'num', value: isFloat ? parseFloat(clean) : parseInt(clean, 10), isFloat: isFloat, line: tokLine });
          continue;
        }
      }
      if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === '_') {
        const tokLine = curLine;
        let id = '';
        while (i < n && /[A-Za-z0-9_]/.test(input[i])) id += input[i++];
        if (expandMacros && Object.prototype.hasOwnProperty.call(macros, id)) {
          const sub = tokenizeRaw(macros[id], false, tokLine, seenInc);
          if (sub && sub.error) return sub;
          sub.forEach((tk) => out.push(tk));
        } else {
          out.push({ type: 'id', value: id, line: tokLine });
        }
        continue;
      }
      const two = input.slice(i, i + 2);
      if (['++', '--', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<=', '>=', '&&', '||', '<<', '>>'].includes(two)) {
        out.push({ type: 'op', value: two, line: curLine });
        i += 2;
        continue;
      }
      if ('+-*/%<>=!&|^~?:,;(){}[]'.includes(ch)) {
        out.push({ type: 'op', value: ch, line: curLine });
        i++;
        continue;
      }
      return { error: 'Neznámý znak v C kódu (řádek ' + curLine + '): ' + ch, line: curLine };
    }
    return out;
  }

  const tokens = tokenizeRaw(src, true);
  if (tokens && tokens.error) {
    if (interactive) return { ok: false, waitingForInput: false, stdout: '', segments: [], exitCode: 1, error: tokens.error, line: tokens.line || 1 };
    return { ok: false, stdout: '', exitCode: 1, error: tokens.error, line: tokens.line || 1 };
  }

  let pos = 0;
  function peek(off) { return tokens[pos + (off || 0)] || null; }
  function at(type, val) {
    const t = peek(0);
    if (!t) return false;
    if (type && t.type !== type) return false;
    if (val !== undefined && t.value !== val) return false;
    return true;
  }
  function eat(type, val) {
    if (!at(type, val)) {
      const t = peek(0);
      const prev = pos > 0 ? tokens[pos - 1] : null;
      const errLine = (val === ';' && prev && prev.line) ? prev.line : (t && t.line) || (prev && prev.line) || 1;
      const err = new Error('Syntaktická chyba v C (řádek ' + errLine + '): očekáváno „' + (val || type) + '“, nalezeno „' + (t ? t.value : 'konec souboru') + '“');
      err.line = errLine;
      throw err;
    }
    return tokens[pos++];
  }
  function isTypeStart(off) {
    const t = peek(off || 0);
    return !!(t && t.type === 'id' && (C_TYPES.has(t.value) || C_QUALS.has(t.value)));
  }
  function parseTypeName() {
    let base = 'int';
    while (isTypeStart(0)) {
      const w = tokens[pos++].value;
      if (C_TYPES.has(w)) base = w;
    }
    while (at('op', '*')) pos++;
    return base;
  }

  function parseDeclVars(baseType) {
    const decls = [];
    while (true) {
      const name = eat('id').value;
      let arrLen = null;
      if (at('op', '[')) {
        pos++;
        if (!at('op', ']')) arrLen = parseExpr();
        eat('op', ']');
      }
      let init = null;
      if (at('op', '=')) {
        pos++;
        if (at('op', '{')) {
          pos++;
          const elems = [];
          while (!at('op', '}') && pos < tokens.length) {
            elems.push(parseAssign());
            if (at('op', ',')) pos++; else break;
          }
          eat('op', '}');
          init = { kind: 'ArrInit', elems: elems };
        } else {
          init = parseAssign();
        }
      }
      decls.push({ name: name, varType: baseType, arrLen: arrLen, init: init });
      if (at('op', ',')) { pos++; continue; }
      break;
    }
    return { kind: 'VarDecl', decls: decls };
  }

  function parseStmt() {
    const sLine = (peek(0) && peek(0).line) || 1;
    if (at('op', ';')) { pos++; return { kind: 'Empty', line: sLine }; }
    if (at('op', '{')) return parseBlock();
    if (at('id', 'if')) {
      pos++;
      eat('op', '(');
      const test = parseExpr();
      eat('op', ')');
      const cons = parseStmt();
      let alt = null;
      if (at('id', 'else')) { pos++; alt = parseStmt(); }
      return { kind: 'If', test: test, cons: cons, alt: alt, line: sLine };
    }
    if (at('id', 'while')) {
      pos++;
      eat('op', '(');
      const test = parseExpr();
      eat('op', ')');
      const body = parseStmt();
      return { kind: 'While', test: test, body: body, line: sLine };
    }
    if (at('id', 'do')) {
      pos++;
      const body = parseStmt();
      eat('id', 'while');
      eat('op', '(');
      const test = parseExpr();
      eat('op', ')');
      eat('op', ';');
      return { kind: 'DoWhile', body: body, test: test, line: sLine };
    }
    if (at('id', 'for')) {
      pos++;
      eat('op', '(');
      let init = null;
      if (!at('op', ';')) {
        if (isTypeStart(0)) init = parseDeclVars(parseTypeName());
        else init = parseExpr();
      }
      eat('op', ';');
      let test = null;
      if (!at('op', ';')) test = parseExpr();
      eat('op', ';');
      let update = null;
      if (!at('op', ')')) update = parseExpr();
      eat('op', ')');
      const body = parseStmt();
      return { kind: 'For', init: init, test: test, update: update, body: body, line: sLine };
    }
    if (at('id', 'switch')) {
      pos++;
      eat('op', '(');
      const disc = parseExpr();
      eat('op', ')');
      eat('op', '{');
      const clauses = [];
      let curClause = null;
      while (!at('op', '}') && pos < tokens.length) {
        if (at('id', 'case')) {
          pos++;
          const test = parseExpr();
          eat('op', ':');
          curClause = { test: test, stmts: [] };
          clauses.push(curClause);
        } else if (at('id', 'default')) {
          pos++;
          eat('op', ':');
          curClause = { test: null, stmts: [] };
          clauses.push(curClause);
        } else {
          const st = parseStmt();
          if (curClause) curClause.stmts.push(st);
        }
      }
      eat('op', '}');
      return { kind: 'Switch', disc: disc, clauses: clauses, line: sLine };
    }
    if (at('id', 'break')) { pos++; eat('op', ';'); return { kind: 'Break', line: sLine }; }
    if (at('id', 'continue')) { pos++; eat('op', ';'); return { kind: 'Continue', line: sLine }; }
    if (at('id', 'return')) {
      pos++;
      let arg = null;
      if (!at('op', ';')) arg = parseExpr();
      eat('op', ';');
      return { kind: 'Return', arg: arg, line: sLine };
    }
    if (isTypeStart(0)) {
      const ty = parseTypeName();
      const decl = parseDeclVars(ty);
      decl.line = sLine;
      eat('op', ';');
      return decl;
    }
    const expr = parseExpr();
    eat('op', ';');
    return { kind: 'ExprStmt', expr: expr, line: sLine };
  }

  function parseBlock() {
    eat('op', '{');
    const stmts = [];
    while (!at('op', '}') && pos < tokens.length) {
      stmts.push(parseStmt());
    }
    eat('op', '}');
    return { kind: 'Block', stmts: stmts };
  }

  function parseExpr() {
    let e = parseAssign();
    while (at('op', ',')) {
      pos++;
      e = { kind: 'Comma', left: e, right: parseAssign() };
    }
    return e;
  }
  function parseAssign() {
    const left = parseCond();
    if (at('op', '=') || at('op', '+=') || at('op', '-=') || at('op', '*=') || at('op', '/=') || at('op', '%=')) {
      const op = tokens[pos++].value;
      return { kind: 'Assign', op: op, left: left, right: parseAssign() };
    }
    return left;
  }
  function parseCond() {
    const test = parseOr();
    if (at('op', '?')) {
      pos++;
      const cons = parseExpr();
      eat('op', ':');
      const alt = parseCond();
      return { kind: 'Cond', test: test, cons: cons, alt: alt };
    }
    return test;
  }
  function parseOr() {
    let e = parseAnd();
    while (at('op', '||')) { pos++; e = { kind: 'Logical', op: '||', left: e, right: parseAnd() }; }
    return e;
  }
  function parseAnd() {
    let e = parseEq();
    while (at('op', '&&')) { pos++; e = { kind: 'Logical', op: '&&', left: e, right: parseEq() }; }
    return e;
  }
  function parseEq() {
    let e = parseRel();
    while (at('op', '==') || at('op', '!=')) {
      const op = tokens[pos++].value;
      e = { kind: 'Bin', op: op, left: e, right: parseRel() };
    }
    return e;
  }
  function parseRel() {
    let e = parseAdd();
    while (at('op', '<') || at('op', '<=') || at('op', '>') || at('op', '>=')) {
      const op = tokens[pos++].value;
      e = { kind: 'Bin', op: op, left: e, right: parseAdd() };
    }
    return e;
  }
  function parseAdd() {
    let e = parseMul();
    while (at('op', '+') || at('op', '-')) {
      const op = tokens[pos++].value;
      e = { kind: 'Bin', op: op, left: e, right: parseMul() };
    }
    return e;
  }
  function parseMul() {
    let e = parseUnary();
    while (at('op', '*') || at('op', '/') || at('op', '%')) {
      const op = tokens[pos++].value;
      e = { kind: 'Bin', op: op, left: e, right: parseUnary() };
    }
    return e;
  }
  function parseUnary() {
    if (at('op', '(') && isTypeStart(1)) {
      const saved = pos;
      pos++;
      const ty = parseTypeName();
      if (at('op', ')')) {
        pos++;
        return { kind: 'Cast', targetType: ty, arg: parseUnary() };
      }
      pos = saved;
    }
    if (at('op', '!') || at('op', '-') || at('op', '+') || at('op', '++') || at('op', '--') || at('op', '&') || at('op', '*')) {
      const op = tokens[pos++].value;
      return { kind: 'Unary', op: op, arg: parseUnary() };
    }
    if (at('id', 'sizeof')) {
      pos++;
      if (at('op', '(')) {
        pos++;
        if (isTypeStart(0)) parseTypeName();
        else parseExpr();
        eat('op', ')');
      } else {
        parseUnary();
      }
      return { kind: 'Num', value: 4, isFloat: false };
    }
    return parsePostfix();
  }
  function parsePostfix() {
    let e = parsePrimary();
    while (true) {
      if (at('op', '(')) {
        pos++;
        const args = [];
        while (!at('op', ')') && pos < tokens.length) {
          args.push(parseAssign());
          if (at('op', ',')) pos++; else break;
        }
        eat('op', ')');
        e = { kind: 'Call', callee: e, args: args };
      } else if (at('op', '[')) {
        pos++;
        const idx = parseExpr();
        eat('op', ']');
        e = { kind: 'Index', obj: e, idx: idx };
      } else if (at('op', '++') || at('op', '--')) {
        const op = tokens[pos++].value;
        e = { kind: 'Post', op: op, arg: e };
      } else {
        break;
      }
    }
    return e;
  }
  function parsePrimary() {
    const t = peek(0);
    if (!t) {
      const prev = pos > 0 ? tokens[pos - 1] : null;
      const err = new Error('Neočekávaný konec C kódu');
      err.line = (prev && prev.line) || 1;
      throw err;
    }
    if (t.type === 'num') { pos++; return { kind: 'Num', value: t.value, isFloat: !!t.isFloat }; }
    if (t.type === 'str') { pos++; return { kind: 'Str', value: t.value }; }
    if (t.type === 'id') { pos++; return { kind: 'Id', name: t.value }; }
    if (at('op', '(')) {
      pos++;
      const e = parseExpr();
      eat('op', ')');
      return e;
    }
    const err = new Error('Neočekávaný token v C výrazu (řádek ' + (t.line || 1) + '): „' + t.value + '“');
    err.line = t.line || 1;
    throw err;
  }

  const funcs = {};
  const globals = [];
  let lastExecLine = 1;
  try {
    while (pos < tokens.length) {
      if (at('op', ';')) { pos++; continue; }
      const ty = parseTypeName();
      const name = eat('id').value;
      if (at('op', '(')) {
        pos++;
        const params = [];
        while (!at('op', ')') && pos < tokens.length) {
          if (at('id', 'void') && peek(1) && peek(1).type === 'op' && peek(1).value === ')') {
            pos++;
            break;
          }
          if (at('op', '.')) { pos++; continue; }
          const pType = parseTypeName();
          let pName = null;
          if (at('id')) pName = tokens[pos++].value;
          if (at('op', '[')) { pos++; if (!at('op', ']')) parseExpr(); eat('op', ']'); }
          if (pName) params.push({ name: pName, varType: pType });
          if (at('op', ',')) pos++; else break;
        }
        eat('op', ')');
        if (at('op', ';')) { pos++; continue; }
        const body = parseBlock();
        funcs[name] = { name: name, retType: ty, params: params, body: body };
      } else {
        // Globální proměnné
        let arrLen = null;
        if (at('op', '[')) { pos++; if (!at('op', ']')) arrLen = parseExpr(); eat('op', ']'); }
        let init = null;
        if (at('op', '=')) { pos++; init = parseAssign(); }
        const decls = [{ name: name, varType: ty, arrLen: arrLen, init: init }];
        while (at('op', ',')) {
          pos++;
          const n2 = eat('id').value;
          let al2 = null;
          if (at('op', '[')) { pos++; if (!at('op', ']')) al2 = parseExpr(); eat('op', ']'); }
          let in2 = null;
          if (at('op', '=')) { pos++; in2 = parseAssign(); }
          decls.push({ name: n2, varType: ty, arrLen: al2, init: in2 });
        }
        eat('op', ';');
        globals.push({ kind: 'VarDecl', decls: decls });
      }
    }
  } catch (parseErr) {
    if (interactive) return { ok: false, waitingForInput: false, stdout: '', segments: [], exitCode: 1, error: parseErr.message || String(parseErr), line: parseErr.line || 1 };
    return { ok: false, stdout: '', exitCode: 1, error: parseErr.message || String(parseErr), line: parseErr.line || 1 };
  }

  if (!funcs.main) {
    if (interactive) return { ok: false, waitingForInput: false, stdout: '', segments: [], exitCode: 1, error: 'Chybí funkce main().', line: 1 };
    return { ok: false, stdout: '', exitCode: 1, error: 'Chybí funkce main().', line: 1 };
  }
  if (opts && opts.parseOnly) {
    return { ok: true, stdout: '', exitCode: 0, error: '', line: null };
  }

  let stdout = '';
  let inPos = 0;
  let steps = 0;
  let callDepth = 0;
  const MAX_STEPS = 12000;
  const MAX_DEPTH = 64;

  function stepTick() {
    if (++steps > MAX_STEPS) {
      throw new Error('Překročen limit iterací (možná nekonečný cyklus nebo chybějící vstup na stdin).');
    }
  }

  function Signal(kind, value) { this.kind = kind; this.value = value; }

  function flushStdoutSegment() {
    if (!interactive) return;
    if (stdout.length > flushedOutLen) {
      segments.push({ type: 'out', text: stdout.slice(flushedOutLen) });
      flushedOutLen = stdout.length;
    }
  }

  function pullNextInputChunk(reason) {
    if (!interactive) return false;
    flushStdoutSegment();
    if (inputQueue && queueIdx < inputQueue.length) {
      const val = inputQueue[queueIdx++];
      let raw = String(val == null ? '' : val).replace(/\r\n?/g, '\n');
      if (!raw.endsWith('\n')) raw += '\n';
      segments.push({ type: 'in', text: raw });
      stdin += raw;
      return true;
    }
    throw new Signal('need_input', { reason: reason || 'scanf', line: lastExecLine });
  }

  const globalScope = { parent: null, vars: {} };
  function isFloatType(t) { return t === 'float' || t === 'double'; }
  function coerceVal(val, ty) {
    if (typeof val === 'string') return val;
    const num = Number(val) || 0;
    if (isFloatType(ty)) return { val: num, isFloat: true };
    if (ty === 'char') return { val: (Math.trunc(num) << 24) >> 24, isFloat: false };
    return { val: Math.trunc(num), isFloat: false };
  }
  function makeVar(ty, rawVal, isFloatHint) {
    if (typeof rawVal === 'string') return { varType: ty, val: rawVal, isFloat: false };
    if (rawVal && typeof rawVal === 'object' && 'val' in rawVal) {
      const c = coerceVal(rawVal.val, ty);
      return { varType: ty, val: c.val, isFloat: c.isFloat };
    }
    const c = coerceVal(rawVal == null ? 0 : rawVal, ty || (isFloatHint ? 'double' : 'int'));
    return { varType: ty || (isFloatHint ? 'double' : 'int'), val: c.val, isFloat: c.isFloat };
  }
  function resolveVar(scope, name) {
    let cur = scope;
    while (cur) {
      if (Object.prototype.hasOwnProperty.call(cur.vars, name)) return cur.vars[name];
      cur = cur.parent;
    }
    return null;
  }

  function evalBuiltinConst(name) {
    if (name === 'M_PI') return { val: Math.PI, isFloat: true };
    if (name === 'M_E') return { val: Math.E, isFloat: true };
    if (name === 'EOF') return { val: -1, isFloat: false };
    if (name === 'NULL') return { val: 0, isFloat: false };
    if (name === 'true') return { val: 1, isFloat: false };
    if (name === 'false') return { val: 0, isFloat: false };
    if (name === 'LC_ALL') return { val: 0, isFloat: false };
    if (name === 'stdin' || name === 'stdout' || name === 'stderr') return { val: 0, isFloat: false };
    return null;
  }

  function formatPrintf(fmt, args) {
    let res = '';
    let ai = 0;
    for (let i = 0; i < fmt.length; i++) {
      if (fmt[i] !== '%') { res += fmt[i]; continue; }
      if (fmt[i + 1] === '%') { res += '%'; i++; continue; }
      const rest = fmt.slice(i + 1);
      const m = /^([+\- 0#]*)(\d+)?(?:\.(\d+))?(?:hh|h|ll|l|L|z)?([diuoxXfFeEgGcsp])/.exec(rest);
      if (!m) { res += '%'; continue; }
      i += m[0].length;
      const flags = m[1] || '';
      const width = m[2] ? parseInt(m[2], 10) : 0;
      const prec = m[3] != null ? parseInt(m[3], 10) : null;
      const spec = m[4];
      const arg = ai < args.length ? args[ai++] : { val: 0, isFloat: false };
      const v = arg && typeof arg === 'object' && 'val' in arg ? arg.val : arg;
      let chunk = '';
      if (spec === 'd' || spec === 'i') {
        chunk = String(Math.trunc(Number(v) || 0));
      } else if (spec === 'u') {
        chunk = String(Math.trunc(Number(v) || 0) >>> 0);
      } else if (spec === 'x' || spec === 'X') {
        const hx = (Math.trunc(Number(v) || 0) >>> 0).toString(16);
        chunk = spec === 'X' ? hx.toUpperCase() : hx;
      } else if (spec === 'o') {
        chunk = (Math.trunc(Number(v) || 0) >>> 0).toString(8);
      } else if (spec === 'f' || spec === 'F') {
        const p = prec != null ? prec : 6;
        chunk = (Number(v) || 0).toFixed(p);
      } else if (spec === 'e' || spec === 'E') {
        const p = prec != null ? prec : 6;
        chunk = (Number(v) || 0).toExponential(p);
        if (spec === 'E') chunk = chunk.toUpperCase();
      } else if (spec === 'g' || spec === 'G') {
        const p = prec != null ? Math.max(1, prec) : 6;
        chunk = String(Number((Number(v) || 0).toPrecision(p)));
      } else if (spec === 'c') {
        chunk = typeof v === 'string' ? v.charAt(0) : String.fromCharCode(Number(v) || 0);
      } else if (spec === 's') {
        chunk = typeof v === 'string' ? v : Array.isArray(v) ? v.join('') : String(v);
        if (prec != null) chunk = chunk.slice(0, prec);
      } else {
        chunk = String(v);
      }
      if (width > chunk.length) {
        const padCh = flags.includes('0') && !flags.includes('-') && 'diuoxXfFeEgG'.includes(spec) ? '0' : ' ';
        const padStr = padCh.repeat(width - chunk.length);
        chunk = flags.includes('-') ? chunk + padStr : padStr + chunk;
      }
      res += chunk;
    }
    return res;
  }

  function runScanf(fmt, refs) {
    let matched = 0;
    let ri = 0;
    let hadInput = false;
    let pendingWs = false;
    function skipWs() {
      while (inPos < stdin.length && /\s/.test(stdin[inPos])) inPos++;
    }
    for (let i = 0; i < fmt.length; i++) {
      const ch = fmt[i];
      if (/\s/.test(ch)) {
        skipWs();
        if (interactive) pendingWs = true;
        continue;
      }
      if (ch !== '%') {
        if (interactive && pendingWs) {
          skipWs();
          while (inPos >= stdin.length) {
            pullNextInputChunk('scanf');
            skipWs();
          }
          pendingWs = false;
        } else if (inPos >= stdin.length && interactive) {
          pullNextInputChunk('scanf');
        }
        if (inPos < stdin.length && stdin[inPos] === ch) { inPos++; continue; }
        return matched === 0 && inPos >= stdin.length ? -1 : matched;
      }
      if (fmt[i + 1] === '%') {
        i++;
        if (interactive && pendingWs) {
          skipWs();
          while (inPos >= stdin.length) {
            pullNextInputChunk('scanf');
            skipWs();
          }
          pendingWs = false;
        } else if (inPos >= stdin.length && interactive) {
          pullNextInputChunk('scanf');
        }
        if (inPos < stdin.length && stdin[inPos] === '%') { inPos++; continue; }
        return matched;
      }
      const rest = fmt.slice(i + 1);
      const m = /^(\*)?(\d+)?(?:hh|h|ll|l|L)?([diuoxXfFeEgGcs])/.exec(rest);
      if (!m) break;
      i += m[0].length;
      const suppress = !!m[1];
      const width = m[2] ? parseInt(m[2], 10) : Infinity;
      const spec = m[3];

      if (spec !== 'c' || (interactive && pendingWs)) {
        pendingWs = false;
        skipWs();
        while (inPos >= stdin.length && interactive) {
          pullNextInputChunk('scanf');
          skipWs();
        }
      } else if (inPos >= stdin.length && interactive) {
        pullNextInputChunk('scanf');
      }
      if (inPos >= stdin.length) {
        return matched > 0 ? matched : -1;
      }
      hadInput = true;
      const slice = stdin.slice(inPos, isFinite(width) ? inPos + width : stdin.length);
      let rawMatch = null;
      let val = null;

      if (spec === 'c') {
        const cnt = isFinite(width) ? Math.min(width, stdin.length - inPos) : 1;
        rawMatch = stdin.slice(inPos, inPos + cnt);
        val = rawMatch.charCodeAt(0);
      } else if (spec === 's') {
        const sm = /^\S+/.exec(slice);
        if (!sm) return matched;
        rawMatch = sm[0];
        val = rawMatch;
      } else if (spec === 'd' || spec === 'i' || spec === 'u') {
        const im = spec === 'u' ? /^\d+/.exec(slice) : /^[+-]?\d+/.exec(slice);
        if (!im) return matched;
        rawMatch = im[0];
        val = parseInt(rawMatch, 10);
      } else {
        const fm = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(slice);
        if (!fm) return matched;
        rawMatch = fm[0];
        val = parseFloat(rawMatch);
      }
      inPos += rawMatch.length;
      if (!suppress && ri < refs.length) {
        const ref = refs[ri++];
        if (ref && ref.kind === 'lval' && ref.slot) {
          if (typeof val === 'string') {
            ref.slot.val = val;
          } else {
            const c = coerceVal(val, ref.slot.varType);
            ref.slot.val = c.val;
            ref.slot.isFloat = c.isFloat;
          }
        }
        matched++;
      }
    }
    if (interactive && inPos < stdin.length && (stdin[inPos] === '\r' || stdin[inPos] === '\n')) {
      if (stdin[inPos] === '\r' && stdin[inPos + 1] === '\n') inPos += 2;
      else inPos++;
    }
    return matched === 0 && !hadInput && inPos >= stdin.length ? -1 : matched;
  }

  function evalLVal(node, scope) {
    if (node.kind === 'Id') {
      const slot = resolveVar(scope, node.name);
      if (!slot) throw new Error('Nedeklarovaná proměnná: ' + node.name);
      return { kind: 'lval', slot: slot };
    }
    if (node.kind === 'Index') {
      const arr = resolveVar(scope, node.obj.name);
      const idx = Math.trunc(evalExpr(node.idx, scope).val);
      if (!arr || !Array.isArray(arr.val)) throw new Error('Neplatné pole: ' + node.obj.name);
      if (!arr.val[idx]) arr.val[idx] = { varType: arr.varType || 'int', val: 0, isFloat: isFloatType(arr.varType) };
      return { kind: 'lval', slot: arr.val[idx] };
    }
    throw new Error('Neplatný levý operand přiřazení.');
  }

  function evalExpr(node, scope) {
    if (!node) return { val: 0, isFloat: false };
    switch (node.kind) {
      case 'Num': return { val: node.value, isFloat: !!node.isFloat };
      case 'Str': return { val: node.value, isFloat: false, isStr: true };
      case 'Id': {
        const slot = resolveVar(scope, node.name);
        if (slot) return { val: slot.val, isFloat: !!slot.isFloat, slot: slot };
        const bc = evalBuiltinConst(node.name);
        if (bc) return bc;
        throw new Error('Nedeklarovaný identifikátor: ' + node.name);
      }
      case 'Index': {
        const arr = resolveVar(scope, node.obj.name);
        const idx = Math.trunc(evalExpr(node.idx, scope).val);
        if (arr && typeof arr.val === 'string') {
          return { val: idx < arr.val.length ? arr.val.charCodeAt(idx) : 0, isFloat: false };
        }
        if (arr && Array.isArray(arr.val)) {
          const item = arr.val[idx];
          return item ? { val: item.val, isFloat: !!item.isFloat } : { val: 0, isFloat: false };
        }
        return { val: 0, isFloat: false };
      }
      case 'Comma':
        evalExpr(node.left, scope);
        return evalExpr(node.right, scope);
      case 'Cast': {
        const v = evalExpr(node.arg, scope);
        const c = coerceVal(v.val, node.targetType);
        return { val: c.val, isFloat: c.isFloat };
      }
      case 'Unary': {
        if (node.op === '&') return evalLVal(node.arg, scope);
        if (node.op === '++' || node.op === '--') {
          const lv = evalLVal(node.arg, scope);
          const delta = node.op === '++' ? 1 : -1;
          lv.slot.val = Number(lv.slot.val) + delta;
          return { val: lv.slot.val, isFloat: !!lv.slot.isFloat };
        }
        const v = evalExpr(node.arg, scope);
        if (node.op === '-') return { val: -Number(v.val), isFloat: !!v.isFloat };
        if (node.op === '+') return { val: +Number(v.val), isFloat: !!v.isFloat };
        if (node.op === '!') return { val: v.val ? 0 : 1, isFloat: false };
        return v;
      }
      case 'Post': {
        const lv = evalLVal(node.arg, scope);
        const old = Number(lv.slot.val);
        lv.slot.val = old + (node.op === '++' ? 1 : -1);
        return { val: old, isFloat: !!lv.slot.isFloat };
      }
      case 'Assign': {
        const lv = evalLVal(node.left, scope);
        const rv = evalExpr(node.right, scope);
        let next = rv.val;
        if (node.op !== '=') {
          const cur = Number(lv.slot.val) || 0;
          const rnum = Number(rv.val) || 0;
          if (node.op === '+=') next = cur + rnum;
          else if (node.op === '-=') next = cur - rnum;
          else if (node.op === '*=') next = cur * rnum;
          else if (node.op === '/=') next = lv.slot.isFloat || rv.isFloat ? cur / rnum : Math.trunc(cur / rnum);
          else if (node.op === '%=') next = Math.trunc(cur) % Math.trunc(rnum);
        }
        if (typeof next === 'string') {
          lv.slot.val = next;
        } else {
          const c = coerceVal(next, lv.slot.varType);
          lv.slot.val = c.val;
          lv.slot.isFloat = c.isFloat;
        }
        return { val: lv.slot.val, isFloat: !!lv.slot.isFloat };
      }
      case 'Cond': {
        const t = evalExpr(node.test, scope);
        return t.val ? evalExpr(node.cons, scope) : evalExpr(node.alt, scope);
      }
      case 'Logical': {
        const l = evalExpr(node.left, scope);
        if (node.op === '||') return l.val ? { val: 1, isFloat: false } : { val: evalExpr(node.right, scope).val ? 1 : 0, isFloat: false };
        return !l.val ? { val: 0, isFloat: false } : { val: evalExpr(node.right, scope).val ? 1 : 0, isFloat: false };
      }
      case 'Bin': {
        const l = evalExpr(node.left, scope);
        const r = evalExpr(node.right, scope);
        const lv = Number(l.val), rv = Number(r.val);
        const fl = !!(l.isFloat || r.isFloat);
        switch (node.op) {
          case '+': return { val: lv + rv, isFloat: fl };
          case '-': return { val: lv - rv, isFloat: fl };
          case '*': return { val: lv * rv, isFloat: fl };
          case '/': return { val: fl ? (lv / rv) : (rv === 0 ? 0 : Math.trunc(lv / rv)), isFloat: fl };
          case '%': return { val: rv === 0 ? 0 : Math.trunc(lv) % Math.trunc(rv), isFloat: false };
          case '==': return { val: lv === rv ? 1 : 0, isFloat: false };
          case '!=': return { val: lv !== rv ? 1 : 0, isFloat: false };
          case '<': return { val: lv < rv ? 1 : 0, isFloat: false };
          case '<=': return { val: lv <= rv ? 1 : 0, isFloat: false };
          case '>': return { val: lv > rv ? 1 : 0, isFloat: false };
          case '>=': return { val: lv >= rv ? 1 : 0, isFloat: false };
        }
        return { val: 0, isFloat: false };
      }
      case 'Call': {
        const fname = node.callee && node.callee.name;
        if (fname === 'scanf') {
          const fmt = String(evalExpr(node.args[0], scope).val || '');
          const refs = node.args.slice(1).map((a) => {
            if (a.kind === 'Unary' && a.op === '&') return evalLVal(a.arg, scope);
            if (a.kind === 'Id') {
              const slot = resolveVar(scope, a.name);
              return slot ? { kind: 'lval', slot: slot } : null;
            }
            return evalExpr(a, scope);
          });
          return { val: runScanf(fmt, refs), isFloat: false };
        }
        const args = node.args.map((a) => evalExpr(a, scope));
        if (fname === 'printf') {
          const fmt = String(args[0] ? args[0].val : '');
          const outText = formatPrintf(fmt, args.slice(1));
          stdout += outText;
          return { val: outText.length, isFloat: false };
        }
        if (fname === 'puts') {
          const s = String(args[0] ? args[0].val : '');
          stdout += s + '\n';
          return { val: s.length + 1, isFloat: false };
        }
        if (fname === 'putchar') {
          const c = args[0] ? args[0].val : 0;
          stdout += typeof c === 'string' ? c.charAt(0) : String.fromCharCode(Number(c) || 0);
          return { val: Number(c) || 0, isFloat: false };
        }
        if (fname === 'getchar') {
          if (inPos >= stdin.length && interactive) pullNextInputChunk('getchar');
          if (inPos >= stdin.length) return { val: -1, isFloat: false };
          return { val: stdin.charCodeAt(inPos++), isFloat: false };
        }
        if (fname === 'fgets') {
          const bufRef = node.args[0] && node.args[0].kind === 'Id' ? resolveVar(scope, node.args[0].name) : null;
          const maxLen = Math.max(1, Math.trunc(Number(args[1] && args[1].val) || 256));
          if (inPos >= stdin.length && interactive) pullNextInputChunk('fgets');
          if (inPos >= stdin.length) return { val: 0, isFloat: false };
          let line = '';
          while (inPos < stdin.length && line.length < maxLen - 1) {
            const c = stdin[inPos++];
            line += c;
            if (c === '\n') break;
          }
          if (bufRef) bufRef.val = line;
          return { val: 1, isFloat: false };
        }
        const a0 = Number(args[0] ? args[0].val : 0);
        const a1 = Number(args[1] ? args[1].val : 0);
        if (fname === 'sqrt') return { val: Math.sqrt(a0), isFloat: true };
        if (fname === 'pow') return { val: Math.pow(a0, a1), isFloat: true };
        if (fname === 'fabs') return { val: Math.abs(a0), isFloat: true };
        if (fname === 'abs') return { val: Math.abs(Math.trunc(a0)), isFloat: false };
        if (fname === 'sin') return { val: Math.sin(a0), isFloat: true };
        if (fname === 'cos') return { val: Math.cos(a0), isFloat: true };
        if (fname === 'tan') return { val: Math.tan(a0), isFloat: true };
        if (fname === 'asin') return { val: Math.asin(a0), isFloat: true };
        if (fname === 'acos') return { val: Math.acos(a0), isFloat: true };
        if (fname === 'atan') return { val: Math.atan(a0), isFloat: true };
        if (fname === 'atan2') return { val: Math.atan2(a0, a1), isFloat: true };
        if (fname === 'ceil') return { val: Math.ceil(a0), isFloat: true };
        if (fname === 'floor') return { val: Math.floor(a0), isFloat: true };
        if (fname === 'round') return { val: Math.round(a0), isFloat: true };
        if (fname === 'fmod') return { val: a0 % a1, isFloat: true };
        if (fname === 'log') return { val: Math.log(a0), isFloat: true };
        if (fname === 'log10') return { val: Math.log10(a0), isFloat: true };
        if (fname === 'exp') return { val: Math.exp(a0), isFloat: true };
        if (fname === 'tolower') return { val: String.fromCharCode(a0).toLowerCase().charCodeAt(0) || a0, isFloat: false };
        if (fname === 'toupper') return { val: String.fromCharCode(a0).toUpperCase().charCodeAt(0) || a0, isFloat: false };
        if (fname === 'isdigit') return { val: /\d/.test(String.fromCharCode(a0)) ? 1 : 0, isFloat: false };
        if (fname === 'isalpha') return { val: /[A-Za-z]/.test(String.fromCharCode(a0)) ? 1 : 0, isFloat: false };
        if (fname === 'isspace') return { val: /\s/.test(String.fromCharCode(a0)) ? 1 : 0, isFloat: false };
        if (fname === 'strlen') return { val: String(args[0] ? args[0].val : '').length, isFloat: false };
        if (fname === 'strcmp') {
          const s1 = String(args[0] ? args[0].val : ''), s2 = String(args[1] ? args[1].val : '');
          return { val: s1 === s2 ? 0 : s1 < s2 ? -1 : 1, isFloat: false };
        }
        if (fname === 'setlocale' || fname === 'system') return { val: 0, isFloat: false };
        if (fname === 'exit') throw new Signal('exit', Math.trunc(a0));

        const fn = funcs[fname];
        if (!fn) throw new Error('Neznámá funkce v C: ' + fname + '()');
        return callUserFunc(fn, args);
      }
    }
    return { val: 0, isFloat: false };
  }

  function execStmt(stmt, scope) {
    if (!stmt || stmt.kind === 'Empty') return null;
    if (stmt.line) lastExecLine = stmt.line;
    switch (stmt.kind) {
      case 'VarDecl':
        stmt.decls.forEach((d) => {
          if (d.arrLen != null) {
            if (d.init && d.init.kind === 'Str') {
              scope.vars[d.name] = { varType: d.varType, val: d.init.value, isFloat: false };
            } else {
              const len = Math.max(0, Math.min(1000, Math.trunc(evalExpr(d.arrLen, scope).val)));
              const arr = new Array(len);
              const initList = d.init && d.init.kind === 'ArrInit' ? d.init.elems : [];
              for (let i = 0; i < len; i++) {
                arr[i] = makeVar(d.varType, initList[i] ? evalExpr(initList[i], scope) : 0);
              }
              scope.vars[d.name] = { varType: d.varType, val: arr, isFloat: false };
            }
          } else {
            const initVal = d.init ? evalExpr(d.init, scope) : 0;
            scope.vars[d.name] = makeVar(d.varType, initVal);
          }
        });
        return null;
      case 'ExprStmt':
        evalExpr(stmt.expr, scope);
        return null;
      case 'Block': {
        const inner = { parent: scope, vars: {} };
        for (let i = 0; i < stmt.stmts.length; i++) {
          const sig = execStmt(stmt.stmts[i], inner);
          if (sig) return sig;
        }
        return null;
      }
      case 'If': {
        const cond = evalExpr(stmt.test, scope);
        if (cond.val) return execStmt(stmt.cons, scope);
        if (stmt.alt) return execStmt(stmt.alt, scope);
        return null;
      }
      case 'While':
        while (true) {
          stepTick();
          if (!evalExpr(stmt.test, scope).val) break;
          const sig = execStmt(stmt.body, scope);
          if (sig) {
            if (sig.kind === 'break') break;
            if (sig.kind === 'continue') continue;
            return sig;
          }
        }
        return null;
      case 'DoWhile':
        while (true) {
          stepTick();
          const sig = execStmt(stmt.body, scope);
          if (sig) {
            if (sig.kind === 'break') break;
            if (sig.kind !== 'continue') return sig;
          }
          if (!evalExpr(stmt.test, scope).val) break;
        }
        return null;
      case 'For': {
        const fScope = { parent: scope, vars: {} };
        if (stmt.init) {
          if (stmt.init.kind === 'VarDecl') execStmt(stmt.init, fScope);
          else evalExpr(stmt.init, fScope);
        }
        while (true) {
          stepTick();
          if (stmt.test && !evalExpr(stmt.test, fScope).val) break;
          const sig = execStmt(stmt.body, fScope);
          if (sig) {
            if (sig.kind === 'break') break;
            if (sig.kind !== 'continue') return sig;
          }
          if (stmt.update) evalExpr(stmt.update, fScope);
        }
        return null;
      }
      case 'Switch': {
        const val = evalExpr(stmt.disc, scope).val;
        let matchIdx = -1;
        let defIdx = -1;
        for (let i = 0; i < stmt.clauses.length; i++) {
          const cl = stmt.clauses[i];
          if (cl.test == null) { defIdx = i; continue; }
          if (evalExpr(cl.test, scope).val === val) { matchIdx = i; break; }
        }
        const startIdx = matchIdx !== -1 ? matchIdx : defIdx;
        if (startIdx === -1) return null;
        for (let i = startIdx; i < stmt.clauses.length; i++) {
          const stmts = stmt.clauses[i].stmts;
          for (let j = 0; j < stmts.length; j++) {
            const sig = execStmt(stmts[j], scope);
            if (sig) {
              if (sig.kind === 'break') return null;
              return sig;
            }
          }
        }
        return null;
      }
      case 'Break': return new Signal('break');
      case 'Continue': return new Signal('continue');
      case 'Return': return new Signal('return', stmt.arg ? evalExpr(stmt.arg, scope) : { val: 0, isFloat: false });
    }
    return null;
  }

  function callUserFunc(fn, args) {
    if (++callDepth > MAX_DEPTH) throw new Error('Překročena hloubka rekurze funkcí.');
    try {
      const fScope = { parent: globalScope, vars: {} };
      fn.params.forEach((p, i) => {
        fScope.vars[p.name] = makeVar(p.varType, args[i] != null ? args[i] : 0);
      });
      const sig = execStmt(fn.body, fScope);
      if (sig && sig.kind === 'return') return sig.value;
      return { val: 0, isFloat: false };
    } finally {
      callDepth--;
    }
  }

  try {
    globals.forEach((g) => execStmt(g, globalScope));
    const res = callUserFunc(funcs.main, []);
    const codeVal = res && typeof res.val === 'number' ? Math.trunc(res.val) : 0;
    if (interactive) {
      flushStdoutSegment();
      return { ok: true, waitingForInput: false, stdout: stdout, segments: segments, exitCode: codeVal, error: '', line: null };
    }
    return { ok: true, stdout: stdout, exitCode: codeVal, error: '', line: null };
  } catch (rtErr) {
    if (rtErr instanceof Signal && rtErr.kind === 'need_input') {
      flushStdoutSegment();
      return {
        ok: true,
        waitingForInput: true,
        inputLine: (rtErr.value && rtErr.value.line) || lastExecLine || 1,
        stdout: stdout,
        segments: segments,
        exitCode: null,
        error: '',
        line: null
      };
    }
    if (rtErr instanceof Signal && rtErr.kind === 'exit') {
      if (interactive) {
        flushStdoutSegment();
        return { ok: true, waitingForInput: false, stdout: stdout, segments: segments, exitCode: rtErr.value, error: '', line: null };
      }
      return { ok: true, stdout: stdout, exitCode: rtErr.value, error: '', line: null };
    }
    if (interactive) {
      flushStdoutSegment();
      return {
        ok: false,
        waitingForInput: false,
        stdout: stdout,
        segments: segments,
        exitCode: 1,
        error: rtErr.message || String(rtErr),
        line: rtErr.line || lastExecLine || 1
      };
    }
    return { ok: false, stdout: stdout, exitCode: 1, error: rtErr.message || String(rtErr), line: rtErr.line || lastExecLine || 1 };
  }
}

/* ======================================================================
   Offline simulátor PHP + XHTML + CSS + JS a ukázkové SVG obrázky
   ====================================================================== */
function makeSampleSvgString(src, alt) {
  const name = String(src || 'obrazek.svg').split('/').pop() || 'obrazek.svg';
  const label = (alt && alt.trim()) ? alt.trim().slice(0, 36) : name;
  let hue = 205;
  if (/2|b|graf|web/i.test(name)) hue = 160;
  if (/logo|icon/i.test(name)) hue = 32;
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" width="320" height="180">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="hsl(' + hue + ',70%,92%)"/>' +
    '<stop offset="100%" stop-color="hsl(' + ((hue + 24) % 360) + ',58%,82%)"/>' +
    '</linearGradient></defs>' +
    '<rect width="320" height="180" rx="10" fill="url(#g)" stroke="hsl(' + hue + ',45%,65%)" stroke-width="2"/>' +
    '<circle cx="92" cy="72" r="24" fill="hsl(' + hue + ',68%,48%)" opacity="0.85"/>' +
    '<polygon points="48,142 128,84 186,128 228,96 276,142" fill="hsl(' + hue + ',55%,40%)" opacity="0.78"/>' +
    '<rect x="16" y="148" width="288" height="22" rx="5" fill="rgba(255,255,255,0.88)"/>' +
    '<text x="160" y="163" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" fill="#1e293b">' +
    label.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') +
    '</text></svg>'
  );
}
function makeSampleSvgDataUri(src, alt) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(makeSampleSvgString(src, alt));
}

function renderPhpWebFile(files, targetName, opts) {
  const fileMap = files && typeof files === 'object' ? files : {};
  const target = targetName && fileMap[targetName] != null ? targetName : (Object.keys(fileMap)[0] || 'index.html');
  const vars = { _SERVER: { PHP_SELF: target } };

  function lookupFile(name) {
    const clean = String(name || '').replace(/^\.\//, '').trim();
    if (Object.prototype.hasOwnProperty.call(fileMap, clean)) return { name: clean, text: fileMap[clean] };
    const low = clean.toLowerCase();
    const match = Object.keys(fileMap).find((k) => k.toLowerCase() === low);
    return match ? { name: match, text: fileMap[match] } : null;
  }

  function formatPhpDate(fmt) {
    const d = new Date();
    return String(fmt || 'Y')
      .replace(/Y/g, String(d.getFullYear()))
      .replace(/y/g, String(d.getFullYear()).slice(-2))
      .replace(/m/g, pad2(d.getMonth() + 1))
      .replace(/n/g, String(d.getMonth() + 1))
      .replace(/d/g, pad2(d.getDate()))
      .replace(/j/g, String(d.getDate()));
  }

  function evalPhpExpr(expr) {
    const s = String(expr || '').trim();
    if (!s) return '';
    // Rozdělení konkatenace `.` mimo uvozovky a závorky
    const parts = [];
    let cur = '', quote = null, depth = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (quote) {
        cur += ch;
        if (ch === '\\' && i + 1 < s.length) cur += s[++i];
        else if (ch === quote) quote = null;
        continue;
      }
      if (ch === '\'' || ch === '"') { quote = ch; cur += ch; continue; }
      if (ch === '(') { depth++; cur += ch; continue; }
      if (ch === ')') { depth = Math.max(0, depth - 1); cur += ch; continue; }
      if (ch === '.' && depth === 0) {
        parts.push(cur.trim());
        cur = '';
        continue;
      }
      cur += ch;
    }
    if (cur.trim()) parts.push(cur.trim());
    if (parts.length > 1) return parts.map(evalPhpExpr).join('');

    if (s.startsWith('\'') && s.endsWith('\'') && s.length >= 2) {
      return s.slice(1, -1).replace(/\\'/g, '\'').replace(/\\\\/g, '\\');
    }
    if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
      const inner = s.slice(1, -1).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');
      return inner.replace(/\$([A-Za-z_]\w*)/g, (_, vn) => (vars[vn] != null ? String(vars[vn]) : ''));
    }
    if (/^-?\d+(\.\d+)?$/.test(s)) return s;
    const dm = /^date\s*\(\s*(['"])(.*?)\1\s*\)$/.exec(s);
    if (dm) return formatPhpDate(dm[2]);
    if (/^basename\s*\(\s*\$_SERVER\s*\[\s*(['"])PHP_SELF\1\s*\]\s*\)$/.test(s)) return target;
    if (/^\$_SERVER\s*\[\s*(['"])PHP_SELF\1\s*\]$/.test(s)) return target;
    const hm = /^htmlspecialchars\s*\(([\s\S]*)\)$/.exec(s);
    if (hm) {
      return String(evalPhpExpr(hm[1])).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    const vm = /^\$([A-Za-z_]\w*)$/.exec(s);
    if (vm) return vars[vm[1]] != null ? String(vars[vm[1]]) : '';
    return '';
  }

  function splitPhpStatements(code) {
    const stmts = [];
    let cur = '', quote = null, brace = 0;
    for (let i = 0; i < code.length; i++) {
      const ch = code[i];
      if (quote) {
        cur += ch;
        if (ch === '\\' && i + 1 < code.length) cur += code[++i];
        else if (ch === quote) quote = null;
        continue;
      }
      if (ch === '\'' || ch === '"') { quote = ch; cur += ch; continue; }
      if (ch === '{') { brace++; cur += ch; continue; }
      if (ch === '}') {
        brace = Math.max(0, brace - 1);
        cur += ch;
        if (brace === 0 && !/^\s*else\b/.test(code.slice(i + 1))) {
          stmts.push(cur.trim());
          cur = '';
        }
        continue;
      }
      if (ch === ';' && brace === 0) {
        if (cur.trim()) stmts.push(cur.trim());
        cur = '';
        continue;
      }
      cur += ch;
    }
    if (cur.trim()) stmts.push(cur.trim());
    return stmts;
  }

  function execPhpBlock(phpCode, depth) {
    const cleanCode = String(phpCode || '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|\s)\/\/.*$/gm, '$1');
    let out = '';
    const stmts = splitPhpStatements(cleanCode);
    for (let i = 0; i < stmts.length; i++) {
      const st = stmts[i];
      if (!st) continue;
      const inc = /^(?:include|include_once|require|require_once)\s*\(?\s*(['"])([^'"]+)\1\s*\)?$/.exec(st);
      if (inc) {
        const found = lookupFile(inc[2]);
        out += found ? evalHtml(found.text, depth + 1) : ('<!-- Chybějící PHP soubor: ' + inc[2] + ' -->');
        continue;
      }
      const asg = /^\$([A-Za-z_]\w*)\s*=\s*([\s\S]+)$/.exec(st);
      if (asg) {
        vars[asg[1]] = evalPhpExpr(asg[2]);
        continue;
      }
      const ech = /^echo\s+([\s\S]+)$/.exec(st);
      if (ech) {
        out += evalPhpExpr(ech[1]);
        continue;
      }
      const ifm = /^if\s*\(([\s\S]*?)\)\s*\{([\s\S]*?)\}(?:\s*else\s*\{([\s\S]*?)\})?$/.exec(st);
      if (ifm) {
        const cond = ifm[1].trim();
        let condVal = false;
        const cmp = /^([\s\S]+?)\s*(===|==|!==|!=)\s*([\s\S]+)$/.exec(cond);
        if (cmp) {
          const lv = evalPhpExpr(cmp[1]), rv = evalPhpExpr(cmp[3]);
          condVal = (cmp[2] === '==' || cmp[2] === '===') ? (lv === rv) : (lv !== rv);
        } else {
          condVal = !!evalPhpExpr(cond);
        }
        out += execPhpBlock(condVal ? ifm[2] : (ifm[3] || ''), depth);
      }
    }
    return out;
  }

  function evalHtml(raw, depth) {
    if (depth > 10) return '<!-- Překročena hloubka include -->';
    let html = String(raw == null ? '' : raw);
    html = html.replace(/<\?=([\s\S]*?)\?>/g, (_, expr) => execPhpBlock('echo ' + expr + ';', depth));
    html = html.replace(/<\?php([\s\S]*?)(?:\?>|$)/g, (_, block) => execPhpBlock(block, depth));
    return html;
  }

  const rootFound = lookupFile(target);
  let outHtml = rootFound ? evalHtml(rootFound.text, 0) : '';

  // Vložení lokálních CSS stylů
  outHtml = outHtml.replace(/<link\b[^>]*>/gi, (tag) => {
    if (!/stylesheet/i.test(tag)) return tag;
    const hm = /href\s*=\s*(['"])([^'"]+)\1/i.exec(tag);
    if (!hm) return tag;
    const cssFile = lookupFile(hm[2]);
    if (!cssFile) return tag;
    return '<style data-file="' + cssFile.name + '">\n' + cssFile.text + '\n</style>';
  });

  // Vložení lokálních JS skriptů
  outHtml = outHtml.replace(/<script\b([^>]*)>\s*<\/script>/gi, (full, attrs) => {
    const sm = /src\s*=\s*(['"])([^'"]+)\1/i.exec(attrs);
    if (!sm) return full;
    const jsFile = lookupFile(sm[2]);
    if (!jsFile) return full;
    return '<script data-file="' + jsFile.name + '">\n' + jsFile.text + '\n<\/script>';
  });

  // Offline SVG náhrada lokálních obrázků <img>
  outHtml = outHtml.replace(/<img\b([^>]*)>/gi, (tag, attrs) => {
    const sm = /src\s*=\s*(['"])([^'"]+)\1/i.exec(attrs);
    if (!sm) return tag;
    const src = sm[2];
    if (/^(data:|https?:|blob:|\/\/)/i.test(src)) return tag;
    const am = /alt\s*=\s*(['"])([^'"]*)\1/i.exec(attrs);
    const dataUri = makeSampleSvgDataUri(src, am ? am[2] : '');
    return tag.replace(sm[0], 'src="' + dataUri + '"');
  });

  if (opts && opts.injectBridge) {
    const runId = String(opts.runId || '');
    const pageNames = Object.keys(fileMap).filter((k) => /\.(x?html?|php)$/i.test(k));
    const bridge =
      '<script data-prg-bridge="1">(function(){var R=' + JSON.stringify(runId) + ';var P=' + JSON.stringify(pageNames) + ';' +
      'function send(m){try{window.parent.postMessage(Object.assign({runId:R},m),"*");}catch(e){}}' +
      'function fmt(a){return Array.prototype.slice.call(a).map(function(x){try{return typeof x==="object"?JSON.stringify(x):String(x);}catch(e){return String(x);}}).join(" ");}' +
      'var ol=console.log,ow=console.warn,oe=console.error;' +
      'console.log=function(){send({type:"prg-console",level:"log",text:fmt(arguments)});if(ol)ol.apply(console,arguments);};' +
      'console.warn=function(){send({type:"prg-console",level:"warn",text:fmt(arguments)});if(ow)ow.apply(console,arguments);};' +
      'console.error=function(){send({type:"prg-console",level:"error",text:fmt(arguments)});if(oe)oe.apply(console,arguments);};' +
      'window.addEventListener("error",function(ev){ev.preventDefault();send({type:"prg-console",level:"error",text:(ev.message||"Chyba JS")+(ev.lineno?" (ř. "+ev.lineno+")":"")});});' +
      'document.addEventListener("click",function(ev){var a=ev.target&&ev.target.closest?ev.target.closest("a[href]"):null;if(!a)return;var href=a.getAttribute("href")||"";if(href.charAt(0)==="#")return;var clean=href.replace(/^\\.\\//,"").split(/[?#]/)[0];if(P.indexOf(clean)!==-1||/\\.(x?html?|php)$/i.test(clean)){ev.preventDefault();send({type:"prg-nav",page:clean});}});' +
      '})();<' + '/script>';
    if (/<\/head>/i.test(outHtml)) outHtml = outHtml.replace(/<\/head>/i, bridge + '</head>');
    else if (/<body\b[^>]*>/i.test(outHtml)) outHtml = outHtml.replace(/<body\b[^>]*>/i, (m) => m + bridge);
    else outHtml = bridge + outHtml;
  }

  return outHtml;
}

/* ======================================================================
   Automatická kontrola zadání PRG (#btn-ide-check)
   ====================================================================== */
function testJsInSandboxIframe(files) {
  return new Promise((resolve) => {
    const htmlKey = Object.keys(files).find((k) => /\.x?html?$/i.test(k)) || Object.keys(files)[0];
    let docHtml = renderPhpWebFile(files, htmlKey, { injectBridge: false });
    if (!docHtml.trim()) {
      resolve({ ok: false, error: 'HTML soubor je prázdný.', selectCount: 0, selectChanged: false, negWarn: false, abcWarn: false, validNumeric: false });
      return;
    }
    // Pokud jsou v souborech i .js soubory nepřipojené v <script src>, připojíme je
    const jsKeys = Object.keys(files).filter((k) => /\.js$/i.test(k));
    jsKeys.forEach((jk) => {
      if (!docHtml.includes('data-file="' + jk + '"') && files[jk].trim()) {
        docHtml += '<script>\n' + files[jk] + '\n<\/script>';
      }
    });

    const testId = uid('grade_');
    const harness =
      '<script>(function(){var ID=' + JSON.stringify(testId) + ';var alerts=[];' +
      'window.alert=function(m){alerts.push(String(m));};window.confirm=function(){return true;};' +
      'document.addEventListener("submit",function(e){e.preventDefault();},false);' +
      'function runTests(){' +
      'var res={ok:true,selectCount:0,optionCount:0,selectChanged:false,negWarn:false,abcWarn:false,validNumeric:false,sampleOut:""};' +
      'try{' +
      'var sels=Array.prototype.slice.call(document.querySelectorAll("select"));' +
      'res.selectCount=sels.length;' +
      'var warnRe=/chyb|neplat|kladn|zapor|zápor|vetsi|větší|cislo|číslo|nelze|zadej|spatn|špatn|nerovnost|invalid|error/i;' +
      'function bodyText(){var b=document.body?document.body.cloneNode(true):null;if(!b)return "";Array.prototype.forEach.call(b.querySelectorAll("select,script,style"),function(n){n.remove();});return (b.innerText||b.textContent||"").replace(/\\s+/g," ").trim();}' +
      'function trigger(){' +
      'var btn=document.querySelector("button[type=submit],input[type=submit],button:not([type=reset])");' +
      'if(btn)btn.click();' +
      'var f=document.querySelector("form");if(f&&(!btn||(btn.type||"").toLowerCase()!=="submit")){try{f.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));}catch(e){}}' +
      '}' +
      'function setInputs(val){' +
      'var ins=Array.prototype.slice.call(document.querySelectorAll("input")).filter(function(el){var t=(el.type||"text").toLowerCase();return t!=="hidden"&&t!=="submit"&&t!=="button"&&t!=="reset"&&t!=="checkbox"&&t!=="radio";});' +
      'ins.forEach(function(el){el.value=val;el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}));});' +
      'return ins.length;' +
      '}' +
      'if(sels.length){' +
      'var sel=sels[0];var opts=Array.prototype.slice.call(sel.options||[]);res.optionCount=opts.length;' +
      'var seen=[];for(var i=0;i<Math.min(opts.length,6);i++){sel.value=opts[i].value;sel.dispatchEvent(new Event("change",{bubbles:true}));var bt=bodyText();if(seen.indexOf(bt)===-1)seen.push(bt);}' +
      'res.selectChanged=seen.length>1;' +
      'if(opts.length){sel.value=opts[0].value;sel.dispatchEvent(new Event("change",{bubbles:true}));}' +
      '}' +
      'var baseTxt=bodyText();' +
      'alerts.length=0;setInputs("-5");trigger();' +
      'var negTxt=bodyText()+" "+alerts.join(" ");' +
      'res.negWarn=warnRe.test(negTxt)||(negTxt!==baseTxt&&!/\\d+[.,]\\d{2}/.test(negTxt.slice(baseTxt.length)));' +
      'alerts.length=0;setInputs("abc");trigger();' +
      'var abcTxt=bodyText()+" "+alerts.join(" ");' +
      'res.abcWarn=warnRe.test(abcTxt)||(abcTxt!==baseTxt&&!/\\d+[.,]\\d{2}/.test(abcTxt.slice(baseTxt.length)));' +
      'alerts.length=0;setInputs("5");trigger();' +
      'var okTxt=bodyText();res.sampleOut=okTxt.slice(0,220);' +
      'res.validNumeric=/\\d+(?:[.,]\\d+)?/.test(okTxt)&&!warnRe.test(alerts.join(" "));' +
      '}catch(err){res.ok=false;res.error=String(err&&err.message||err);}' +
      'window.parent.postMessage({type:"prg-grade",testId:ID,res:res},"*");' +
      '}' +
      'if(document.readyState==="complete")setTimeout(runTests,60);else window.addEventListener("load",function(){setTimeout(runTests,60);});' +
      '})();<\/script>';

    if (/<\/body>/i.test(docHtml)) docHtml = docHtml.replace(/<\/body>/i, harness + '</body>');
    else docHtml += harness;

    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts allow-forms');
    frame.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:640px;height:400px;opacity:0;pointer-events:none;';
    let done = false;
    const finish = (res) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      window.removeEventListener('message', onMsg);
      frame.remove();
      resolve(res);
    };
    const onMsg = (ev) => {
      if (ev.data && ev.data.type === 'prg-grade' && ev.data.testId === testId) {
        finish(ev.data.res || {});
      }
    };
    const timer = setTimeout(() => {
      finish({ ok: false, error: 'Časový limit při testování JS v sandboxu.', selectCount: 0, selectChanged: false, negWarn: false, abcWarn: false, validNumeric: false });
    }, 2500);
    window.addEventListener('message', onMsg);
    frame.srcdoc = docHtml;
    document.body.appendChild(frame);
  });
}

async function gradePrgProject(q, state) {
  const engine = (q && q.ide && q.ide.engine) || 'c';
  const files = state.files || {};
  const items = [];

  function checkC(cCode, defaultStdin) {
    const hasComments = /\/\/[^\n]{3,}|\/\*[\s\S]{4,}?\*\//.test(cCode);
    items.push({
      ok: hasComments,
      title: 'Komentáře v C kódu',
      detail: hasComments ? 'Nalezeny vysvětlující komentáře (// nebo /* ... */).' : 'Doplňte do C programu vysvětlující komentáře (/* ... */ nebo //).'
    });

    const baseStdin = (defaultStdin && defaultStdin.trim() ? defaultStdin : '1\n5\nn\n');
    const lines = baseStdin.trim().split(/\r?\n/).filter(Boolean);
    const runValid = runCProgram(cCode, baseStdin);
    const hasNumericOut = runValid.ok && runValid.exitCode === 0 && /\d/.test(runValid.stdout) && runValid.stdout.trim().length > 0;
    items.push({
      ok: hasNumericOut,
      title: 'Výpočet pro kladný vstup v C',
      detail: hasNumericOut
        ? 'Program doběhl bez chyby a vypsal číselný výsledek.'
        : (runValid.error ? 'Chyba běhu: ' + runValid.error : 'Program pro platný vstup nevypisuje číselný výsledek.')
    });

    const hasScanfGuard = /scanf\s*\([^;]*\)\s*(?:!=|<|<=|==)/.test(cCode);
    const hasPosGuard = /(?:<=|<|>|>=)\s*0|0\s*(?:>=|>|<|<=)/.test(cCode);
    const negInputs = [
      lines.length >= 3 ? [lines[0], '-5', ...lines.slice(1)].join('\n') + '\n' : '-5\n' + baseStdin,
      '-5\n' + baseStdin
    ];
    const abcInputs = [
      lines.length >= 3 ? [lines[0], 'abc', ...lines.slice(1)].join('\n') + '\n' : 'abc\n' + baseStdin,
      'abc\n' + baseStdin
    ];
    const warnRe = /chyb|neplat|kladn|zapor|zápor|vetsi|větší|spatn|špatn|cislo|číslo|nelze|znovu|oprav|nerovnost|error|invalid/i;
    const negRuns = negInputs.map((st) => runCProgram(cCode, st));
    const abcRuns = abcInputs.map((st) => runCProgram(cCode, st));
    const negHandled = negRuns.some((r) => !r.error && warnRe.test(r.stdout));
    const abcHandled = abcRuns.some((r) => !r.error && warnRe.test(r.stdout));
    const valOk = hasScanfGuard && hasPosGuard && negHandled && abcHandled;
    items.push({
      ok: valOk,
      title: 'Ošetření záporného (-5) a nečíselného (abc) vstupu',
      detail: valOk
        ? 'Kontrola scanf(...) i kladnosti (<= 0) správně odhalí neplatné vstupy a vypíše varování.'
        : 'Zkontrolujte návratovou hodnotu scanf(...) != 1, podmínku <= 0 a výpis varování při chybném vstupu (-5 i abc).'
    });

    const hasLoopKeyword = /\bdo\s*\{[\s\S]*\}\s*while|\bwhile\s*\((?![^)]*getchar)/.test(cCode);
    const lastLine = lines[lines.length - 1] || '';
    const repeatStdin = /^[nN]$/.test(lastLine)
      ? [...lines.slice(0, -1), 'a', ...lines].join('\n') + '\n'
      : baseStdin + 'a\n' + baseStdin;
    const repRun = runCProgram(cCode, repeatStdin);
    const loopOk = hasLoopKeyword && repRun.ok && repRun.stdout.length > runValid.stdout.length;
    items.push({
      ok: loopOk,
      title: 'Cyklus opakování výpočtu (do-while / while)',
      detail: loopOk
        ? 'Program po zadání opakování provede další výpočet a na konci čistě skončí.'
        : 'Přidejte cyklus do-while / while pro opakování výpočtu na přání uživatele.'
    });
  }

  async function checkJs() {
    const htmlStr = Object.keys(files).filter((k) => /\.x?html?$/i.test(k)).map((k) => files[k]).join('\n');
    const jsInline = [];
    htmlStr.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gi, (_, body) => { if (body.trim()) jsInline.push(body); return ''; });
    const jsExternal = Object.keys(files).filter((k) => /\.js$/i.test(k)).map((k) => files[k]).join('\n');
    const allJs = jsInline.join('\n') + '\n' + jsExternal;

    const hasComments = /\/\/[^\n]{3,}|\/\*[\s\S]{4,}?\*\//.test(allJs);
    items.push({
      ok: hasComments,
      title: 'Komentáře v JavaScriptu',
      detail: hasComments ? 'JS kód obsahuje popisné komentáře.' : 'Doplňte komentáře (// nebo /* ... */) do JavaScriptu.'
    });

    const domRes = await testJsInSandboxIframe(files);
    const formulaOk = domRes.selectCount > 0 && domRes.optionCount >= 2 && domRes.selectChanged;
    items.push({
      ok: formulaOk,
      title: 'Výběr útvaru (<select>) a dynamické zobrazení vzorců',
      detail: formulaOk
        ? 'Nalezeno <select> (' + domRes.optionCount + ' možností) a změna výběru dynamicky mění zobrazené vzorce.'
        : 'Použijte <select> se seznamem útvarů/těles a aktualizujte text vzorců při události change.'
    });

    const hasStaticVal = /isNaN|Number\.isNaN|<=\s*0|<\s*0/.test(allJs);
    const valJsOk = hasStaticVal && domRes.negWarn && domRes.abcWarn;
    items.push({
      ok: valJsOk,
      title: 'Kontrola nečíselných a záporných vstupů v JS',
      detail: valJsOk
        ? 'Validace (isNaN / <= 0) reaguje varováním na vstup „-5“ i „abc“.'
        : 'Ošetřete nečíselné (isNaN) a nekladné (<= 0) vstupy srozumitelnou chybovou hláškou.'
    });

    const hasMathFmt = /Math\.|toFixed|innerHTML|textContent/.test(allJs);
    const calcOk = hasMathFmt && domRes.validNumeric;
    items.push({
      ok: calcOk,
      title: 'Výpočet a formátovaný výstup do stránky',
      detail: calcOk
        ? 'Výpočet pro kladný vstup vrací číselný výsledek.'
        : 'Zkontrolujte výpočet (Math.PI, toFixed) a zápis výsledku do DOM prvku.'
    });
  }

  function checkWeb() {
    const idxRaw = files['index.html'] || '';
    const varA = files['varianta-a.php'] || '';
    const varB = files['varianta-b.php'] || '';
    const cssA = files['styl-a.css'] || '';
    const cssB = files['styl-b.css'] || '';
    const menuPhp = files['menu.php'] || '';
    const renderedA = renderPhpWebFile(files, 'varianta-a.php', { injectBridge: false });
    const renderedB = renderPhpWebFile(files, 'varianta-b.php', { injectBridge: false });

    function isValidXhtml(src) {
      if (!src || !src.trim()) return { ok: false, why: 'soubor je prázdný' };
      if (!/<!DOCTYPE\s+html/i.test(src)) return { ok: false, why: 'chybí <!DOCTYPE html ...>' };
      if (!/<html[\s>]/i.test(src) || !/<body[\s>]/i.test(src)) return { ok: false, why: 'chybí <html> nebo <body>' };
      const tags = src.match(/<\/?[A-Za-z][A-Za-z0-9]*/g) || [];
      const upper = tags.find((t) => /[A-Z]/.test(t.replace(/^<\/?/, '')));
      if (upper) return { ok: false, why: 'XHTML vyžaduje malá písmena v tazích (nalezeno ' + upper + ')' };
      const voids = src.match(/<(?:meta|link|img|br|hr|input)\b[^>]*>/gi) || [];
      const unclosed = voids.find((v) => !/\/\s*>$/.test(v));
      if (unclosed) return { ok: false, why: 'párově neuzavřený prázdný tag: ' + unclosed.slice(0, 45) };
      return { ok: true };
    }

    const xIdx = isValidXhtml(idxRaw);
    const xA = isValidXhtml(renderedA);
    const xB = isValidXhtml(renderedB);
    const xOk = xIdx.ok && xA.ok && xB.ok;
    items.push({
      ok: xOk,
      title: 'Validní XHTML syntaxe (DOCTYPE, malá písmena, uzavřené tagy />)',
      detail: xOk
        ? 'index.html, varianta-a.php i varianta-b.php splňují pravidla XHTML.'
        : ['index.html: ' + (xIdx.ok ? 'OK' : xIdx.why), 'varianta-a.php: ' + (xA.ok ? 'OK' : xA.why), 'varianta-b.php: ' + (xB.ok ? 'OK' : xB.why)].join(' · ')
    });

    const linksA = /<a\b[^>]*href\s*=\s*(['"])[^'"]*varianta-a/i.test(idxRaw);
    const linksB = /<a\b[^>]*href\s*=\s*(['"])[^'"]*varianta-b/i.test(idxRaw);
    items.push({
      ok: linksA && linksB,
      title: 'Úvodní rozcestník (index.html) propojuje obě varianty',
      detail: (linksA && linksB)
        ? 'index.html obsahuje odkazy na varianta-a.php i varianta-b.php.'
        : 'V index.html musí být odkazy <a href="..."> na obě varianty (varianta-a.php a varianta-b.php).'
    });

    const aFixedW = /(?:width|max-width)\s*:\s*\d{3,4}px/i.test(cssA);
    const aCenter = /margin\s*:\s*0?\s*auto|margin-left\s*:\s*auto/i.test(cssA);
    const aHoriz = /display\s*:\s*(?:flex|inline-block|inline|table-cell)|float\s*:\s*left/i.test(cssA);
    const varAOk = /styl-a\.css/i.test(varA) && aFixedW && aCenter && aHoriz;
    items.push({
      ok: varAOk,
      title: 'Varianta A: pevná šířka (px), vycentrování a vodorovné horní menu',
      detail: varAOk
        ? 'styl-a.css definuje pevnou šířku v px, margin: 0 auto a vodorovné menu.'
        : 'Zkontrolujte v varianta-a.php odkaz na styl-a.css a v styl-a.css pevnou šířku (např. 960px), margin: 0 auto a vodorovné menu.'
    });

    const bFluid = /(?:width|max-width)\s*:\s*(?:100%|9\d%|100vw)|display\s*:\s*flex/i.test(cssB) && !/width\s*:\s*960px/i.test(cssB);
    const bDiff = cssB.trim().length > 40 && cssB.trim() !== cssA.trim();
    const bSide = /flex|aside|sidebar|nav|display\s*:\s*block/i.test(cssB);
    const varBOk = /styl-b\.css/i.test(varB) && bFluid && bDiff && bSide;
    items.push({
      ok: varBOk,
      title: 'Varianta B: fluidní šířka dle okna (%), svislé boční menu a odlišný design',
      detail: varBOk
        ? 'styl-b.css používá fluidní šířku, boční navigaci a vizuálně odlišný styl.'
        : 'Zkontrolujte v styl-b.css fluidní šířku (např. width: 100%), svislé boční menu a odlišný vzhled oproti styl-a.css.'
    });

    const incMenuA = /<\?php[\s\S]*(?:include|require)(?:_once)?\s*\(?\s*['"](?:\.\/)?menu\.php['"]/i.test(varA);
    const incMenuB = /<\?php[\s\S]*(?:include|require)(?:_once)?\s*\(?\s*['"](?:\.\/)?menu\.php['"]/i.test(varB);
    const hasMenuLinks = /<a\b[^>]*href=/i.test(menuPhp);
    const incPatA = /paticka\.php/i.test(varA);
    const incPatB = /paticka\.php/i.test(varB);
    const phpModOk = hasMenuLinks && incMenuA && incMenuB && incPatA && incPatB;
    items.push({
      ok: phpModOk,
      title: 'PHP modularizace (include menu.php a paticka.php na podstránkách)',
      detail: phpModOk
        ? 'Oba soubory variant vkládají sdílené menu.php i paticka.php přes PHP include/require.'
        : 'Použijte <?php include \'menu.php\'; ?> a <?php include \'paticka.php\'; ?> v obou souborech varianta-a.php a varianta-b.php.'
    });

    const copyRe = /(?:©|&copy;|Copyright)\s*(?:\d{4})?/i;
    const authorRe = /[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][a-záčďéěíňóřšťúůýž]{1,}\s+[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][a-záčďéěíňóřšťúůýž]{1,}/;
    const footAOk = copyRe.test(renderedA) && authorRe.test(renderedA);
    const footBOk = copyRe.test(renderedB) && authorRe.test(renderedB);
    items.push({
      ok: footAOk && footBOk,
      title: 'Copyright a celé jméno autora na podstránkách',
      detail: (footAOk && footBOk)
        ? 'Po vyhodnocení PHP obsahují obě podstránky symbol copyrightu © a celé jméno autora.'
        : 'Doplňte do patičky copyright (© + rok) a celé jméno autora (jméno a příjmení).'
    });
  }

  if (engine === 'c') {
    const cKey = Object.keys(files).find((k) => /\.c$/i.test(k)) || Object.keys(files)[0];
    checkC(files[cKey] || '', q.ide && q.ide.defaultStdin);
  } else if (engine === 'js') {
    await checkJs();
  } else if (engine === 'c_js') {
    const cKey = Object.keys(files).find((k) => /\.c$/i.test(k));
    checkC(cKey ? (files[cKey] || '') : '', q.ide && q.ide.defaultStdin);
    await checkJs();
  } else if (engine === 'web') {
    checkWeb();
  }

  const passed = items.filter((x) => x.ok).length;
  return { passed: passed, total: items.length, items: items };
}

/* ======================================================================
   Zvýraznění syntaxe, živá diagnostika, chytré psaní a PRG IDE / #/editor
   ====================================================================== */
function inferFileLang(filename) {
  const fn = String(filename || '').toLowerCase();
  if (/\.(c|h)$/.test(fn)) return 'c';
  if (/\.m?js$/.test(fn)) return 'js';
  if (/\.css$/.test(fn)) return 'css';
  if (/\.php$/.test(fn)) return 'php';
  if (/\.xhtml$/.test(fn)) return 'xhtml';
  if (/\.html?$/.test(fn)) return 'html';
  return 'txt';
}

function validateSandboxFilename(name, existingNames) {
  const clean = String(name || '').trim();
  if (!clean) return 'Zadejte název souboru.';
  if (clean.includes('/') || clean.includes('\\') || clean.includes('..')) {
    return 'Název nesmí obsahovat lomítka ani „..“.';
  }
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,47}\.(?:c|h|js|html?|xhtml|css|php|svg|txt)$/i.test(clean)) {
    return 'Použijte bezpečný název s příponou .c, .h, .js, .html, .xhtml, .css, .php, .svg nebo .txt.';
  }
  const low = clean.toLowerCase();
  if (Array.isArray(existingNames) && existingNames.some((n) => String(n).toLowerCase() === low)) {
    return 'Soubor s tímto názvem už v projektu existuje.';
  }
  return '';
}

function starterContentForNewFile(filename) {
  const lang = inferFileLang(filename);
  if (lang === 'c') return '/* ' + filename + ' */\n#include <stdio.h>\n\n';
  if (lang === 'js') return '// ' + filename + '\n\'use strict\';\n\n';
  if (lang === 'css') return '/* ' + filename + ' */\n';
  if (lang === 'php') {
    return '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"\n  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">\n<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="cs" lang="cs">\n<head>\n  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />\n  <title>' + filename + '</title>\n</head>\n<body>\n  <?php echo "<p>Nová PHP stránka</p>"; ?>\n</body>\n</html>\n';
  }
  if (lang === 'xhtml' || lang === 'html') {
    return '<!doctype html>\n<html lang="cs">\n<head>\n  <meta charset="utf-8">\n  <title>' + filename + '</title>\n</head>\n<body>\n  <h1>' + filename + '</h1>\n</body>\n</html>\n';
  }
  return '';
}

function escHtmlStr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function tokWrap(cls, text) {
  if (!text) return '';
  const safe = escHtmlStr(text);
  return cls ? '<span class="' + cls + '">' + safe + '</span>' : safe;
}

const HL_C_KW = new Set(['if', 'else', 'switch', 'case', 'default', 'break', 'continue', 'for', 'while', 'do', 'return', 'sizeof', 'struct', 'typedef', 'enum', 'union', 'goto']);
const HL_C_TYPES = new Set(['void', 'int', 'float', 'double', 'char', 'long', 'short', 'unsigned', 'signed', 'const', 'static', 'volatile', 'extern', 'inline', 'bool', '_Bool', 'size_t']);
const HL_C_BUILTINS = new Set(['printf', 'scanf', 'getchar', 'putchar', 'puts', 'fgets', 'sqrt', 'pow', 'fabs', 'abs', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'atan2', 'ceil', 'floor', 'round', 'log', 'log10', 'exp', 'M_PI', 'M_E', 'EOF', 'NULL', 'stdin', 'stdout', 'true', 'false']);

const HL_JS_KW = new Set(['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue', 'return', 'function', 'const', 'let', 'var', 'new', 'try', 'catch', 'finally', 'throw', 'typeof', 'instanceof', 'in', 'of', 'class', 'extends', 'import', 'export', 'true', 'false', 'null', 'undefined', 'this', 'async', 'await', 'void', 'delete']);
const HL_JS_TYPES = new Set(['document', 'window', 'console', 'Math', 'Number', 'String', 'Boolean', 'Array', 'Object', 'JSON', 'Date', 'RegExp', 'Error', 'Promise', 'isNaN', 'isFinite', 'parseInt', 'parseFloat', 'alert', 'confirm', 'setTimeout', 'setInterval']);

const HL_PHP_KW = new Set(['include', 'include_once', 'require', 'require_once', 'echo', 'print', 'if', 'else', 'elseif', 'while', 'for', 'foreach', 'as', 'switch', 'case', 'default', 'break', 'continue', 'return', 'function', 'class', 'new', 'true', 'false', 'null', 'array', 'isset', 'empty', 'unset', 'public', 'private', 'protected']);
const HL_PHP_TYPES = new Set(['date', 'basename', 'htmlspecialchars', 'strlen', 'count', 'trim', 'explode', 'implode', 'sprintf', 'str_replace', 'int', 'float', 'string', 'bool']);

const HL_CSS_VAL_KW = new Set(['auto', 'none', 'block', 'flex', 'inline-block', 'inline', 'inline-flex', 'grid', 'table', 'solid', 'dashed', 'dotted', 'bold', 'italic', 'normal', 'center', 'left', 'right', 'inherit', 'initial', 'transparent', 'nowrap', 'wrap', 'pointer', 'hidden', 'visible', 'border-box', 'content-box', 'sans-serif', 'serif', 'monospace', 'relative', 'absolute', 'fixed', 'sticky', 'stretch']);

function highlightC(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  let lineStart = true;
  while (i < n) {
    const ch = src[i];
    if (ch === '\n') { out += '\n'; i++; lineStart = true; continue; }
    if (ch === ' ' || ch === '\t') {
      let j = i;
      while (j < n && (src[j] === ' ' || src[j] === '\t')) j++;
      out += escHtmlStr(src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '/' && src[i + 1] === '/') {
      let j = i;
      while (j < n && src[j] !== '\n') j++;
      out += tokWrap('tok-com', src.slice(i, j));
      i = j;
      lineStart = false;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      const j = end === -1 ? n : end + 2;
      out += tokWrap('tok-com', src.slice(i, j));
      i = j;
      lineStart = false;
      continue;
    }
    if (lineStart && ch === '#') {
      let j = i + 1;
      while (j < n && (src[j] === ' ' || src[j] === '\t')) j++;
      while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
      out += tokWrap('tok-meta', src.slice(i, j));
      i = j;
      lineStart = false;
      const wsStart = i;
      while (i < n && (src[i] === ' ' || src[i] === '\t')) i++;
      if (i > wsStart) out += escHtmlStr(src.slice(wsStart, i));
      if (src[i] === '<') {
        const gt = src.indexOf('>', i + 1);
        const nl = src.indexOf('\n', i + 1);
        if (gt !== -1 && (nl === -1 || gt < nl)) {
          out += tokWrap('tok-str', src.slice(i, gt + 1));
          i = gt + 1;
        }
      }
      continue;
    }
    lineStart = false;
    if (ch === '"' || ch === '\'') {
      let j = i + 1;
      while (j < n && src[j] !== ch && src[j] !== '\n') {
        if (src[j] === '\\' && j + 1 < n) j += 2;
        else j++;
      }
      if (j < n && src[j] === ch) j++;
      out += tokWrap('tok-str', src.slice(i, j));
      i = j;
      continue;
    }
    if ((ch >= '0' && ch <= '9') || (ch === '.' && src[i + 1] >= '0' && src[i + 1] <= '9')) {
      const rest = src.slice(i);
      const m = /^(?:0[xX][0-9a-fA-F]+[uUlL]*|(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?[fFlLuU]*)/.exec(rest);
      if (m) {
        out += tokWrap('tok-num', m[0]);
        i += m[0].length;
        continue;
      }
    }
    if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === '_') {
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
      const word = src.slice(i, j);
      const cls = HL_C_KW.has(word) ? 'tok-kw' : HL_C_TYPES.has(word) ? 'tok-type' : HL_C_BUILTINS.has(word) ? 'tok-attr' : '';
      out += tokWrap(cls, word);
      i = j;
      continue;
    }
    if ('+-*/%<>=!&|^~?:,;(){}[]'.includes(ch)) {
      out += tokWrap('tok-pun', ch);
      i++;
      continue;
    }
    out += escHtmlStr(ch);
    i++;
  }
  return out;
}

function highlightJS(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  let prevTok = '';
  let afterDot = false;
  while (i < n) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      let j = i;
      while (j < n && (src[j] === ' ' || src[j] === '\t' || src[j] === '\r' || src[j] === '\n')) j++;
      out += escHtmlStr(src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '/' && src[i + 1] === '/') {
      let j = i;
      while (j < n && src[j] !== '\n') j++;
      out += tokWrap('tok-com', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      const j = end === -1 ? n : end + 2;
      out += tokWrap('tok-com', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '/' && (!prevTok || '=([,:!&|?;{}return'.includes(prevTok))) {
      let j = i + 1;
      let inClass = false;
      let closed = false;
      while (j < n && src[j] !== '\n') {
        if (src[j] === '\\' && j + 1 < n) { j += 2; continue; }
        if (src[j] === '[') inClass = true;
        else if (src[j] === ']' && inClass) inClass = false;
        else if (src[j] === '/' && !inClass) { j++; closed = true; break; }
        j++;
      }
      if (closed) {
        while (j < n && /[a-z]/i.test(src[j])) j++;
        out += tokWrap('tok-str', src.slice(i, j));
        i = j;
        prevTok = 'r';
        afterDot = false;
        continue;
      }
    }
    if (ch === '"' || ch === '\'' || ch === '`') {
      let j = i + 1;
      while (j < n && src[j] !== ch) {
        if (src[j] === '\n' && ch !== '`') break;
        if (src[j] === '\\' && j + 1 < n) j += 2;
        else j++;
      }
      if (j < n && src[j] === ch) j++;
      out += tokWrap('tok-str', src.slice(i, j));
      i = j;
      prevTok = 's';
      afterDot = false;
      continue;
    }
    if ((ch >= '0' && ch <= '9') || (ch === '.' && src[i + 1] >= '0' && src[i + 1] <= '9')) {
      const rest = src.slice(i);
      const m = /^(?:0[xX][0-9a-fA-F]+|(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?)/.exec(rest);
      if (m) {
        out += tokWrap('tok-num', m[0]);
        i += m[0].length;
        prevTok = '0';
        afterDot = false;
        continue;
      }
    }
    if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === '_' || ch === '$') {
      let j = i;
      while (j < n && /[A-Za-z0-9_$]/.test(src[j])) j++;
      const word = src.slice(i, j);
      let cls = '';
      if (afterDot) cls = 'tok-attr';
      else if (HL_JS_KW.has(word)) cls = 'tok-kw';
      else if (HL_JS_TYPES.has(word)) cls = 'tok-type';
      out += tokWrap(cls, word);
      i = j;
      prevTok = word === 'return' || word === 'case' ? 'return' : 'x';
      afterDot = false;
      continue;
    }
    afterDot = ch === '.';
    if ('+-*/%<>=!&|^~?:,;(){}[]'.includes(ch)) {
      out += tokWrap('tok-pun', ch);
      prevTok = ch;
      i++;
      continue;
    }
    out += escHtmlStr(ch);
    prevTok = ch;
    i++;
  }
  return out;
}

function highlightCSS(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  let braceDepth = 0;
  let expectProp = true;
  while (i < n) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      let j = i;
      while (j < n && (src[j] === ' ' || src[j] === '\t' || src[j] === '\r' || src[j] === '\n')) j++;
      out += escHtmlStr(src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      const j = end === -1 ? n : end + 2;
      out += tokWrap('tok-com', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '"' || ch === '\'') {
      let j = i + 1;
      while (j < n && src[j] !== ch && src[j] !== '\n') {
        if (src[j] === '\\' && j + 1 < n) j += 2;
        else j++;
      }
      if (j < n && src[j] === ch) j++;
      out += tokWrap('tok-str', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '@') {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_-]/.test(src[j])) j++;
      out += tokWrap('tok-meta', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '!' && /^!important\b/i.test(src.slice(i))) {
      out += tokWrap('tok-meta', src.slice(i, i + 10));
      i += 10;
      continue;
    }
    if (ch === '{') { braceDepth++; expectProp = true; out += tokWrap('tok-pun', '{'); i++; continue; }
    if (ch === '}') { braceDepth = Math.max(0, braceDepth - 1); expectProp = true; out += tokWrap('tok-pun', '}'); i++; continue; }
    if (ch === ':') {
      if (braceDepth > 0 && expectProp) {
        expectProp = false;
        out += tokWrap('tok-pun', ':');
        i++;
      } else {
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_-]/.test(src[j])) j++;
        out += j > i + 1 ? tokWrap('tok-kw', src.slice(i, j)) : tokWrap('tok-pun', ':');
        i = j;
      }
      continue;
    }
    if (ch === ';') { expectProp = true; out += tokWrap('tok-pun', ';'); i++; continue; }
    if (ch === '#' && braceDepth > 0) {
      const hm = /^#[0-9a-fA-F]{3,8}/.exec(src.slice(i));
      if (hm) { out += tokWrap('tok-num', hm[0]); i += hm[0].length; continue; }
    }
    if (braceDepth === 0 && (ch === '#' || ch === '.')) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_-]/.test(src[j])) j++;
      out += tokWrap('tok-attr', src.slice(i, j));
      i = j;
      continue;
    }
    if ((ch >= '0' && ch <= '9') || (ch === '-' && src[i + 1] >= '0' && src[i + 1] <= '9') || (ch === '.' && src[i + 1] >= '0' && src[i + 1] <= '9')) {
      const nm = /^-?(?:\d+\.\d*|\.\d+|\d+)(?:%|px|em|rem|vh|vw|s|ms|deg|fr|pt|cm)?/i.exec(src.slice(i));
      if (nm) {
        out += tokWrap('tok-num', nm[0]);
        i += nm[0].length;
        continue;
      }
    }
    if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === '-' || ch === '_') {
      let j = i;
      while (j < n && /[A-Za-z0-9_-]/.test(src[j])) j++;
      const word = src.slice(i, j);
      let cls = '';
      if (braceDepth === 0) cls = 'tok-tag';
      else if (expectProp) cls = 'tok-attr';
      else if (HL_CSS_VAL_KW.has(word.toLowerCase())) cls = 'tok-kw';
      else cls = 'tok-type';
      out += tokWrap(cls, word);
      i = j;
      continue;
    }
    if (',()>+~*'.includes(ch)) {
      out += tokWrap('tok-pun', ch);
      i++;
      continue;
    }
    out += escHtmlStr(ch);
    i++;
  }
  return out;
}

function highlightPHPCode(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      let j = i;
      while (j < n && (src[j] === ' ' || src[j] === '\t' || src[j] === '\r' || src[j] === '\n')) j++;
      out += escHtmlStr(src.slice(i, j));
      i = j;
      continue;
    }
    if ((ch === '/' && src[i + 1] === '/') || ch === '#') {
      let j = i;
      while (j < n && src[j] !== '\n') j++;
      out += tokWrap('tok-com', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      const j = end === -1 ? n : end + 2;
      out += tokWrap('tok-com', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '"' || ch === '\'') {
      let j = i + 1;
      while (j < n && src[j] !== ch) {
        if (src[j] === '\\' && j + 1 < n) j += 2;
        else j++;
      }
      if (j < n && src[j] === ch) j++;
      out += tokWrap('tok-str', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '$') {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
      out += tokWrap('tok-attr', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch >= '0' && ch <= '9') {
      const m = /^(?:\d+\.\d*|\d+)/.exec(src.slice(i));
      if (m) { out += tokWrap('tok-num', m[0]); i += m[0].length; continue; }
    }
    if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === '_') {
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
      const word = src.slice(i, j);
      const low = word.toLowerCase();
      const cls = HL_PHP_KW.has(low) ? 'tok-kw' : HL_PHP_TYPES.has(low) ? 'tok-type' : '';
      out += tokWrap(cls, word);
      i = j;
      continue;
    }
    if ('+-*/%<>=!&|^~?:.,;(){}[]'.includes(ch)) {
      out += tokWrap('tok-pun', ch);
      i++;
      continue;
    }
    out += escHtmlStr(ch);
    i++;
  }
  return out;
}

function highlightHTML(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    if (src.slice(i, i + 5).toLowerCase() === '\x3c?php' || src.slice(i, i + 3) === '\x3c?=') {
      const openLen = src.slice(i, i + 3) === '\x3c?=' ? 3 : 5;
      out += tokWrap('tok-meta', src.slice(i, i + openLen));
      i += openLen;
      const closeIdx = src.indexOf('?>', i);
      if (closeIdx === -1) {
        out += highlightPHPCode(src.slice(i));
        i = n;
      } else {
        out += highlightPHPCode(src.slice(i, closeIdx)) + tokWrap('tok-meta', '?>');
        i = closeIdx + 2;
      }
      continue;
    }
    if (src.slice(i, i + 4) === '\x3c!--') {
      const end = src.indexOf('--\x3e', i + 4);
      const j = end === -1 ? n : end + 3;
      out += tokWrap('tok-com', src.slice(i, j));
      i = j;
      continue;
    }
    if (src.slice(i, i + 9) === '\x3c![CDATA[') {
      const end = src.indexOf(']]\x3e', i + 9);
      if (end === -1) {
        out += tokWrap('tok-meta', '\x3c![CDATA[') + escHtmlStr(src.slice(i + 9));
        i = n;
      } else {
        out += tokWrap('tok-meta', '\x3c![CDATA[') + escHtmlStr(src.slice(i + 9, end)) + tokWrap('tok-meta', ']]\x3e');
        i = end + 3;
      }
      continue;
    }
    if (src.slice(i, i + 2) === '<!' && /[A-Za-z]/.test(src[i + 2] || '')) {
      const end = src.indexOf('>', i + 2);
      const j = end === -1 ? n : end + 1;
      out += tokWrap('tok-meta', src.slice(i, j));
      i = j;
      continue;
    }
    if (src[i] === '<' && (src[i + 1] === '/' || /[A-Za-z]/.test(src[i + 1] || ''))) {
      const isClosing = src[i + 1] === '/';
      out += tokWrap('tok-pun', isClosing ? '</' : '<');
      i += isClosing ? 2 : 1;
      let tj = i;
      while (tj < n && /[A-Za-z0-9_:-]/.test(src[tj])) tj++;
      const tagName = src.slice(i, tj);
      const tagLow = tagName.toLowerCase();
      out += tokWrap('tok-tag', tagName);
      i = tj;
      let selfClosed = false;
      while (i < n) {
        if (src.slice(i, i + 5).toLowerCase() === '\x3c?php' || src.slice(i, i + 3) === '\x3c?=') {
          const openLen = src.slice(i, i + 3) === '\x3c?=' ? 3 : 5;
          out += tokWrap('tok-meta', src.slice(i, i + openLen));
          i += openLen;
          const ci = src.indexOf('?>', i);
          if (ci === -1) { out += highlightPHPCode(src.slice(i)); i = n; break; }
          out += highlightPHPCode(src.slice(i, ci)) + tokWrap('tok-meta', '?>');
          i = ci + 2;
          continue;
        }
        const c = src[i];
        if (c === '/' && src[i + 1] === '>') {
          selfClosed = true;
          out += tokWrap('tok-pun', '/>');
          i += 2;
          break;
        }
        if (c === '>') {
          out += tokWrap('tok-pun', '>');
          i++;
          break;
        }
        if (c === '"' || c === '\'') {
          let j = i + 1;
          while (j < n && src[j] !== c) j++;
          if (j < n && src[j] === c) j++;
          out += tokWrap('tok-str', src.slice(i, j));
          i = j;
          continue;
        }
        if (c === '=') {
          out += tokWrap('tok-pun', '=');
          i++;
          continue;
        }
        if (/[A-Za-z_:-]/.test(c)) {
          let j = i;
          while (j < n && /[A-Za-z0-9_:-]/.test(src[j])) j++;
          out += tokWrap('tok-attr', src.slice(i, j));
          i = j;
          continue;
        }
        out += escHtmlStr(c);
        i++;
      }
      if (!isClosing && !selfClosed && (tagLow === 'style' || tagLow === 'script')) {
        const endMarker = tagLow === 'style' ? '\x3c/style' : '\x3c/script';
        const closeTagPos = src.toLowerCase().indexOf(endMarker, i);
        const bodyEnd = closeTagPos === -1 ? n : closeTagPos;
        const innerBody = src.slice(i, bodyEnd);
        out += tagLow === 'style' ? highlightCSS(innerBody) : highlightJS(innerBody);
        i = bodyEnd;
      }
      continue;
    }
    if (src[i] === '&') {
      const em = /^&(?:[A-Za-z][A-Za-z0-9]*|#\d+|#x[0-9a-fA-F]+);/.exec(src.slice(i));
      if (em) {
        out += tokWrap('tok-meta', em[0]);
        i += em[0].length;
        continue;
      }
    }
    let j = i + 1;
    while (j < n && src[j] !== '<' && src[j] !== '&') j++;
    out += escHtmlStr(src.slice(i, j));
    i = j;
  }
  return out;
}

function highlightCode(code, lang) {
  const norm = String(code == null ? '' : code).replace(/\r\n?/g, '\n');
  const l = String(lang || '').toLowerCase();
  let html = '';
  if (l === 'c' || l === 'h') html = highlightC(norm);
  else if (l === 'js' || l === 'javascript') html = highlightJS(norm);
  else if (l === 'css') html = highlightCSS(norm);
  else if (l === 'html' || l === 'xhtml' || l === 'php') html = highlightHTML(norm);
  else html = escHtmlStr(norm);
  if (norm.endsWith('\n')) html += ' ';
  return html;
}

/* ======================================================================
   Živá diagnostika chyb s čísly řádků (runLiveDiagnostics)
   ====================================================================== */
function runLiveDiagnostics(lang, code, runnerRes) {
  const src = String(code == null ? '' : code).replace(/\r\n?/g, '\n');
  const l = String(lang || '').toLowerCase();

  function scanBalance(text, opt) {
    const stack = [];
    const n = text.length;
    let i = 0;
    let line = 1;
    let lineStart = true;
    let prevTok = '';
    const lineOff = (opt && opt.lineOffset) || 0;
    const pairs = { '(': ')', '{': '}', '[': ']' };
    const closers = { ')': '(', '}': '{', ']': '[' };

    while (i < n) {
      const ch = text[i];
      if (ch === '\n') { line++; i++; lineStart = true; continue; }
      if (ch === ' ' || ch === '\t' || ch === '\r') { i++; continue; }

      if (opt.hashDirective && lineStart && ch === '#') {
        while (i < n && text[i] !== '\n') {
          if (text[i] === '\\' && text[i + 1] === '\n') { i += 2; line++; continue; }
          if (opt.blockComments && text[i] === '/' && text[i + 1] === '*') {
            const cLine = line + lineOff;
            i += 2;
            while (i < n && !(text[i] === '*' && text[i + 1] === '/')) {
              if (text[i] === '\n') line++;
              i++;
            }
            if (i >= n) return { ok: false, line: cLine, msg: 'Neuzavřený blokový komentář /* ... */' };
            i += 2;
            continue;
          }
          i++;
        }
        continue;
      }
      lineStart = false;

      if (opt.lineComments && ((ch === '/' && text[i + 1] === '/') || (opt.hashComments && ch === '#'))) {
        while (i < n && text[i] !== '\n') i++;
        continue;
      }
      if (opt.blockComments && ch === '/' && text[i + 1] === '*') {
        const cLine = line + lineOff;
        i += 2;
        while (i < n && !(text[i] === '*' && text[i + 1] === '/')) {
          if (text[i] === '\n') line++;
          i++;
        }
        if (i >= n) return { ok: false, line: cLine, msg: 'Neuzavřený blokový komentář /* ... */' };
        i += 2;
        continue;
      }
      if (opt.regex && ch === '/' && (!prevTok || '=([,:!&|?;{}return'.includes(prevTok))) {
        let j = i + 1;
        let inCls = false;
        let closed = false;
        while (j < n && text[j] !== '\n') {
          if (text[j] === '\\' && j + 1 < n) { j += 2; continue; }
          if (text[j] === '[') inCls = true;
          else if (text[j] === ']' && inCls) inCls = false;
          else if (text[j] === '/' && !inCls) { j++; closed = true; break; }
          j++;
        }
        if (closed) {
          i = j;
          while (i < n && /[a-z]/i.test(text[i])) i++;
          prevTok = 'r';
          continue;
        }
      }
      if (ch === '"' || ch === '\'' || (opt.backtick && ch === '`')) {
        const qLine = line + lineOff;
        const quote = ch;
        i++;
        let closed = false;
        while (i < n) {
          if (text[i] === '\n') {
            if (quote !== '`') break;
            line++;
            i++;
            continue;
          }
          if (text[i] === '\\' && i + 1 < n) {
            if (text[i + 1] === '\n') line++;
            i += 2;
            continue;
          }
          if (text[i] === quote) { closed = true; i++; break; }
          i++;
        }
        if (!closed) return { ok: false, line: qLine, msg: 'Neuzavřený řetězec (' + quote + ')' };
        prevTok = 's';
        continue;
      }
      if (pairs[ch]) {
        stack.push({ ch: ch, line: line + lineOff });
        prevTok = ch;
        i++;
        continue;
      }
      if (closers[ch]) {
        const top = stack.pop();
        if (!top || top.ch !== closers[ch]) {
          return { ok: false, line: line + lineOff, msg: 'Neočekávaná závorka „' + ch + '“' };
        }
        prevTok = ch;
        i++;
        continue;
      }
      if (/[A-Za-z0-9_$]/.test(ch)) {
        let j = i;
        while (j < n && /[A-Za-z0-9_$]/.test(text[j])) j++;
        const w = text.slice(i, j);
        prevTok = (w === 'return' || w === 'case') ? 'return' : 'x';
        i = j;
        continue;
      }
      prevTok = ch;
      i++;
    }
    if (stack.length) {
      const top = stack[stack.length - 1];
      return { ok: false, line: top.line, msg: 'Neuzavřená závorka „' + top.ch + '“ (očekáváno „' + pairs[top.ch] + '“)' };
    }
    return { ok: true, line: null, msg: 'Bez syntaktických chyb' };
  }

  function diagJS(jsText, lineOff, res) {
    const bal = scanBalance(jsText, {
      lineComments: true, blockComments: true, singleQuote: true, doubleQuote: true, backtick: true, regex: true, lineOffset: lineOff
    });
    if (!bal.ok) return bal;
    try {
      new Function(jsText);
    } catch (synErr) {
      let errLine = null;
      if (typeof synErr.lineNumber === 'number' && synErr.lineNumber > 0) {
        errLine = Math.max(1, synErr.lineNumber - 2) + lineOff;
      } else if (synErr.stack) {
        const sm = /<anonymous>:(\d+)/.exec(String(synErr.stack));
        if (sm) errLine = Math.max(1, Number(sm[1]) - 2) + lineOff;
      }
      if (errLine == null) {
        const lines = jsText.split('\n');
        if (lines.length <= 250) {
          for (let li = 0; li < lines.length; li++) {
            const probe = lines.map((ln, idx) => (idx === li ? '' : ln)).join('\n');
            try {
              new Function(probe);
              errLine = li + 1 + lineOff;
              break;
            } catch (e2) { /* continue */ }
          }
        }
      }
      return { ok: false, line: errLine || (1 + lineOff), msg: 'Chyba JS: ' + (synErr.message || String(synErr)) };
    }
    if (res && res.jsError) {
      return { ok: false, line: res.jsErrorLine || null, msg: 'Chyba běhu JS: ' + res.jsError };
    }
    return { ok: true, line: null, msg: 'Bez syntaktických chyb' };
  }

  function diagCSS(cssText, lineOff) {
    return scanBalance(cssText, {
      lineComments: false, blockComments: true, singleQuote: true, doubleQuote: true, backtick: false, regex: false, lineOffset: lineOff
    });
  }

  const HTML_VOIDS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  function diagHTML(htmlText, strictXhtml) {
    const stack = [];
    const n = htmlText.length;
    let i = 0;
    let line = 1;
    function countLinesTo(endIdx) {
      let cur = line;
      for (let k = i; k < endIdx; k++) if (htmlText[k] === '\n') cur++;
      return cur;
    }
    while (i < n) {
      if (htmlText[i] === '\n') { line++; i++; continue; }
      if (htmlText.slice(i, i + 4) === '\x3c!--') {
        const end = htmlText.indexOf('--\x3e', i + 4);
        if (end === -1) return { ok: false, line: line, msg: 'Neuzavřený HTML komentář' };
        line = countLinesTo(end + 3);
        i = end + 3;
        continue;
      }
      if (htmlText.slice(i, i + 9) === '\x3c![CDATA[') {
        const end = htmlText.indexOf(']]\x3e', i + 9);
        if (end === -1) return { ok: false, line: line, msg: 'Neuzavřená sekce CDATA' };
        line = countLinesTo(end + 3);
        i = end + 3;
        continue;
      }
      if (htmlText.slice(i, i + 2) === '<!') {
        const end = htmlText.indexOf('>', i + 2);
        if (end === -1) return { ok: false, line: line, msg: 'Neuzavřená deklarace <!DOCTYPE>' };
        line = countLinesTo(end + 1);
        i = end + 1;
        continue;
      }
      if (htmlText[i] === '<' && (htmlText[i + 1] === '/' || /[A-Za-z]/.test(htmlText[i + 1] || ''))) {
        const tagLine = line;
        const isClosing = htmlText[i + 1] === '/';
        let j = i + (isClosing ? 2 : 1);
        let nameEnd = j;
        while (nameEnd < n && /[A-Za-z0-9_:-]/.test(htmlText[nameEnd])) nameEnd++;
        const tagName = htmlText.slice(j, nameEnd);
        const tagLow = tagName.toLowerCase();
        j = nameEnd;
        let q = null;
        let closedTag = false;
        let selfClosed = false;
        while (j < n) {
          const ch = htmlText[j];
          if (ch === '\n') line++;
          if (q) {
            if (ch === q) q = null;
            j++;
            continue;
          }
          if (ch === '"' || ch === '\'') { q = ch; j++; continue; }
          if (ch === '/' && htmlText[j + 1] === '>') { selfClosed = true; closedTag = true; j += 2; break; }
          if (ch === '>') { closedTag = true; j++; break; }
          j++;
        }
        if (!closedTag) return { ok: false, line: tagLine, msg: 'Neuzavřená značka <' + tagName + ' (chybí >)' };
        i = j;

        if (!isClosing && !selfClosed && (tagLow === 'style' || tagLow === 'script')) {
          const endMarker = tagLow === 'style' ? '\x3c/style' : '\x3c/script';
          const closeIdx = htmlText.toLowerCase().indexOf(endMarker, i);
          if (closeIdx === -1) return { ok: false, line: tagLine, msg: 'Neuzavřený tag <' + tagName + '>' };
          const inner = htmlText.slice(i, closeIdx);
          if (tagLow === 'style') {
            const cr = diagCSS(inner, line - 1);
            if (!cr.ok) return cr;
          } else {
            const cleanedJs = inner
              .replace(/\/\/\s*\x3c!\[CDATA\[/g, '')
              .replace(/\x3c!\[CDATA\[/g, '')
              .replace(/\/\/\s*\]\]>/g, '')
              .replace(/\]\]>/g, '');
            const jr = diagJS(cleanedJs, line - 1, null);
            if (!jr.ok) return jr;
          }
          line = countLinesTo(closeIdx);
          const closeGt = htmlText.indexOf('>', closeIdx);
          if (closeGt === -1) return { ok: false, line: line, msg: 'Neuzavřený koncový tag </' + tagName + '>' };
          line = countLinesTo(closeGt + 1);
          i = closeGt + 1;
          continue;
        }

        if (isClosing) {
          if (!stack.length) return { ok: false, line: tagLine, msg: 'Neočekávaný uzavírací tag </' + tagName + '>' };
          const top = stack.pop();
          if (top.name !== tagLow) {
            return { ok: false, line: tagLine, msg: 'Nesoulad tagů: očekáváno </' + top.name + '> (otevřeno na ř. ' + top.line + '), nalezeno </' + tagName + '>' };
          }
        } else if (!selfClosed) {
          if (HTML_VOIDS.has(tagLow)) {
            if (strictXhtml) {
              return { ok: false, line: tagLine, msg: 'V XHTML musí být prázdný tag <' + tagName + ' /> uzavřen lomítkem' };
            }
          } else {
            stack.push({ name: tagLow, line: tagLine });
          }
        }
        continue;
      }
      i++;
    }
    if (stack.length) {
      const top = stack[stack.length - 1];
      return { ok: false, line: top.line, msg: 'Neuzavřený tag <' + top.name + '>' };
    }
    return { ok: true, line: null, msg: 'Bez syntaktických chyb' };
  }

  if (l === 'c' || l === 'h') {
    const bal = scanBalance(src, {
      lineComments: true, blockComments: true, singleQuote: true, doubleQuote: true, backtick: false, hashDirective: true, lineOffset: 0
    });
    if (!bal.ok) return bal;
    const parseRes = (runnerRes && !runnerRes.ok) ? runnerRes : runCProgram(src, '', { parseOnly: true });
    if (parseRes && !parseRes.ok && parseRes.error) {
      if (/Chybí funkce main\(\)/.test(parseRes.error) && runnerRes && runnerRes.skipMainCheck) {
        return { ok: true, line: null, msg: 'Bez syntaktických chyb' };
      }
      return { ok: false, line: parseRes.line || 1, msg: parseRes.error };
    }
    return { ok: true, line: null, msg: 'Bez syntaktických chyb' };
  }

  if (l === 'js' || l === 'javascript') {
    return diagJS(src, 0, runnerRes);
  }

  if (l === 'css') {
    return diagCSS(src, 0);
  }

  if (l === 'html' || l === 'xhtml') {
    const isXhtml = l === 'xhtml' || /<!DOCTYPE\s+html[^>]*XHTML/i.test(src);
    const hr = diagHTML(src, isXhtml);
    if (!hr.ok) return hr;
    if (runnerRes && runnerRes.jsError) {
      return { ok: false, line: runnerRes.jsErrorLine || null, msg: 'Chyba běhu JS: ' + runnerRes.jsError };
    }
    return hr;
  }

  if (l === 'php') {
    let maskedHtml = '';
    let i = 0;
    let line = 1;
    const n = src.length;
    while (i < n) {
      if (src.slice(i, i + 5).toLowerCase() === '\x3c?php' || src.slice(i, i + 3) === '\x3c?=') {
        const openLine = line;
        const openLen = src.slice(i, i + 3) === '\x3c?=' ? 3 : 5;
        let j = i + openLen;
        let phpBody = '';
        let q = null;
        let closed = false;
        while (j < n) {
          const c = src[j];
          if (!q && c === '/' && src[j + 1] === '/') {
            while (j < n && src[j] !== '\n' && !(src[j] === '?' && src[j + 1] === '>')) { phpBody += src[j]; j++; }
            continue;
          }
          if (!q && c === '#') {
            while (j < n && src[j] !== '\n' && !(src[j] === '?' && src[j + 1] === '>')) { phpBody += src[j]; j++; }
            continue;
          }
          if (!q && c === '/' && src[j + 1] === '*') {
            const cLine = line;
            phpBody += '/*';
            j += 2;
            while (j < n && !(src[j] === '*' && src[j + 1] === '/')) {
              if (src[j] === '\n') line++;
              phpBody += src[j];
              j++;
            }
            if (j >= n) return { ok: false, line: cLine, msg: 'Neuzavřený blokový komentář v PHP /* ... */' };
            phpBody += '*/';
            j += 2;
            continue;
          }
          if (q) {
            if (c === '\n') line++;
            phpBody += c;
            if (c === '\\' && j + 1 < n) {
              j++;
              if (src[j] === '\n') line++;
              phpBody += src[j];
            } else if (c === q) {
              q = null;
            }
            j++;
            continue;
          }
          if (c === '"' || c === '\'') { q = c; phpBody += c; j++; continue; }
          if (c === '?' && src[j + 1] === '>') { closed = true; j += 2; break; }
          if (src.slice(j, j + 5).toLowerCase() === '\x3c?php' || src.slice(j, j + 3) === '\x3c?=') {
            return { ok: false, line: openLine, msg: 'Neuzavřený blok <?php (chybí ?> před dalším <?php)' };
          }
          if (c === '\n') line++;
          phpBody += c;
          j++;
        }
        if (!closed) {
          return { ok: false, line: openLine, msg: 'Neuzavřený PHP blok <?php (chybí ?>)' };
        }
        const phpBal = scanBalance(phpBody, {
          lineComments: true, hashComments: true, blockComments: true, singleQuote: true, doubleQuote: true, lineOffset: openLine - 1
        });
        if (!phpBal.ok) return phpBal;
        const newlines = src.slice(i, j).replace(/[^\n]/g, '');
        maskedHtml += newlines;
        i = j;
        continue;
      }
      if (src[i] === '\n') line++;
      maskedHtml += src[i];
      i++;
    }
    const isXhtml = /<!DOCTYPE\s+html[^>]*XHTML/i.test(src);
    const hr = diagHTML(maskedHtml, isXhtml);
    if (!hr.ok) return hr;
    if (runnerRes && runnerRes.jsError) {
      return { ok: false, line: runnerRes.jsErrorLine || null, msg: 'Chyba běhu JS: ' + runnerRes.jsError };
    }
    return hr;
  }

  return { ok: true, line: null, msg: 'Bez syntaktických chyb' };
}

function toggleCodeComment(code, selStart, selEnd, lang) {
  const val = String(code == null ? '' : code);
  const l = String(lang || '').toLowerCase();
  let useSlash = l === 'c' || l === 'h' || l === 'js' || l === 'javascript';
  const useCss = l === 'css';
  if (l === 'php') {
    const before = val.slice(0, selStart);
    const lastOpen = Math.max(before.lastIndexOf('\x3c?php'), before.lastIndexOf('\x3c?='));
    const lastClose = before.lastIndexOf('?>');
    if (lastOpen > lastClose) useSlash = true;
  }

  const lineStart = val.lastIndexOf('\n', Math.max(0, selStart - 1)) + 1;
  let lineEnd = val.indexOf('\n', selEnd);
  if (lineEnd === -1) lineEnd = val.length;
  if (selEnd > selStart && val[selEnd - 1] === '\n') {
    lineEnd = selEnd - 1;
  }

  const block = val.slice(lineStart, lineEnd);
  const lines = block.split('\n');
  let newLines;

  if (useSlash) {
    const nonEmpty = lines.filter((ln) => ln.trim().length > 0);
    const allCommented = nonEmpty.length > 0 && nonEmpty.every((ln) => /^\s*\/\//.test(ln));
    if (allCommented) {
      newLines = lines.map((ln) => ln.replace(/^(\s*)\/\/\s?/, '$1'));
    } else {
      let minIndent = Infinity;
      nonEmpty.forEach((ln) => {
        const m = /^\s*/.exec(ln)[0].length;
        if (m < minIndent) minIndent = m;
      });
      if (!isFinite(minIndent)) minIndent = 0;
      newLines = lines.map((ln) => {
        if (!ln.trim() && lines.length > 1) return ln;
        return ln.slice(0, minIndent) + '// ' + ln.slice(minIndent);
      });
    }
  } else {
    const open = useCss ? '/*' : '\x3c!--';
    const close = useCss ? '*/' : '--\x3e';
    const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wrappedRe = new RegExp('^(\\s*)' + escRe(open) + '\\s?([\\s\\S]*?)\\s?' + escRe(close) + '(\\s*)$');
    const nonEmpty = lines.filter((ln) => ln.trim().length > 0);
    const allCommented = nonEmpty.length > 0 && nonEmpty.every((ln) => wrappedRe.test(ln));
    if (allCommented) {
      newLines = lines.map((ln) => ln.replace(wrappedRe, '$1$2$3'));
    } else {
      newLines = lines.map((ln) => {
        if (!ln.trim() && lines.length > 1) return ln;
        const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(ln);
        return (m ? m[1] : '') + open + ' ' + (m ? m[2] : ln) + ' ' + close + (m ? m[3] : '');
      });
    }
  }

  const replaced = newLines.join('\n');
  const nextVal = val.slice(0, lineStart) + replaced + val.slice(lineEnd);
  const delta = replaced.length - block.length;
  const nextStart = selStart === selEnd ? Math.max(lineStart, selStart + delta) : lineStart;
  const nextEnd = selStart === selEnd ? nextStart : Math.max(lineStart, lineStart + replaced.length);
  return { value: nextVal, selStart: nextStart, selEnd: nextEnd };
}

function renderPrgIde(q, opts) {
  const isSandbox = !!(opts && opts.isSandbox);
  if (!isSandbox && (!q || !q.ide || !Array.isArray(q.ide.soubory) || !q.ide.soubory.length)) return null;

  const ide = (q && q.ide) || {};
  const starterSoubory = Array.isArray(ide.soubory) ? ide.soubory : [];
  const sandboxKind = (opts && opts.sandboxKind) || 'web';
  const engine = isSandbox ? sandboxKind : (ide.engine || 'c');

  let st;
  if (isSandbox) {
    st = (opts && opts.codeEntry) || store.sandbox.projects[sandboxKind];
    if (!st || !st.files || !Object.keys(st.files).length) {
      st = store.sandbox.projects[sandboxKind] = emptySandboxProject(sandboxKind);
      saveSoon();
    }
  } else {
    if (!store.subjects.prg) store.subjects.prg = emptySubjectStore();
    const codeRoot = store.subjects.prg.code || (store.subjects.prg.code = {});
    st = codeRoot[q.id];
    if (!st || !st.files) {
      const initFiles = {};
      starterSoubory.forEach((f) => {
        initFiles[f.nazev] = f.kostra != null ? f.kostra : (f.prazdny || '');
      });
      st = codeRoot[q.id] = {
        mode: 'skeleton',
        activeFile: starterSoubory[0].nazev,
        stdin: ide.defaultStdin || '',
        files: initFiles
      };
      saveSoon();
    } else {
      starterSoubory.forEach((f) => {
        if (st.files[f.nazev] == null) st.files[f.nazev] = f.kostra != null ? f.kostra : (f.prazdny || '');
      });
      if (!st.activeFile || st.files[st.activeFile] == null) {
        st.activeFile = starterSoubory[0].nazev;
      }
      if (st.stdin == null) st.stdin = ide.defaultStdin || '';
    }
  }

  function getFileList() {
    const names = [];
    starterSoubory.forEach((f) => {
      if (Object.prototype.hasOwnProperty.call(st.files, f.nazev)) names.push(f.nazev);
    });
    Object.keys(st.files).forEach((fn) => {
      if (!names.includes(fn)) names.push(fn);
    });
    return names.map((fn) => {
      const starter = starterSoubory.find((f) => f.nazev === fn);
      return { nazev: fn, jazyk: (starter && starter.jazyk) || inferFileLang(fn) };
    });
  }

  function getWebPages() {
    const list = getFileList();
    const pages = list.filter((f) => /\.(x?html?|php)$/i.test(f.nazev) && !/^(menu|paticka|hlavicka)\.php$/i.test(f.nazev));
    return pages.length ? pages : list.filter((f) => /\.(x?html?|php)$/i.test(f.nazev));
  }

  function activeLang() {
    const cur = getFileList().find((f) => f.nazev === st.activeFile);
    return (cur && cur.jazyk) || inferFileLang(st.activeFile);
  }

  function isUserModified() {
    if (isSandbox) return false;
    const matchesPreset = (key) => starterSoubory.every((f) => (st.files[f.nazev] || '') === (f[key] || ''));
    return !matchesPreset('prazdny') && !matchesPreset('kostra') && !matchesPreset('vzor');
  }

  function currentPreset() {
    if (isSandbox) return 'custom';
    if (starterSoubory.every((f) => (st.files[f.nazev] || '') === (f.prazdny || ''))) return 'blank';
    if (starterSoubory.every((f) => (st.files[f.nazev] || '') === (f.kostra || ''))) return 'skeleton';
    if (starterSoubory.every((f) => (st.files[f.nazev] || '') === (f.vzor || ''))) return 'solution';
    return 'custom';
  }

  function parseStdinLines(txt) {
    if (!txt) return [];
    return String(txt).replace(/\r\n?/g, '\n').split('\n').filter((x, idx, arr) => !(idx === arr.length - 1 && x === ''));
  }

  let runnerMode = engine === 'c' ? 'c' : engine === 'c_js' ? (/\.c$/i.test(st.activeFile) ? 'c' : 'web') : 'web';
  const initPages = getWebPages();
  let activeWebPage = ((initPages.find((f) => f.nazev === 'index.html') || initPages[0] || getFileList()[0]) || { nazev: 'index.html' }).nazev;
  let webViewport = 'fluid';
  let liveEnabled = true;
  let isStacked = false;
  let isFullscreen = false;
  let lastDiag = { ok: true, line: null, msg: 'Bez syntaktických chyb' };
  let lastRunnerRes = null;
  let cSessionInputs = [];
  let cLastInputs = parseStdinLines(st.stdin);
  let cHistory = cLastInputs.slice();
  let cHistIdx = cHistory.length;
  const runId = uid('ide_');

  const regCleanup = (opts && opts.registerCleanup) || onLeave;

  const isStrictExam = !!(opts && opts.strictMode);
  let solutionUnlocked = !isSandbox && !isStrictExam && currentPreset() === 'solution';

  const section = h('section', { class: 'panel prg-ide', id: 'prg-ide', 'aria-labelledby': 'prg-ide-heading' });
  const modeBlankBtn = !isSandbox ? h('button', { class: 'ide-mode-btn', id: 'ide-mode-blank', type: 'button', text: 'Prázdný soubor (od nuly)' }) : null;
  const modeSkelBtn = !isSandbox ? h('button', { class: 'ide-mode-btn', id: 'ide-mode-skeleton', type: 'button', text: 'Základní kostra' }) : null;
  const modeSolBtn = (!isSandbox && !isStrictExam) ? h('button', {
    class: 'ide-mode-btn', id: 'ide-mode-solution', type: 'button',
    hidden: !solutionUnlocked,
    text: 'Načíst vzorové řešení'
  }) : null;
  const toggleSolBtn = (!isSandbox && !isStrictExam) ? h('button', {
    class: 'ide-mode-btn ide-sol-toggle-btn', id: 'btn-ide-toggle-solution', type: 'button',
    'aria-pressed': solutionUnlocked ? 'true' : 'false'
  }) : null;
  const solLockNote = (!isSandbox && isStrictExam) ? h('span', {
    class: 'ide-sol-lock-note', id: 'ide-sol-lock-note'
  }, uiSvg('lock'), ' Ostrý režim: vzorové řešení uzamčeno') : null;
  const resetSbBtn = isSandbox ? h('button', { class: 'ide-mode-btn', id: 'btn-ide-reset-sandbox', type: 'button', text: 'Obnovit výchozí projekt' }) : null;

  function paintSolToggle() {
    if (!toggleSolBtn || !modeSolBtn) return;
    modeSolBtn.hidden = !solutionUnlocked;
    toggleSolBtn.setAttribute('aria-pressed', solutionUnlocked ? 'true' : 'false');
    toggleSolBtn.classList.toggle('active', solutionUnlocked);
    clear(toggleSolBtn);
    append(toggleSolBtn, uiSvg(solutionUnlocked ? 'eye-off' : 'eye'), solutionUnlocked ? ' Skrýt vzorové řešení' : ' Odhalit vzorové řešení');
  }
  if (toggleSolBtn) {
    paintSolToggle();
    toggleSolBtn.addEventListener('click', () => {
      solutionUnlocked = !solutionUnlocked;
      paintSolToggle();
    });
  }

  const fileTabsEl = h('div', { class: 'ide-file-tabs', id: 'ide-file-tabs', role: 'tablist', 'aria-label': 'Soubory projektu' });
  const gutterEl = h('div', { class: 'ide-gutter', id: 'ide-line-gutter', 'aria-hidden': 'true' });
  const highlightCodeEl = h('code', { id: 'ide-highlight-code' });
  const highlightPreEl = h('pre', { class: 'ide-highlight', id: 'ide-highlight-pre', 'aria-hidden': 'true' }, highlightCodeEl);
  const codeTa = h('textarea', {
    class: 'ide-textarea', id: 'ide-code-input',
    spellcheck: 'false', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off',
    'aria-label': 'Editor kódu'
  });
  const codeStageEl = h('div', { class: 'ide-code-stage' }, highlightPreEl, codeTa);
  const diagBarEl = h('button', { class: 'ide-diag-bar is-ok', id: 'ide-diag-bar', type: 'button', text: '✓ Bez syntaktických chyb' });

  const IDE_SYMBOLS = ['{', '}', '(', ')', ';', '=', '<', '>', '[', ']', '&', '*', '$'];
  const symBarEl = h('div', {
    class: 'ide-sym-bar', id: 'ide-sym-bar', role: 'toolbar',
    'aria-label': 'Rychlé programátorské znaky'
  }, IDE_SYMBOLS.map((sym, idx) => h('button', {
    class: 'ide-sym-btn',
    id: 'ide-sym-' + idx,
    type: 'button',
    'aria-label': 'Vložit znak ' + sym,
    onmousedown: (ev) => ev.preventDefault(),
    onclick: () => {
      const val = codeTa.value || '';
      const s = codeTa.selectionStart != null ? codeTa.selectionStart : val.length;
      const e = codeTa.selectionEnd != null ? codeTa.selectionEnd : s;
      applyTextEdit(val.slice(0, s) + sym + val.slice(e), s + sym.length, s + sym.length);
      codeTa.focus();
    }
  }, sym)));

  const runnerPane = h('div', { class: 'ide-runner-pane', id: 'ide-runner-pane' });
  const checkResultsEl = !isSandbox ? h('div', { class: 'ide-check-results', id: 'ide-check-results', hidden: true }) : null;
  const workbenchEl = h('div', { class: 'ide-workbench' },
    h('div', { class: 'ide-editor-col' },
      symBarEl,
      h('div', { class: 'ide-editor-shell' }, gutterEl, codeStageEl),
      diagBarEl
    ),
    runnerPane
  );

  const addFileBtn = isSandbox ? h('button', {
    class: 'btn btn-quiet btn-xs', id: 'btn-ide-add-file', type: 'button', text: '+ Nový soubor'
  }) : null;
  const delFileBtn = isSandbox ? h('button', {
    class: 'btn btn-quiet btn-xs', id: 'btn-ide-del-file', type: 'button', text: 'Smazat soubor'
  }) : null;

  let curLineCount = 0;
  let curErrLine = null;
  let curActiveLine = 1;

  function getCaretLine() {
    const pos = codeTa.selectionStart || 0;
    const before = (codeTa.value || '').slice(0, pos);
    let cnt = 1;
    for (let i = 0; i < before.length; i++) if (before[i] === '\n') cnt++;
    return cnt;
  }

  function paintGutterMarkers() {
    const activeLine = getCaretLine();
    const errLine = lastDiag && !lastDiag.ok && lastDiag.line ? lastDiag.line : null;
    if (curActiveLine !== activeLine) {
      const oldA = gutterEl.children[curActiveLine - 1];
      if (oldA) oldA.classList.remove('is-active');
      const newA = gutterEl.children[activeLine - 1];
      if (newA) newA.classList.add('is-active');
      curActiveLine = activeLine;
    } else {
      const elA = gutterEl.children[activeLine - 1];
      if (elA) elA.classList.add('is-active');
    }
    if (curErrLine !== errLine) {
      if (curErrLine != null && gutterEl.children[curErrLine - 1]) {
        gutterEl.children[curErrLine - 1].classList.remove('is-err');
      }
      if (errLine != null && gutterEl.children[errLine - 1]) {
        gutterEl.children[errLine - 1].classList.add('is-err');
      }
      curErrLine = errLine;
    } else if (errLine != null && gutterEl.children[errLine - 1]) {
      gutterEl.children[errLine - 1].classList.add('is-err');
    }
  }

  function syncGutterAndHighlight() {
    const val = codeTa.value || '';
    const lineCount = Math.max(1, val.split('\n').length);
    if (lineCount !== curLineCount) {
      const frag = document.createDocumentFragment();
      for (let i = 1; i <= lineCount; i++) {
        frag.appendChild(h('span', { class: 'ide-gutter-line', text: String(i) }));
      }
      clear(gutterEl);
      gutterEl.appendChild(frag);
      curLineCount = lineCount;
      curErrLine = null;
      curActiveLine = -1;
    }
    highlightCodeEl.innerHTML = highlightCode(val, activeLang());
    highlightPreEl.scrollTop = codeTa.scrollTop;
    highlightPreEl.scrollLeft = codeTa.scrollLeft;
    gutterEl.scrollTop = codeTa.scrollTop;
    paintGutterMarkers();
  }

  function syncScroll() {
    highlightPreEl.scrollTop = codeTa.scrollTop;
    highlightPreEl.scrollLeft = codeTa.scrollLeft;
    gutterEl.scrollTop = codeTa.scrollTop;
  }

  function updateLiveDiagnostics(runnerRes) {
    if (runnerRes !== undefined) lastRunnerRes = runnerRes;
    const lang = activeLang();
    const resObj = Object.assign({}, lastRunnerRes || {});
    if ((lang === 'c' || lang === 'h') && !/\bmain\s*\(/.test(codeTa.value || '') && Object.keys(st.files).some((k) => k !== st.activeFile && /\bmain\s*\(/.test(st.files[k] || ''))) {
      resObj.skipMainCheck = true;
    }
    lastDiag = runLiveDiagnostics(lang, codeTa.value || '', resObj);
    clear(diagBarEl);
    if (lastDiag.ok) {
      diagBarEl.className = 'ide-diag-bar is-ok';
      diagBarEl.textContent = '✓ ' + lastDiag.msg;
      diagBarEl.removeAttribute('title');
    } else {
      diagBarEl.className = 'ide-diag-bar is-err' + (lastDiag.line ? ' is-clickable' : '');
      if (lastDiag.line) {
        diagBarEl.appendChild(h('span', { class: 'ide-diag-line-badge', text: 'ř. ' + lastDiag.line }));
        diagBarEl.title = 'Kliknutím skočíte na řádek ' + lastDiag.line;
      } else {
        diagBarEl.removeAttribute('title');
      }
      diagBarEl.appendChild(h('span', { text: '✗ ' + lastDiag.msg }));
    }
    paintGutterMarkers();
  }

  diagBarEl.addEventListener('click', () => {
    if (!lastDiag || lastDiag.ok || !lastDiag.line) return;
    const lines = (codeTa.value || '').split('\n');
    const targetLine = Math.max(1, Math.min(lines.length, lastDiag.line));
    let offset = 0;
    for (let i = 0; i < targetLine - 1; i++) offset += lines[i].length + 1;
    codeTa.focus();
    codeTa.setSelectionRange(offset, offset);
    const lh = parseFloat(getComputedStyle(codeTa).lineHeight) || 20;
    codeTa.scrollTop = Math.max(0, (targetLine - 1) * lh - codeTa.clientHeight / 3);
    syncScroll();
    paintGutterMarkers();
  });

  function paintModeButtons() {
    if (isSandbox) return;
    const preset = currentPreset();
    if (modeBlankBtn) modeBlankBtn.classList.toggle('active', preset === 'blank');
    if (modeSkelBtn) modeSkelBtn.classList.toggle('active', preset === 'skeleton');
    if (modeSolBtn) modeSolBtn.classList.toggle('active', preset === 'solution');
  }

  function paintFileTabs() {
    const fileList = getFileList();
    clear(fileTabsEl);
    fileList.forEach((f, fi) => {
      const active = f.nazev === st.activeFile;
      fileTabsEl.appendChild(h('button', {
        class: 'ide-file-tab',
        id: 'ide-file-tab-' + fi,
        type: 'button',
        role: 'tab',
        'aria-selected': active ? 'true' : 'false',
        onclick: () => {
          st.activeFile = f.nazev;
          saveSoon();
          if (engine === 'c_js') {
            const nextMode = /\.c$/i.test(f.nazev) ? 'c' : 'web';
            if (nextMode !== runnerMode) {
              runnerMode = nextMode;
              paintRunnerPane();
              runActiveProgram({ keepSession: false, focusTerm: false });
            }
          } else if (engine === 'web' && /\.(x?html?|php)$/i.test(f.nazev) && !/^(menu|paticka|hlavicka)\.php$/i.test(f.nazev)) {
            activeWebPage = f.nazev;
            paintRunnerPane();
            if (liveEnabled) runActiveProgram();
          }
          codeTa.value = st.files[st.activeFile] || '';
          syncGutterAndHighlight();
          paintFileTabs();
          updateLiveDiagnostics(null);
        }
      },
        h('span', { text: f.nazev }),
        f.jazyk ? h('span', { class: 'ide-file-ext', text: f.jazyk }) : null
      ));
    });
    if (delFileBtn) delFileBtn.disabled = fileList.length <= 1;
  }

  async function applyStarterMode(targetKey, label) {
    if (isUserModified() && (targetKey === 'vzor' || targetKey === 'prazdny' || targetKey === 'kostra')) {
      const ok = await confirmDialog({
        title: label + '?',
        text: 'Tato akce nahradí tvoje dosavadní úpravy kódu u otázky č. ' + q.id + '.',
        ok: 'Načíst',
        danger: true
      });
      if (!ok) return;
    }
    starterSoubory.forEach((f) => {
      st.files[f.nazev] = f[targetKey] != null ? f[targetKey] : '';
    });
    st.mode = targetKey === 'vzor' ? 'solution' : targetKey === 'prazdny' ? 'blank' : 'skeleton';
    saveNow();
    codeTa.value = st.files[st.activeFile] || '';
    syncGutterAndHighlight();
    paintModeButtons();
    if (checkResultsEl) checkResultsEl.hidden = true;
    runActiveProgram({ keepSession: false, focusTerm: false });
    updateLiveDiagnostics();
  }

  if (!isSandbox) {
    if (modeBlankBtn) modeBlankBtn.addEventListener('click', () => applyStarterMode('prazdny', 'Vyprázdnit soubory (od nuly)'));
    if (modeSkelBtn) modeSkelBtn.addEventListener('click', () => applyStarterMode('kostra', 'Načíst základní kostru'));
    if (modeSolBtn) modeSolBtn.addEventListener('click', () => applyStarterMode('vzor', 'Načíst vzorové řešení'));
  } else if (resetSbBtn) {
    resetSbBtn.addEventListener('click', async () => {
      const ok = await confirmDialog({
        title: 'Obnovit výchozí soubory pískoviště?',
        text: 'Všechny změny i přidané soubory v tomto pískovišti budou nahrazeny výchozí šablonou.',
        ok: 'Obnovit',
        danger: true
      });
      if (!ok) return;
      const fresh = emptySandboxProject(sandboxKind);
      st.files = fresh.files;
      st.activeFile = fresh.activeFile;
      if (fresh.stdin !== undefined) {
        st.stdin = fresh.stdin;
        cLastInputs = parseStdinLines(st.stdin);
        cHistory = cLastInputs.slice();
        cHistIdx = cHistory.length;
      }
      cSessionInputs = [];
      saveNow();
      const pages = getWebPages();
      activeWebPage = ((pages.find((f) => f.nazev === 'index.html') || pages[0] || getFileList()[0]) || { nazev: 'index.html' }).nazev;
      codeTa.value = st.files[st.activeFile] || '';
      syncGutterAndHighlight();
      paintFileTabs();
      paintRunnerPane();
      runActiveProgram({ keepSession: false, focusTerm: false });
      updateLiveDiagnostics();
      toast('Výchozí šablona pískoviště byla obnovena.');
    });
  }

  if (addFileBtn) {
    addFileBtn.addEventListener('click', async () => {
      const existing = Object.keys(st.files);
      const hint = sandboxKind === 'c'
        ? 'Např. pomocny.c nebo vypocty.h'
        : sandboxKind === 'js'
          ? 'Např. styl.css, app.js nebo stranka.html'
          : 'Např. styl-c.css, stranka.php nebo script.js';
      const newName = await promptFilenameDialog({
        title: 'Přidat nový soubor',
        hint: hint,
        placeholder: sandboxKind === 'c' ? 'pomocny.c' : sandboxKind === 'js' ? 'script.js' : 'stranka.php',
        validate: (v) => validateSandboxFilename(v, existing)
      });
      if (!newName) return;
      st.files[newName] = starterContentForNewFile(newName);
      st.activeFile = newName;
      if (engine === 'web' && /\.(x?html?|php)$/i.test(newName) && !/^(menu|paticka|hlavicka)\.php$/i.test(newName)) {
        activeWebPage = newName;
      }
      saveNow();
      codeTa.value = st.files[st.activeFile] || '';
      syncGutterAndHighlight();
      paintFileTabs();
      paintRunnerPane();
      if (liveEnabled) runActiveProgram({ keepSession: false, focusTerm: false });
      updateLiveDiagnostics();
      toast('Soubor ' + newName + ' byl vytvořen.');
      codeTa.focus();
    });
  }

  if (delFileBtn) {
    delFileBtn.addEventListener('click', async () => {
      const names = Object.keys(st.files);
      if (names.length <= 1) return;
      const target = st.activeFile;
      const ok = await confirmDialog({
        title: 'Smazat soubor „' + target + '“?',
        text: 'Soubor bude trvale odstraněn z tohoto pískoviště.',
        ok: 'Smazat',
        danger: true
      });
      if (!ok) return;
      delete st.files[target];
      const nextNames = Object.keys(st.files);
      st.activeFile = nextNames[0];
      if (activeWebPage === target) {
        const pages = getWebPages();
        activeWebPage = ((pages.find((f) => f.nazev === 'index.html') || pages[0] || getFileList()[0]) || { nazev: st.activeFile }).nazev;
      }
      saveNow();
      codeTa.value = st.files[st.activeFile] || '';
      syncGutterAndHighlight();
      paintFileTabs();
      paintRunnerPane();
      if (liveEnabled) runActiveProgram({ keepSession: false, focusTerm: false });
      updateLiveDiagnostics();
      toast('Soubor ' + target + ' byl smazán.');
    });
  }

  const liveRunDebounced = debounce(() => {
    if (!liveEnabled) return;
    runActiveProgram({ keepSession: false, focusTerm: false });
    updateLiveDiagnostics();
  }, 350);
  regCleanup(() => liveRunDebounced.cancel());

  function onEditorMutated() {
    st.files[st.activeFile] = codeTa.value;
    if (!isSandbox) st.mode = 'custom';
    saveSoon();
    syncGutterAndHighlight();
    paintModeButtons();
    if (liveEnabled) {
      liveRunDebounced();
    } else {
      updateLiveDiagnostics(null);
    }
  }

  function applyTextEdit(newVal, nextStart, nextEnd) {
    codeTa.value = newVal;
    codeTa.selectionStart = nextStart;
    codeTa.selectionEnd = nextEnd;
    onEditorMutated();
  }

  codeTa.addEventListener('input', onEditorMutated);
  codeTa.addEventListener('scroll', syncScroll);
  codeTa.addEventListener('keyup', paintGutterMarkers);
  codeTa.addEventListener('click', paintGutterMarkers);
  codeTa.addEventListener('focus', paintGutterMarkers);

  function triggerCommentToggle() {
    const res = toggleCodeComment(codeTa.value || '', codeTa.selectionStart || 0, codeTa.selectionEnd || 0, activeLang());
    applyTextEdit(res.value, res.selStart, res.selEnd);
    codeTa.focus();
  }

  const VOID_TAGS_RE = /^(?:br|hr|img|input|meta|link|area|base|col|embed|param|source|track|wbr)$/i;
  const PAIR_MAP = { '(': ')', '{': '}', '[': ']', '"': '"', '\'': '\'' };
  const CLOSE_SET = new Set([')', '}', ']', '"', '\'']);

  codeTa.addEventListener('keydown', (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') {
      ev.preventDefault();
      liveRunDebounced.cancel();
      runActiveProgram({ keepSession: false, focusTerm: true });
      updateLiveDiagnostics();
      return;
    }
    if ((ev.ctrlKey || ev.metaKey) && (ev.key === '/' || ev.code === 'Slash')) {
      ev.preventDefault();
      triggerCommentToggle();
      return;
    }
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;

    const val = codeTa.value || '';
    const start = codeTa.selectionStart || 0;
    const end = codeTa.selectionEnd || 0;

    if (ev.key === 'Tab') {
      ev.preventDefault();
      if (!ev.shiftKey && start === end) {
        applyTextEdit(val.slice(0, start) + '  ' + val.slice(end), start + 2, start + 2);
        return;
      }
      const lineStart = val.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
      let lineEnd = val.indexOf('\n', end);
      if (lineEnd === -1) lineEnd = val.length;
      if (end > start && val[end - 1] === '\n') lineEnd = end - 1;
      const block = val.slice(lineStart, lineEnd);
      const lines = block.split('\n');
      let firstDelta = 0;
      let totalDelta = 0;
      const nextLines = lines.map((ln, li) => {
        if (ev.shiftKey) {
          let rm = 0;
          if (ln.startsWith('  ')) rm = 2;
          else if (ln.startsWith(' ') || ln.startsWith('\t')) rm = 1;
          if (li === 0) firstDelta = -rm;
          totalDelta -= rm;
          return ln.slice(rm);
        }
        if (li === 0) firstDelta = 2;
        totalDelta += 2;
        return '  ' + ln;
      });
      const nextVal = val.slice(0, lineStart) + nextLines.join('\n') + val.slice(lineEnd);
      const nextStart = start === end ? Math.max(lineStart, start + firstDelta) : Math.max(lineStart, start + firstDelta);
      const nextEnd = start === end ? nextStart : Math.max(nextStart, end + totalDelta);
      applyTextEdit(nextVal, nextStart, nextEnd);
      return;
    }

    if (ev.key === 'Enter' && !ev.shiftKey) {
      ev.preventDefault();
      const lineStart = val.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
      const curLineBefore = val.slice(lineStart, start);
      const indentMatch = /^\s*/.exec(curLineBefore);
      const indent = indentMatch ? indentMatch[0] : '';
      const trimmedBefore = curLineBefore.trimEnd();
      const after = val.slice(end);
      const trimmedAfter = after.replace(/^[ \t]*/, '');

      if (trimmedBefore.endsWith('{') && trimmedAfter.startsWith('}')) {
        const midIndent = indent + '  ';
        const ins = '\n' + midIndent + '\n' + indent;
        const spaceLead = after.length - trimmedAfter.length;
        const nextVal = val.slice(0, start) + ins + after.slice(spaceLead);
        const caret = start + 1 + midIndent.length;
        applyTextEdit(nextVal, caret, caret);
        return;
      }
      const tagPairMatch = /<([A-Za-z][A-Za-z0-9:-]*)(?:\s[^<>]*)?>$/.exec(trimmedBefore);
      if (tagPairMatch && after.startsWith('</' + tagPairMatch[1] + '>')) {
        const midIndent = indent + '  ';
        const ins = '\n' + midIndent + '\n' + indent;
        const nextVal = val.slice(0, start) + ins + after;
        const caret = start + 1 + midIndent.length;
        applyTextEdit(nextVal, caret, caret);
        return;
      }
      const nextIndent = trimmedBefore.endsWith('{') ? indent + '  ' : indent;
      applyTextEdit(val.slice(0, start) + '\n' + nextIndent + val.slice(end), start + 1 + nextIndent.length, start + 1 + nextIndent.length);
      return;
    }

    if (start === end && CLOSE_SET.has(ev.key) && val[start] === ev.key) {
      ev.preventDefault();
      codeTa.selectionStart = codeTa.selectionEnd = start + 1;
      paintGutterMarkers();
      return;
    }

    if (PAIR_MAP[ev.key]) {
      const openCh = ev.key;
      const closeCh = PAIR_MAP[openCh];
      if (start !== end) {
        ev.preventDefault();
        const selected = val.slice(start, end);
        applyTextEdit(val.slice(0, start) + openCh + selected + closeCh + val.slice(end), start + 1, end + 1);
        return;
      }
      const prevCh = start > 0 ? val[start - 1] : '';
      const nextCh = val[start] || '';
      const isQuote = openCh === '"' || openCh === '\'';
      const canPair = isQuote
        ? (prevCh !== '\\' && (!nextCh || /[\s)\]}\>,;:]/.test(nextCh)) && !/[A-Za-z0-9_$]/.test(prevCh))
        : (!nextCh || !/[A-Za-z0-9_$]/.test(nextCh));
      if (canPair) {
        ev.preventDefault();
        applyTextEdit(val.slice(0, start) + openCh + closeCh + val.slice(end), start + 1, start + 1);
        return;
      }
    }

    if (ev.key === '>' && start === end) {
      const lang = activeLang();
      if (lang === 'html' || lang === 'xhtml' || lang === 'php') {
        const before = val.slice(0, start);
        if (lang === 'php') {
          const lastOpen = Math.max(before.lastIndexOf('\x3c?php'), before.lastIndexOf('\x3c?='));
          const lastClose = before.lastIndexOf('?>');
          if (lastOpen > lastClose) return;
        }
        const m = /<([A-Za-z][A-Za-z0-9:-]*)(?:\s[^<>]*)?$/.exec(before);
        if (m && !before.endsWith('/') && !VOID_TAGS_RE.test(m[1])) {
          const closing = '</' + m[1] + '>';
          if (!val.slice(start).startsWith(closing)) {
            ev.preventDefault();
            applyTextEdit(val.slice(0, start) + '>' + closing + val.slice(end), start + 1, start + 1);
            return;
          }
        }
      }
    }
  });

  function paintRunnerPane() {
    clear(runnerPane);

    if (engine === 'c_js') {
      runnerPane.appendChild(h('div', { class: 'ide-runner-head' },
        h('h3', { text: runnerMode === 'c' ? 'Výstup C programu (konzole)' : 'Živý náhled HTML + JS' }),
        h('div', { class: 'ide-runner-switch' },
          h('button', {
            class: 'btn btn-xs' + (runnerMode === 'c' ? ' btn-primary' : ''), id: 'ide-switch-c', type: 'button',
            onclick: () => { runnerMode = 'c'; paintRunnerPane(); runActiveProgram({ keepSession: false, focusTerm: false }); updateLiveDiagnostics(); }
          }, 'C Konzole'),
          h('button', {
            class: 'btn btn-xs' + (runnerMode === 'web' ? ' btn-primary' : ''), id: 'ide-switch-js', type: 'button',
            onclick: () => { runnerMode = 'web'; paintRunnerPane(); runActiveProgram(); updateLiveDiagnostics(); }
          }, 'HTML + JS Náhled')
        )
      ));
    } else {
      runnerPane.appendChild(h('div', { class: 'ide-runner-head' },
        h('h3', { text: engine === 'c' ? 'Konzole C programu' : engine === 'js' ? 'Živý náhled HTML + JS' : 'Simulátor webu (XHTML + CSS + PHP)' })
      ));
    }

    if (runnerMode === 'c') {
      const statusEl = h('span', { class: 'ide-term-status', id: 'ide-term-status', 'aria-live': 'polite', text: 'Připraveno' });
      const replayBtn = h('button', {
        class: 'btn btn-quiet btn-xs', id: 'btn-term-replay', type: 'button',
        title: 'Přehrát naposledy zadané vstupy od začátku',
        disabled: cLastInputs.length === 0,
        text: cLastInputs.length > 0 ? 'Zopakovat vstupy (' + cLastInputs.length + ')' : 'Zopakovat vstupy',
        onclick: () => {
          if (!cLastInputs.length) return;
          liveRunDebounced.cancel();
          cSessionInputs = cLastInputs.slice();
          runActiveProgram({ keepSession: true, focusTerm: true });
          updateLiveDiagnostics();
        }
      });
      const restartBtn = h('button', {
        class: 'btn btn-quiet btn-xs', id: 'btn-term-restart', type: 'button',
        title: 'Vymazat zadané vstupy a spustit od začátku',
        text: 'Restartovat',
        onclick: () => {
          liveRunDebounced.cancel();
          cSessionInputs = [];
          runActiveProgram({ keepSession: false, focusTerm: true });
          updateLiveDiagnostics();
        }
      });
      const stdoutEl = h('div', {
        class: 'ide-stdout ide-terminal', id: 'ide-c-stdout',
        text: 'Klikni na „Spustit“ (Ctrl+Enter) pro spuštění programu.'
      });
      stdoutEl.addEventListener('click', (ev) => {
        if (ev.target && (ev.target.id === 'ide-term-input' || ev.target.id === 'btn-term-send')) return;
        const sel = window.getSelection ? window.getSelection() : null;
        if (sel && String(sel).length > 0) return;
        const inp = $('#ide-term-input', stdoutEl);
        if (inp) inp.focus();
      });
      const termPanel = h('div', { class: 'ide-term-panel', id: 'ide-c-terminal' },
        h('div', { class: 'ide-term-bar' },
          statusEl,
          h('div', { class: 'ide-term-actions' }, replayBtn, restartBtn)
        ),
        stdoutEl
      );
      runnerPane.appendChild(termPanel);
    } else {
      if (engine === 'web') {
        const webPages = getWebPages();
        if (!webPages.some((wp) => wp.nazev === activeWebPage) && webPages.length) {
          activeWebPage = webPages[0].nazev;
        }
        const pageBtns = webPages.map((wp, wi) => h('button', {
          class: 'btn btn-xs' + (wp.nazev === activeWebPage ? ' btn-primary' : ''),
          id: 'ide-web-page-' + wi, type: 'button',
          onclick: () => { activeWebPage = wp.nazev; paintRunnerPane(); runActiveProgram(); }
        }, wp.nazev));
        const vpFixedBtn = h('button', {
          class: 'btn btn-xs' + (webViewport === 'fixed' ? ' btn-primary' : ''), id: 'ide-web-vp-fixed', type: 'button',
          onclick: () => { webViewport = 'fixed'; paintRunnerPane(); runActiveProgram(); }
        }, '960 px pevná');
        const vpFluidBtn = h('button', {
          class: 'btn btn-xs' + (webViewport === 'fluid' ? ' btn-primary' : ''), id: 'ide-web-vp-fluid', type: 'button',
          onclick: () => { webViewport = 'fluid'; paintRunnerPane(); runActiveProgram(); }
        }, '100 % okno');
        runnerPane.appendChild(h('div', { class: 'ide-web-controls' },
          h('div', { class: 'ide-web-row' },
            h('div', { class: 'ide-runner-switch', role: 'group', 'aria-label': 'Stránka náhledu' }, pageBtns),
            h('div', { class: 'ide-runner-switch', role: 'group', 'aria-label': 'Šířka náhledu' }, vpFixedBtn, vpFluidBtn)
          ),
          h('div', { class: 'ide-web-url', id: 'ide-web-url', text: 'http://localhost/' + activeWebPage })
        ));
      }
      const frame = h('iframe', {
        class: 'ide-preview-frame ' + (engine === 'web' && webViewport === 'fixed' ? 'vp-fixed' : 'vp-fluid'),
        id: 'ide-preview-frame',
        sandbox: 'allow-scripts allow-forms',
        title: 'Živý náhled webového projektu'
      });
      const jsConsole = h('pre', { class: 'ide-js-console', id: 'ide-js-console', text: 'Konzole JS: bez výpisu.' });
      runnerPane.appendChild(h('div', { class: 'ide-preview-wrap', id: 'ide-preview-wrap' }, frame));
      runnerPane.appendChild(jsConsole);
    }
  }

  function runActiveProgram(runOpts) {
    if (runnerMode === 'c') {
      if (!(runOpts && runOpts.keepSession)) cSessionInputs = [];
      const fileList = getFileList();
      const activeIsC = /\.c$/i.test(st.activeFile) && /\bmain\s*\(/.test(st.files[st.activeFile] || '');
      const mainC = fileList.find((f) => f.nazev === 'main.c');
      const anyMainC = fileList.find((f) => /\.c$/i.test(f.nazev) && /\bmain\s*\(/.test(st.files[f.nazev] || ''));
      const cKey = activeIsC
        ? st.activeFile
        : (anyMainC ? anyMainC.nazev : (mainC ? mainC.nazev : (fileList.find((f) => /\.c$/i.test(f.nazev)) || fileList[0]).nazev));
      const cCode = st.files[cKey] || '';
      const res = runCProgram(cCode, '', { files: st.files, interactive: true, inputQueue: cSessionInputs });
      lastRunnerRes = res;

      const statusEl = $('#ide-term-status', runnerPane);
      if (statusEl) {
        if (res.waitingForInput) {
          statusEl.className = 'ide-term-status is-wait';
          statusEl.textContent = 'Čeká na vstup (ř. ' + (res.inputLine || 1) + ')…';
        } else if (res.ok) {
          statusEl.className = 'ide-term-status is-ok';
          statusEl.textContent = '✓ Dokončeno (kód ' + (res.exitCode != null ? res.exitCode : 0) + ')';
        } else {
          statusEl.className = 'ide-term-status is-err';
          statusEl.textContent = '✗ Chyba' + (res.line ? ' (ř. ' + res.line + ')' : '');
        }
      }
      const replayBtn = $('#btn-term-replay', runnerPane);
      if (replayBtn) {
        replayBtn.disabled = cLastInputs.length === 0;
        replayBtn.textContent = cLastInputs.length > 0
          ? 'Zopakovat vstupy (' + cLastInputs.length + ')'
          : 'Zopakovat vstupy';
      }

      const outEl = $('#ide-c-stdout', runnerPane);
      if (outEl) {
        clear(outEl);
        outEl.classList.toggle('is-error', !res.ok);
        outEl.classList.toggle('is-waiting', !!res.waitingForInput);
        const segs = Array.isArray(res.segments) ? res.segments : [];
        segs.forEach((seg) => {
          if (!seg || !seg.text) return;
          outEl.appendChild(h('span', {
            class: seg.type === 'in' ? 'term-in' : 'term-out',
            text: seg.text
          }));
        });

        if (res.waitingForInput) {
          cHistIdx = cHistory.length;
          const inp = h('input', {
            id: 'ide-term-input',
            class: 'term-inline-input',
            type: 'text',
            autocomplete: 'off',
            autocapitalize: 'off',
            spellcheck: 'false',
            enterkeyhint: 'send',
            placeholder: 'Zadej hodnotu…',
            'aria-label': 'Vstup do konzole'
          });
          const syncInpWidth = () => {
            inp.style.width = Math.max(17, inp.value.length + 2) + 'ch';
          };
          const sendBtn = h('button', {
            id: 'btn-term-send',
            class: 'term-send-btn',
            type: 'button',
            title: 'Odeslat vstup (Enter)',
            'aria-label': 'Odeslat vstup',
            text: '↵'
          });
          const submitTermInput = () => {
            const val = inp.value;
            cSessionInputs.push(val);
            cLastInputs = cSessionInputs.slice();
            st.stdin = cLastInputs.join('\n');
            saveSoon();
            if (val !== '' && cHistory[cHistory.length - 1] !== val) {
              cHistory.push(val);
            }
            cHistIdx = cHistory.length;
            runActiveProgram({ keepSession: true, focusTerm: true });
            updateLiveDiagnostics();
          };
          inp.addEventListener('input', syncInpWidth);
          inp.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter') {
              ev.preventDefault();
              submitTermInput();
              return;
            }
            if (ev.key === 'ArrowUp') {
              if (!cHistory.length) return;
              ev.preventDefault();
              if (cHistIdx > 0) cHistIdx--;
              inp.value = cHistory[cHistIdx] != null ? cHistory[cHistIdx] : '';
              syncInpWidth();
              inp.setSelectionRange(inp.value.length, inp.value.length);
              return;
            }
            if (ev.key === 'ArrowDown') {
              if (!cHistory.length) return;
              ev.preventDefault();
              if (cHistIdx < cHistory.length - 1) {
                cHistIdx++;
                inp.value = cHistory[cHistIdx] != null ? cHistory[cHistIdx] : '';
              } else {
                cHistIdx = cHistory.length;
                inp.value = '';
              }
              syncInpWidth();
              inp.setSelectionRange(inp.value.length, inp.value.length);
            }
          });
          sendBtn.addEventListener('click', submitTermInput);
          outEl.appendChild(h('span', { class: 'term-input-wrap' }, inp, sendBtn));
          outEl.scrollTop = outEl.scrollHeight;
          if (runOpts && runOpts.focusTerm) inp.focus();
        } else {
          if (!res.ok) {
            outEl.appendChild(h('div', {
              class: 'term-exit-msg term-err',
              text: '[Chyba' + (res.line ? ' na ř. ' + res.line : '') + '] ' + (res.error || 'Neznámá chyba')
            }));
          } else {
            const exitCode = res.exitCode != null ? res.exitCode : 0;
            outEl.appendChild(h('div', {
              class: 'term-exit-msg',
              text: segs.length
                ? 'Program skončil s návratovým kódem ' + exitCode + '.'
                : 'Program nevytiskl žádný výstup. Návratový kód: ' + exitCode + '.'
            }));
          }
          outEl.scrollTop = outEl.scrollHeight;
        }
      }
      return res;
    }

    const fileList = getFileList();
    const targetPage = engine === 'web'
      ? activeWebPage
      : ((fileList.find((f) => /\.x?html?$/i.test(f.nazev)) || fileList[0]) || { nazev: st.activeFile }).nazev;
    let html = renderPhpWebFile(st.files, targetPage, { injectBridge: true, runId: runId });
    if (engine !== 'web') {
      const cssKeys = Object.keys(st.files).filter((k) => /\.css$/i.test(k));
      cssKeys.forEach((ck) => {
        if (!html.includes('data-file="' + ck + '"') && st.files[ck].trim()) {
          html += '<style data-file="' + ck + '">\n' + st.files[ck] + '\n</style>';
        }
      });
      const jsKeys = Object.keys(st.files).filter((k) => /\.js$/i.test(k));
      jsKeys.forEach((jk) => {
        if (!html.includes('data-file="' + jk + '"') && st.files[jk].trim()) {
          html += '<script>\n' + st.files[jk] + '\n<' + '/script>';
        }
      });
    }
    const jsSynErrors = [];
    const scriptTagRe = new RegExp('<script\\b([^>]*)>([\\s\\S]*?)<\\/' + 'script>', 'gi');
    html = html.replace(scriptTagRe, (full, attrs, body) => {
      if (/data-prg-bridge/i.test(attrs)) return full;
      const cleaned = String(body || '')
        .replace(/\/\/\s*\x3c!\[CDATA\[/g, '')
        .replace(/\x3c!\[CDATA\[/g, '')
        .replace(/\/\/\s*\]\]>/g, '')
        .replace(/\]\]>/g, '');
      if (!cleaned.trim()) return full;
      try {
        new Function(cleaned);
        return full;
      } catch (synErr) {
        const diag = runLiveDiagnostics('js', cleaned, null);
        jsSynErrors.push((diag.line ? 'Řádek ' + diag.line + ': ' : '') + (diag.msg || synErr.message || 'Syntaktická chyba JS'));
        return '';
      }
    });
    lastRunnerRes = { ok: jsSynErrors.length === 0, jsError: null, jsErrorLine: null };
    const frame = $('#ide-preview-frame', runnerPane);
    const jsCon = $('#ide-js-console', runnerPane);
    if (jsCon) {
      jsCon.textContent = jsSynErrors.length
        ? jsSynErrors.map((msg) => '[Chyba] ' + msg).join('\n')
        : 'Konzole JS: připraveno.';
    }
    if (frame) frame.srcdoc = html;
    const urlEl = $('#ide-web-url', runnerPane);
    if (urlEl) urlEl.textContent = 'http://localhost/' + targetPage;
    return lastRunnerRes;
  }

  function onBridgeMsg(ev) {
    const d = ev.data;
    if (!d || d.runId !== runId) return;
    if (d.type === 'prg-console') {
      const jsCon = $('#ide-js-console', runnerPane);
      if (jsCon) {
        const prefix = d.level === 'error' ? '[Chyba] ' : d.level === 'warn' ? '[Varování] ' : '> ';
        if (jsCon.textContent === 'Konzole JS: připraveno.' || jsCon.textContent === 'Konzole JS: bez výpisu.') {
          jsCon.textContent = prefix + d.text;
        } else {
          jsCon.textContent += '\n' + prefix + d.text;
        }
      }
      if (d.level === 'error') {
        const lm = /\(ř\.\s*(\d+)\)/.exec(String(d.text || ''));
        lastRunnerRes = { ok: false, jsError: String(d.text || 'Chyba JS'), jsErrorLine: lm ? Number(lm[1]) : null };
        updateLiveDiagnostics(lastRunnerRes);
      }
    } else if (d.type === 'prg-nav' && d.page) {
      const match = getFileList().find((f) => f.nazev.toLowerCase() === String(d.page).toLowerCase());
      if (match) {
        activeWebPage = match.nazev;
        paintRunnerPane();
        runActiveProgram();
      }
    }
  }
  window.addEventListener('message', onBridgeMsg);
  regCleanup(() => window.removeEventListener('message', onBridgeMsg));

  const liveToggleBtn = h('button', {
    class: 'btn btn-xs ide-live-btn', id: 'btn-ide-live-toggle', type: 'button',
    'aria-pressed': 'true',
    title: 'Automatické spouštění při psaní (~350 ms)',
    onclick: () => {
      liveEnabled = !liveEnabled;
      liveToggleBtn.setAttribute('aria-pressed', liveEnabled ? 'true' : 'false');
      liveToggleBtn.textContent = liveEnabled ? 'Živě: Zap' : 'Živě: Pozastaveno';
      if (liveEnabled) {
        liveRunDebounced.cancel();
        runActiveProgram({ keepSession: false, focusTerm: false });
        updateLiveDiagnostics();
      } else {
        liveRunDebounced.cancel();
      }
    }
  }, 'Živě: Zap');

  const commentBtn = h('button', {
    class: 'btn btn-quiet btn-xs', id: 'btn-ide-comment', type: 'button',
    title: 'Zakomentovat / odkomentovat řádky (Ctrl+/)',
    onclick: triggerCommentToggle
  }, 'Komentář (Ctrl+/)');

  const layoutBtn = h('button', {
    class: 'btn btn-quiet btn-xs ide-toggle-btn', id: 'btn-ide-layout', type: 'button',
    'aria-pressed': 'false',
    title: 'Přepnout rozložení vedle sebe / pod sebou',
    onclick: () => {
      isStacked = !isStacked;
      workbenchEl.classList.toggle('is-stacked', isStacked);
      layoutBtn.setAttribute('aria-pressed', isStacked ? 'true' : 'false');
      layoutBtn.textContent = isStacked ? 'Rozložení: Pod sebou' : 'Rozložení';
    }
  }, 'Rozložení');

  function setFullscreen(on) {
    isFullscreen = !!on;
    section.classList.toggle('is-fullscreen', isFullscreen);
    document.body.classList.toggle('has-ide-fullscreen', isFullscreen);
    fullscreenBtn.setAttribute('aria-pressed', isFullscreen ? 'true' : 'false');
    fullscreenBtn.textContent = isFullscreen ? 'Ukončit celou obrazovku' : 'Celá obrazovka';
  }
  const fullscreenBtn = h('button', {
    class: 'btn btn-quiet btn-xs ide-toggle-btn', id: 'btn-ide-fullscreen', type: 'button',
    'aria-pressed': 'false',
    title: 'Rozbalit editor přes celou obrazovku (Esc pro ukončení)',
    onclick: () => setFullscreen(!isFullscreen)
  }, 'Celá obrazovka');

  function onEscFullscreen(ev) {
    if (ev.key === 'Escape' && isFullscreen && !document.querySelector('dialog[open]')) {
      ev.preventDefault();
      setFullscreen(false);
    }
  }
  document.addEventListener('keydown', onEscFullscreen);
  regCleanup(() => {
    document.removeEventListener('keydown', onEscFullscreen);
    document.body.classList.remove('has-ide-fullscreen');
    section.classList.remove('is-fullscreen');
  });

  const zipBtn = h('button', {
    class: 'btn btn-quiet btn-xs', id: 'btn-ide-zip', type: 'button',
    onclick: async () => {
      if (typeof window.JSZip === 'undefined') {
        toast('Knihovna JSZip není dostupná.', 'error');
        return;
      }
      zipBtn.disabled = true;
      const orig = zipBtn.textContent;
      zipBtn.textContent = 'Balím ZIP…';
      try {
        const zip = new window.JSZip();
        Object.keys(st.files).forEach((fn) => {
          zip.file(fn, st.files[fn] || '');
        });
        if (engine === 'web') {
          if (st.files['obrazek1.svg'] == null) {
            zip.file('obrazek1.svg', makeSampleSvgString('obrazek1.svg', 'Ukázka 1'));
          }
          if (st.files['obrazek2.svg'] == null) {
            zip.file('obrazek2.svg', makeSampleSvgString('obrazek2.svg', 'Ukázka 2'));
          }
        }
        const blob = await zip.generateAsync({ type: 'blob' });
        download(blob, 'maturita-prg-projekt.zip');
        toast('Projekt byl stažen jako maturita-prg-projekt.zip.');
      } catch (err) {
        toast('Export ZIP selhal: ' + (err && err.message || err), 'error');
      } finally {
        zipBtn.disabled = false;
        zipBtn.textContent = orig;
      }
    }
  }, 'Stáhnout projekt (.zip)');

  const runBtn = h('button', {
    class: 'btn btn-primary', id: 'btn-ide-run', type: 'button',
    onclick: () => {
      liveRunDebounced.cancel();
      runActiveProgram({ keepSession: false, focusTerm: true });
      updateLiveDiagnostics();
    }
  }, 'Spustit / Náhled');

  const checkBtn = !isSandbox ? h('button', {
    class: 'btn', id: 'btn-ide-check', type: 'button',
    onclick: async () => {
      checkBtn.disabled = true;
      const orig = checkBtn.textContent;
      checkBtn.textContent = 'Kontroluji…';
      try {
        const res = await gradePrgProject(q, st);
        clear(checkResultsEl);
        checkResultsEl.hidden = false;
        const allPass = res.passed === res.total;
        checkResultsEl.appendChild(h('div', { class: 'ide-check-summary ' + (allPass ? 'all-pass' : 'has-fail') },
          h('span', { text: allPass ? 'Všechny požadavky splněny (' + res.passed + ' / ' + res.total + ')' : 'Splněno ' + res.passed + ' z ' + res.total + ' požadavků' })
        ));
        checkResultsEl.appendChild(h('ul', { class: 'ide-check-list' }, res.items.map((it) =>
          h('li', { class: 'ide-check-item ' + (it.ok ? 'is-pass' : 'is-fail') },
            h('span', { class: 'ide-check-ico', 'aria-hidden': 'true', text: it.ok ? '✓' : '✗' }),
            h('span', { class: 'ide-check-body' },
              h('span', { class: 'ide-check-title', text: it.title }),
              h('span', { class: 'ide-check-detail', text: it.detail })
            )
          )
        )));
      } finally {
        checkBtn.disabled = false;
        checkBtn.textContent = orig;
      }
    }
  }, 'Zkontrolovat zadání') : null;

  const engineLabel = engine === 'c' ? 'Jazyk C' : engine === 'js' ? 'HTML + JS' : engine === 'c_js' ? 'C + JS' : 'XHTML + CSS + PHP';
  section.appendChild(h('div', { class: 'panel-head' },
    h('h2', {
      id: 'prg-ide-heading',
      text: isSandbox
        ? 'Volné pískoviště – ' + engineLabel
        : (opts && opts.inExam ? 'Pracovní prostředí (IDE) – praktická část' : 'Živý editor kódu a testování řešení')
    }),
    h('div', { class: 'ide-head-right' },
      h('span', { class: 'tag tag-group', text: engineLabel }),
      h('div', { class: 'ide-toolbar-actions' }, liveToggleBtn, commentBtn, layoutBtn, fullscreenBtn, zipBtn)
    )
  ));
  if (ide.zadani) {
    section.appendChild(h('p', { class: 'ide-zadani', text: ide.zadani }));
  }
  if (Array.isArray(ide.vzorce) && ide.vzorce.length) {
    section.appendChild(h('div', { class: 'ide-vzorce' },
      h('span', { class: 'ide-vzorce-lbl', text: 'Vzorce / požadavky:' }),
      ide.vzorce.map((v) => h('code', { class: 'ide-formula-pill', text: String(v).replace(/`([^`]+)`/g, '$1') }))
    ));
  }
  section.appendChild(h('div', { class: 'ide-modes', role: 'group', 'aria-label': isSandbox ? 'Správa šablony pískoviště' : 'Startovní šablona editoru' },
    isSandbox ? resetSbBtn : (isStrictExam ? [modeBlankBtn, modeSkelBtn, solLockNote] : [modeBlankBtn, modeSkelBtn, toggleSolBtn, modeSolBtn])
  ));
  section.appendChild(h('div', { class: 'ide-tabs-bar' },
    fileTabsEl,
    h('div', { class: 'ide-file-actions' },
      addFileBtn,
      delFileBtn,
      h('button', {
        class: 'btn btn-quiet btn-xs', id: 'btn-ide-copy', type: 'button',
        onclick: (ev) => copyTextToClipboard(st.files[st.activeFile] || '', ev.currentTarget)
      }, 'Kopírovat soubor'),
      h('button', {
        class: 'btn btn-quiet btn-xs', id: 'btn-ide-download', type: 'button',
        onclick: () => {
          download(new Blob([st.files[st.activeFile] || ''], { type: 'text/plain;charset=utf-8' }), st.activeFile);
          toast('Soubor ' + st.activeFile + ' byl stažen.');
        }
      }, 'Stáhnout soubor')
    )
  ));
  section.appendChild(workbenchEl);
  section.appendChild(h('div', { class: 'ide-actions-row' },
    h('div', { class: 'ide-run-btns' }, runBtn, checkBtn),
    h('span', { class: 'ide-kbd-hint', text: 'Živě (~350 ms) · Ctrl+Enter spustit · Ctrl+/ komentář · Tab / Shift+Tab odsazení' })
  ));
  if (checkResultsEl) section.appendChild(checkResultsEl);

  codeTa.value = st.files[st.activeFile] || '';
  paintModeButtons();
  paintFileTabs();
  paintRunnerPane();
  syncGutterAndHighlight();
  runActiveProgram({ keepSession: false, focusTerm: false });
  updateLiveDiagnostics();

  return section;
}

/* ======================================================================
   Samostatný pohled Editor (#/editor a #/editor/<qid>)
   ====================================================================== */
function viewEditor(presetQid) {
  setTitle('Editor kódu');
  const prgQuestions = SUBJECTS.prg ? SUBJECTS.prg.questions : [];
  let activeMode = 'sandbox';
  let selectedKind = store.sandbox ? store.sandbox.activeKind : 'web';
  let selectedQid = null;

  if (presetQid && prgQuestions.some((q) => q.id === presetQid)) {
    activeMode = 'prg';
    selectedQid = presetQid;
  }

  let localCleanups = [];
  function runLocalCleanups() {
    localCleanups.forEach((fn) => { try { fn(); } catch (e) { /* ignore */ } });
    localCleanups = [];
  }
  onLeave(runLocalCleanups);

  const ideMount = h('div', { id: 'editor-ide-mount' });
  const topicBar = h('div', { class: 'editor-topic-bar', id: 'editor-topic-bar', hidden: true });
  const prgSelect = h('select', {
    class: 'input', id: 'editor-prg-select', 'aria-label': 'Vybrat maturitní úlohu PRG 1–12'
  },
    [h('option', { value: '', text: '— Maturitní úloha PRG (1–12) —' })].concat(
      prgQuestions.map((pq) => h('option', { value: String(pq.id), text: pad2(pq.id) + '. ' + pq.nazev }))
    )
  );

  const sbButtons = [
    { kind: 'c', id: 'editor-sb-c', label: 'Volné pískoviště – Jazyk C' },
    { kind: 'js', id: 'editor-sb-js', label: 'Volné pískoviště – HTML + JS' },
    { kind: 'web', id: 'editor-sb-web', label: 'Volné pískoviště – PHP + XHTML Web' }
  ];

  const sbWrap = h('div', { class: 'chip-row', role: 'group', 'aria-label': 'Volná pískoviště' },
    sbButtons.map((b) => h('button', {
      class: 'chip', id: b.id, type: 'button',
      onclick: () => {
        activeMode = 'sandbox';
        selectedKind = b.kind;
        selectedQid = null;
        store.sandbox.activeKind = b.kind;
        saveSoon();
        prgSelect.value = '';
        paintEditorStage();
      }
    }, b.label))
  );

  prgSelect.addEventListener('change', () => {
    const val = parseInt(prgSelect.value, 10);
    if (!val || !prgQuestions.some((q) => q.id === val)) {
      activeMode = 'sandbox';
      selectedQid = null;
    } else {
      activeMode = 'prg';
      selectedQid = val;
    }
    paintEditorStage();
  });

  function paintEditorStage() {
    runLocalCleanups();
    clear(ideMount);

    sbButtons.forEach((b) => {
      const btn = $('#' + b.id, sbWrap);
      if (btn) {
        const on = activeMode === 'sandbox' && selectedKind === b.kind;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
    prgSelect.value = activeMode === 'prg' && selectedQid ? String(selectedQid) : '';

    if (activeMode === 'prg' && selectedQid) {
      const pq = prgQuestions.find((q) => q.id === selectedQid);
      if (pq) {
        clear(topicBar);
        topicBar.hidden = false;
        topicBar.appendChild(h('span', null,
          h('strong', { text: 'Maturitní úloha ' + pad2(pq.id) + ': ' }),
          pq.nazev
        ));
        topicBar.appendChild(h('button', {
          class: 'btn btn-quiet btn-xs', id: 'editor-open-topic', type: 'button',
          onclick: () => {
            if (activeSubjectKey() !== 'prg') {
              store.activeSubject = 'prg';
              saveNow();
              paintSubjectUI();
            }
            location.hash = '#/otazka/' + pq.id;
          }
        }, 'Otevřít osnovu a poznámky úlohy ', uiSvg('arrow-right')));

        const ideEl = renderPrgIde(pq, {
          inEditor: true,
          registerCleanup: (fn) => localCleanups.push(fn)
        });
        if (ideEl) ideMount.appendChild(ideEl);
        return;
      }
    }

    topicBar.hidden = true;
    const ideEl = renderPrgIde(null, {
      inEditor: true,
      isSandbox: true,
      sandboxKind: selectedKind,
      codeEntry: store.sandbox.projects[selectedKind],
      registerCleanup: (fn) => localCleanups.push(fn)
    });
    if (ideEl) ideMount.appendChild(ideEl);
  }

  main.appendChild(h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: 'Offline editor kódu · C · HTML + JS · XHTML + CSS + PHP' }),
      h('h1', { text: 'Živý editor kódu' })
    )
  ));

  main.appendChild(h('section', { class: 'panel editor-project-panel', id: 'editor-project-bar', 'aria-label': 'Výběr projektu v editoru' },
    h('div', { class: 'editor-project-bar' },
      sbWrap,
      h('div', { class: 'editor-prg-pick' },
        h('label', { class: 'sr-only', for: 'editor-prg-select', text: 'Maturitní úloha PRG 1–12' }),
        prgSelect
      )
    ),
    topicBar
  ));

  main.appendChild(ideMount);
  paintEditorStage();
}

window.MaturitaPrg = {
  runCProgram: runCProgram,
  renderPhpWebFile: renderPhpWebFile,
  highlightCode: highlightCode,
  runLiveDiagnostics: runLiveDiagnostics
};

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

  let detailViewMode = 'read';
  const revealedPoints = new Set();
  const revealedExtras = new Set();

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
    if (detailViewMode !== 'edit') paintReadView();
  }

  let data = getWorking();
  const guide = guideFor(id);

  const backLink = h('a', { class: 'back-link', id: 'btn-back-overview', href: '#/' }, uiSvg('arrow-left'), ' Přehled otázek');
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
      paintReadView();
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
  const isLit = !!curSubj().isLiterature;
  const dilo = base.dilo;
  const detailMyBadge = isLit && dilo ? h('span', {
    class: 'tag tag-cj-my', id: 'detail-cj-my-badge', text: '★ Můj seznam',
    hidden: !getCjMyWorkIdSet().has(id)
  }) : null;

  const head = h('section', { class: 'detail-head' },
    backLink,
    h('div', { class: 'detail-title-row' },
      h('div', { class: 'detail-tags' },
        h('span', { class: 'tag tag-num', text: (isLit && dilo ? 'Dílo ' : 'Otázka ') + pad2(base.id) }),
        h('span', { class: 'tag tag-group', text: base.skupina }),
        dilo && dilo.lz ? h('span', { class: 'tag tag-cj-lz', title: cjLzLabel(dilo.lz), text: dilo.lz }) : null,
        detailMyBadge,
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

  /* Karta literárního díla + ČJ Rozbor I.–III. (pouze ČJ díla 1–117) */
  let cjWorkCard = null;
  let cjRozborPanel = null;
  function paintDetailRozbor() { /* no-op pro ne-ČJ */ }
  let paintDetailRozborFn = paintDetailRozbor;

  if (isLit && dilo && id >= 1 && id <= 117) {
    const toggleWrap = h('div', { class: 'cj-work-actions' });
    function paintWorkCardToggle() {
      clear(toggleWrap);
      if (!store.cj) store.cj = emptyCjStore();
      if (!Array.isArray(store.cj.seznam) || store.cj.seznam.length !== 20) store.cj.seznam = emptyCjSeznam();
      const seznam = store.cj.seznam;
      const idxInList = seznam.findIndex((r) => r && Number(r.workId) === id);
      const freeIdx = seznam.findIndex((r) => r && !r.workId && !(r.custom && (r.custom.autor || r.custom.nazev)));
      if (detailMyBadge) detailMyBadge.hidden = idxInList === -1;

      if (idxInList !== -1) {
        toggleWrap.appendChild(h('button', {
          class: 'btn btn-sm cj-in-list-btn',
          id: 'btn-cj-toggle-list',
          type: 'button',
          'aria-pressed': 'true',
          onclick: () => {
            store.cj.seznam[idxInList] = { row: idxInList + 1, workId: null, custom: null };
            saveNow();
            paintWorkCardToggle();
            paintBottomNavBadges();
            toast('Dílo bylo odebráno ze seznamu četby.');
          }
        }, '✓ V mém seznamu (' + (idxInList + 1) + '. / 20)'));
      } else if (freeIdx !== -1) {
        toggleWrap.appendChild(h('button', {
          class: 'btn btn-sm',
          id: 'btn-cj-toggle-list',
          type: 'button',
          'aria-pressed': 'false',
          onclick: () => {
            store.cj.seznam[freeIdx] = { row: freeIdx + 1, workId: id, custom: null };
            saveNow();
            paintWorkCardToggle();
            paintBottomNavBadges();
            toast('Dílo přidáno na ' + (freeIdx + 1) + '. místo tvého seznamu.');
          }
        }, '★ Přidat do mého seznamu'));
      } else {
        toggleWrap.appendChild(h('button', {
          class: 'btn btn-sm',
          id: 'btn-cj-toggle-list',
          type: 'button',
          disabled: true
        }, 'Seznam je plný (20/20)'));
        toggleWrap.appendChild(h('a', {
          class: 'btn btn-quiet btn-sm',
          id: 'btn-cj-manage-list',
          href: '#/cetba'
        }, 'Upravit seznam ', uiSvg('arrow-right')));
      }

      toggleWrap.appendChild(h('a', {
        class: 'btn btn-primary btn-sm',
        id: 'btn-cj-work-trener',
        href: '#/trener/' + id
      }, 'Rozbor výňatku ', uiSvg('arrow-right')));
    }

    const metaItems = [
      { label: 'Autor', val: dilo.autor },
      { label: 'Název', val: dilo.nazev }
    ];
    if (dilo.preklad && dilo.preklad.trim()) metaItems.push({ label: 'Překladatel', val: dilo.preklad });
    if (dilo.rv && dilo.rv.trim()) metaItems.push({ label: 'Rok vydání', val: dilo.rv });
    metaItems.push({ label: 'LŽ (literární druh/žánr)', val: dilo.lz + (cjLzLabel(dilo.lz) ? ' – ' + cjLzLabel(dilo.lz) : '') });
    metaItems.push({ label: 'K (období)', val: dilo.k + ' · ' + base.skupina });

    cjRozborPanel = h('section', {
      class: 'panel read-rozbor-card',
      id: 'cj-rozbor-detail-panel',
      'aria-labelledby': 'cj-rozbor-detail-heading'
    });

    function appendRozborDl(dl, label, val) {
      const clean = String(val == null ? '' : val).trim();
      if (!clean) return;
      dl.appendChild(h('div', null,
        h('dt', { text: label }),
        h('dd', { text: clean })
      ));
    }

    paintDetailRozborFn = function () {
      if (!cjRozborPanel) return;
      clear(cjRozborPanel);
      const dataObj = typeof window.cjGetRozbor === 'function' ? window.cjGetRozbor(id) : null;
      const effR = dataObj && dataObj.effective;
      const hasCustom = !!(dataObj && dataObj.hasCustom);
      const warns = (dataObj && Array.isArray(dataObj.warnings)) ? dataObj.warnings : [];
      const useFix = !hasCustom || !dataObj.custom || dataObj.custom.useCanonicalCorrections !== false;

      let pillText = 'Rozbor díla';
      let pillCls = 'tag';
      if (hasCustom) {
        if (!warns.length) {
          pillText = 'Vlastní .docx bez chyb';
          pillCls = 'tag tag-status-umim';
        } else if (useFix) {
          pillText = 'Vlastní .docx · ' + warns.length + ' ' + (warns.length === 1 ? 'oprava' : warns.length <= 4 ? 'opravy' : 'oprav');
          pillCls = 'tag tag-status-umim';
        } else {
          pillText = 'Vlastní .docx · ' + warns.length + ' upozornění';
          pillCls = 'tag tag-edited';
        }
      } else if (effR) {
        pillText = 'Ověřený rozbor';
        pillCls = 'tag tag-status-umim';
      }

      cjRozborPanel.appendChild(h('div', { class: 'panel-head' },
        h('h2', { id: 'cj-rozbor-detail-heading', text: 'Maturitní rozbor díla (I.–III. část)' }),
        h('span', { class: pillCls, id: 'cj-rozbor-detail-badge', text: pillText })
      ));

      if (!effR) {
        cjRozborPanel.appendChild(h('p', {
          class: 'muted-hint',
          text: typeof window.cjGetRozbor === 'function'
            ? 'Pro toto dílo zatím není k dispozici strukturovaný rozbor I.–III. části.'
            : 'Modul rozborů (src/cetba.js) není načten.'
        }));
        return;
      }

      const c1 = effR.cast1 || {};
      const c2 = effR.cast2 || {};
      const c3 = effR.cast3 || {};
      const ctx = c3.kontext || {};

      const dl1 = h('dl', { class: 'cj-rozbor-dl' });
      appendRozborDl(dl1, 'Zasazení výňatku', c1.zasazeni);
      appendRozborDl(dl1, 'Téma', c1.tema);
      appendRozborDl(dl1, 'Motivy', Array.isArray(c1.motivy) ? c1.motivy.join(', ') : '');
      appendRozborDl(dl1, 'Časoprostor', c1.casoprostor);
      appendRozborDl(dl1, 'Kompozice', c1.kompozice);
      appendRozborDl(dl1, 'Literární druh', c1.druh);
      appendRozborDl(dl1, 'Literární forma', c1.forma);
      appendRozborDl(dl1, 'Literární žánr', c1.zanr);

      const postavyStr = (Array.isArray(c2.postavy) ? c2.postavy : [])
        .map((p) => (typeof p === 'string' ? p.trim() : ((p && p.jmeno ? p.jmeno.trim() : '') + (p && p.popis ? ' – ' + p.popis.trim() : ''))))
        .filter(Boolean)
        .join('; ');
      const dl2 = h('dl', { class: 'cj-rozbor-dl' });
      appendRozborDl(dl2, 'Vypravěč / subjekt', c2.vypravec);
      appendRozborDl(dl2, 'Vyprávěcí forma', c2.vypraveciForma);
      appendRozborDl(dl2, 'Hlavní postavy', postavyStr);
      appendRozborDl(dl2, 'Vyprávěcí způsoby', c2.vypraveciZpusoby);
      appendRozborDl(dl2, 'Typy promluv', c2.typyPromluv);
      appendRozborDl(dl2, 'Veršová výstavba', c2.versovaVystavba);

      const dl3 = h('dl', { class: 'cj-rozbor-dl' });
      appendRozborDl(dl3, 'Jazykové prostředky', Array.isArray(c3.jazyk) ? c3.jazyk.join('; ') : '');
      appendRozborDl(dl3, 'Tropy a figury', Array.isArray(c3.tropyFigury) ? c3.tropyFigury.join('; ') : '');
      appendRozborDl(dl3, 'Literární směr', ctx.smer);
      appendRozborDl(dl3, 'Století / doba', ctx.stoleti);
      appendRozborDl(dl3, 'O autorovi', ctx.autorInfo);
      appendRozborDl(dl3, 'Další díla', Array.isArray(ctx.dalsiDila) ? ctx.dalsiDila.join(', ') : '');
      appendRozborDl(dl3, 'Současníci', Array.isArray(ctx.soucasnici) ? ctx.soucasnici.join(', ') : '');

      cjRozborPanel.appendChild(h('div', { class: 'cj-rozbor-summary-grid', id: 'cj-rozbor-detail-grid' },
        h('section', { class: 'cj-rozbor-part', id: 'cj-detail-rozbor-part-1' },
          h('h3', { text: 'I. část – Dílo a výňatek' }),
          dl1
        ),
        h('section', { class: 'cj-rozbor-part', id: 'cj-detail-rozbor-part-2' },
          h('h3', { text: 'II. část – Vypravěč a postavy' }),
          dl2
        ),
        h('section', { class: 'cj-rozbor-part', id: 'cj-detail-rozbor-part-3' },
          h('h3', { text: 'III. část – Jazyk a kontext' }),
          dl3
        )
      ));
    };

    const detailImportBox = h('div', { class: 'cj-detail-import-box', id: 'cj-detail-import-box', hidden: true });
    const detailUploadInput = h('input', {
      type: 'file',
      id: 'cj-detail-upload-rozbor-input',
      accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      hidden: true,
      onchange: async (ev) => {
        const file = ev.target.files && ev.target.files[0];
        ev.target.value = '';
        await handleRozborDocxUpload(file, detailImportBox, {
          fallbackWorkId: id,
          onApplied: () => paintDetailRozborFn(),
          onReportAction: () => paintDetailRozborFn()
        });
      }
    });
    const detailUploadBtn = h('button', {
      class: 'btn btn-quiet btn-sm',
      id: 'btn-cj-detail-upload-rozbor',
      type: 'button',
      onclick: () => detailUploadInput.click()
    }, 'Nahrát rozbor .docx');

    const workQuizRow = h('div', { class: 'cj-work-quiz-row', id: 'cj-work-quiz-row' },
      h('span', { class: 'cj-work-quiz-label', text: 'Rozbor díla (I.–III. část):' }),
      h('div', { class: 'cj-work-quiz-btns' },
        h('a', { class: 'btn btn-sm', id: 'btn-cj-detail-quiz-easy', href: '#/kviz/rozbor-' + id + '?diff=easy', text: 'Kvíz Easy' }),
        h('a', { class: 'btn btn-sm', id: 'btn-cj-detail-quiz-normal', href: '#/kviz/rozbor-' + id + '?diff=normal', text: 'Normal' }),
        h('a', { class: 'btn btn-sm', id: 'btn-cj-detail-quiz-hard', href: '#/kviz/rozbor-' + id + '?diff=hard', text: 'Hard' }),
        detailUploadBtn,
        detailUploadInput
      )
    );

    if (store.cj && store.cj.customRozbory && store.cj.customRozbory[id] && typeof window.cjRenderRozborImportReport === 'function') {
      renderRozborReportInto(detailImportBox, id, () => paintDetailRozborFn());
    }

    cjWorkCard = h('section', { class: 'panel cj-work-card', id: 'cj-work-card', 'aria-labelledby': 'cj-work-card-heading' },
      h('div', { class: 'panel-head' },
        h('h2', { id: 'cj-work-card-heading', text: 'Karta literárního díla' }),
        toggleWrap
      ),
      h('dl', { class: 'cj-meta-grid' },
        metaItems.map((m) => h('div', { class: 'cj-meta-item' },
          h('dt', { text: m.label }),
          h('dd', { text: m.val })
        ))
      ),
      workQuizRow,
      detailImportBox
    );
    paintWorkCardToggle();
    paintDetailRozborFn();
  }

  /* Časová osa */
  const targetMin = curSubj().defaultExamMin || 15;
  const totalBadge = h('span', { class: 'total-badge', id: 'detail-total-min' });
  const timelineBar = h('div', { class: 'timeline-bar', id: 'detail-timeline-bar', role: 'list', 'aria-label': 'Časové rozložení osnovy' });
  const timelineLegend = h('div', { class: 'timeline-legend', id: 'detail-timeline-legend' });
  const timelineSec = h('section', { class: 'panel timeline-panel', id: 'detail-timeline' },
    h('div', { class: 'panel-head' },
      h('h2', { text: curSubj().isPractical ? 'Časová osa práce u PC' : 'Časová osa projevu' }),
      totalBadge
    ),
    timelineBar,
    timelineLegend
  );

  function paintTimeline() {
    clear(timelineBar);
    clear(timelineLegend);
    const sum = totalMin(data.bloky);
    const diff = Math.round((sum - targetMin) * 10) / 10;
    totalBadge.textContent = 'Celkem: ' + fmtMin(sum) + (diff === 0 ? ' (přesně na ' + targetMin + ' min)' : ' · cíl je ' + targetMin + ' min');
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
          const target = $(detailViewMode === 'edit' ? '#block-card-' + i : '#read-block-' + i);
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

  /* Přepínač Čtecí / Zpaměti / Editační režim */
  const readViewEl = h('div', {
    class: 'detail-read-view',
    id: 'detail-read-view',
    hidden: false
  });
  const editWrapEl = h('div', { class: 'detail-edit-wrap', id: 'detail-edit-wrap', hidden: true });

  const modeReadBtn = h('button', {
    class: 'mode-switch-btn active',
    id: 'btn-detail-mode-read',
    type: 'button',
    'aria-pressed': 'true',
    onclick: () => setDetailMode('read')
  }, 'Čtecí režim');
  const modeRecallBtn = h('button', {
    class: 'mode-switch-btn',
    id: 'btn-detail-mode-recall',
    type: 'button',
    'aria-pressed': 'false',
    onclick: () => setDetailMode('recall')
  }, 'Zpaměti');
  const modeEditBtn = h('button', {
    class: 'mode-switch-btn',
    id: 'btn-detail-mode-edit',
    type: 'button',
    'aria-pressed': 'false',
    onclick: () => setDetailMode('edit')
  }, 'Upravit osnovu');

  const modeBar = h('div', { class: 'detail-mode-bar', id: 'detail-mode-bar' },
    h('div', { class: 'mode-switch', role: 'group', 'aria-label': 'Režim zobrazení osnovy' },
      modeReadBtn,
      modeRecallBtn,
      modeEditBtn
    )
  );

  function setDetailMode(nextMode) {
    let mode = nextMode;
    if (mode === true) mode = 'edit';
    else if (mode === false) mode = 'read';
    detailViewMode = (mode === 'recall' || mode === 'edit') ? mode : 'read';

    const isRead = detailViewMode === 'read';
    const isRecall = detailViewMode === 'recall';
    const isEdit = detailViewMode === 'edit';

    modeReadBtn.classList.toggle('active', isRead);
    modeReadBtn.setAttribute('aria-pressed', isRead ? 'true' : 'false');
    modeRecallBtn.classList.toggle('active', isRecall);
    modeRecallBtn.setAttribute('aria-pressed', isRecall ? 'true' : 'false');
    modeEditBtn.classList.toggle('active', isEdit);
    modeEditBtn.setAttribute('aria-pressed', isEdit ? 'true' : 'false');

    readViewEl.hidden = isEdit;
    editWrapEl.hidden = !isEdit;
    if (cjRozborPanel) cjRozborPanel.hidden = isRecall;

    if (!isEdit) {
      paintReadView();
    } else {
      fitAll(editWrapEl);
      requestAnimationFrame(() => fitAll(editWrapEl));
    }
  }

  function paintReadView() {
    clear(readViewEl);
    const q = eff(id, true);
    const isRecall = detailViewMode === 'recall';

    let totalPts = 0;
    const validKeys = new Set();
    q.bloky.forEach((b, bi) => {
      b.body.forEach((_, pi) => {
        totalPts += 1;
        validKeys.add(bi + '-' + pi);
      });
    });

    let recallCountEl = null;
    let recallToggleAllBtn = null;

    function syncRecallBar() {
      if (!isRecall || !recallCountEl || !recallToggleAllBtn) return;
      let revCount = 0;
      revealedPoints.forEach((k) => { if (validKeys.has(k)) revCount += 1; });
      recallCountEl.textContent = 'Odhaleno ' + revCount + ' / ' + totalPts + ' bodů';
      const allRev = totalPts > 0 && revCount >= totalPts;
      recallToggleAllBtn.disabled = totalPts === 0;
      clear(recallToggleAllBtn);
      append(recallToggleAllBtn, uiSvg(allRev ? 'eye-off' : 'eye'), allRev ? ' Skrýt vše' : ' Odhalit vše');
    }

    if (isRecall) {
      recallCountEl = h('span', { class: 'recall-count', id: 'recall-revealed-count' });
      recallToggleAllBtn = h('button', {
        class: 'btn btn-sm',
        id: 'btn-recall-toggle-all',
        type: 'button',
        onclick: () => {
          let revCount = 0;
          revealedPoints.forEach((k) => { if (validKeys.has(k)) revCount += 1; });
          const allRev = totalPts > 0 && revCount >= totalPts;
          if (allRev) {
            revealedPoints.clear();
            revealedExtras.clear();
          } else {
            validKeys.forEach((k) => revealedPoints.add(k));
            q.bloky.forEach((_, bi) => revealedExtras.add('block-' + bi));
            revealedExtras.add('followups');
            revealedExtras.add('notes');
          }
          paintReadView();
        }
      });
      syncRecallBar();
      readViewEl.appendChild(h('section', { class: 'panel recall-bar', id: 'recall-controls-bar', 'aria-label': 'Ovládání zkoušení zpaměti' },
        h('div', { class: 'recall-status' },
          h('strong', { text: 'Režim Zpaměti' }),
          recallCountEl
        ),
        recallToggleAllBtn
      ));
    }

    let cum = 0;
    const blocksEl = h('div', { class: 'read-blocks' });
    q.bloky.forEach((b, i) => {
      const startSec = cum * 60;
      cum += Number(b.minuty) || 0;
      const endSec = cum * 60;
      const hue = blockHue(i, q.bloky.length);

      let pointsNode = null;
      if (b.body.length) {
        if (!isRecall) {
          pointsNode = h('ul', { class: 'read-points' }, b.body.map((pt) => h('li', null, renderRich(pt))));
        } else {
          pointsNode = h('ul', { class: 'recall-list' }, b.body.map((pt, pi) => {
            const pKey = i + '-' + pi;
            const isRev = revealedPoints.has(pKey);
            const colonIdx = findLeadInEnd(pt);
            let leadNode;
            let maskNode;
            let restNode;
            if (colonIdx !== -1) {
              leadNode = h('strong', { class: 'lead-in' });
              appendInlineCode(leadNode, pt.slice(0, colonIdx + 1));
              maskNode = h('span', { class: 'recall-mask', hidden: isRev, text: ' [klikni pro odhalení zbytku…]' });
              restNode = h('span', { class: 'recall-point-rest', hidden: !isRev });
              appendInlineCode(restNode, pt.slice(colonIdx + 1));
            } else {
              leadNode = h('strong', { class: 'lead-in', text: 'Klíčový bod #' + (pi + 1) });
              maskNode = h('span', { class: 'recall-mask', hidden: isRev, text: ' [klikni pro odhalení bodu…]' });
              restNode = h('span', { class: 'recall-point-rest', hidden: !isRev }, ' ', renderRich(pt, { leadIn: false }));
            }
            const ptBtn = h('button', {
              class: 'recall-point' + (isRev ? ' is-revealed' : ''),
              id: 'recall-point-' + i + '-' + pi,
              type: 'button',
              'aria-expanded': isRev ? 'true' : 'false',
              onclick: () => {
                if (revealedPoints.has(pKey)) revealedPoints.delete(pKey);
                else revealedPoints.add(pKey);
                const nowRev = revealedPoints.has(pKey);
                ptBtn.classList.toggle('is-revealed', nowRev);
                ptBtn.setAttribute('aria-expanded', nowRev ? 'true' : 'false');
                maskNode.hidden = nowRev;
                restNode.hidden = !nowRev;
                syncRecallBar();
              }
            }, leadNode, maskNode, restNode);
            return h('li', null, ptBtn);
          }));
        }
      }

      const inlineVisualEl = guide ? renderBlockInlineVisual(guide, i, id, 'inline-fig-read') : null;
      const codeCardsEl = renderBlockCodeCards(q, i);
      const examplesEl = b.priklady.length ? h('div', { class: 'exam-examples' },
        h('div', { class: 'exam-examples-label', text: 'Příklady a důkazy:' }),
        h('ul', { class: 'exam-examples-list' }, b.priklady.map((ex) => h('li', null, renderRich(ex))))
      ) : null;

      let extrasBlockEl = null;
      if (!isRecall) {
        extrasBlockEl = [inlineVisualEl, codeCardsEl, examplesEl];
      } else if (inlineVisualEl || codeCardsEl || examplesEl) {
        const exKey = 'block-' + i;
        const isExRev = revealedExtras.has(exKey);
        const extraBody = h('div', { class: 'recall-extra-body', hidden: !isExRev }, inlineVisualEl, codeCardsEl, examplesEl);
        const extraBtn = h('button', {
          class: 'btn btn-quiet btn-sm recall-extra-btn',
          id: 'btn-recall-extra-' + i,
          type: 'button',
          'aria-expanded': isExRev ? 'true' : 'false',
          onclick: () => {
            if (revealedExtras.has(exKey)) revealedExtras.delete(exKey);
            else revealedExtras.add(exKey);
            const nowRev = revealedExtras.has(exKey);
            extraBody.hidden = !nowRev;
            extraBtn.setAttribute('aria-expanded', nowRev ? 'true' : 'false');
            clear(extraBtn);
            append(extraBtn, uiSvg(nowRev ? 'eye-off' : 'eye'), nowRev ? ' Skrýt příklady a schéma' : ' Odhalit příklady a schéma');
          }
        }, uiSvg(isExRev ? 'eye-off' : 'eye'), isExRev ? ' Skrýt příklady a schéma' : ' Odhalit příklady a schéma');
        extrasBlockEl = h('div', { class: 'recall-extra-wrap' }, h('div', { class: 'recall-extra-bar' }, extraBtn), extraBody);
      }

      blocksEl.appendChild(h('article', {
        class: 'panel read-block-card',
        id: 'read-block-' + i,
        style: '--seg-h:' + hue
      },
        h('div', { class: 'read-block-head' },
          h('span', { class: 'tl-swatch', style: '--seg-h:' + hue, 'aria-hidden': 'true' }),
          h('span', { class: 'block-time', text: fmtClock(startSec) + '–' + fmtClock(endSec) }),
          h('h2', { class: 'read-block-title', text: (i + 1) + '. ' + (b.nadpis || 'Blok ' + (i + 1)) })
        ),
        pointsNode,
        extrasBlockEl
      ));
    });
    readViewEl.appendChild(blocksEl);

    if (q.doplnujici.length) {
      const fListEl = h('ol', { class: 'read-followups-list' }, q.doplnujici.map((fq) => h('li', null, renderRich(fq))));
      if (!isRecall) {
        readViewEl.appendChild(h('section', { class: 'panel read-followups-card', id: 'read-followup-card' },
          h('div', { class: 'panel-head' },
            h('h2', { text: 'Doplňující otázky zkušební komise' })
          ),
          fListEl
        ));
      } else {
        const isFRev = revealedExtras.has('followups');
        fListEl.hidden = !isFRev;
        const fBtn = h('button', {
          class: 'btn btn-quiet btn-xs recall-extra-btn',
          id: 'btn-recall-followups',
          type: 'button',
          'aria-expanded': isFRev ? 'true' : 'false',
          onclick: () => {
            if (revealedExtras.has('followups')) revealedExtras.delete('followups');
            else revealedExtras.add('followups');
            const nowRev = revealedExtras.has('followups');
            fListEl.hidden = !nowRev;
            fBtn.setAttribute('aria-expanded', nowRev ? 'true' : 'false');
            clear(fBtn);
            append(fBtn, uiSvg(nowRev ? 'eye-off' : 'eye'), nowRev ? ' Skrýt doplňující otázky' : ' Odhalit doplňující otázky');
          }
        }, uiSvg(isFRev ? 'eye-off' : 'eye'), isFRev ? ' Skrýt doplňující otázky' : ' Odhalit doplňující otázky');
        readViewEl.appendChild(h('section', { class: 'panel read-followups-card', id: 'read-followup-card' },
          h('div', { class: 'panel-head' },
            h('h2', { text: 'Doplňující otázky zkušební komise' }),
            fBtn
          ),
          fListEl
        ));
      }
    }

    const hasNotes = !!q.poznamky.trim();
    const notesBodyEl = hasNotes
      ? h('p', { class: 'read-notes-body', text: q.poznamky.replace(/\s+$/, '') })
      : h('p', { class: 'muted-hint', text: 'Zatím bez vlastních poznámek. Klikni na „+ Přidat poznámky“ pro vlastní tahák nebo mnemotechnické pomůcky.' });
    let notesRevealBtn = null;
    if (isRecall && hasNotes) {
      const isNRev = revealedExtras.has('notes');
      notesBodyEl.hidden = !isNRev;
      notesRevealBtn = h('button', {
        class: 'btn btn-quiet btn-xs recall-extra-btn',
        id: 'btn-recall-notes',
        type: 'button',
        'aria-expanded': isNRev ? 'true' : 'false',
        onclick: () => {
          if (revealedExtras.has('notes')) revealedExtras.delete('notes');
          else revealedExtras.add('notes');
          const nowRev = revealedExtras.has('notes');
          notesBodyEl.hidden = !nowRev;
          notesRevealBtn.setAttribute('aria-expanded', nowRev ? 'true' : 'false');
          clear(notesRevealBtn);
          append(notesRevealBtn, uiSvg(nowRev ? 'eye-off' : 'eye'), nowRev ? ' Skrýt poznámky' : ' Odhalit poznámky');
        }
      }, uiSvg(isNRev ? 'eye-off' : 'eye'), isNRev ? ' Skrýt poznámky' : ' Odhalit poznámky');
    }
    readViewEl.appendChild(h('section', { class: 'panel read-notes-card', id: 'read-notes-card' },
      h('div', { class: 'panel-head' },
        h('h2', { text: 'Moje poznámky' }),
        h('div', { class: 'detail-mode-tools' },
          notesRevealBtn,
          h('button', {
            class: 'btn btn-quiet btn-xs',
            id: 'btn-read-edit-notes',
            type: 'button',
            onclick: () => {
              setDetailMode('edit');
              requestAnimationFrame(() => {
                notesArea.focus();
                notesSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
              });
            }
          }, hasNotes ? 'Upravit poznámky' : '+ Přidat poznámky')
        )
      ),
      notesBodyEl
    ));
  }

  /* Bloky osnovy (Editační režim) */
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
        min: '0.5', max: String(targetMin), step: '0.5', value: String(b.minuty),
        'aria-label': 'Minuty pro blok ' + (i + 1),
        onchange: (ev) => {
          const val = parseFloat(ev.target.value);
          b.minuty = isFinite(val) && val >= 0.5 ? Math.min(targetMin, Math.round(val * 2) / 2) : 0.5;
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
          }, uiSvg('close'))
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
          h('span', { class: 'edit-idx edit-idx-ex', 'aria-hidden': 'true' }, uiSvg('arrow-right')),
          ta,
          h('button', {
            class: 'icon-btn icon-del', id: 'block-' + i + '-ex-del-' + j, type: 'button',
            'aria-label': 'Odstranit příklad ' + (j + 1), title: 'Odstranit příklad',
            onclick: () => { b.priklady.splice(j, 1); commitEdit(data); renderBlocks(); fitAll(blocksWrap); }
          }, uiSvg('close'))
        ));
      });

      const inlineFig = guide ? renderBlockInlineVisual(guide, i, id, 'inline-fig') : null;
      const codeCards = renderBlockCodeCards(data, i);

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
            }, uiSvg('close'))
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
        inlineFig,
        codeCards,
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
        }, uiSvg('close'))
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
    }
  });
  const notesSec = h('section', { class: 'panel', id: 'detail-notes-panel' },
    h('div', { class: 'panel-head' },
      h('h2', { text: 'Moje poznámky' }),
      h('span', { class: 'muted-hint', text: 'Automaticky se ukládá do prohlížeče' })
    ),
    notesArea
  );

  editWrapEl.appendChild(blocksWrap);
  editWrapEl.appendChild(h('div', { class: 'add-block-row' }, addBlockBtn));
  editWrapEl.appendChild(followSec);
  editWrapEl.appendChild(notesSec);

  /* Navigace předchozí / další otázka */
  const questions = BASE();
  const idx = questions.findIndex((q) => q.id === id);
  const prevQ = idx > 0 ? questions[idx - 1] : null;
  const nextQ = idx >= 0 && idx < questions.length - 1 ? questions[idx + 1] : null;
  const pager = h('nav', { class: 'detail-pager', 'aria-label': 'Přechod mezi otázkami' },
    prevQ ? h('a', { class: 'btn', id: 'btn-prev-question', href: '#/otazka/' + prevQ.id }, uiSvg('arrow-left'), ' ' + pad2(prevQ.id) + '. ' + prevQ.nazev) : h('span'),
    nextQ ? h('a', { class: 'btn', id: 'btn-next-question', href: '#/otazka/' + nextQ.id }, pad2(nextQ.id) + '. ' + nextQ.nazev + ' ', uiSvg('arrow-right')) : h('span')
  );

  const prgIdeEl = activeSubjectKey() === 'prg' ? renderPrgIde(data) : null;

  main.appendChild(head);
  if (cjWorkCard) main.appendChild(cjWorkCard);
  if (cjRozborPanel) main.appendChild(cjRozborPanel);
  main.appendChild(timelineSec);
  if (guide) main.appendChild(renderUiGuide(guide));
  if (prgIdeEl) main.appendChild(prgIdeEl);
  main.appendChild(modeBar);
  main.appendChild(readViewEl);
  main.appendChild(editWrapEl);
  main.appendChild(pager);

  paintTimeline();
  paintReadView();
  renderBlocks();
  renderFollowups();
}

/* ======================================================================
   Režim Zkouška (losování -> 15:00 příprava -> 15:00 řeč -> otázky -> hodnocení)
   ====================================================================== */

function drawQuestion(poolList) {
  const questions = Array.isArray(poolList) && poolList.length ? poolList : BASE();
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
  if (exam.phase !== 'prep' && exam.phase !== 'speech' && exam.phase !== 'practical') exam = null;
  else {
    // Pokud uživatel odešel uprostřed zkoušky bez potvrzení, zastavíme časovač (při návratu na #/zkouska může pokračovat nebo začít znovu)
    exam.paused = true;
  }
  paintBottomNavBadges();
}

function viewExam(presetQid) {
  setTitle('Zkouška nanečisto');
  const questions = BASE();
  if (!questions.length) {
    main.appendChild(h('section', { class: 'empty' }, h('h1', { text: 'Nejsou načtené žádné otázky' }), h('a', { class: 'btn btn-primary', id: 'btn-exam-empty-back', href: '#/', text: 'Zpět na přehled' })));
    return;
  }

  const subjKey = activeSubjectKey();
  const subjObj = curSubj();
  const isLit = !!subjObj.isLiterature;
  const prepSec = (subjObj.prepMin || 15) * 60;
  const speechSec = (subjObj.defaultExamMin || 15) * 60;

  function getCjCandidates(poolMode) {
    const allWorks = questions.filter((q) => q.dilo || q.id <= 117);
    if (poolMode === 'my20') {
      const myIds = getCjMyWorkIdSet();
      const mine = allWorks.filter((q) => myIds.has(q.id));
      if (mine.length) return mine;
    }
    return allWorks.length ? allWorks : questions;
  }

  function drawForExam(poolMode) {
    if (isLit) return drawQuestion(getCjCandidates(poolMode));
    return drawQuestion(questions);
  }

  // Pokud běží zkouška a nepřišlo jiné presetQid, navážeme na ni
  if (!exam || exam.subject !== subjKey || exam.phase === 'saved' || (presetQid && baseQ(presetQid) && exam.qid !== presetQid && exam.phase === 'setup')) {
    const initPoolMode = isLit ? 'my20' : 'all';
    const initId = (presetQid && baseQ(presetQid)) ? presetQid : drawForExam(initPoolMode);
    exam = {
      subject: subjKey,
      phase: 'setup',
      qid: initId,
      cjPoolMode: initPoolMode,
      cjPoints: 21,
      examMin: subjObj.defaultExamMin || 15,
      recordMic: false,
      strictMode: false,
      paused: false,
      prepElapsed: 0,
      speechElapsed: 0,
      prepNotes: '',
      activeBlock: 0,
      checkedChecklist: {},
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

  let phaseCleanups = [];
  function runPhaseCleanups() {
    phaseCleanups.forEach((fn) => { try { fn(); } catch (e) { /* ignore */ } });
    phaseCleanups = [];
  }
  onLeave(runPhaseCleanups);

  function createStickyTimer(metaText, onTogglePause) {
    const miniClockEl = h('span', { class: 'exam-mini-clock', id: 'exam-mini-clock' });
    const miniMetaEl = h('span', { class: 'exam-mini-meta', id: 'exam-mini-meta', text: metaText });
    const miniPauseBtn = h('button', {
      class: 'btn btn-sm', id: 'btn-exam-mini-pause', type: 'button',
      text: exam.paused ? 'Pokračovat' : 'Pozastavit',
      onclick: onTogglePause
    });
    const miniStopBtn = h('button', {
      class: 'btn btn-quiet btn-sm', id: 'btn-exam-mini-stop', type: 'button',
      onclick: abortExam
    }, 'Ukončit');
    const miniEl = h('div', { class: 'exam-mini-timer', id: 'exam-mini-timer', hidden: true },
      h('div', { class: 'exam-mini-left' },
        miniClockEl,
        miniMetaEl
      ),
      h('div', { class: 'exam-mini-actions' },
        miniPauseBtn,
        miniStopBtn
      )
    );
    let lastClock = '';
    let lastMeta = metaText;
    return {
      el: miniEl,
      pauseBtn: miniPauseBtn,
      syncClock(str) {
        if (str !== lastClock) {
          lastClock = str;
          miniClockEl.textContent = str;
        }
      },
      syncMeta(str) {
        if (str !== lastMeta) {
          lastMeta = str;
          miniMetaEl.textContent = str;
        }
      },
      observe(timerPanelEl) {
        phaseCleanups.push(() => document.documentElement.classList.remove('has-sticky-timer'));
        if (typeof IntersectionObserver !== 'function' || !timerPanelEl) return;
        const io = new IntersectionObserver((entries) => {
          if (!entries || !entries.length) return;
          const visible = entries[0].isIntersecting || entries[0].intersectionRatio >= 0.15;
          miniEl.hidden = visible;
          document.documentElement.classList.toggle('has-sticky-timer', !visible);
        }, { threshold: 0.15 });
        io.observe(timerPanelEl);
        phaseCleanups.push(() => io.disconnect());
      }
    };
  }

  function paint() {
    runPhaseCleanups();
    clear(main);
    examStopLoops();
    if (exam.phase === 'setup') paintSetup();
    else if (exam.phase === 'prep') paintPrep();
    else if (exam.phase === 'speech') paintSpeech();
    else if (exam.phase === 'practical') paintPractical();
    else if (exam.phase === 'followup') paintFollowup();
    else if (exam.phase === 'saved') paintSaved();
    paintBottomNavBadges();
    fitAll(main);
  }

  /* ---- 1. Losování / Setup ---- */
  function paintSetup() {
    const q = eff(exam.qid, true);
    const st = statusOf(q.id);
    const stats = qStats(q.id);
    const isPractical = !!curSubj().isPractical;
    const myIds = isLit ? getCjMyWorkIdSet() : new Set();

    const selectQ = h('select', {
      class: 'input', id: 'exam-select-q', 'aria-label': 'Vybrat konkrétní otázku',
      onchange: (ev) => { exam.qid = Number(ev.target.value); paint(); }
    }, questions.map((item) => h('option', {
      value: String(item.id), selected: item.id === exam.qid,
      text: pad2(item.id) + '. ' + (isLit && myIds.has(item.id) ? '★ ' : '') + item.nazev + ' (' + statusLabel(statusOf(item.id)) + ')'
    })));

    main.appendChild(h('section', { class: 'page-head' },
      h('div', { class: 'page-head-copy' },
        h('p', { class: 'eyebrow', text: (isPractical ? 'Praktická maturitní zkouška u PC · ' : isLit ? 'Ústní maturitní zkouška (20 min příprava + 15 min řeč) · ' : 'Simulace maturitní zkoušky · ') + curSubj().name }),
        h('h1', { text: isPractical ? 'Praktická zkouška nanečisto' : 'Zkouška nanečisto' })
      )
    ));

    let cjPoolBox = null;
    if (isLit) {
      const poolMode = exam.cjPoolMode === 'all117' ? 'all117' : 'my20';
      const emptyPrompt = (poolMode === 'my20' && myIds.size === 0)
        ? h('div', { class: 'alert alert-warn cj-empty-pool-alert', id: 'cj-exam-empty-my20', role: 'status' },
            h('p', { text: 'Tvůj vlastní seznam 20 děl je zatím prázdný. Vyber díla v záložce Četba, nebo přepni losování na všech 117 děl školního seznamu.' }),
            h('div', { class: 'exam-actions' },
              h('a', { class: 'btn btn-primary btn-sm', id: 'btn-cj-exam-goto-cetba', href: '#/cetba', text: 'Vybrat 20 děl v záložce Četba' }),
              h('button', {
                class: 'btn btn-sm', id: 'btn-cj-exam-use-all117', type: 'button',
                onclick: () => {
                  exam.cjPoolMode = 'all117';
                  exam.qid = drawForExam('all117');
                  paint();
                }
              }, 'Losovat ze všech 117 děl')
            )
          )
        : null;

      cjPoolBox = h('div', { class: 'cj-exam-pool-box', id: 'cj-exam-pool-box' },
        h('span', { class: 'field-label', text: 'Okruh losování pracovních listů:' }),
        h('div', { class: 'chip-row', id: 'cj-exam-pool-toggle', role: 'group', 'aria-label': 'Výběr seznamu pro losování' },
          h('button', {
            class: 'chip' + (poolMode === 'my20' ? ' active' : ''),
            id: 'cj-pool-my20', type: 'button',
            'aria-pressed': poolMode === 'my20' ? 'true' : 'false',
            onclick: () => {
              exam.cjPoolMode = 'my20';
              if (myIds.size > 0 && !myIds.has(exam.qid)) {
                exam.qid = drawForExam('my20');
              }
              paint();
            }
          }, 'Losovat z mého seznamu (20 děl)'),
          h('button', {
            class: 'chip' + (poolMode === 'all117' ? ' active' : ''),
            id: 'cj-pool-all117', type: 'button',
            'aria-pressed': poolMode === 'all117' ? 'true' : 'false',
            onclick: () => {
              exam.cjPoolMode = 'all117';
              paint();
            }
          }, 'Losovat ze všech 117 děl školního seznamu (neodevzdaný seznam do 31. 3.)')
        ),
        h('p', { class: 'muted-hint', text: 'Ve vlastním seznamu máš vybráno ' + myIds.size + ' z 20 děl.' }),
        emptyPrompt
      );
    }

    let extraCtrl = null;
    let actionBtns = null;

    if (isPractical) {
      const presets = [
        { min: 120, label: '120 min (2 h)' },
        { min: 180, label: '180 min (3 h)' },
        { min: 240, label: '240 min (4 h)' }
      ];
      let startBtnRef = null;
      const customIn = h('input', {
        class: 'input exam-custom-min', id: 'exam-custom-min', type: 'number',
        min: '15', max: '360', step: '15', value: String(exam.examMin || 240),
        'aria-label': 'Vlastní délka zkoušky v minutách',
        oninput: (ev) => {
          const val = parseInt(ev.target.value, 10);
          if (isFinite(val) && val >= 5 && val <= 480) {
            exam.examMin = val;
            presets.forEach((p) => {
              const b = $('#exam-dur-' + p.min);
              if (b) b.classList.toggle('active', exam.examMin === p.min);
            });
            if (startBtnRef) startBtnRef.textContent = 'Zahájit praktickou zkoušku (' + exam.examMin + ' min)';
          }
        }
      });
      const presetBtns = presets.map((p) => h('button', {
        class: 'chip' + ((exam.examMin || 240) === p.min ? ' active' : ''),
        id: 'exam-dur-' + p.min, type: 'button',
        onclick: () => {
          exam.examMin = p.min;
          customIn.value = String(p.min);
          presets.forEach((x) => {
            const b = $('#exam-dur-' + x.min);
            if (b) b.classList.toggle('active', x.min === p.min);
          });
          if (startBtnRef) startBtnRef.textContent = 'Zahájit praktickou zkoušku (' + exam.examMin + ' min)';
        }
      }, p.label));

      extraCtrl = h('div', { class: 'exam-dur-box', id: 'exam-dur-box' },
        h('span', { class: 'field-label', text: 'Časový limit praktické práce u PC:' }),
        h('div', { class: 'exam-dur-row' },
          h('div', { class: 'chip-row', role: 'group', 'aria-label': 'Předvolby délky zkoušky' }, presetBtns),
          h('label', { class: 'min-wrap', for: 'exam-custom-min' },
            customIn,
            h('span', { class: 'min-unit', text: 'min' })
          )
        )
      );

      startBtnRef = h('button', {
        class: 'btn btn-primary btn-lg', id: 'btn-exam-start-practical', type: 'button',
        onclick: () => {
          exam.phase = 'practical';
          exam.prepElapsed = 0;
          exam.speechElapsed = 0;
          exam.activeBlock = 0;
          exam.paused = false;
          exam.checkedChecklist = {};
          paint();
        }
      }, 'Zahájit praktickou zkoušku (' + (exam.examMin || 240) + ' min)');
      actionBtns = h('div', { class: 'exam-actions' }, startBtnRef);
    } else {
      const recToggle = h('input', {
        type: 'checkbox', id: 'exam-rec-toggle', checked: exam.recordMic,
        onchange: (ev) => { exam.recordMic = ev.target.checked; }
      });
      extraCtrl = h('label', { class: 'check-row', for: 'exam-rec-toggle' },
        recToggle,
        h('span', null,
          h('strong', { text: 'Nahrávat mluvenou část mikrofonem' }),
          h('small', { text: 'Zvuková stopa se uloží offline do sekce Hlasové nahrávky (pod Pokrokem) pro zpětný poslech.' })
        )
      );
      actionBtns = h('div', { class: 'exam-actions' },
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
        }, 'Zahájit přípravu (' + fmtClock(prepSec) + ')'),
        h('button', {
          class: 'btn btn-lg', id: 'btn-exam-start-speech', type: 'button',
          onclick: () => startSpeechPhase()
        }, 'Přeskočit přípravu a začít mluvit')
      );
    }

    const strictToggle = h('input', {
      type: 'checkbox',
      id: 'exam-strict-toggle',
      checked: !!exam.strictMode,
      onchange: (ev) => { exam.strictMode = ev.target.checked; }
    });
    const strictRow = h('label', { class: 'check-row', id: 'exam-strict-row', for: 'exam-strict-toggle' },
      strictToggle,
      h('span', null,
        h('strong', { text: 'Ostrý maturitní režim' }),
        h('small', { text: 'Skryje nápovědu osnovy, rozborovou kostru i vzorové řešení při přípravě, projevu a praktické zkoušce.' })
      )
    );

    const setupTitle = isLit && q.dilo
      ? 'Pracovní list č. ' + q.id + ' – ' + q.dilo.autor + ': ' + q.dilo.nazev
      : q.nazev;

    main.appendChild(h('section', { class: 'panel exam-draw-panel', id: 'exam-setup-panel' },
      cjPoolBox,
      h('div', { class: 'exam-draw-head' },
        h('div', null,
          h('span', { class: 'tag tag-num', text: (isLit && q.dilo ? 'Pracovní list č. ' : 'Vylosovaná otázka ') + pad2(q.id) }),
          h('span', { class: 'tag tag-group', text: q.skupina }),
          q.dilo && q.dilo.lz ? h('span', { class: 'tag tag-cj-lz', text: q.dilo.lz }) : null,
          h('span', { class: 'tag tag-status-' + st, text: statusLabel(st) })
        ),
        h('button', {
          class: 'btn', id: 'btn-exam-redraw', type: 'button',
          onclick: () => {
            exam.qid = drawForExam(exam.cjPoolMode);
            paint();
            toast('Vylosováno: č. ' + exam.qid + '.');
          }
        }, 'Vylosovat jinou')
      ),
      h('h2', { class: 'exam-topic-title', id: 'exam-topic-title', text: setupTitle }),
      h('p', { class: 'muted-hint', text: 'Losování přednostně vybírá otázky se stavem „Nenacvičeno“ a „Nacvičuji“. ' + (stats.n ? 'Tuto otázku už máš nacvičenou ' + plural(stats.n, ['krát', 'krát', 'krát']) + '.' : 'Tuto otázku jsi ještě nezkoušel/a.') }),
      h('div', { class: 'exam-select-row' },
        h('label', { for: 'exam-select-q', text: isLit ? 'Nebo vyber konkrétní dílo / okruh:' : 'Nebo vyber konkrétní číslo:' }),
        selectQ
      ),
      extraCtrl,
      strictRow,
      actionBtns
    ));
  }

  /* ---- 2. Příprava na potítku ---- */
  function paintPrep() {
    const q = eff(exam.qid, true);
    const guide = guideFor(q.id);
    const isStrict = !!exam.strictMode;
    const timerEl = h('div', { class: 'exam-clock' + (exam.paused ? ' is-paused' : ''), id: 'exam-timer', text: fmtClock(prepSec - exam.prepElapsed) });
    const barFill = h('div', { class: 'exam-bar-fill' });
    let pauseBtn = null;
    let mini = null;
    function togglePrepPause() {
      exam.paused = !exam.paused;
      exam.lastTs = performance.now();
      const lbl = exam.paused ? 'Pokračovat' : 'Pozastavit';
      if (pauseBtn) pauseBtn.textContent = lbl;
      if (mini) {
        mini.pauseBtn.textContent = lbl;
        mini.el.classList.toggle('is-paused', exam.paused);
      }
      timerEl.classList.toggle('is-paused', exam.paused);
    }
    pauseBtn = h('button', {
      class: 'btn', id: 'btn-exam-pause', type: 'button',
      text: exam.paused ? 'Pokračovat' : 'Pozastavit',
      onclick: togglePrepPause
    });
    mini = createStickyTimer(isStrict ? 'Příprava · Ostrý režim' : 'Příprava na potítku', togglePrepPause);

    const notesTa = h('textarea', {
      class: 'input auto notes-area exam-paper', id: 'exam-prep-notes', rows: '8',
      value: exam.prepNotes,
      placeholder: isLit
        ? 'Poznámky na potítko: zasazení výňatku, kompozice, vypravěč/subjekt, tropy a figury, kontext autora…'
        : 'Piš si poznámky jako na papír na potítku – body, pojmy, příklady, časovou kostru…',
      'aria-label': 'Poznámky na potítku',
      oninput: (ev) => { exam.prepNotes = ev.target.value; autosize(ev.target); }
    });

    const outlinePeek = !isStrict ? h('details', { class: 'panel peek-panel', id: 'exam-prep-outline-peek' },
      h('summary', {
        id: 'exam-prep-outline-summary',
        text: isLit ? 'Charakteristika díla a autora – orientační osnova (' + q.bloky.length + ' bloků, rozbalit)' : 'Nahlédnout do osnovy (nápověda při nácviku)'
      }),
      h('ul', { class: 'peek-list' }, q.bloky.map((b, bi) => h('li', { class: 'peek-block' },
        h('strong', { class: 'peek-block-title', text: b.nadpis + ' (' + fmtMin(b.minuty) + ')' }),
        b.body.length ? h('ul', { class: 'peek-points' }, b.body.map((pt) => h('li', null, renderRich(pt)))) : null,
        guide ? renderBlockInlineVisual(guide, bi, q.id, 'inline-fig-prep') : null,
        renderBlockCodeCards(q, bi),
        b.priklady.length ? h('div', { class: 'peek-examples' },
          h('span', { class: 'peek-ex-label', text: 'Příklady:' }),
          h('ul', { class: 'peek-ex-list' }, b.priklady.map((ex) => h('li', null, renderRich(ex))))
        ) : null
      )))
    ) : null;

    const excerptBox = isLit && typeof window.cjRenderWorksheetExcerptBox === 'function'
      ? window.cjRenderWorksheetExcerptBox(q.id, isStrict ? { strictMode: true } : undefined)
      : null;

    const prepHeading = isLit && q.dilo
      ? 'Pracovní list č. ' + q.id + ' – ' + q.dilo.autor + ': ' + q.dilo.nazev
      : q.nazev;

    const timerPanelEl = h('div', { class: 'panel timer-panel' },
      h('div', { class: 'timer-caption', text: 'Zbývající čas na přípravu' }),
      timerEl,
      h('div', { class: 'exam-bar' }, barFill),
      h('div', { class: 'timer-controls' },
        pauseBtn,
        h('button', { class: 'btn btn-primary', id: 'btn-exam-skip-prep', type: 'button', onclick: () => startSpeechPhase() }, 'Přejít k řeči ', uiSvg('arrow-right')),
        h('button', { class: 'btn btn-quiet', id: 'btn-exam-abort', type: 'button', onclick: abortExam }, 'Ukončit zkoušku')
      )
    );

    main.appendChild(h('section', { class: 'exam-stage', id: 'exam-prep-stage' },
      h('div', { class: 'exam-top-meta' },
        h('span', { class: 'tag tag-num', text: 'Příprava (' + fmtClock(prepSec) + ') · ' + (isLit && q.dilo ? 'Pracovní list č. ' : 'Otázka ') + pad2(q.id) }),
        h('span', { class: 'tag tag-group', text: q.skupina }),
        q.dilo && q.dilo.lz ? h('span', { class: 'tag tag-cj-lz', text: q.dilo.lz }) : null,
        isStrict ? h('span', { class: 'tag exam-strict-note', id: 'exam-strict-badge' }, uiSvg('lock'), ' Ostrý režim') : null
      ),
      h('h1', { class: 'exam-h1', text: prepHeading }),
      mini.el,
      timerPanelEl,
      excerptBox ? h('div', { id: 'cj-worksheet-excerpt-slot' }, excerptBox) : null,
      h('section', { class: 'panel' },
        h('label', { class: 'field-label', for: 'exam-prep-notes', text: 'Potítko – tvoje poznámky' }),
        notesTa
      ),
      outlinePeek
    ));

    mini.observe(timerPanelEl);
    exam.lastTs = performance.now();
    function updatePrepUI() {
      const rem = Math.max(0, prepSec - exam.prepElapsed);
      const remStr = fmtClock(rem);
      timerEl.textContent = remStr;
      mini.syncClock(remStr);
      barFill.style.width = Math.min(100, (exam.prepElapsed / prepSec) * 100) + '%';
    }
    updatePrepUI();

    function tickLoop(now) {
      if (!exam || exam.phase !== 'prep') return;
      if (!exam.paused) {
        const dt = Math.min(0.25, Math.max(0, (now - exam.lastTs) / 1000)) * SPEED;
        exam.prepElapsed += dt;
        if (exam.prepElapsed >= prepSec) {
          exam.prepElapsed = prepSec;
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
    const guide = guideFor(q.id);
    const isStrict = !!exam.strictMode;
    const bloky = q.bloky.length ? q.bloky : [{ nadpis: 'Výklad', minuty: subjObj.defaultExamMin || 15, body: [], priklady: [] }];
    const ranges = [];
    let cum = 0;
    bloky.forEach((b) => {
      const s = cum * 60;
      const dur = (Number(b.minuty) || 0) * 60;
      cum += Number(b.minuty) || 0;
      ranges.push({ start: s, end: cum * 60, dur: dur });
    });
    const planTotalSec = Math.max(1, cum * 60);

    const timerEl = h('div', { class: 'exam-clock' + (exam.paused ? ' is-paused' : ''), id: 'exam-timer', text: fmtClock(speechSec) });
    const elapsedEl = h('div', { class: 'exam-elapsed', id: 'exam-elapsed', text: 'Uplynulo: 0:00 / ' + fmtClock(speechSec) });
    const paceEl = h('div', { class: 'pace-banner pace-ok', id: 'exam-pace', role: 'status', text: 'Jsi v tempu' });
    const playhead = h('div', { class: 'tl-playhead', id: 'exam-playhead' });

    const recStatusEl = exam.rec && exam.rec.active
      ? h('div', { class: 'rec-status', id: 'exam-rec-status', text: 'Mikrofon nahrává…' })
      : exam.recError
        ? h('div', { class: 'alert alert-warn', id: 'exam-mic-error', role: 'alert', text: exam.recError })
        : null;

    let pauseBtn = null;
    let mini = null;
    function toggleSpeechPause() {
      exam.paused = !exam.paused;
      exam.lastTs = performance.now();
      const lbl = exam.paused ? 'Pokračovat' : 'Pozastavit';
      if (pauseBtn) pauseBtn.textContent = lbl;
      if (mini) {
        mini.pauseBtn.textContent = lbl;
        mini.el.classList.toggle('is-paused', exam.paused);
      }
      timerEl.classList.toggle('is-paused', exam.paused);
      if (exam.rec) { if (exam.paused) exam.rec.pause(); else exam.rec.resume(); }
    }
    pauseBtn = h('button', {
      class: 'btn', id: 'btn-exam-pause', type: 'button',
      text: exam.paused ? 'Pokračovat' : 'Pozastavit',
      onclick: toggleSpeechPause
    });
    mini = createStickyTimer(isStrict ? 'Ústní projev · Ostrý režim' : 'Ústní projev', toggleSpeechPause);

    const finishBtn = h('button', {
      class: 'btn btn-primary', id: 'btn-exam-finish-speech', type: 'button',
      onclick: () => finishSpeechPhase()
    }, isLit ? 'Ukončit zkoušku a vyhodnotit' : 'Ukončit řeč a přejít k otázkám');

    let cjSpeechOutlinePeek = null;
    function revealCjOutline() {
      if (cjSpeechOutlinePeek) cjSpeechOutlinePeek.open = true;
    }

    const prevBlkBtn = h('button', {
      class: 'btn btn-sm', id: 'btn-exam-prev-block', type: 'button',
      hidden: isStrict,
      disabled: isStrict,
      onclick: () => { if (!isStrict && exam.activeBlock > 0) { exam.activeBlock--; revealCjOutline(); updateSpeechUI(); } }
    }, uiSvg('arrow-left'), ' Předchozí blok');
    const nextBlkBtn = h('button', {
      class: 'btn btn-sm', id: 'btn-exam-next-block', type: 'button',
      hidden: isStrict,
      disabled: isStrict,
      onclick: () => { if (!isStrict && exam.activeBlock < bloky.length - 1) { exam.activeBlock++; revealCjOutline(); updateSpeechUI(); } }
    }, 'Další blok ', uiSvg('arrow-right'));

    const tlBar = h('div', { class: 'timeline-bar exam-tl-bar', id: 'exam-timeline-bar' },
      bloky.map((b, i) => {
        const m = Number(b.minuty) || 0;
        return h('button', {
          class: 'tl-seg' + (m <= 0.75 ? ' tl-seg-narrow' : ''), id: 'exam-tl-seg-' + i, type: 'button',
          disabled: isStrict,
          title: fmtClock(ranges[i].start) + '–' + fmtClock(ranges[i].end) + (isStrict ? '' : ' · ' + b.nadpis),
          style: 'flex-grow:' + Math.max(m, 0.2) + ';--seg-h:' + blockHue(i, bloky.length),
          onclick: () => { if (!isStrict) { exam.activeBlock = i; revealCjOutline(); updateSpeechUI(); } }
        }, h('span', { class: 'tl-seg-num', text: String(i + 1) }), h('span', { class: 'tl-seg-min', text: fmtMin(b.minuty).replace(' min', 'm') }));
      }),
      playhead
    );

    const blockCards = !isStrict ? bloky.map((b, i) => {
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
        guide ? renderBlockInlineVisual(guide, i, q.id, 'inline-fig-exam') : null,
        renderBlockCodeCards(q, i),
        b.priklady.length ? h('div', { class: 'exam-examples' },
          h('div', { class: 'exam-examples-label', text: 'Příklady a důkazy:' }),
          h('ul', { class: 'exam-examples-list' }, b.priklady.map((ex) => h('li', null, renderRich(ex))))
        ) : null
      );
    }) : [];

    const blocksSection = isStrict
      ? null
      : (isLit
        ? (cjSpeechOutlinePeek = h('details', { class: 'panel peek-panel', id: 'cj-speech-outline-peek' },
            h('summary', { id: 'cj-speech-outline-summary', text: 'Charakteristika díla a autora – orientační osnova (' + bloky.length + ' bloků, rozbalit)' }),
            h('div', { class: 'exam-blocks-list cj-speech-blocks', id: 'exam-blocks-list' }, blockCards)
          ))
        : h('div', { class: 'exam-blocks-list', id: 'exam-blocks-list' }, blockCards));

    const excerptBox = isLit && typeof window.cjRenderWorksheetExcerptBox === 'function'
      ? window.cjRenderWorksheetExcerptBox(q.id, isStrict ? { strictMode: true } : undefined)
      : null;

    const speechHeading = isLit && q.dilo
      ? 'Pracovní list č. ' + q.id + ' – ' + q.dilo.autor + ': ' + q.dilo.nazev
      : q.nazev;

    const timerPanelEl = h('div', { class: 'panel timer-panel' },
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
    );

    main.appendChild(h('section', { class: 'exam-stage', id: 'exam-speech-stage' },
      h('div', { class: 'exam-top-meta' },
        h('span', { class: 'tag tag-num', text: (isLit && q.dilo ? 'Ústní zkouška · Pracovní list č. ' : 'Ústní projev · Otázka ') + pad2(q.id) }),
        h('span', { class: 'tag tag-group', text: q.skupina }),
        q.dilo && q.dilo.lz ? h('span', { class: 'tag tag-cj-lz', text: q.dilo.lz }) : null,
        isStrict ? h('span', { class: 'tag exam-strict-note', id: 'exam-strict-badge' }, uiSvg('lock'), ' Ostrý režim') : null,
        recStatusEl
      ),
      h('h1', { class: 'exam-h1', text: speechHeading }),
      mini.el,
      timerPanelEl,
      exam.prepNotes.trim() ? h('section', { class: 'panel exam-notes-recall', id: 'exam-speech-notes' },
        h('h2', { text: 'Tvoje poznámky z potítka' }),
        h('p', { class: 'pre-text', text: exam.prepNotes })
      ) : null,
      excerptBox ? h('div', { id: 'cj-worksheet-excerpt-slot' }, excerptBox) : null,
      blocksSection
    ));

    mini.observe(timerPanelEl);

    function clockBlockIdx(t) {
      for (let i = 0; i < ranges.length; i++) {
        if (t < ranges[i].end) return i;
      }
      return ranges.length - 1;
    }

    function updateSpeechUI() {
      const t = exam.speechElapsed;
      const rem = Math.max(0, speechSec - t);
      const remStr = fmtClock(rem);
      timerEl.textContent = remStr;
      mini.syncClock(remStr);
      elapsedEl.textContent = 'Uplynulo: ' + fmtClock(t) + ' / ' + fmtClock(speechSec);
      playhead.style.left = Math.min(100, (t / planTotalSec) * 100) + '%';

      const cur = ranges[exam.activeBlock] || ranges[0];
      const clkIdx = clockBlockIdx(t);
      mini.syncMeta(isStrict ? 'Ústní projev · Ostrý režim' : ('Blok ' + (exam.activeBlock + 1) + ' / ' + bloky.length));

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

      prevBlkBtn.disabled = isStrict || exam.activeBlock <= 0;
      nextBlkBtn.disabled = isStrict || exam.activeBlock >= bloky.length - 1;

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
        if (exam.speechElapsed >= speechSec) {
          exam.speechElapsed = speechSec;
          updateSpeechUI();
          beep(3, 880);
          toast('Čas ' + fmtClock(speechSec) + ' vypršel. Následují doplňující otázky komise.');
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

  /* ---- 3b. Praktická zkouška u PC (PRG, kontinuální čas) ---- */
  function paintPractical() {
    const q = eff(exam.qid, true);
    const guide = guideFor(q.id);
    const isStrict = !!exam.strictMode;
    const totalPracticalSec = Math.max(60, (Number(exam.examMin) || 240) * 60);
    const bloky = q.bloky.length ? q.bloky : [{ nadpis: 'Praktická realizace', minuty: exam.examMin || 240, body: [], priklady: [] }];
    const rawSumMin = Math.max(1, totalMin(bloky));
    const scale = totalPracticalSec / (rawSumMin * 60);

    const ranges = [];
    let cumSec = 0;
    bloky.forEach((b) => {
      const s = cumSec;
      const dur = Math.max(1, (Number(b.minuty) || 0) * 60 * scale);
      cumSec += dur;
      ranges.push({ start: s, end: cumSec, dur: dur });
    });

    const timerEl = h('div', { class: 'exam-clock' + (exam.paused ? ' is-paused' : ''), id: 'exam-timer', text: fmtClockFull(totalPracticalSec) });
    const elapsedEl = h('div', { class: 'exam-elapsed', id: 'exam-elapsed', text: 'Uplynulo: 0:00 / ' + fmtClockFull(totalPracticalSec) });
    const paceEl = h('div', { class: 'pace-banner pace-ok', id: 'exam-pace', role: 'status', text: 'Jsi v tempu' });
    const playhead = h('div', { class: 'tl-playhead', id: 'exam-playhead' });

    let pauseBtn = null;
    let mini = null;
    function togglePracticalPause() {
      exam.paused = !exam.paused;
      exam.lastTs = performance.now();
      const lbl = exam.paused ? 'Pokračovat' : 'Pozastavit';
      if (pauseBtn) pauseBtn.textContent = lbl;
      if (mini) {
        mini.pauseBtn.textContent = lbl;
        mini.el.classList.toggle('is-paused', exam.paused);
      }
      timerEl.classList.toggle('is-paused', exam.paused);
    }
    pauseBtn = h('button', {
      class: 'btn', id: 'btn-exam-pause', type: 'button',
      text: exam.paused ? 'Pokračovat' : 'Pozastavit',
      onclick: togglePracticalPause
    });
    mini = createStickyTimer(isStrict ? 'Praktická zkouška · Ostrý režim' : 'Praktická zkouška', togglePracticalPause);

    const finishBtn = h('button', {
      class: 'btn btn-primary', id: 'btn-exam-finish-practical', type: 'button',
      onclick: () => finishSpeechPhase()
    }, 'Ukončit práci a přejít k obhajobě ', uiSvg('arrow-right'));

    function selectPracticalBlock(nextIdx) {
      if (isStrict) return;
      exam.activeBlock = Math.max(0, Math.min(bloky.length - 1, nextIdx));
      const det = $('#exam-block-' + exam.activeBlock);
      if (det) det.open = true;
      updatePracticalUI();
    }

    const prevBlkBtn = h('button', {
      class: 'btn btn-sm', id: 'btn-exam-prev-block', type: 'button',
      hidden: isStrict,
      disabled: isStrict,
      onclick: () => { if (!isStrict && exam.activeBlock > 0) selectPracticalBlock(exam.activeBlock - 1); }
    }, uiSvg('arrow-left'), ' Předchozí fáze');
    const nextBlkBtn = h('button', {
      class: 'btn btn-sm btn-primary', id: 'btn-exam-next-block', type: 'button',
      hidden: isStrict,
      disabled: isStrict,
      onclick: () => { if (!isStrict && exam.activeBlock < bloky.length - 1) selectPracticalBlock(exam.activeBlock + 1); }
    }, 'Další fáze ', uiSvg('arrow-right'));

    const tlBar = h('div', { class: 'timeline-bar exam-tl-bar', id: 'exam-timeline-bar' },
      bloky.map((b, i) => {
        const m = Number(b.minuty) || 0;
        return h('button', {
          class: 'tl-seg' + (m <= 5 ? ' tl-seg-narrow' : ''), id: 'exam-tl-seg-' + i, type: 'button',
          disabled: isStrict,
          title: fmtClockFull(ranges[i].start) + '–' + fmtClockFull(ranges[i].end) + (isStrict ? '' : ' · ' + b.nadpis),
          style: 'flex-grow:' + Math.max(m, 0.2) + ';--seg-h:' + blockHue(i, bloky.length),
          onclick: () => selectPracticalBlock(i)
        }, h('span', { class: 'tl-seg-num', text: String(i + 1) }), h('span', { class: 'tl-seg-min', text: Math.round(ranges[i].dur / 60) + 'm' }));
      }),
      playhead
    );

    const checklistItems = Array.isArray(q.checklist) ? q.checklist : [];
    const chkCountBadge = h('span', { class: 'tag', id: 'exam-chk-count' });
    function paintChkCount() {
      const done = checklistItems.filter((_, i) => !!exam.checkedChecklist[i]).length;
      chkCountBadge.textContent = done + ' / ' + checklistItems.length + ' splněno';
    }
    paintChkCount();

    const checklistSection = checklistItems.length ? h('section', { class: 'panel', id: 'exam-prg-checklist' },
      h('div', { class: 'panel-head' },
        h('h2', { text: 'Checklist povinných požadavků zadání' }),
        chkCountBadge
      ),
      h('div', { class: 'exam-prg-checklist' }, checklistItems.map((itemText, ci) => {
        const cb = h('input', {
          type: 'checkbox', id: 'exam-chk-' + ci, checked: !!exam.checkedChecklist[ci],
          onchange: (ev) => { exam.checkedChecklist[ci] = ev.target.checked; paintChkCount(); }
        });
        return h('label', { class: 'followup-card', for: 'exam-chk-' + ci },
          cb,
          h('span', { class: 'followup-text' }, renderRich(itemText, { leadIn: false }))
        );
      }))
    ) : null;

    const ideEl = renderPrgIde(q, { inExam: true, strictMode: isStrict, registerCleanup: (fn) => phaseCleanups.push(fn) });

    const blockCards = !isStrict ? bloky.map((b, i) => {
      const r = ranges[i];
      const hue = blockHue(i, bloky.length);
      return h('details', {
        class: 'panel exam-block exam-prg-block', id: 'exam-block-' + i,
        open: i === exam.activeBlock
      },
        h('summary', {
          onclick: () => { exam.activeBlock = i; updatePracticalUI(); }
        },
          h('span', { class: 'tl-swatch', style: '--seg-h:' + hue, 'aria-hidden': 'true' }),
          h('span', { class: 'block-time', text: fmtClockFull(r.start) + '–' + fmtClockFull(r.end) }),
          h('h2', { class: 'exam-prg-block-title', text: (i + 1) + '. ' + b.nadpis }),
          h('span', { class: 'exam-block-badge', id: 'exam-block-badge-' + i })
        ),
        h('div', { class: 'exam-prg-block-body' },
          b.body.length ? h('ul', { class: 'exam-points' }, b.body.map((pt) => h('li', null, renderRich(pt)))) : null,
          guide ? renderBlockInlineVisual(guide, i, q.id, 'inline-fig-exam') : null,
          renderBlockCodeCards(q, i),
          b.priklady.length ? h('div', { class: 'exam-examples' },
            h('div', { class: 'exam-examples-label', text: 'Příklady a postupy:' }),
            h('ul', { class: 'exam-examples-list' }, b.priklady.map((ex) => h('li', null, renderRich(ex))))
          ) : null
        )
      );
    }) : [];

    const timerPanelEl = h('div', { class: 'panel timer-panel' },
      h('div', { class: 'timer-split' },
        h('div', null,
          h('div', { class: 'timer-caption', text: 'Zbývající čas u PC' }),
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
    );

    main.appendChild(h('section', { class: 'exam-stage', id: 'exam-practical-stage' },
      h('div', { class: 'exam-top-meta' },
        h('span', { class: 'tag tag-num', text: 'Praktická zkouška u PC · Otázka ' + pad2(q.id) }),
        h('span', { class: 'tag tag-group', text: q.skupina }),
        h('span', { class: 'tag', text: exam.examMin + ' min' }),
        isStrict ? h('span', { class: 'tag exam-strict-note', id: 'exam-strict-badge' }, uiSvg('lock'), ' Ostrý režim') : null
      ),
      h('h1', { class: 'exam-h1', text: q.nazev }),
      mini.el,
      timerPanelEl,
      checklistSection,
      ideEl,
      !isStrict ? h('div', { class: 'exam-blocks-list', id: 'exam-blocks-list' }, blockCards) : null
    ));

    mini.observe(timerPanelEl);

    function clockBlockIdx(t) {
      for (let i = 0; i < ranges.length; i++) {
        if (t < ranges[i].end) return i;
      }
      return ranges.length - 1;
    }

    function updatePracticalUI() {
      const t = exam.speechElapsed;
      const rem = Math.max(0, totalPracticalSec - t);
      const remStr = fmtClockFull(rem);
      timerEl.textContent = remStr;
      mini.syncClock(remStr);
      elapsedEl.textContent = 'Uplynulo: ' + fmtClockFull(t) + ' / ' + fmtClockFull(totalPracticalSec);
      playhead.style.left = Math.min(100, (t / totalPracticalSec) * 100) + '%';

      const cur = ranges[exam.activeBlock] || ranges[0];
      const clkIdx = clockBlockIdx(t);
      const tol = Math.max(60, Math.round(totalPracticalSec * 0.02));
      mini.syncMeta(isStrict ? 'Praktická zkouška · Ostrý režim' : ('Fáze ' + (exam.activeBlock + 1) + ' / ' + bloky.length));

      if (t > cur.end + tol) {
        paceEl.className = 'pace-banner pace-behind';
        paceEl.textContent = 'Jsi pozadu o ' + fmtClockFull(t - cur.end) + ' (podle harmonogramu fáze ' + (clkIdx + 1) + ')';
      } else if (t < cur.start - tol) {
        paceEl.className = 'pace-banner pace-ahead';
        paceEl.textContent = 'Předbíháš o ' + fmtClockFull(cur.start - t) + ' (fáze ' + (exam.activeBlock + 1) + ' začíná v ' + fmtClockFull(cur.start) + ')';
      } else {
        paceEl.className = 'pace-banner pace-ok';
        paceEl.textContent = 'Jsi v tempu · fáze ' + (exam.activeBlock + 1) + ' z ' + bloky.length;
      }

      prevBlkBtn.disabled = isStrict || exam.activeBlock <= 0;
      nextBlkBtn.disabled = isStrict || exam.activeBlock >= bloky.length - 1;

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
          badge.textContent = isCurrent ? 'Aktuální fáze' : isClock ? 'Podle času' : i < exam.activeBlock ? 'Hotovo' : '';
        }
      });
    }
    updatePracticalUI();

    exam.lastTs = performance.now();
    function tickLoop(now) {
      if (!exam || exam.phase !== 'practical') return;
      if (!exam.paused) {
        const dt = Math.min(0.25, Math.max(0, (now - exam.lastTs) / 1000)) * SPEED;
        exam.speechElapsed += dt;
        if (exam.speechElapsed >= totalPracticalSec) {
          exam.speechElapsed = totalPracticalSec;
          updatePracticalUI();
          beep(3, 880);
          toast('Čas praktické zkoušky vypršel. Následuje obhajoba.');
          finishSpeechPhase();
          return;
        }
        updatePracticalUI();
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
    paintBottomNavBadges();
    location.hash = '#/';
  }

  /* ---- 4. Doplňující otázky & Sebehodnocení ---- */
  function paintFollowup() {
    const q = eff(exam.qid, true);
    const durSec = Math.round(exam.speechElapsed);
    const HINT_STOP_WORDS = new Set(['jak', 'kdy', 'kde', 'kdo', 'proc', 'co', 'jsou', 'jako', 'nebo', 'mezi', 'jaky', 'jaka', 'jake', 'pro', 'pri', 'pod', 'nad', 'bez', 'jsi', 'byl', 'byla', 'bylo', 'maji', 'ktery', 'ktera', 'ktere', 'jakeho', 'jakou', 'jakych', 'tim', 'toho', 'tomu', 'jsme', 'jste', 'jejich', 'svoje', 'svych']);
    function hintTokens(str) {
      return String(str == null ? '' : str)
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim()
        .split(/\s+/)
        .filter((t) => t.length >= 3 && !HINT_STOP_WORDS.has(t));
    }
    function tokenOverlap(qToks, textStr) {
      if (!qToks.length) return 0;
      const tToks = hintTokens(textStr);
      if (!tToks.length) return 0;
      let hits = 0;
      qToks.forEach((qt) => {
        const matched = tToks.some((tt) => {
          if (tt === qt) return true;
          if (qt.length >= 4 && tt.length >= 4) {
            return tt.startsWith(qt.slice(0, 4)) || qt.startsWith(tt.slice(0, 4));
          }
          return false;
        });
        if (matched) hits += 1;
      });
      return hits;
    }
    function buildFollowupHintContent(fqText) {
      const qToks = hintTokens(fqText);
      const bloky = Array.isArray(q.bloky) ? q.bloky : [];
      if (!bloky.length) {
        return q.poznamky && q.poznamky.trim()
          ? [h('p', { class: 'followup-hint-note', text: 'Moje poznámky: ' + q.poznamky.trim().slice(0, 220) })]
          : [h('p', { class: 'muted-hint', text: 'Pro tuto otázku nejsou k dispozici žádné bloky osnovy.' })];
      }
      let bestIdx = 0;
      let bestScore = -1;
      bloky.forEach((b, bi) => {
        const titleScore = tokenOverlap(qToks, b.nadpis) * 3;
        const bodyScore = b.body.reduce((acc, pt) => acc + tokenOverlap(qToks, pt), 0);
        const exScore = b.priklady.reduce((acc, ex) => acc + tokenOverlap(qToks, ex), 0);
        const totalScore = titleScore + bodyScore + exScore;
        if (totalScore > bestScore) {
          bestScore = totalScore;
          bestIdx = bi;
        }
      });
      const bestBlock = bloky[bestIdx];
      const rankedPts = bestBlock.body
        .map((pt, idx) => ({ pt: pt, idx: idx, score: tokenOverlap(qToks, pt) }))
        .sort((a, b) => (b.score - a.score) || (a.idx - b.idx))
        .slice(0, 4)
        .sort((a, b) => a.idx - b.idx);
      const rankedEx = bestBlock.priklady
        .map((ex, idx) => ({ ex: ex, idx: idx, score: tokenOverlap(qToks, ex) }))
        .sort((a, b) => (b.score - a.score) || (a.idx - b.idx))
        .slice(0, 2)
        .sort((a, b) => a.idx - b.idx);

      const nodes = [
        h('div', { class: 'followup-hint-head' },
          h('strong', { text: (bestIdx + 1) + '. ' + (bestBlock.nadpis || 'Blok osnovy') }),
          bestScore === 0 ? h('span', { class: 'tag', text: 'Výchozí přehled bloku' }) : null
        )
      ];
      if (rankedPts.length) {
        nodes.push(h('ul', { class: 'followup-hint-list' }, rankedPts.map((x) => h('li', null, renderRich(x.pt)))));
      }
      if (rankedEx.length) {
        nodes.push(h('div', { class: 'followup-hint-ex' },
          h('span', { class: 'followup-hint-lbl', text: 'Příklady:' }),
          h('ul', { class: 'followup-hint-list' }, rankedEx.map((x) => h('li', null, renderRich(x.ex))))
        ));
      }
      if (q.poznamky && q.poznamky.trim()) {
        const noteClean = q.poznamky.trim();
        nodes.push(h('p', {
          class: 'followup-hint-note',
          text: 'Moje poznámky: ' + (noteClean.length > 220 ? noteClean.slice(0, 217) + '…' : noteClean)
        }));
      }
      return nodes;
    }

    const followCards = q.doplnujici.length
      ? q.doplnujici.map((fq, i) => {
        const chk = h('input', {
          type: 'checkbox', id: 'exam-followup-chk-' + i, checked: !!exam.checkedFollowups[i],
          onchange: (ev) => { exam.checkedFollowups[i] = ev.target.checked; }
        });
        const hintBox = h('div', {
          class: 'followup-hint-box',
          id: 'exam-followup-hint-' + i,
          hidden: true
        }, buildFollowupHintContent(fq));
        const hintBtn = h('button', {
          class: 'btn btn-quiet btn-sm followup-hint-btn',
          id: 'exam-followup-hint-btn-' + i,
          type: 'button',
          'aria-expanded': 'false',
          'aria-controls': 'exam-followup-hint-' + i,
          onclick: () => {
            const open = hintBox.hidden;
            hintBox.hidden = !open;
            hintBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            clear(hintBtn);
            append(hintBtn, uiSvg('lightbulb'), open ? ' Skrýt nápovědu z osnovy' : ' Zkontrolovat z osnovy');
          }
        }, uiSvg('lightbulb'), ' Zkontrolovat z osnovy');
        return h('div', { class: 'followup-item' },
          h('label', { class: 'followup-card', for: 'exam-followup-chk-' + i },
            chk,
            h('span', { class: 'followup-text' }, renderRich(fq))
          ),
          h('div', { class: 'followup-hint-row' }, hintBtn),
          hintBox
        );
      })
      : [h('p', { class: 'muted-hint', text: 'U této otázky nejsou žádné doplňující otázky.' })];

    const rateLabels = ['1 · Slabé', '2 · S mezerami', '3 · Dobré', '4 · Velmi dobré', '5 · Výborné'];
    let cjPointsBox = null;
    let applyCjPoints = null;

    function syncRateButtons(val) {
      exam.rating = val;
      [1, 2, 3, 4, 5].forEach((n) => {
        const b = $('#exam-rate-' + n);
        if (b) {
          b.classList.toggle('active', n === val);
          b.setAttribute('aria-pressed', n === val ? 'true' : 'false');
        }
      });
    }

    const rateBtns = [1, 2, 3, 4, 5].map((val) => h('button', {
      class: 'rate-btn' + (exam.rating === val ? ' active' : ''),
      id: 'exam-rate-' + val, type: 'button',
      'aria-pressed': exam.rating === val ? 'true' : 'false',
      onclick: () => {
        syncRateButtons(val);
        if (isLit && applyCjPoints) {
          const mapPts = { 5: 26, 4: 22, 3: 18, 2: 14, 1: 8 };
          applyCjPoints(mapPts[val] != null ? mapPts[val] : 21, false);
        }
      }
    }, rateLabels[val - 1]));

    if (isLit) {
      const initPts = exam.cjPoints != null ? Math.max(0, Math.min(28, Number(exam.cjPoints))) : 21;
      exam.cjPoints = initPts;
      const gInit = cjGradeFromPoints(initPts);
      exam.rating = gInit.rating;
      rateBtns.forEach((b, idx) => {
        const on = (idx + 1) === exam.rating;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      const rangeIn = h('input', {
        class: 'cj-points-range', id: 'cj-exam-points', type: 'range',
        min: '0', max: '28', step: '1', value: String(initPts),
        'aria-label': 'Bodové hodnocení ústní zkoušky 0 až 28 bodů'
      });
      const numIn = h('input', {
        class: 'input cj-points-num', id: 'cj-exam-points-num', type: 'number',
        min: '0', max: '28', step: '1', value: String(initPts),
        'aria-label': 'Počet bodů 0 až 28'
      });
      const gradeBadge = h('span', { class: 'tag cj-grade-badge', id: 'cj-exam-grade-badge' });
      const selfTag = h('span', { class: 'tag', id: 'cj-exam-self-tag' });

      applyCjPoints = function (rawVal, syncRating) {
        const g = cjGradeFromPoints(rawVal);
        exam.cjPoints = g.points;
        rangeIn.value = String(g.points);
        numIn.value = String(g.points);
        gradeBadge.textContent = g.points + ' / 28 bodů · Známka: ' + g.full;
        gradeBadge.className = 'tag cj-grade-badge ' + (g.grade <= 2 ? 'tag-status-umim' : g.grade <= 4 ? 'tag-status-nacvicuji' : 'cj-grade-fail');
        selfTag.textContent = 'Sebehodnocení: ' + g.selfLabel;
        if (syncRating !== false) syncRateButtons(g.rating);
      };

      rangeIn.addEventListener('input', (ev) => applyCjPoints(ev.target.value, true));
      rangeIn.addEventListener('change', (ev) => applyCjPoints(ev.target.value, true));
      numIn.addEventListener('input', (ev) => {
        if (ev.target.value === '') return;
        applyCjPoints(ev.target.value, true);
      });
      numIn.addEventListener('change', (ev) => applyCjPoints(ev.target.value, true));

      cjPointsBox = h('div', { class: 'cj-scoring-box', id: 'cj-exam-scoring' },
        h('div', { class: 'cj-scoring-head' },
          h('label', { class: 'field-label', for: 'cj-exam-points', text: 'Bodové hodnocení ústní zkoušky (0–28 bodů)' }),
          h('div', { class: 'cj-scoring-badges' }, gradeBadge, selfTag)
        ),
        h('div', { class: 'cj-scoring-controls' },
          rangeIn,
          h('label', { class: 'min-wrap', for: 'cj-exam-points-num' },
            numIn,
            h('span', { class: 'min-unit', text: 'b.' })
          )
        ),
        h('p', { class: 'muted-hint cj-scale-hint', text: 'Stupnice: 25–28 b. výborný (1) · 21–24 b. chvalitebný (2) · 17–20 b. dobrý (3) · 13–16 b. dostatečný (4) · 0–12 b. nedostatečný (5)' })
      );
      applyCjPoints(initPts, true);
    }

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

    const isPractical = !!curSubj().isPractical;
    main.appendChild(h('section', { class: 'exam-stage', id: 'exam-followup-stage' },
      h('div', { class: 'exam-top-meta' },
        h('span', { class: 'tag tag-num', text: (isLit && q.dilo ? 'Pracovní list č. ' : 'Otázka ') + pad2(q.id) }),
        h('span', { class: 'tag', text: (isPractical ? 'Délka praktické části: ' : 'Délka projevu: ') + fmtClockFull(durSec) })
      ),
      h('h1', { text: isPractical ? 'Obhajoba (doplňující otázky) a sebehodnocení' : 'Doplňující otázky a sebehodnocení' }),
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
        cjPointsBox,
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
              const att = {
                id: uid('att_'),
                qid: q.id,
                date: new Date().toISOString(),
                duration: durSec,
                rating: exam.rating,
                status: nextSt,
                improve: exam.improve.trim(),
                prepNotes: exam.prepNotes.trim(),
                recId: exam.savedRecId || null
              };
              if (isLit) {
                const g = cjGradeFromPoints(exam.cjPoints);
                att.points = g.points;
                att.grade = g.grade;
                att.gradeLabel = g.full;
              }
              subjStore().attempts.push(att);
              setStatus(q.id, nextSt);
              saveNow();
              exam.phase = 'saved';
              toast('Pokus byl uložen do statistik.');
              paint();
            }
          }, 'Uložit pokus'),
          h('button', {
            class: 'btn btn-quiet', id: 'btn-exam-discard', type: 'button',
            onclick: () => { exam = null; paintBottomNavBadges(); location.hash = '#/'; }
          }, 'Zahodit a jít na přehled')
        )
      )
    ));
  }

  /* ---- 5. Uloženo ---- */
  function paintSaved() {
    const q = eff(exam.qid, true);
    const qid = q.id;
    const cjInfo = isLit ? (function () {
      const g = cjGradeFromPoints(exam.cjPoints);
      return ' · ' + g.points + '/28 b. (známka ' + g.full + ')';
    })() : '';
    main.appendChild(h('section', { class: 'panel empty', id: 'exam-saved-panel' },
      h('h1', { text: 'Zkouška uložena' }),
      h('p', { text: (isLit && q.dilo ? 'Pracovní list č. ' : 'Otázka ') + pad2(qid) + ' (' + q.nazev + ')' + cjInfo + ' · hodnocení ' + exam.rating + '/5 · délka ' + fmtClockFull(exam.speechElapsed) + '.' }),
      h('div', { class: 'exam-actions' },
        h('button', {
          class: 'btn btn-primary', id: 'btn-exam-again', type: 'button',
          onclick: () => { exam = null; viewExam(null); }
        }, 'Vylosovat další zkoušku'),
        h('a', { class: 'btn', id: 'btn-exam-to-detail', href: '#/otazka/' + qid, text: 'Upravit osnovu otázky' }),
        h('a', { class: 'btn', id: 'btn-exam-to-progress', href: '#/pokrok', text: 'Zobrazit pokrok' }),
        exam.savedRecId
          ? h('a', { class: 'btn', id: 'btn-exam-to-recordings', href: '#/nahravky' }, uiSvg('mic'), 'Otevřít nahrávku')
          : null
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
  if (o.subjects && typeof o.subjects === 'object' && (o.subjects.os || o.subjects.as || o.subjects.prg || o.subjects.cj)) return true;
  if (o.sandbox && typeof o.sandbox === 'object') return true;
  if (o.cj && typeof o.cj === 'object') return true;
  if (o.progress || o.attempts || o.edits || o.notes || o.quiz || o.code) return true;
  return false;
}

function applySubnavCount(navEl, n) {
  if (!navEl) return;
  const count = isFinite(n) ? Math.max(0, Math.floor(Number(n) || 0)) : 0;
  navEl._countSeq = (navEl._countSeq || 0) + 1;
  const badge = navEl.querySelector('#subnav-nahravky-count');
  const sr = navEl.querySelector('#subnav-nahravky-sr');
  if (badge) {
    badge.textContent = String(count);
    badge.hidden = count <= 0;
  }
  if (sr) {
    sr.textContent = count > 0 ? ' (' + plural(count, ['uložená', 'uložené', 'uložených']) + ')' : '';
  }
}

function renderProgSubnav(activeKey, knownCount) {
  const nav = h('nav', { class: 'prog-subnav', 'aria-label': 'Pokrok a nahrávky' },
    h('a', {
      class: 'prog-subnav-link' + (activeKey === 'pokrok' ? ' active' : ''),
      id: 'subnav-pokrok',
      href: '#/pokrok',
      'aria-current': activeKey === 'pokrok' ? 'page' : false
    },
      uiSvg('chart', 'subnav-ico'),
      h('span', { class: 'subnav-lbl', text: 'Pokrok a statistiky' })
    ),
    h('a', {
      class: 'prog-subnav-link' + (activeKey === 'nahravky' ? ' active' : ''),
      id: 'subnav-nahravky',
      href: '#/nahravky',
      'aria-current': activeKey === 'nahravky' ? 'page' : false
    },
      uiSvg('mic', 'subnav-ico'),
      h('span', { class: 'subnav-lbl', text: 'Hlasové nahrávky' }),
      h('span', { class: 'subnav-count', id: 'subnav-nahravky-count', 'aria-hidden': 'true', hidden: true }),
      h('span', { class: 'sr-only', id: 'subnav-nahravky-sr' })
    )
  );
  nav._countSeq = 0;
  const updateFn = (n) => applySubnavCount(nav, n);
  nav.updateCount = updateFn;
  if (typeof knownCount === 'number') {
    updateFn(knownCount);
  } else {
    const subjKey = activeSubjectKey();
    const reqSeq = nav._countSeq;
    DB.countBySubject(subjKey).then((n) => {
      if (nav.isConnected && activeSubjectKey() === subjKey && nav._countSeq === reqSeq) updateFn(n);
    });
  }
  return nav;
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
          toast('Soubor nevypadá jako platná záloha aplikace Maturita.', 'error');
          return;
        }
        const ok = await confirmDialog({
          title: 'Obnovit data ze zálohy?',
          text: 'Aktuální úpravy osnov, poznámky, uložený kód i soubory pískoviště, seznam četby i rozbory výňatků, stavy, historie pokusů a výsledky kvízů (OS, AS, PRG i ČJ) budou nahrazeny daty ze souboru „' + file.name + '“. Zvukové nahrávky zůstanou nedotčené.',
          ok: 'Importovat',
          danger: true
        });
        if (!ok) return;
        store = sanitizeStore(parsed);
        saveNow();
        filterState.group = 'all';
        filterState.status = 'all';
        filterState.q = '';
        filterState.cjScope = 'all';
        filterState.cjLz = 'all';
        quizFilterState.scope = 'all';
        quizFilterState.q = '';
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

    main.appendChild(renderProgSubnav('pokrok'));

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
        h('p', { class: 'muted-hint', text: 'Exportuje všechny vlastní úpravy osnov, poznámky, rozpracovaný kód i soubory z Editoru, seznam 20 děl četby a rozbory výňatků, stavy otázek, historii pokusů a pokrok v kvízu pro všechny předměty (OS, AS, PRG i ČJ). Hlasové nahrávky se do JSON neukládají.' })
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
              text: 'Smaže úpravy osnov, poznámky, uložený kód i soubory pískoviště, seznam četby i výňatky, stavy, historii pokusů a výsledky kvízů u všech předmětů (OS, AS, PRG i ČJ). Hlasové nahrávky zůstávají v sekci Hlasové nahrávky.',
              ok: 'Vymazat vše',
              danger: true
            });
            if (!ok) return;
            store = emptyStore();
            saveNow();
            filterState.group = 'all';
            filterState.status = 'all';
            filterState.q = '';
            filterState.cjScope = 'all';
            filterState.cjLz = 'all';
            quizFilterState.scope = 'all';
            quizFilterState.q = '';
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
              h('span', { text: 'Hodnocení: ' + (a.rating || '—') + '/5' }),
              a.points != null && a.grade != null ? h('span', { text: 'Body: ' + a.points + '/28 (' + (a.gradeLabel || a.grade) + ')' }) : null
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
      subnav.updateCount(recs.length);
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
      subnav.updateCount(0);
      listEl.appendChild(h('div', { class: 'alert alert-warn', text: 'Nepodařilo se otevřít úložiště nahrávek (IndexedDB): ' + (err && err.message || err) }));
    }
  }

  const subnav = renderProgSubnav('nahravky');
  main.appendChild(subnav);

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

function getMySeznamQuizItems() {
  if (!curSubj().isLiterature) return [];
  const myIds = getCjMyWorkIdSet();
  if (!myIds.size) return [];
  const out = [];
  allQuizQids().forEach((qid) => {
    if (myIds.has(qid)) {
      effQuizItems(qid).forEach((it) => out.push(it));
    }
  });
  return out;
}

function getTheoryQuizItems() {
  if (!curSubj().isLiterature) return [];
  const out = [];
  allQuizQids().forEach((qid) => {
    const b = baseQ(qid);
    if ((b && b.skupina === 'Teorie') || qid >= 201) {
      effQuizItems(qid).forEach((it) => out.push(it));
    }
  });
  return out;
}

function viewQuizLobby() {
  setTitle('Kvíz');
  const sSubj = curSubj();
  const isLit = !!sSubj.isLiterature;
  const qzStore = subjStore().quiz;
  const qids = allQuizQids();
  const topicCount = qids.length || BASE().length;
  const mixTitle = topicCount ? 'Mix všech ' + topicCount + ' okruhů' : 'Mix všech okruhů';
  const allItems = allEffQuizItems();
  const globalSum = computeQuizSummary(allItems);
  const wrongItems = getWrongQuizItems();
  const myWorkIds = isLit ? getCjMyWorkIdSet() : new Set();
  const myItems = isLit ? getMySeznamQuizItems() : [];
  const mySum = isLit ? computeQuizSummary(myItems) : null;
  const theoryItems = isLit ? getTheoryQuizItems() : [];
  const theorySum = isLit ? computeQuizSummary(theoryItems) : null;

  const header = h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: 'Procvičování znalostí · Leitnerovo opakování · ' + sSubj.name }),
      h('h1', { text: 'Kvíz' })
    )
  );

  const summary = h('div', { class: 'stats-grid quiz-top-metrics', id: 'quiz-lobby-summary', 'aria-label': 'Souhrn kvízu' },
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
  let useCards = !!(qzStore.last && qzStore.last.cards);
  function quizHref(targetMode) {
    return '#/kviz/' + targetMode + (useCards ? '?cards=1' : '');
  }
  function syncLobbyQuizHrefs() {
    main.querySelectorAll('[data-quiz-mode]').forEach((a) => {
      a.href = quizHref(a.dataset.quizMode);
    });
  }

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

  const lenPanel = h('div', { class: 'quiz-top-len', id: 'quiz-len-panel' },
    h('span', { class: 'quiz-top-len-label', text: 'Délka kvízu:' }),
    h('div', { class: 'chip-row', role: 'group', 'aria-label': 'Počet otázek v kvízu' }, lenBtns)
  );

  const styleClassicBtn = h('button', {
    class: 'quiz-style-btn' + (!useCards ? ' active' : ''),
    id: 'quiz-style-classic',
    type: 'button',
    'aria-pressed': !useCards ? 'true' : 'false',
    onclick: () => setQuizStyle(false)
  }, 'Klasický kvíz');
  const styleCardsBtn = h('button', {
    class: 'quiz-style-btn' + (useCards ? ' active' : ''),
    id: 'quiz-style-cards',
    type: 'button',
    'aria-pressed': useCards ? 'true' : 'false',
    onclick: () => setQuizStyle(true)
  }, uiSvg('flip'), ' Kartičky (Flip)');

  function setQuizStyle(cardsFlag) {
    useCards = !!cardsFlag;
    subjStore().quiz.last.cards = useCards;
    saveNow();
    styleClassicBtn.classList.toggle('active', !useCards);
    styleClassicBtn.setAttribute('aria-pressed', !useCards ? 'true' : 'false');
    styleCardsBtn.classList.toggle('active', useCards);
    styleCardsBtn.setAttribute('aria-pressed', useCards ? 'true' : 'false');
    syncLobbyQuizHrefs();
  }

  const stylePanel = h('div', { class: 'quiz-top-len', id: 'quiz-style-panel' },
    h('span', { class: 'quiz-top-len-label', text: 'Režim:' }),
    h('div', { class: 'quiz-style-switch', role: 'group', 'aria-label': 'Styl zobrazení kvízu' }, styleClassicBtn, styleCardsBtn)
  );

  const topStrip = h('section', { class: 'panel quiz-top-strip', id: 'quiz-top-strip', 'aria-label': 'Přehled a délka kvízu' },
    summary,
    lenPanel,
    stylePanel
  );

  let cjRozborPanel = null;
  if (isLit) {
    if (!store.cj) store.cj = emptyCjStore();
    if (!store.cj.customRozbory || typeof store.cj.customRozbory !== 'object') store.cj.customRozbory = {};
    const diffMeta = {
      easy: {
        title: 'Easy',
        sub: 'Klikací základ I.–III. části: ABCD / P-N',
        desc: 'Easy testuje základní body I.–III. části (literární druh vs. žánr, vypravěč v ich-/er-formě, hlavní postavy, časoprostor, směr a století) formou rychlých výběrových otázek ABCD a Pravda/Nepravda.'
      },
      normal: {
        title: 'Normal',
        sub: 'Kompletní I.–III. část + skládání z banky pojmů',
        desc: 'Normal prověří kompletní I.–III. část rozboru: kombinuje náročnější výběrové otázky a interaktivní karty, ve kterých z banky pojmů vybereš všechny správné prvky (motivy, postavy, jazyk, tropy, současníky).'
      },
      hard: {
        title: 'Hard',
        sub: 'Psaní rozboru zpaměti + kontrola klíčových slov',
        desc: 'Hard simuluje ostrý maturitní rozbor z hlavy: do strukturovaných polí I.–III. části vlastními slovy zapíšeš druh, žánr, téma, kompozici, vypravěče, postavy i kontext a systém zkontroluje klíčová slova.'
      }
    };
    let curDiff = (store.cj.quizDifficulty === 'normal' || store.cj.quizDifficulty === 'hard') ? store.cj.quizDifficulty : 'easy';
    const diffDescEl = h('p', { class: 'cj-diff-desc', id: 'cj-quiz-diff-desc', text: diffMeta[curDiff].desc });
    const diffBadgeEl = h('span', { class: 'tag tag-cj-my', id: 'cj-quiz-diff-badge', text: 'Aktivní režim: ' + diffMeta[curDiff].title });

    function setLobbyDifficulty(nextDiff) {
      curDiff = (nextDiff === 'normal' || nextDiff === 'hard') ? nextDiff : 'easy';
      if (!store.cj) store.cj = emptyCjStore();
      store.cj.quizDifficulty = curDiff;
      saveNow();
      ['easy', 'normal', 'hard'].forEach((k) => {
        const btn = $('#cj-quiz-diff-' + k);
        if (btn) {
          btn.classList.toggle('active', k === curDiff);
          btn.setAttribute('aria-pressed', k === curDiff ? 'true' : 'false');
        }
      });
      diffDescEl.textContent = diffMeta[curDiff].desc;
      diffBadgeEl.textContent = 'Aktivní režim: ' + diffMeta[curDiff].title;
    }

    const diffSwitch = h('div', { class: 'cj-diff-switch', role: 'group', 'aria-label': 'Obtížnost maturitního rozboru' },
      ['easy', 'normal', 'hard'].map((k) => h('button', {
        class: 'cj-diff-btn' + (curDiff === k ? ' active' : ''),
        id: 'cj-quiz-diff-' + k,
        type: 'button',
        'aria-pressed': curDiff === k ? 'true' : 'false',
        onclick: () => setLobbyDifficulty(k)
      },
        h('span', { class: 'cj-diff-title', text: diffMeta[k].title }),
        h('span', { class: 'cj-diff-sub', text: diffMeta[k].sub })
      ))
    );

    const quizImportBox = h('div', { class: 'cj-quiz-import-box', id: 'cj-quiz-import-box', hidden: true });
    const quizUploadInput = h('input', {
      type: 'file',
      id: 'cj-quiz-upload-rozbor-input',
      accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      hidden: true
    });
    const launchRow = h('div', { class: 'cj-rozbor-launch-row' });

    function paintRozborLaunchRow() {
      clear(launchRow);
      const customCount = Object.keys((store.cj && store.cj.customRozbory) || {}).length;
      launchRow.appendChild(h('a', {
        class: 'btn btn-primary',
        id: 'cj-start-rozbor-seznam',
        href: quizHref('rozbor-seznam'),
        'data-quiz-mode': 'rozbor-seznam',
        text: 'Spustit rozbor: Můj seznam 20 děl'
      }));
      launchRow.appendChild(h('a', {
        class: 'btn',
        id: 'cj-start-rozbor-all',
        href: quizHref('rozbor-all'),
        'data-quiz-mode': 'rozbor-all',
        text: 'Spustit rozbor: Všech 117 děl'
      }));
      if (customCount > 0) {
        launchRow.appendChild(h('a', {
          class: 'btn',
          id: 'cj-start-rozbor-custom',
          href: quizHref('rozbor-custom'),
          'data-quiz-mode': 'rozbor-custom',
          text: 'Nahrané rozbory (' + customCount + ')'
        }));
      }
      launchRow.appendChild(h('button', {
        class: 'btn',
        id: 'cj-quiz-upload-rozbor-btn',
        type: 'button',
        onclick: () => quizUploadInput.click()
      }, 'Nahrát vlastní rozbor díla (.docx)'));
      launchRow.appendChild(quizUploadInput);
    }

    quizUploadInput.addEventListener('change', async (ev) => {
      const file = ev.target.files && ev.target.files[0];
      ev.target.value = '';
      await handleRozborDocxUpload(file, quizImportBox, {
        onApplied: () => paintRozborLaunchRow()
      });
    });

    paintRozborLaunchRow();

    cjRozborPanel = h('section', { class: 'panel cj-quiz-diff-panel', id: 'cj-quiz-diff-panel', 'aria-labelledby': 'cj-quiz-diff-heading' },
      h('div', { class: 'panel-head' },
        h('h2', { id: 'cj-quiz-diff-heading', text: 'Maturitní kvíz rozborů děl (I.–III. část) – 3 režimy obtížnosti' }),
        diffBadgeEl
      ),
      diffSwitch,
      diffDescEl,
      launchRow,
      quizImportBox
    );
  }

  const quickCards = [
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
        ? h('a', { class: 'btn btn-primary', id: 'quiz-start-mix', href: quizHref('mix'), 'data-quiz-mode': 'mix', text: 'Spustit mix' })
        : h('button', { class: 'btn btn-primary', id: 'quiz-start-mix', type: 'button', disabled: true, text: 'Spustit mix' })
    )
  ];

  if (isLit) {
    quickCards.push(
      h('article', { class: 'panel quiz-quick-card' + (myItems.length === 0 ? ' is-disabled' : ''), id: 'quiz-card-seznam' },
        h('div', { class: 'quiz-quick-copy' },
          h('span', { class: 'tag tag-cj-my', text: 'Vybraná četba (' + myWorkIds.size + '/20)' }),
          h('h2', { id: 'quiz-seznam-title', text: 'Můj seznam (20 děl)' }),
          h('p', {
            class: 'muted-hint',
            text: myWorkIds.size === 0
              ? 'Zatím nemáš vybraná díla ve formuláři Četba.'
              : myItems.length > 0
                ? plural(myItems.length, ['otázka', 'otázky', 'otázek']) + (mySum && mySum.due > 0 ? ' · ' + mySum.due + ' k opakování dnes' : '')
                : 'Vybraná díla zatím nemají kvízové otázky.'
          })
        ),
        myItems.length > 0
          ? h('a', { class: 'btn btn-primary', id: 'quiz-start-seznam', href: quizHref('seznam'), 'data-quiz-mode': 'seznam', text: 'Procvičit můj seznam' })
          : (myWorkIds.size === 0
            ? h('a', { class: 'btn', id: 'quiz-start-seznam', href: '#/cetba', text: 'Vybrat 20 děl' })
            : h('button', { class: 'btn', id: 'quiz-start-seznam', type: 'button', disabled: true, text: 'Procvičit můj seznam' }))
      ),
      h('article', { class: 'panel quiz-quick-card' + (theoryItems.length === 0 ? ' is-disabled' : ''), id: 'quiz-card-teorie' },
        h('div', { class: 'quiz-quick-copy' },
          h('span', { class: 'tag tag-group', text: 'Okruhy 201–210' }),
          h('h2', { id: 'quiz-teorie-title', text: 'Literární teorie' }),
          h('p', {
            class: 'muted-hint',
            text: theoryItems.length > 0
              ? plural(theoryItems.length, ['otázka', 'otázky', 'otázek']) + (theorySum && theorySum.due > 0 ? ' · ' + theorySum.due + ' k opakování dnes' : '')
              : 'Zatím nejsou načtené otázky literární teorie.'
          })
        ),
        theoryItems.length > 0
          ? h('a', { class: 'btn btn-primary', id: 'quiz-start-teorie', href: quizHref('teorie'), 'data-quiz-mode': 'teorie', text: 'Procvičit teorii' })
          : h('button', { class: 'btn', id: 'quiz-start-teorie', type: 'button', disabled: true, text: 'Procvičit teorii' })
      )
    );
  }

  quickCards.push(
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
        ? h('a', { class: 'btn btn-primary', id: 'quiz-start-chyby', href: quizHref('chyby'), 'data-quiz-mode': 'chyby', text: 'Procvičit chyby' })
        : h('button', { class: 'btn', id: 'quiz-start-chyby', type: 'button', disabled: true, text: 'Procvičit chyby' })
    )
  );

  const quickGrid = h('section', { class: 'quiz-quick-grid', id: 'quiz-quick-grid', 'aria-label': 'Rychlé režimy kvízu' }, quickCards);

  const emptyWarn = allItems.length === 0 ? h('section', { class: 'panel empty', id: 'quiz-empty-banner' },
    h('h2', { text: 'Zatím nejsou načtené výchozí otázky kvízu' }),
    h('p', { text: 'Můžeš přidat vlastní otázky u libovolného okruhu přes tlačítko „Upravit otázky“.' })
  ) : null;

  let quizFilterPanel = null;
  let quizFilterCount = null;
  let quizSearchInput = null;
  const topicGrid = h('section', { class: 'quiz-topic-grid', id: 'quiz-topic-grid', 'aria-label': 'Okruhy kvízu' });

  function updateQuizFilterUI() {
    if (!quizFilterPanel) return;
    quizFilterPanel.querySelectorAll('[data-quiz-scope]').forEach((b) => {
      const active = quizFilterState.scope === b.dataset.quizScope;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function renderQuizTopics() {
    clear(topicGrid);
    const qLower = isLit ? quizFilterState.q.trim().toLowerCase() : '';
    const scope = isLit ? quizFilterState.scope : 'all';

    const visibleQids = qids.filter((qid) => {
      const b = baseQ(qid);
      const isTheory = (b && b.skupina === 'Teorie') || qid >= 201;
      const isWork = !isTheory && ((b && b.dilo) || qid <= 117);
      if (isLit) {
        if (scope === 'seznam' && !myWorkIds.has(qid)) return false;
        if (scope === 'teorie' && !isTheory) return false;
        if (scope === 'works' && !isWork) return false;
        if (scope === 'due') {
          const sum = computeQuizSummary(effQuizItems(qid));
          if (sum.due <= 0) return false;
        }
        if (qLower) {
          const parts = [qid, b ? b.nazev : '', b ? b.skupina : ''];
          if (b && b.dilo) parts.push(b.dilo.autor, b.dilo.nazev, b.dilo.k, b.dilo.lz);
          if (!parts.join(' ').toLowerCase().includes(qLower)) return false;
        }
      }
      return true;
    });

    if (quizFilterCount) {
      quizFilterCount.textContent = 'Zobrazeno ' + visibleQids.length + ' z ' + qids.length;
    }

    if (!visibleQids.length && qids.length > 0) {
      topicGrid.appendChild(h('section', { class: 'panel empty quiz-filter-empty', id: 'quiz-filter-empty' },
        h('h2', {
          text: isLit && scope === 'seznam' && myWorkIds.size === 0
            ? 'Tvůj seznam četby je zatím prázdný'
            : 'Žádný okruh kvízu neodpovídá filtru'
        }),
        h('div', { class: 'exam-actions quiz-empty-actions' },
          isLit && scope === 'seznam' && myWorkIds.size === 0
            ? h('a', { class: 'btn btn-primary', id: 'quiz-filter-goto-cetba', href: '#/cetba', text: 'Vybrat 20 děl v Četbě' })
            : null,
          h('button', {
            class: 'btn', id: 'quiz-filter-reset', type: 'button',
            onclick: () => {
              quizFilterState.scope = 'all';
              quizFilterState.q = '';
              if (quizSearchInput) quizSearchInput.value = '';
              updateQuizFilterUI();
              renderQuizTopics();
            }
          }, 'Zrušit filtr')
        )
      ));
      return;
    }

    visibleQids.forEach((qid) => {
      const b = baseQ(qid);
      const items = effQuizItems(qid);
      const qz = computeQuizSummary(items);
      const metaParts = [plural(qz.total, ['otázka', 'otázky', 'otázek'])];
      if (qz.mastered > 0) metaParts.push(qz.mastered + '/' + qz.total + ' zvládnuto');
      if (qz.totalSeen > 0) metaParts.push('úspěšnost ' + qz.accuracy + ' %');
      const inMyList = isLit && myWorkIds.has(qid);
      const isWorkCard = isLit && qid <= 117;
      const masteredPct = qz.total > 0 ? Math.round((qz.mastered / qz.total) * 100) : 0;

      topicGrid.appendChild(h('article', { class: 'panel quiz-topic-card', id: 'quiz-topic-card-' + qid },
        h('div', { class: 'quiz-topic-head' },
          h('span', { class: 'q-num', text: pad2(qid) }),
          h('div', { class: 'quiz-topic-info' },
            h('div', { class: 'quiz-topic-tags' },
              b ? h('span', { class: 'tag tag-group', title: b.skupina, text: b.dilo && b.dilo.k ? b.dilo.k : b.skupina }) : null,
              b && b.dilo && b.dilo.lz ? h('span', { class: 'tag tag-cj-lz', title: cjLzLabel(b.dilo.lz), text: b.dilo.lz }) : null,
              inMyList ? h('span', { class: 'tag tag-cj-my', text: '★ Můj seznam' }) : null,
              qz.due > 0 ? h('span', { class: 'tag tag-edited', text: 'K op.: ' + qz.due }) : null
            ),
            h('h2', { class: 'quiz-topic-title', text: b ? b.nazev : 'Okruh ' + pad2(qid) }),
            h('p', { class: 'q-meta', text: metaParts.join(' · ') }),
            qz.seenItems > 0 ? h('div', { class: 'meter quiz-topic-meter', 'aria-hidden': 'true' },
              h('span', { class: 'meter-seg meter-umim', style: 'width:' + masteredPct + '%' })
            ) : null
          )
        ),
        h('div', { class: 'quiz-topic-actions' },
          qz.total > 0
            ? h('a', { class: 'btn btn-primary btn-sm', id: 'quiz-topic-start-' + qid, href: quizHref(String(qid)), 'data-quiz-mode': String(qid), text: 'Spustit kvíz' })
            : h('button', { class: 'btn btn-primary btn-sm', id: 'quiz-topic-start-' + qid, type: 'button', disabled: true, text: 'Spustit kvíz' }),
          isWorkCard
            ? h('a', { class: 'btn btn-sm', id: 'quiz-topic-rozbor-' + qid, href: quizHref('rozbor-' + qid), 'data-quiz-mode': 'rozbor-' + qid, text: 'Rozbor I.–III.' })
            : null,
          h('a', { class: 'btn btn-quiet btn-sm', id: 'quiz-topic-manage-' + qid, href: '#/kviz/' + qid + '/sprava', text: 'Upravit' })
        )
      ));
    });
  }

  if (isLit) {
    const presetDefs = [
      { key: 'all', label: 'Vše (' + qids.length + ')' },
      { key: 'seznam', label: 'Můj seznam (20 děl)' },
      { key: 'teorie', label: 'Literární teorie' },
      { key: 'works', label: 'Všechna díla' },
      { key: 'due', label: 'K opakování dnes' }
    ];
    quizSearchInput = h('input', {
      class: 'input search-input', id: 'quiz-filter-search', type: 'search',
      placeholder: 'Hledat dílo, autora nebo okruh teorie…',
      'aria-label': 'Hledat v okruzích kvízu',
      value: quizFilterState.q,
      oninput: (ev) => { quizFilterState.q = ev.target.value; renderQuizTopics(); }
    });
    quizFilterCount = h('p', { class: 'filter-count', id: 'quiz-filter-count' });
    quizFilterPanel = h('section', { class: 'filters quiz-filters', id: 'quiz-filters', 'aria-label': 'Filtrování okruhů kvízu' },
      h('div', { class: 'filter-top' }, quizSearchInput, quizFilterCount),
      h('div', { class: 'chip-row', id: 'quiz-filter-presets', role: 'group', 'aria-label': 'Předvolby okruhů kvízu' },
        presetDefs.map((pd) => h('button', {
          class: 'chip' + (quizFilterState.scope === pd.key ? ' active' : ''),
          id: 'quiz-filter-' + pd.key,
          type: 'button',
          'data-quiz-scope': pd.key,
          'aria-pressed': quizFilterState.scope === pd.key ? 'true' : 'false',
          onclick: () => {
            quizFilterState.scope = pd.key;
            updateQuizFilterUI();
            renderQuizTopics();
          }
        }, pd.label))
      )
    );
  }

  main.appendChild(header);
  main.appendChild(topStrip);

  if (isLit) {
    if (!store.cj) store.cj = emptyCjStore();
    let curCjTab = store.cj.quizLobbyTab === 'okruhy' ? 'okruhy' : 'rozbory';
    const rozborTabBtn = h('button', {
      class: 'segmented-tab' + (curCjTab === 'rozbory' ? ' active' : ''),
      id: 'cj-qtab-rozbory',
      type: 'button',
      role: 'tab',
      'aria-selected': curCjTab === 'rozbory' ? 'true' : 'false',
      'aria-controls': 'cj-rozbor-tab-pane',
      onclick: () => setCjTab('rozbory')
    }, 'Rozbory děl (I.–III. část)');
    const okruhyTabBtn = h('button', {
      class: 'segmented-tab' + (curCjTab === 'okruhy' ? ' active' : ''),
      id: 'cj-qtab-okruhy',
      type: 'button',
      role: 'tab',
      'aria-selected': curCjTab === 'okruhy' ? 'true' : 'false',
      'aria-controls': 'cj-okruhy-tab-pane',
      onclick: () => setCjTab('okruhy')
    }, 'Okruhy a slovníček (Leitner)');

    const rozborPane = h('div', {
      class: 'cj-quiz-tab-pane',
      id: 'cj-rozbor-tab-pane',
      role: 'tabpanel',
      'aria-labelledby': 'cj-qtab-rozbory',
      hidden: curCjTab !== 'rozbory'
    }, cjRozborPanel);

    const okruhyPane = h('div', {
      class: 'cj-quiz-tab-pane',
      id: 'cj-okruhy-tab-pane',
      role: 'tabpanel',
      'aria-labelledby': 'cj-qtab-okruhy',
      hidden: curCjTab !== 'okruhy'
    }, quickGrid, emptyWarn, quizFilterPanel, topicGrid);

    function setCjTab(nextTab) {
      curCjTab = nextTab === 'okruhy' ? 'okruhy' : 'rozbory';
      if (!store.cj) store.cj = emptyCjStore();
      store.cj.quizLobbyTab = curCjTab;
      saveNow();
      rozborTabBtn.classList.toggle('active', curCjTab === 'rozbory');
      rozborTabBtn.setAttribute('aria-selected', curCjTab === 'rozbory' ? 'true' : 'false');
      okruhyTabBtn.classList.toggle('active', curCjTab === 'okruhy');
      okruhyTabBtn.setAttribute('aria-selected', curCjTab === 'okruhy' ? 'true' : 'false');
      rozborPane.hidden = curCjTab !== 'rozbory';
      okruhyPane.hidden = curCjTab !== 'okruhy';
    }

    main.appendChild(h('div', {
      class: 'segmented-tabs',
      id: 'cj-quiz-tabs',
      role: 'tablist',
      'aria-label': 'Kategorie kvízů Českého jazyka'
    }, rozborTabBtn, okruhyTabBtn));
    main.appendChild(rozborPane);
    main.appendChild(okruhyPane);
  } else {
    main.appendChild(quickGrid);
    if (emptyWarn) main.appendChild(emptyWarn);
    main.appendChild(topicGrid);
  }

  renderQuizTopics();
}

function viewQuizPlay(mode) {
  const rPlay = parseRoute();
  const isCardsMode = !!(rPlay.params && rPlay.params.get('cards') === '1');
  const isRozborMode = typeof mode === 'string' && mode.indexOf('rozbor-') === 0;
  let rozborScope = null;
  let rozborWorkId = null;
  if (isRozborMode) {
    const rawScope = mode.slice(7);
    if (rawScope === 'seznam' || rawScope === 'all' || rawScope === 'custom') {
      rozborScope = rawScope;
    } else if (/^\d+$/.test(rawScope)) {
      const wid = parseInt(rawScope, 10);
      if (isFinite(wid) && wid >= 1 && wid <= 117) {
        rozborScope = wid;
        rozborWorkId = wid;
      }
    }
  }
  if (isRozborMode && rozborScope == null) {
    setTitle('Rozbor nenalezen');
    main.appendChild(h('section', { class: 'panel empty', id: 'quiz-notfound' },
      h('h1', { text: 'Režim rozboru nebyl nalezen' }),
      h('a', { class: 'btn btn-primary', id: 'quiz-notfound-back', href: '#/kviz', text: 'Zpět na kvíz' })
    ));
    return;
  }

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

  const rozborWorkBase = rozborWorkId ? (baseQ(rozborWorkId, 'cj') || CJ_DILO_BY_ID[rozborWorkId]) : null;
  const topicCount = allQuizQids().length || BASE().length;
  const modeTitle = isRozborMode
    ? (rozborScope === 'seznam'
      ? 'Rozbor děl · Můj seznam (20 děl)'
      : rozborScope === 'all'
        ? 'Rozbor děl · Všech 117 děl'
        : rozborScope === 'custom'
          ? 'Rozbor děl · Nahrané rozbory'
          : 'Rozbor díla · ' + (rozborWorkBase ? pad2(rozborWorkId) + '. ' + rozborWorkBase.nazev : 'Dílo ' + pad2(rozborWorkId)))
    : mode === 'mix'
      ? (topicCount ? 'Mix všech ' + topicCount + ' okruhů' : 'Mix všech okruhů')
      : mode === 'chyby'
        ? 'Jen moje chyby'
        : mode === 'seznam'
          ? 'Můj seznam (20 děl)'
          : mode === 'teorie'
            ? 'Literární teorie'
            : (topicBase ? pad2(topicBase.id) + '. ' + topicBase.nazev : 'Okruh ' + pad2(mode));

  setTitle('Kvíz · ' + modeTitle);

  function getCurDifficulty() {
    const d = store.cj && store.cj.quizDifficulty;
    return (d === 'normal' || d === 'hard') ? d : 'easy';
  }

  function buildRozborDeck(len) {
    if (typeof window.cjBuildRozborQuizDeck !== 'function') return [];
    const deck = window.cjBuildRozborQuizDeck({
      difficulty: getCurDifficulty(),
      scope: rozborScope,
      len: len
    });
    return Array.isArray(deck) ? deck : [];
  }

  function getPool() {
    if (mode === 'mix') return allEffQuizItems();
    if (mode === 'chyby') return getWrongQuizItems();
    if (mode === 'seznam') return getMySeznamQuizItems();
    if (mode === 'teorie') return getTheoryQuizItems();
    return effQuizItems(mode);
  }

  const qzInitLast = subjStore().quiz.last;
  const initLen = qzInitLast && QUIZ_LENGTHS.includes(qzInitLast.len) ? qzInitLast.len : 10;
  let initialDeck = null;
  if (isRozborMode) {
    initialDeck = buildRozborDeck(initLen);
  } else {
    const initialPool = getPool();
    if (!initialPool.length) {
      let emptyMsg = 'Pro tento výběr zatím nejsou k dispozici žádné kvízové otázky.';
      let extraAction = null;
      if (mode === 'chyby') {
        emptyMsg = 'Zatím nemáš žádné chybné odpovědi k procvičení.';
      } else if (mode === 'seznam') {
        if (!curSubj().isLiterature) {
          emptyMsg = 'Režim „Můj seznam (20 děl)“ je dostupný v předmětu Český jazyk a literatura.';
        } else if (getCjMyWorkIdSet().size === 0) {
          emptyMsg = 'Tvůj seznam četby je zatím prázdný. Vyber si nejprve díla v záložce Četba.';
          extraAction = h('a', { class: 'btn', id: 'quiz-empty-cetba', href: '#/cetba', text: 'Vybrat 20 děl v Četbě' });
        } else {
          emptyMsg = 'Pro díla ve tvém seznamu zatím nejsou k dispozici žádné kvízové otázky.';
        }
      } else if (mode === 'teorie') {
        emptyMsg = curSubj().isLiterature
          ? 'Pro okruhy literární teorie zatím nejsou k dispozici žádné kvízové otázky.'
          : 'Režim „Literární teorie“ je dostupný v předmětu Český jazyk a literatura.';
      } else if (isTopic && topicBase) {
        extraAction = h('a', { class: 'btn', id: 'quiz-empty-manage', href: '#/kviz/' + mode + '/sprava', text: 'Přidat vlastní otázky' });
      }
      main.appendChild(h('section', { class: 'panel empty', id: 'quiz-play-empty' },
        h('h1', { text: modeTitle }),
        h('p', { text: emptyMsg }),
        h('div', { class: 'exam-actions quiz-empty-actions' },
          h('a', { class: 'btn btn-primary', id: 'quiz-empty-back', href: '#/kviz', text: 'Zpět na kvíz' }),
          extraAction
        )
      ));
      return;
    }
  }

  let session = null;

  function renderPlayDiffBar() {
    if (!isRozborMode) return null;
    const diff = getCurDifficulty();
    const opts = [
      { key: 'easy', label: 'Easy' },
      { key: 'normal', label: 'Normal' },
      { key: 'hard', label: 'Hard' }
    ];
    return h('div', { class: 'quiz-play-diff-bar', id: 'quiz-play-diff-bar', role: 'group', 'aria-label': 'Obtížnost rozboru' },
      h('span', { class: 'quiz-play-diff-lbl', text: 'Obtížnost:' }),
      h('div', { class: 'quiz-play-diff-btns' },
        opts.map((o) => h('button', {
          class: 'chip' + (diff === o.key ? ' active' : ''),
          id: 'quiz-play-diff-' + o.key,
          type: 'button',
          'aria-pressed': diff === o.key ? 'true' : 'false',
          onclick: () => {
            if (!store.cj) store.cj = emptyCjStore();
            if (store.cj.quizDifficulty === o.key && session && session.phase === 'play' && session.idx === 0 && !session.answered) return;
            store.cj.quizDifficulty = o.key;
            saveNow();
            try {
              const rawH = location.hash || '';
              const qPos = rawH.indexOf('?');
              if (qPos !== -1 && window.history && typeof window.history.replaceState === 'function') {
                const baseHash = '#/' + rawH.slice(0, qPos).replace(/^#\/?/, '');
                const sp = new URLSearchParams(rawH.slice(qPos + 1));
                if (sp.has('diff')) {
                  sp.set('diff', o.key);
                  window.history.replaceState(null, '', baseHash + '?' + sp.toString());
                }
              }
            } catch (e) { /* ignore */ }
            startSession(null);
          }
        }, o.label))
      )
    );
  }

  function renderRozborEmptyState() {
    clear(main);
    let emptyMsg = 'Pro vybraný rozsah zatím nejsou k dispozici žádné otázky rozboru.';
    let extraAction = null;
    if (typeof window.cjBuildRozborQuizDeck !== 'function') {
      emptyMsg = 'Engine rozborů děl (src/cetba.js) není načtený.';
    } else if (rozborScope === 'seznam') {
      emptyMsg = 'Tvůj seznam četby je zatím prázdný. Vyber si nejprve díla v záložce Četba nebo nahraj vlastní rozbor (.docx) v lobby kvízu.';
      extraAction = h('a', { class: 'btn', id: 'quiz-empty-cetba', href: '#/cetba', text: 'Vybrat 20 děl v Četbě' });
    } else if (rozborScope === 'custom') {
      emptyMsg = 'Zatím nemáš nahraný žádný vlastní rozbor (.docx). Nahraj ho v lobby Kvízu nebo v Trenérovi.';
    }
    main.appendChild(h('section', { class: 'panel empty', id: 'quiz-play-empty' },
      h('h1', { text: modeTitle }),
      renderPlayDiffBar(),
      h('p', { text: emptyMsg }),
      h('div', { class: 'exam-actions quiz-empty-actions' },
        h('a', { class: 'btn btn-primary', id: 'quiz-empty-back', href: '#/kviz', text: 'Zpět na kvíz' }),
        extraAction
      )
    ));
  }

  if (isRozborMode && (!initialDeck || !initialDeck.length)) {
    renderRozborEmptyState();
    return;
  }

  function startSession(customDeck) {
    const qzLast = subjStore().quiz.last;
    const len = qzLast && QUIZ_LENGTHS.includes(qzLast.len) ? qzLast.len : 10;
    const deck = customDeck && customDeck.length
      ? customDeck.slice()
      : (isRozborMode ? buildRozborDeck(len) : selectQuizItems(getPool(), len));
    if (!deck.length) {
      if (isRozborMode) {
        renderRozborEmptyState();
        return;
      }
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
      selectedChips: new Set(),
      hardValues: {},
      hardEval: null,
      normalEval: null,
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

  function syncKartaFlipDOM() {
    const flipEl = $('#quiz-karta-flip');
    if (!flipEl || !session) return;
    const isRev = !!session.revealed;
    flipEl.classList.toggle('is-flipped', isRev);
    const frontEl = $('.quiz-karta-front', flipEl);
    const backEl = $('.quiz-karta-back', flipEl);
    if (frontEl) frontEl.setAttribute('aria-hidden', isRev ? 'true' : 'false');
    if (backEl) backEl.setAttribute('aria-hidden', isRev ? 'false' : 'true');
    const revBtn = $('#quiz-reveal-btn', flipEl);
    if (revBtn) revBtn.disabled = isRev;
    const backBtn = $('#quiz-flip-back-btn', flipEl);
    if (backBtn) {
      backBtn.hidden = !!session.answered;
      backBtn.disabled = !isRev || !!session.answered;
    }
    const okBtn = $('#quiz-karta-ok', flipEl);
    const wrongBtn = $('#quiz-karta-wrong', flipEl);
    if (okBtn) okBtn.disabled = !isRev || !!session.answered;
    if (wrongBtn) wrongBtn.disabled = !isRev || !!session.answered;
  }

  function revealKarta() {
    if (!session || session.phase !== 'play' || session.answered || session.revealed) return;
    const item = session.deck[session.idx];
    if (!item || (!isCardsMode && item.typ !== 'karta')) return;
    const fromBtn = document.activeElement && document.activeElement.id === 'quiz-reveal-btn';
    session.revealed = true;
    syncKartaFlipDOM();
    if (fromBtn) {
      requestAnimationFrame(() => {
        const okBtn = $('#quiz-karta-ok');
        if (okBtn && !okBtn.disabled) okBtn.focus();
      });
    }
  }

  function unrevealKarta() {
    if (!session || session.phase !== 'play' || session.answered || !session.revealed) return;
    const item = session.deck[session.idx];
    if (!item || (!isCardsMode && item.typ !== 'karta')) return;
    const fromBackBtn = document.activeElement && document.activeElement.id === 'quiz-flip-back-btn';
    session.revealed = false;
    syncKartaFlipDOM();
    if (fromBackBtn) {
      requestAnimationFrame(() => {
        const revBtn = $('#quiz-reveal-btn');
        if (revBtn && !revBtn.disabled) revBtn.focus();
      });
    }
  }

  function gradeKarta(knew) {
    if (!session || session.phase !== 'play' || session.answered || !session.revealed) return;
    const item = session.deck[session.idx];
    if (!item || (!isCardsMode && item.typ !== 'karta')) return;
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

  function submitRozborNormal() {
    if (!session || session.phase !== 'play' || session.answered) return;
    const item = session.deck[session.idx];
    if (!item || item.typ !== 'rozbor-normal') return;
    const chips = Array.isArray(item.chips) ? item.chips : [];
    const chosenTexts = [];
    const missedTexts = [];
    const wrongTexts = [];
    let correctCount = 0;
    let selectedCorrectCount = 0;
    chips.forEach((chip, i) => {
      const sel = session.selectedChips.has(i);
      if (sel) chosenTexts.push(chip.text);
      if (chip && chip.correct) {
        correctCount++;
        if (sel) selectedCorrectCount++;
        else missedTexts.push(chip.text);
      } else if (sel && chip) {
        wrongTexts.push(chip.text);
      }
    });
    const allExact = correctCount > 0 && selectedCorrectCount === correctCount && wrongTexts.length === 0;
    session.answered = true;
    session.isCorrect = allExact;
    session.normalEval = { missedTexts: missedTexts, wrongTexts: wrongTexts };
    recordQuizAnswer(item.id, allExact);
    session.results.push({
      item: item,
      isCorrect: allExact,
      userAnswerText: chosenTexts.length ? chosenTexts.join(', ') : '(nic nevybráno)',
      correctAnswerText: quizCorrectText(item)
    });
    paint();
  }

  function submitRozborHard() {
    if (!session || session.phase !== 'play' || session.answered) return;
    const item = session.deck[session.idx];
    if (!item || item.typ !== 'rozbor-hard') return;
    const fields = Array.isArray(item.fields) ? item.fields : [];
    const userValues = {};
    fields.forEach((f) => {
      const fKey = String(f.key || '');
      const el = document.getElementById('quiz-hard-in-' + fKey);
      const val = el ? el.value : (session.hardValues[fKey] || '');
      session.hardValues[fKey] = val;
      userValues[fKey] = val;
    });
    let evalRes;
    if (typeof window.cjEvaluateHardCard === 'function') {
      evalRes = window.cjEvaluateHardCard(item, userValues);
    } else {
      const fieldResults = {};
      let okCount = 0;
      fields.forEach((f) => {
        const val = String(userValues[f.key] || '').trim().toLowerCase();
        const kws = Array.isArray(f.keywords) ? f.keywords : [];
        const matched = kws.filter((kw) => val.includes(String(kw).toLowerCase()));
        const missing = kws.filter((kw) => !val.includes(String(kw).toLowerCase()));
        const st = kws.length > 0 && matched.length === kws.length ? 'ok' : matched.length > 0 ? 'partial' : 'wrong';
        if (st === 'ok') okCount++;
        fieldResults[f.key] = { status: st, matched: matched, missing: missing, canonical: f.canonical || '' };
      });
      const totalFields = fields.length || 1;
      const scorePct = Math.round((okCount / totalFields) * 100);
      evalRes = { isCorrect: scorePct >= 65, okCount: okCount, partialCount: 0, totalFields: fields.length, scorePct: scorePct, fieldResults: fieldResults };
    }
    const scorePct = evalRes && typeof evalRes.scorePct === 'number' ? evalRes.scorePct : 0;
    const isCorrect = evalRes && typeof evalRes.isCorrect === 'boolean' ? evalRes.isCorrect : scorePct >= 65;
    session.answered = true;
    session.isCorrect = isCorrect;
    session.hardEval = evalRes;
    recordQuizAnswer(item.id, isCorrect);
    session.results.push({
      item: item,
      isCorrect: isCorrect,
      userAnswerText: fields.map((f) => (f.label || f.key) + ': ' + (String(userValues[f.key] || '').trim() || '—')).join(' · '),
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
      session.selectedChips = new Set();
      session.hardValues = {};
      session.hardEval = null;
      session.normalEval = null;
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
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (target && target.isContentEditable)) return;
    const item = session.deck[session.idx];
    if (!item) return;

    const isCardItem = isCardsMode || item.typ === 'karta';
    if (!session.answered) {
      if (!isCardItem && item.typ === 'rozbor-hard') return;
      if (tag === 'BUTTON' && (ev.key === ' ' || ev.key === 'Enter')) {
        if (isCardItem && !session.revealed && target.id === 'quiz-reveal-btn') {
          ev.preventDefault();
          revealKarta();
        }
        return;
      }
      if (isCardItem) {
        if (!session.revealed && (ev.key === ' ' || ev.key === 'Enter')) {
          if (tag === 'A' || (tag === 'BUTTON' && target.id !== 'quiz-reveal-btn')) return;
          ev.preventDefault();
          revealKarta();
        } else if (session.revealed && (ev.key === '1' || ev.key === '2')) {
          ev.preventDefault();
          gradeKarta(ev.key === '1');
        }
      } else if (item.typ === 'abcd' && ev.key >= '1' && ev.key <= '4') {
        ev.preventDefault();
        answerAbcd(Number(ev.key) - 1);
      } else if (item.typ === 'pn' && (ev.key === '1' || ev.key === '2')) {
        ev.preventDefault();
        answerPn(ev.key === '1');
      }
    } else {
      if (ev.key === ' ') return;
      if (ev.key === 'ArrowRight' || (ev.key === 'Enter' && tag !== 'A' && tag !== 'SUMMARY' && (!target || target.id !== 'quiz-show-topic'))) {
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
    const qBase = baseQ(item.qid, isRozborMode ? 'cj' : undefined);
    const blockObj = qBase && item.blok != null && qBase.bloky[item.blok] ? qBase.bloky[item.blok] : null;
    const partBadgeText = item.partLabel || item.rozborPart || '';
    const renderAsFlipCard = isCardsMode || item.typ === 'karta';
    const cardBadgeText = item.typ === 'abcd'
      ? 'ABCD → Kartička'
      : item.typ === 'pn'
        ? 'P/N → Kartička'
        : item.typ === 'rozbor-normal'
          ? 'Skládání → Kartička'
          : item.typ === 'rozbor-hard'
            ? 'Rozbor → Kartička'
            : 'Kartička';

    const head = h('section', { class: 'quiz-play-head' },
      h('a', { class: 'back-link', id: 'quiz-back-lobby', href: '#/kviz' }, uiSvg('arrow-left'), ' Zpět na kvíz'),
      h('div', { class: 'quiz-head-row' },
        h('h1', { text: modeTitle }),
        h('span', { class: 'quiz-counter', id: 'quiz-counter', text: curNum + ' / ' + total })
      ),
      renderPlayDiffBar(),
      h('div', {
        class: 'quiz-progress', id: 'quiz-progress-bar',
        role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(session.answered ? curNum : curNum - 1)
      },
        h('div', { class: 'quiz-progress-fill', id: 'quiz-progress-fill', style: 'width:' + pct + '%' })
      )
    );

    const tags = h('div', { class: 'quiz-card-tags' },
      h('span', { class: 'tag tag-group', text: qBase ? pad2(qBase.id) + ' · ' + (qBase.nazev && isRozborMode ? qBase.nazev : qBase.skupina) : 'Okruh ' + pad2(item.qid) }),
      h('span', { class: 'tag', text: renderAsFlipCard ? cardBadgeText : quizTypeLabel(item.typ) }),
      partBadgeText ? h('span', { class: 'tag tag-cj-part', id: 'quiz-part-badge', text: partBadgeText }) : null,
      blockObj ? h('span', { class: 'tag', text: blockObj.nadpis }) : null
    );

    let excerptEl = null;
    if (item.vynatek && String(item.vynatek).trim()) {
      const paras = String(item.vynatek).trim().split(/\n\s*\n/).filter(Boolean);
      excerptEl = h('details', { class: 'quiz-excerpt-box', id: 'quiz-excerpt-box', open: true },
        h('summary', { class: 'quiz-excerpt-summary', text: 'Výňatek z díla' }),
        h('div', { class: 'quiz-excerpt-text' },
          paras.map((p) => h('p', { text: p.trim() }))
        )
      );
    }

    const promptEl = renderAsFlipCard
      ? null
      : h('div', { class: 'quiz-prompt', id: 'quiz-prompt' }, renderRich(item.otazka, { leadIn: false }));

    const interaction = h('div', { class: 'quiz-interaction', id: 'quiz-interaction' });
    if (renderAsFlipCard) {
      const revealBtn = h('button', {
        class: 'btn btn-primary btn-lg quiz-reveal-btn',
        id: 'quiz-reveal-btn',
        type: 'button',
        disabled: !!session.revealed,
        onclick: (ev) => { ev.stopPropagation(); revealKarta(); }
      }, uiSvg('flip'), ' Otočit kartičku');

      const frontFace = h('div', {
        class: 'quiz-karta-face quiz-karta-front',
        'aria-hidden': session.revealed ? 'true' : 'false',
        onclick: (ev) => {
          if (session.revealed || session.answered) return;
          if (ev.target && ev.target.closest && ev.target.closest('button, a')) return;
          revealKarta();
        }
      },
        h('div', { class: 'quiz-karta-head' },
          h('span', { class: 'tag', text: cardBadgeText })
        ),
        h('div', { class: 'quiz-karta-prompt-face', id: 'quiz-prompt' }, renderRich(item.otazka, { leadIn: false })),
        h('div', { class: 'quiz-karta-foot' },
          revealBtn,
          h('p', { class: 'muted-hint', text: 'Zkratka: Mezerník nebo Enter' })
        )
      );

      const flipBackBtn = h('button', {
        class: 'btn btn-quiet btn-xs',
        id: 'quiz-flip-back-btn',
        type: 'button',
        hidden: !!session.answered,
        disabled: !session.revealed || !!session.answered,
        onclick: unrevealKarta
      }, uiSvg('flip'), ' Otočit zpět');

      const gradeWrap = h('div', {
        class: 'quiz-pn-grid quiz-karta-grade',
        id: 'quiz-karta-grade',
        role: 'group',
        'aria-label': 'Sebehodnocení kartičky'
      },
        h('button', {
          class: 'quiz-opt' + (session.answered && session.chosen === true ? ' is-correct' : ''),
          id: 'quiz-karta-ok',
          type: 'button',
          disabled: !session.revealed || !!session.answered,
          onclick: () => gradeKarta(true)
        },
          h('span', { class: 'quiz-key', 'aria-hidden': 'true', text: '1' }),
          h('span', { class: 'quiz-opt-text', text: 'Věděl jsem' })
        ),
        h('button', {
          class: 'quiz-opt' + (session.answered && session.chosen === false ? ' is-wrong' : ''),
          id: 'quiz-karta-wrong',
          type: 'button',
          disabled: !session.revealed || !!session.answered,
          onclick: () => gradeKarta(false)
        },
          h('span', { class: 'quiz-key', 'aria-hidden': 'true', text: '2' }),
          h('span', { class: 'quiz-opt-text', text: 'Nevěděl jsem' })
        )
      );

      const backFace = h('div', {
        class: 'quiz-karta-face quiz-karta-back',
        id: 'quiz-karta-answer',
        'aria-hidden': session.revealed ? 'false' : 'true'
      },
        h('div', { class: 'quiz-karta-head' },
          h('div', { class: 'quiz-karta-label', text: 'Odpověď' }),
          flipBackBtn
        ),
        h('div', { class: 'quiz-karta-text' }, renderRich(quizCorrectText(item), { leadIn: item.typ === 'karta' })),
        item.vysvetleni ? h('p', { class: 'quiz-karta-exp' }, renderRich(item.vysvetleni)) : null,
        gradeWrap
      );

      interaction.appendChild(h('div', { class: 'quiz-karta-scene' },
        h('div', {
          class: 'quiz-karta-flip' + (session.revealed ? ' is-flipped' : ''),
          id: 'quiz-karta-flip'
        }, frontFace, backFace)
      ));
    } else if (item.typ === 'abcd') {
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
    } else if (item.typ === 'rozbor-normal') {
      const chips = Array.isArray(item.chips) ? item.chips : [];
      const bankWrap = h('div', { class: 'quiz-chip-bank', id: 'quiz-chip-bank', role: 'group', 'aria-label': 'Banka pojmů pro rozbor' });
      chips.forEach((chip, i) => {
        const isSel = session.selectedChips.has(i);
        let cls = 'quiz-chip-opt';
        if (!session.answered) {
          if (isSel) cls += ' is-selected';
        } else {
          if (chip.correct && isSel) cls += ' is-correct';
          else if (chip.correct && !isSel) cls += ' is-missed';
          else if (!chip.correct && isSel) cls += ' is-wrong';
        }
        const chipBtn = h('button', {
          class: cls,
          id: 'quiz-chip-' + i,
          type: 'button',
          disabled: session.answered,
          'aria-pressed': isSel ? 'true' : 'false',
          onclick: () => {
            if (session.answered) return;
            if (session.selectedChips.has(i)) {
              session.selectedChips.delete(i);
              chipBtn.classList.remove('is-selected');
              chipBtn.setAttribute('aria-pressed', 'false');
            } else {
              session.selectedChips.add(i);
              chipBtn.classList.add('is-selected');
              chipBtn.setAttribute('aria-pressed', 'true');
            }
          }
        }, chip.text);
        bankWrap.appendChild(chipBtn);
      });
      interaction.appendChild(bankWrap);
      if (!session.answered) {
        interaction.appendChild(h('div', { class: 'quiz-normal-actions' },
          h('button', {
            class: 'btn btn-primary',
            id: 'quiz-normal-submit',
            type: 'button',
            onclick: submitRozborNormal
          }, 'Vyhodnotit výběr')
        ));
      }
    } else if (item.typ === 'rozbor-hard') {
      const fields = Array.isArray(item.fields) ? item.fields : [];
      const formEl = h('form', {
        class: 'quiz-hard-form',
        id: 'quiz-hard-form',
        onsubmit: (ev) => {
          ev.preventDefault();
          submitRozborHard();
        }
      });
      fields.forEach((f) => {
        const fKey = String(f.key || '');
        const val = session.hardValues[fKey] || '';
        const ta = h('textarea', {
          class: 'input auto quiz-hard-input',
          id: 'quiz-hard-in-' + fKey,
          rows: '2',
          value: val,
          placeholder: f.placeholder || '',
          disabled: session.answered,
          oninput: (ev) => {
            session.hardValues[fKey] = ev.target.value;
            autosize(ev.target);
          }
        });
        formEl.appendChild(h('div', { class: 'quiz-hard-field' },
          h('label', { class: 'field-label', for: 'quiz-hard-in-' + fKey, text: f.label || fKey }),
          ta
        ));
      });
      if (!session.answered) {
        formEl.appendChild(h('div', { class: 'quiz-hard-actions' },
          h('button', {
            class: 'btn btn-primary',
            id: 'quiz-hard-submit',
            type: 'submit'
          }, 'Vyhodnotit odpovědi zpaměti')
        ));
      }
      interaction.appendChild(formEl);

      if (session.answered && session.hardEval) {
        const evRes = session.hardEval;
        const resBox = h('div', { class: 'quiz-hard-res', id: 'quiz-hard-res' });
        resBox.appendChild(h('div', { class: 'quiz-hard-res-head' },
          h('strong', { text: 'Vyhodnocení klíčových slov: ' + evRes.scorePct + ' %' }),
          h('span', {
            class: 'tag ' + (evRes.scorePct >= 65 ? 'tag-status-umim' : 'tag-edited'),
            text: evRes.okCount + ' / ' + evRes.totalFields + ' bodů splněno'
          })
        ));
        fields.forEach((f) => {
          const fKey = String(f.key || '');
          const fr = (evRes.fieldResults && evRes.fieldResults[fKey]) || { status: 'wrong', matched: [], missing: [], canonical: f.canonical || '' };
          const st = (fr.status === 'ok' || fr.status === 'partial') ? fr.status : 'wrong';
          const stLabel = st === 'ok' ? 'Splněno' : st === 'partial' ? 'Částečně' : 'Chybí pojmy';
          resBox.appendChild(h('article', { class: 'quiz-hard-field-res is-' + st, id: 'quiz-hard-res-' + fKey },
            h('div', { class: 'quiz-hard-field-res-head' },
              h('strong', { text: f.label || fKey }),
              h('span', { class: 'tag quiz-hard-st-tag is-' + st, text: stLabel })
            ),
            fr.matched && fr.matched.length ? h('p', { class: 'quiz-hard-kw-line is-matched' },
              h('strong', { text: 'Zapsaná klíčová slova: ' }),
              fr.matched.join(', ')
            ) : null,
            fr.missing && fr.missing.length ? h('p', { class: 'quiz-hard-kw-line is-missing' },
              h('strong', { text: 'Chybějící klíčová slova: ' }),
              fr.missing.join(', ')
            ) : null,
            h('p', { class: 'quiz-hard-canonical' },
              h('strong', { text: 'Ověřený rozbor: ' }),
              fr.canonical || f.canonical || ''
            )
          ));
        });
        interaction.appendChild(resBox);
      }
    }

    let feedbackEl = null;
    if (session.answered) {
      const ok = session.isCorrect;
      const isKartaUi = renderAsFlipCard;
      const feedbackTitle = ok
        ? (item.typ === 'rozbor-hard' && !isKartaUi && session.hardEval ? 'Výborně! (' + session.hardEval.scorePct + ' %)' : 'Správně!')
        : (isKartaUi
          ? 'Označeno k zopakování'
          : item.typ === 'rozbor-hard' && session.hardEval
            ? 'Doplň klíčové pojmy (' + session.hardEval.scorePct + ' %)'
            : 'Špatná odpověď');
      feedbackEl = h('section', {
        class: 'quiz-feedback ' + (ok ? 'is-ok' : 'is-wrong'),
        id: 'quiz-feedback',
        role: 'status'
      },
        h('div', { class: 'quiz-feedback-title', id: 'quiz-feedback-title', text: feedbackTitle }),
        !ok && !isKartaUi && item.typ !== 'rozbor-hard' ? h('p', { class: 'quiz-feedback-correct' },
          h('strong', { text: 'Správná odpověď: ' }),
          renderRich(quizCorrectText(item), { leadIn: false })
        ) : null,
        !isKartaUi && item.typ === 'rozbor-normal' && session.normalEval && session.normalEval.wrongTexts.length ? h('p', { class: 'quiz-feedback-correct' },
          h('strong', { text: 'Navíc vybrané nesprávné pojmy: ' }),
          session.normalEval.wrongTexts.join(', ')
        ) : null,
        !isKartaUi && item.vysvetleni ? h('p', { class: 'quiz-feedback-exp', id: 'quiz-feedback-exp' }, renderRich(item.vysvetleni)) : null,
        h('div', { class: 'quiz-feedback-actions' },
          h('a', { class: 'btn btn-quiet', id: 'quiz-show-topic', href: '#/otazka/' + item.qid, text: 'Zobrazit v okruhu' }),
          h('button', {
            class: 'btn btn-primary', id: 'quiz-next-btn', type: 'button',
            onclick: nextStep
          }, curNum < total ? 'Další otázka ' : 'Zobrazit výsledky ', uiSvg('arrow-right'))
        )
      );
    }

    main.appendChild(head);
    main.appendChild(h('article', { class: 'panel quiz-card', id: 'quiz-question-card' },
      tags,
      excerptEl,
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
      h('a', { class: 'back-link', id: 'quiz-result-top-back', href: '#/kviz' }, uiSvg('arrow-left'), ' Zpět na kvíz'),
      h('p', { class: 'eyebrow', text: modeTitle }),
      h('h1', { text: 'Výsledek kvízu' }),
      renderPlayDiffBar()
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
        const qb = baseQ(m.item.qid, isRozborMode ? 'cj' : undefined);
        list.appendChild(h('article', { class: 'panel quiz-missed-card', id: 'quiz-missed-' + i },
          h('div', { class: 'quiz-card-tags' },
            h('span', { class: 'tag tag-group', text: qb ? pad2(qb.id) + ' · ' + qb.skupina : 'Okruh ' + pad2(m.item.qid) }),
            h('span', { class: 'tag', text: quizTypeLabel(m.item.typ) })
          ),
          h('p', { class: 'quiz-missed-q' }, renderRich(m.item.otazka, { leadIn: false })),
          m.item.typ !== 'karta' && !isCardsMode ? h('p', { class: 'quiz-missed-line' },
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

  startSession(initialDeck);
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
      h('a', { class: 'back-link', id: 'quiz-manage-back', href: '#/kviz' }, uiSvg('arrow-left'), ' Zpět na kvíz'),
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
   Oborové pohledy: Příkazy OS (#/prikazy) a Průvodce AS (#/pruvodce)
   ====================================================================== */
const osCmdState = { cat: 'all', q: '', recall: false, revealed: new Set() };
const asGuideState = { tab: 'zkratky', prog: 'all', onlyShortcuts: false, q: '', recall: false, revealed: new Set(), selectedQid: 1 };

function viewOsCommands() {
  setTitle('Příkazy OS');
  const cmds = Array.isArray(window.OS_COMMANDS) ? window.OS_COMMANDS : [];
  const categories = [];
  cmds.forEach((c) => {
    if (c && c.cat && !categories.includes(c.cat)) categories.push(c.cat);
  });
  if (osCmdState.cat !== 'all' && !categories.includes(osCmdState.cat)) osCmdState.cat = 'all';

  const recallBtn = h('button', {
    class: 'btn' + (osCmdState.recall ? ' btn-primary' : ''),
    id: 'btn-os-recall',
    type: 'button',
    'aria-pressed': osCmdState.recall ? 'true' : 'false'
  }, osCmdState.recall ? 'Zkoušení z hlavy: Zapnuto' : 'Zkoušení z hlavy');

  const hideAllBtn = h('button', {
    class: 'btn btn-quiet',
    id: 'btn-os-recall-hide',
    type: 'button',
    hidden: !osCmdState.recall || osCmdState.revealed.size === 0,
    onclick: () => {
      osCmdState.revealed.clear();
      paintRecallControls();
      renderCmdGrid();
    }
  }, 'Skrýt vše');

  function paintRecallControls() {
    recallBtn.className = 'btn' + (osCmdState.recall ? ' btn-primary' : '');
    recallBtn.setAttribute('aria-pressed', osCmdState.recall ? 'true' : 'false');
    recallBtn.textContent = osCmdState.recall ? 'Zkoušení z hlavy: Zapnuto' : 'Zkoušení z hlavy';
    hideAllBtn.hidden = !osCmdState.recall || osCmdState.revealed.size === 0;
  }

  recallBtn.addEventListener('click', () => {
    osCmdState.recall = !osCmdState.recall;
    if (!osCmdState.recall) osCmdState.revealed.clear();
    paintRecallControls();
    renderCmdGrid();
  });

  main.appendChild(h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: 'Tahák příkazů a CLI nástrojů · Operační systémy (' + cmds.length + ' položek)' }),
      h('h1', { text: 'Příkazy OS' })
    ),
    h('div', { class: 'page-head-actions' }, recallBtn, hideAllBtn)
  ));

  if (!cmds.length) {
    main.appendChild(h('section', { class: 'panel empty', id: 'os-cmd-empty' },
      h('h2', { text: 'Tahák příkazů OS není načtený' }),
      h('p', { text: 'Zkontroluj soubor content/os_prikazy.js a přestav aplikaci pomocí python3 build.py.' }),
      h('a', { class: 'btn btn-primary', href: '#/', text: 'Zpět na přehled' })
    ));
    return;
  }

  const searchIn = h('input', {
    class: 'input search-input',
    id: 'os-cmd-search',
    type: 'search',
    value: osCmdState.q,
    placeholder: 'Hledat příkaz, přepínač, popis nebo poznámku…',
    'aria-label': 'Hledat v příkazech OS',
    oninput: (ev) => { osCmdState.q = ev.target.value; renderCmdGrid(); }
  });
  const countEl = h('p', { class: 'filter-count', id: 'os-cmd-count' });

  const catChips = [
    h('button', {
      class: 'chip' + (osCmdState.cat === 'all' ? ' active' : ''),
      id: 'os-cat-all',
      type: 'button',
      'data-cat': 'all',
      'aria-pressed': osCmdState.cat === 'all' ? 'true' : 'false',
      onclick: () => { osCmdState.cat = 'all'; updateCatChips(); renderCmdGrid(); }
    }, 'Vše (' + cmds.length + ')')
  ].concat(categories.map((cat) => {
    const cnt = cmds.filter((c) => c.cat === cat).length;
    return h('button', {
      class: 'chip' + (osCmdState.cat === cat ? ' active' : ''),
      id: 'os-cat-' + asciiSlug(cat),
      type: 'button',
      'data-cat': cat,
      'aria-pressed': osCmdState.cat === cat ? 'true' : 'false',
      onclick: () => { osCmdState.cat = cat; updateCatChips(); renderCmdGrid(); }
    }, cat + ' (' + cnt + ')');
  }));

  const catsRow = h('div', { class: 'chip-row', id: 'os-cmd-cats', role: 'group', 'aria-label': 'Kategorie příkazů' }, catChips);

  function updateCatChips() {
    catsRow.querySelectorAll('[data-cat]').forEach((b) => {
      const on = b.dataset.cat === osCmdState.cat;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  main.appendChild(h('section', { class: 'filters', 'aria-label': 'Filtrování příkazů' },
    h('div', { class: 'filter-top' }, searchIn, countEl),
    catsRow
  ));

  const grid = h('div', { class: 'cmd-grid', id: 'os-cmd-grid' });
  main.appendChild(grid);

  function renderCmdGrid() {
    clear(grid);
    const qLower = osCmdState.q.trim().toLowerCase();
    const filtered = cmds.filter((item) => {
      if (osCmdState.cat !== 'all' && item.cat !== osCmdState.cat) return false;
      if (qLower) {
        const hay = [item.cmd, item.desc, item.note, item.cat, item.qid ? 'otazka ' + item.qid : '']
          .join(' ').toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    countEl.textContent = 'Zobrazeno ' + filtered.length + ' z ' + cmds.length;

    if (!filtered.length) {
      grid.appendChild(h('section', { class: 'panel empty cmd-empty', id: 'os-cmd-no-results' },
        h('h2', { text: 'Žádný příkaz neodpovídá filtru' }),
        h('button', {
          class: 'btn',
          id: 'btn-os-filter-reset',
          type: 'button',
          onclick: () => {
            osCmdState.cat = 'all';
            osCmdState.q = '';
            searchIn.value = '';
            updateCatChips();
            renderCmdGrid();
          }
        }, 'Zrušit filtry')
      ));
      return;
    }

    filtered.forEach((item) => {
      const isRev = !osCmdState.recall || osCmdState.revealed.has(item.id);
      const qTopic = item.qid ? baseQ(item.qid, 'os') : null;
      const copyBtn = h('button', {
        class: 'btn btn-quiet btn-xs cmd-copy-btn',
        type: 'button',
        hidden: !isRev,
        onclick: (ev) => copyTextToClipboard(item.cmd, ev.currentTarget)
      }, 'Kopírovat');

      const codeNode = osCmdState.recall
        ? h('button', {
            class: 'recall-cover' + (isRev ? ' is-revealed' : ''),
            type: 'button',
            'aria-expanded': isRev ? 'true' : 'false',
            'aria-label': isRev ? 'Skrýt příkaz ' + item.cmd : 'Odhalit příkaz z hlavy',
            onclick: () => {
              if (osCmdState.revealed.has(item.id)) osCmdState.revealed.delete(item.id);
              else osCmdState.revealed.add(item.id);
              paintRecallControls();
              renderCmdGrid();
            }
          },
            h('span', { class: 'recall-content cmd-code-row' },
              h('code', { class: 'cmd-code', text: item.cmd })
            ),
            h('span', { class: 'recall-hint', text: 'Klikni pro odhalení příkazu' })
          )
        : h('div', { class: 'cmd-code-row' },
            h('code', { class: 'cmd-code', text: item.cmd })
          );

      grid.appendChild(h('article', { class: 'panel cmd-card', id: 'os-cmd-' + item.id },
        h('div', { class: 'cmd-card-head' },
          h('div', { class: 'cmd-card-meta' },
            item.cat ? h('span', { class: 'tag tag-group', text: item.cat }) : null,
            item.qid ? h('a', {
              class: 'tag tag-num',
              href: '#/otazka/' + item.qid,
              title: qTopic ? qTopic.nazev : 'Otázka ' + item.qid,
              text: 'Ot. ' + pad2(item.qid)
            }) : null
          ),
          copyBtn
        ),
        codeNode,
        h('p', { class: 'cmd-desc' }, renderRich(item.desc || '', { leadIn: false })),
        item.note ? h('p', { class: 'muted-hint cmd-note' }, renderRich(item.note, { leadIn: false })) : null
      ));
    });
  }

  renderCmdGrid();
}

function viewAsGuides() {
  setTitle('Průvodce a zkratky AS');
  const guides = Array.isArray(window.AS_GUIDES) ? window.AS_GUIDES.slice().sort((a, b) => Number(a.qid) - Number(b.qid)) : [];

  function asProgGroup(raw) {
    const s = String(raw || '');
    if (/Word/i.test(s)) return 'Word';
    if (/Excel/i.test(s)) return 'Excel';
    if (/Access/i.test(s)) return 'Access';
    if (/PowerPoint/i.test(s)) return 'PowerPoint';
    return 'Windows & Média';
  }

  const allEntries = [];
  guides.forEach((g) => {
    const qObj = baseQ(g.qid, 'as');
    const progGrp = asProgGroup(g.program);
    const callouts = Array.isArray(g.callouts) ? g.callouts.slice().sort((a, b) => Number(a.pin) - Number(b.pin)) : [];
    callouts.forEach((c) => {
      allEntries.push({
        key: String(g.qid) + '-' + String(c.pin),
        qid: g.qid,
        progGroup: progGrp,
        program: g.program || 'AS',
        qTitle: qObj ? qObj.nazev : (g.windowTitle || ''),
        path: c.path || '',
        desc: c.desc || '',
        shortcut: c.shortcut || ''
      });
    });
  });

  if (guides.length && !guides.some((g) => g.qid === asGuideState.selectedQid)) {
    asGuideState.selectedQid = guides[0].qid;
  }

  const recallBtn = h('button', {
    class: 'btn' + (asGuideState.recall ? ' btn-primary' : ''),
    id: 'btn-as-recall',
    type: 'button',
    'aria-pressed': asGuideState.recall ? 'true' : 'false'
  }, asGuideState.recall ? 'Zkoušení z hlavy: Zapnuto' : 'Zkoušení z hlavy');

  const hideAllBtn = h('button', {
    class: 'btn btn-quiet',
    id: 'btn-as-recall-hide',
    type: 'button',
    hidden: !asGuideState.recall || asGuideState.revealed.size === 0 || asGuideState.tab !== 'zkratky',
    onclick: () => {
      asGuideState.revealed.clear();
      paintAsRecallControls();
      renderCheatList();
    }
  }, 'Skrýt vše');

  function paintAsRecallControls() {
    recallBtn.className = 'btn' + (asGuideState.recall ? ' btn-primary' : '');
    recallBtn.setAttribute('aria-pressed', asGuideState.recall ? 'true' : 'false');
    recallBtn.textContent = asGuideState.recall ? 'Zkoušení z hlavy: Zapnuto' : 'Zkoušení z hlavy';
    hideAllBtn.hidden = !asGuideState.recall || asGuideState.revealed.size === 0 || asGuideState.tab !== 'zkratky';
  }

  main.appendChild(h('section', { class: 'page-head' },
    h('div', { class: 'page-head-copy' },
      h('p', { class: 'eyebrow', text: 'Tahák klávesových zkratek, cest v menu a ' + guides.length + ' map prostředí · Aplikační software' }),
      h('h1', { text: 'Průvodce a zkratky AS' })
    ),
    h('div', { class: 'page-head-actions' }, recallBtn, hideAllBtn)
  ));

  if (!guides.length) {
    main.appendChild(h('section', { class: 'panel empty', id: 'as-guides-empty' },
      h('h2', { text: 'Průvodci AS nejsou načtení' }),
      h('p', { text: 'Zkontroluj soubory content/as_guides_a.js a content/as_guides_b.js a přestav aplikaci.' }),
      h('a', { class: 'btn btn-primary', href: '#/', text: 'Zpět na přehled' })
    ));
    return;
  }

  const tabZkratkyBtn = h('button', {
    class: 'as-guide-tab' + (asGuideState.tab === 'zkratky' ? ' active' : ''),
    id: 'as-tab-zkratky',
    type: 'button',
    role: 'tab',
    'aria-selected': asGuideState.tab === 'zkratky' ? 'true' : 'false',
    'aria-controls': 'as-pane-zkratky',
    onclick: () => setAsTab('zkratky')
  }, 'Tahák zkratek a cest (' + allEntries.length + ')');

  const tabMapyBtn = h('button', {
    class: 'as-guide-tab' + (asGuideState.tab === 'mapy' ? ' active' : ''),
    id: 'as-tab-mapy',
    type: 'button',
    role: 'tab',
    'aria-selected': asGuideState.tab === 'mapy' ? 'true' : 'false',
    'aria-controls': 'as-pane-mapy',
    onclick: () => setAsTab('mapy')
  }, 'Vizuální mapy prostředí (' + guides.length + ')');

  const paneZkratky = h('div', {
    class: 'as-guide-pane',
    id: 'as-pane-zkratky',
    role: 'tabpanel',
    'aria-labelledby': 'as-tab-zkratky',
    hidden: asGuideState.tab !== 'zkratky'
  });

  const paneMapy = h('div', {
    class: 'as-guide-pane',
    id: 'as-pane-mapy',
    role: 'tabpanel',
    'aria-labelledby': 'as-tab-mapy',
    hidden: asGuideState.tab !== 'mapy'
  });

  function setAsTab(nextTab) {
    asGuideState.tab = nextTab === 'mapy' ? 'mapy' : 'zkratky';
    tabZkratkyBtn.classList.toggle('active', asGuideState.tab === 'zkratky');
    tabZkratkyBtn.setAttribute('aria-selected', asGuideState.tab === 'zkratky' ? 'true' : 'false');
    tabMapyBtn.classList.toggle('active', asGuideState.tab === 'mapy');
    tabMapyBtn.setAttribute('aria-selected', asGuideState.tab === 'mapy' ? 'true' : 'false');
    paneZkratky.hidden = asGuideState.tab !== 'zkratky';
    paneMapy.hidden = asGuideState.tab !== 'mapy';
    paintAsRecallControls();
  }

  recallBtn.addEventListener('click', () => {
    asGuideState.recall = !asGuideState.recall;
    if (!asGuideState.recall) asGuideState.revealed.clear();
    else if (asGuideState.tab !== 'zkratky') setAsTab('zkratky');
    paintAsRecallControls();
    renderCheatList();
  });

  /* ---- Tab 1: Tahák zkratek a cest ---- */
  const progGroups = ['Word', 'Excel', 'Access', 'PowerPoint', 'Windows & Média'];
  const shortcutCount = allEntries.filter((e) => !!e.shortcut).length;

  const searchIn = h('input', {
    class: 'input search-input',
    id: 'as-guide-search',
    type: 'search',
    value: asGuideState.q,
    placeholder: 'Hledat program, klávesovou zkratku, cestu v menu nebo funkci…',
    'aria-label': 'Hledat v průvodci AS',
    oninput: (ev) => { asGuideState.q = ev.target.value; renderCheatList(); }
  });
  const countEl = h('p', { class: 'filter-count', id: 'as-guide-count' });

  const progChipsWrap = h('div', { class: 'chip-row', id: 'as-prog-filters', role: 'group', 'aria-label': 'Filtr podle programu' },
    [
      h('button', {
        class: 'chip' + (asGuideState.prog === 'all' ? ' active' : ''),
        id: 'as-prog-all',
        type: 'button',
        'data-prog': 'all',
        'aria-pressed': asGuideState.prog === 'all' ? 'true' : 'false',
        onclick: () => { asGuideState.prog = 'all'; updateAsFilters(); renderCheatList(); }
      }, 'Vše (' + allEntries.length + ')')
    ].concat(progGroups.map((pg) => {
      const cnt = allEntries.filter((e) => e.progGroup === pg).length;
      return h('button', {
        class: 'chip' + (asGuideState.prog === pg ? ' active' : ''),
        id: 'as-prog-' + asciiSlug(pg),
        type: 'button',
        'data-prog': pg,
        'aria-pressed': asGuideState.prog === pg ? 'true' : 'false',
        onclick: () => { asGuideState.prog = pg; updateAsFilters(); renderCheatList(); }
      }, pg + ' (' + cnt + ')');
    })).concat([
      h('button', {
        class: 'chip' + (asGuideState.onlyShortcuts ? ' active' : ''),
        id: 'as-filter-shortcuts',
        type: 'button',
        'aria-pressed': asGuideState.onlyShortcuts ? 'true' : 'false',
        onclick: () => { asGuideState.onlyShortcuts = !asGuideState.onlyShortcuts; updateAsFilters(); renderCheatList(); }
      }, 'Jen klávesové zkratky (' + shortcutCount + ')')
    ])
  );

  function updateAsFilters() {
    progChipsWrap.querySelectorAll('[data-prog]').forEach((b) => {
      const on = b.dataset.prog === asGuideState.prog;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const scBtn = $('#as-filter-shortcuts', progChipsWrap);
    if (scBtn) {
      scBtn.classList.toggle('active', asGuideState.onlyShortcuts);
      scBtn.setAttribute('aria-pressed', asGuideState.onlyShortcuts ? 'true' : 'false');
    }
  }

  const cheatList = h('div', { class: 'kbd-cheat-list cmd-grid', id: 'as-cheat-list' });
  paneZkratky.appendChild(h('section', { class: 'filters guide-toolbar', 'aria-label': 'Filtrování zkratek a cest AS' },
    h('div', { class: 'filter-top' }, searchIn, countEl),
    progChipsWrap
  ));
  paneZkratky.appendChild(cheatList);

  function renderCheatList() {
    clear(cheatList);
    const qLower = asGuideState.q.trim().toLowerCase();
    const filtered = allEntries.filter((entry) => {
      if (asGuideState.prog !== 'all' && entry.progGroup !== asGuideState.prog) return false;
      if (asGuideState.onlyShortcuts && !entry.shortcut) return false;
      if (qLower) {
        const hay = [entry.program, entry.progGroup, entry.path, entry.desc, entry.shortcut, entry.qTitle, 'otazka ' + entry.qid]
          .join(' ').toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    countEl.textContent = 'Zobrazeno ' + filtered.length + ' z ' + allEntries.length;

    if (!filtered.length) {
      cheatList.appendChild(h('section', { class: 'panel empty cmd-empty', id: 'as-cheat-empty' },
        h('h2', { text: 'Žádná položka neodpovídá filtru' }),
        h('button', {
          class: 'btn',
          id: 'btn-as-filter-reset',
          type: 'button',
          onclick: () => {
            asGuideState.prog = 'all';
            asGuideState.onlyShortcuts = false;
            asGuideState.q = '';
            searchIn.value = '';
            updateAsFilters();
            renderCheatList();
          }
        }, 'Zrušit filtry')
      ));
      return;
    }

    filtered.forEach((entry) => {
      const isRev = !asGuideState.recall || asGuideState.revealed.has(entry.key);
      const copyBtn = h('button', {
        class: 'btn btn-quiet btn-xs cmd-copy-btn',
        type: 'button',
        hidden: !isRev,
        onclick: (ev) => copyTextToClipboard(entry.shortcut ? entry.shortcut + ' (' + entry.path + ')' : entry.path, ev.currentTarget)
      }, 'Kopírovat');

      const pathContent = [
        entry.shortcut ? h('kbd', { class: 'ui-kbd cmd-kbd', text: entry.shortcut }) : null,
        h('code', { class: 'cmd-code', text: entry.path })
      ];

      const answerBox = asGuideState.recall
        ? h('button', {
            class: 'recall-cover' + (isRev ? ' is-revealed' : ''),
            type: 'button',
            'aria-expanded': isRev ? 'true' : 'false',
            'aria-label': isRev ? 'Skrýt cestu a zkratku' : 'Odhalit cestu a zkratku z hlavy',
            onclick: () => {
              if (asGuideState.revealed.has(entry.key)) asGuideState.revealed.delete(entry.key);
              else asGuideState.revealed.add(entry.key);
              paintAsRecallControls();
              renderCheatList();
            }
          },
            h('span', { class: 'recall-content cmd-code-row' }, pathContent),
            h('span', { class: 'recall-hint', text: 'Klikni pro odhalení cesty a zkratky' })
          )
        : h('div', { class: 'cmd-code-row' }, pathContent);

      cheatList.appendChild(h('article', { class: 'panel cmd-card', id: 'as-cheat-' + entry.key },
        h('div', { class: 'cmd-card-head' },
          h('div', { class: 'cmd-card-meta' },
            h('span', { class: 'tag tag-group', text: entry.program }),
            h('a', {
              class: 'tag tag-num',
              href: '#/otazka/' + entry.qid,
              title: entry.qTitle,
              text: 'Ot. ' + pad2(entry.qid)
            })
          ),
          copyBtn
        ),
        answerBox,
        h('p', { class: 'cmd-desc', text: entry.desc }),
        entry.qTitle ? h('p', { class: 'muted-hint cmd-note', text: entry.qTitle }) : null
      ));
    });
  }

  /* ---- Tab 2: 23 vizuálních map prostředí ---- */
  const mapSelect = h('select', {
    class: 'input',
    id: 'as-guide-select',
    'aria-label': 'Vybrat okruh pro vizuální mapu prostředí'
  }, guides.map((g) => {
    const qObj = baseQ(g.qid, 'as');
    return h('option', {
      value: String(g.qid),
      selected: g.qid === asGuideState.selectedQid,
      text: pad2(g.qid) + '. ' + (g.program || 'AS') + (qObj ? ' – ' + qObj.nazev : '')
    });
  }));

  const mapPrevBtn = h('button', {
    class: 'btn btn-sm',
    id: 'as-map-prev',
    type: 'button',
    onclick: () => {
      const idx = guides.findIndex((g) => g.qid === asGuideState.selectedQid);
      if (idx > 0) {
        asGuideState.selectedQid = guides[idx - 1].qid;
        renderMapStage();
      }
    }
  }, uiSvg('arrow-left'), ' Předchozí');

  const mapNextBtn = h('button', {
    class: 'btn btn-sm',
    id: 'as-map-next',
    type: 'button',
    onclick: () => {
      const idx = guides.findIndex((g) => g.qid === asGuideState.selectedQid);
      if (idx >= 0 && idx < guides.length - 1) {
        asGuideState.selectedQid = guides[idx + 1].qid;
        renderMapStage();
      }
    }
  }, 'Další ', uiSvg('arrow-right'));

  const mapTopicLink = h('a', {
    class: 'btn btn-quiet btn-sm',
    id: 'as-map-topic-link',
    href: '#/otazka/' + asGuideState.selectedQid
  }, 'Otevřít osnovu ', uiSvg('arrow-right'));

  const mapMount = h('div', { class: 'as-guide-map-mount', id: 'as-guide-map-mount' });

  mapSelect.addEventListener('change', () => {
    const qid = parseInt(mapSelect.value, 10);
    if (guides.some((g) => g.qid === qid)) {
      asGuideState.selectedQid = qid;
      renderMapStage();
    }
  });

  function renderMapStage() {
    clear(mapMount);
    const idx = guides.findIndex((g) => g.qid === asGuideState.selectedQid);
    const curGuide = idx >= 0 ? guides[idx] : guides[0];
    if (!curGuide) return;
    asGuideState.selectedQid = curGuide.qid;
    mapSelect.value = String(curGuide.qid);
    mapPrevBtn.disabled = idx <= 0;
    mapNextBtn.disabled = idx < 0 || idx >= guides.length - 1;
    mapTopicLink.href = '#/otazka/' + curGuide.qid;
    mapMount.appendChild(renderUiGuide(curGuide));
  }

  paneMapy.appendChild(h('section', { class: 'panel as-guide-picker', id: 'as-map-picker' },
    h('label', { class: 'sr-only', for: 'as-guide-select', text: 'Vybrat vizuální mapu (1–23)' }),
    mapSelect,
    mapPrevBtn,
    mapNextBtn,
    mapTopicLink
  ));
  paneMapy.appendChild(mapMount);

  main.appendChild(h('div', {
    class: 'as-guide-tabs',
    role: 'tablist',
    'aria-label': 'Režimy průvodce AS'
  }, tabZkratkyBtn, tabMapyBtn));
  main.appendChild(paneZkratky);
  main.appendChild(paneMapy);

  renderCheatList();
  renderMapStage();
}

/* ======================================================================
   Veřejné rozhraní pro moduly (src/cetba.js) & Start
   ====================================================================== */
const getStore = () => store;
const getSubjStore = (k) => subjStore(k);
const navigate = (hash) => { location.hash = hash; };

const appBridgeApi = {
  getStore,
  getSubjStore,
  saveSoon,
  saveNow,
  h,
  clear,
  append,
  toast,
  confirmDialog,
  download,
  autosize,
  fitAll,
  pad2,
  esc,
  renderRich,
  setTitle,
  activeSubjectKey,
  SUBJECTS,
  baseQ,
  eff,
  route,
  navigate,
  onLeave,
  paintBottomNavBadges,
  uiSvg
};

try {
  Object.defineProperty(appBridgeApi, 'store', {
    get: () => store,
    configurable: true,
    enumerable: true
  });
} catch (e) { /* ignore */ }

window.MaturitaApp = appBridgeApi;

try {
  Object.defineProperty(window, 'store', {
    get: () => store,
    configurable: true
  });
} catch (e) {
  window.store = store;
}

Object.keys(appBridgeApi).forEach((k) => {
  if (k === 'store') return;
  window[k] = appBridgeApi[k];
});

route();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    bindBottomNavBounce();
    paintSubjectUI();
    const r = parseRoute();
    const isRozbor = r.name === 'kviz' && typeof r.arg === 'string' && r.arg.indexOf('rozbor-') === 0;
    if (r.name === 'cetba' || r.name === 'trener' || isRozbor || activeSubjectKey() === 'cj') {
      route();
    }
  });
} else {
  const initRoute = parseRoute();
  const isInitRozbor = initRoute.name === 'kviz' && typeof initRoute.arg === 'string' && initRoute.arg.indexOf('rozbor-') === 0;
  if (
    (initRoute.name === 'cetba' && typeof window.viewCetba !== 'function') ||
    (initRoute.name === 'trener' && typeof window.viewTrener !== 'function') ||
    (isInitRozbor && typeof window.cjBuildRozborQuizDeck !== 'function') ||
    (activeSubjectKey() === 'cj' && (typeof window.cjValidateSeznam !== 'function' || typeof window.cjBuildRozborQuizDeck !== 'function'))
  ) {
    Promise.resolve().then(() => {
      const r = parseRoute();
      const isRozbor = r.name === 'kviz' && typeof r.arg === 'string' && r.arg.indexOf('rozbor-') === 0;
      if (
        (r.name === 'cetba' && typeof window.viewCetba === 'function') ||
        (r.name === 'trener' && typeof window.viewTrener === 'function') ||
        (isRozbor && typeof window.cjBuildRozborQuizDeck === 'function') ||
        (activeSubjectKey() === 'cj' && typeof window.cjValidateSeznam === 'function')
      ) {
        route();
      }
    });
  }
}
})();

