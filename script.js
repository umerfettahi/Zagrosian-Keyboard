(() => {
'use strict';
const $ = id => document.getElementById(id);
const words = s => s.split(' ');

/* ---------- Layouts ---------- */
const LANGS = {
  arami: {
    code: 'ku', dir: 'rtl', space: 'بۆشایی', placeholder: 'لێرە بنووسە…',
    // Combined Kurdish (Sorani) and Luri Arabic-derived character inventory.
    rows: ['ق و ە ر ڕ ت ی ێ ئ ۆ پ', 'ا س ش د ف گ ھ ژ ک ل ڵ', 'ز خ ج چ ڤ ب ن م ح ع غ', 'ڴ ۊ ه'].map(words),
    own: words('پ چ ڕ ژ ڤ گ ڵ ە ۆ ێ ڴ ۊ'),
    alts: {
      'ا':['آ','أ','إ','a','â','ā'], 'ب':['b'], 'پ':['p'], 'ت':['t'], 'ج':['c','j'], 'چ':['ç','tʃ'],
      'ح':['ħ','ḥ','h'], 'خ':['x','χ'], 'د':['d'], 'ر':['r','ř','ɾ'], 'ڕ':['ř','ɾ'], 'ز':['z'],
      'ژ':['j','ž','ʒ'], 'س':['s'], 'ش':['ş','ʃ'], 'ع':['ʔ','ʕ','ء'], 'غ':['ɣ','γ'], 'ف':['f'],
      'ڤ':['v','w','ʋ'], 'ق':['q'], 'ک':['k'], 'ك':['ک'], 'گ':['g'], 'ڴ':['ğ'], 'ل':['l'],
      'ڵ':['ł','ɫ','ɬ'], 'م':['m'], 'ن':['n'], 'و':['w','u','û'], 'ۊ':['ʊ','u'], 'ه':['h'],
      'ھ':['ه'], 'ی':['y','i','î','j'], 'ي':['ی'], 'ە':['e'], 'ێ':['ê'], 'ۆ':['o','ô'], 'ئ':['ء']
    },
    keys: {
      KeyQ:['ق'], KeyW:['و'], KeyE:['ە','ێ'], KeyR:['ر','ڕ'], KeyT:['ت'], KeyY:['ی'], KeyU:['ئ'], KeyI:['ح','ع'], KeyO:['ۆ'], KeyP:['پ'],
      KeyA:['ا'], KeyS:['س','ش'], KeyD:['د'], KeyF:['ف','ڤ'], KeyG:['گ','غ'], KeyH:['ھ','ه'], KeyJ:['ژ','ج'], KeyK:['ک'], KeyL:['ل','ڵ'],
      KeyZ:['ز'], KeyX:['خ'], KeyC:['چ','ج'], KeyV:['ڤ'], KeyB:['ب'], KeyN:['ن'], KeyM:['م'],
      BracketLeft:['ڴ'], BracketRight:['ۊ'], Semicolon:['؛',':'], Quote:['ء','ع'], Comma:['،','<'], Slash:['/','؟']
    },
    symbols: ['١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ٠', '. ، ؟ ! : ؛ \' " - ـ', '( ) « » @ # % / + = *', 'َ ِ ُ ّ ْ ً ٌ ٍ'].map(words)
  },
  latin: {
    code: 'ku-Latn', dir: 'ltr', space: 'Space', placeholder: 'Start writing here…',
    // Combined Kurmanji and Luritin Latin inventory.
    rows: ['q w e r t y u i o p', 'a s d f g h j k l', 'z x c v b n m', 'â ç ê ğ î ł ô ř ş û ž'].map(words),
    own: words('ç ê î ş û â ğ ł ô ř ž'),
    alts: {
      a:['â','á','ā'], e:['ê','é','ē','ə'], i:['î','í','Ī'], o:['ô','ó','ö'], u:['û','ú','ü','ʊ'],
      c:['ç'], s:['ş','ʃ'], j:['ʒ','ž'], g:['ğ','ɣ','γ'], l:['ł','ɫ','ɬ'], r:['ř','ɾ'],
      v:['w','ʋ'], z:['ž'], x:['χ'], h:['ħ','ḥ'], q:['q'],
      'â':['ā'], 'ê':['ē'], 'î':['Ī'], 'ô':['ō'], 'û':['ū'], 'ř':['ɾ'], 'ž':['ʒ']
    },
    keys: {
      KeyQ:'q',KeyW:'w',KeyE:'e',KeyR:'r',KeyT:'t',KeyY:'y',KeyU:'u',KeyI:'i',KeyO:'o',KeyP:'p',
      KeyA:'a',KeyS:'s',KeyD:'d',KeyF:'f',KeyG:'g',KeyH:'h',KeyJ:'j',KeyK:'k',KeyL:'l',
      KeyZ:'z',KeyX:'x',KeyC:'c',KeyV:'v',KeyB:'b',KeyN:'n',KeyM:'m',
      BracketLeft:'â',BracketRight:'ê',Semicolon:'ş',Quote:'î',Backslash:'ç',Comma:'ł',Period:'ô',Slash:'û'
    },
    symbols: ['1 2 3 4 5 6 7 8 9 0', '. , ? ! : ; \' " - _', '( ) « » @ # % / + = *'].map(words)
  }
};
const ZWNJ = '\u200c';

/* ---------- State ---------- */
const editor = $('editor'), board = $('board'), pop = $('pop');
const store = {
  get(k){ try { return localStorage.getItem('zagrosian:' + k); } catch { return null; } },
  set(k, v){ try { localStorage.setItem('zagrosian:' + k, v); } catch {} }
};
let lang = LANGS[store.get('lang')] ? store.get('lang') : 'arami';
let shift = 0;          // 0 off, 1 next letter, 2 caps lock
let symbols = false;
const history = [];
const redoHistory = [];
let caretStart = 0, caretEnd = 0;
function syncSelection(){
  // Browsers may reset selectionStart/End to zero after blur; only sample while focused.
  if (document.activeElement !== editor) return;
  caretStart = editor.selectionStart; caretEnd = editor.selectionEnd;
}

/* ---------- Editing ---------- */
const upper = s => s.toLocaleUpperCase('ku');
const cased = s => (lang === 'latin' && shift ? upper(s) : s);

function remember(){
  history.push([editor.value, caretStart, caretEnd]);
  if (history.length > 200) history.shift();
  redoHistory.length = 0;
}
function restoreSnapshot(snapshot){
  editor.value = snapshot[0];
  caretStart = snapshot[1]; caretEnd = snapshot[2];
  try { editor.setSelectionRange(caretStart, caretEnd); } catch {}
  changed();
}
function undo(){
  const previous = history.pop();
  if (!previous) return;
  redoHistory.push([editor.value, caretStart, caretEnd]);
  restoreSnapshot(previous);
}
function redo(){
  const next = redoHistory.pop();
  if (!next) return;
  history.push([editor.value, caretStart, caretEnd]);
  restoreSnapshot(next);
}
function previousGraphemeStart(value, position){
  if (position <= 0) return 0;
  if (typeof Intl.Segmenter === 'function') {
    const segmenter = new Intl.Segmenter(undefined, {granularity:'grapheme'});
    let previous = 0;
    for (const part of segmenter.segment(value)) {
      if (part.index >= position) break;
      previous = part.index;
    }
    return previous;
  }
  let start = position - 1;
  const code = value.codePointAt(start);
  if (code >= 0xDC00 && code <= 0xDFFF && start > 0) start--;
  while (start > 0) {
    const cp = value.codePointAt(start);
    const ch = String.fromCodePoint(cp);
    if (!/\p{M}/u.test(ch) && cp !== 0xFE0F && cp !== 0xFE0E) break;
    start--;
    if (start > 0 && value.charCodeAt(start) >= 0xDC00 && value.charCodeAt(start) <= 0xDFFF) start--;
  }
  return start;
}
function changed(){
  store.set('text', editor.value);
  const t = editor.value.trim();
  const chars = typeof Intl.Segmenter === 'function'
    ? [...new Intl.Segmenter(undefined, {granularity:'grapheme'}).segment(editor.value)].length
    : [...editor.value].length;
  const count = t ? t.split(/\s+/).length : 0;
  const translations = window.ZAGROS_TRANSLATIONS?.translations || {}; const units = [translations['keyboard.characters'] || 'characters', translations['keyboard.words'] || 'words'];
  $('count').textContent = `${chars} ${units[0]} · ${count} ${units[1]}`;
}
function insert(text){
  remember();
  const start = caretStart;
  editor.setRangeText(text, caretStart, caretEnd, 'end');
  caretStart = caretEnd = start + text.length;
  changed(); click();
  if (shift === 1) { shift = 0; render(); }
}
function backspace(){
  let start = caretStart; const end = caretEnd;
  if (start === end) {
    if (!start) return;
    start = previousGraphemeStart(editor.value, start);
  }
  remember();
  editor.setRangeText('', start, end, 'end');
  caretStart = caretEnd = start;
  changed(); click();
}

/* ---------- Sound ---------- */
let audio;
function click(){
  if (!$('sound').checked) return;
  try {
    audio ||= new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.frequency.value = 520; g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + .04);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .05);
  } catch {}
}

/* ---------- Rendering ---------- */
function makeKey(label, action, cls = '', aria){
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'key ' + cls; b.textContent = label;
  if (aria) b.setAttribute('aria-label', aria);
  b.action = action;
  return b;
}
function hintFor(ch){
  for (const [code, v] of Object.entries(LANGS[lang].keys)) {
    const forms = Array.isArray(v) ? v : [v];
    const i = forms.indexOf(ch);
    if (i > -1) {
      const n = code.startsWith('Key') ? code.slice(3) : ({BracketLeft:'[',BracketRight:']',Semicolon:';',Quote:"'",Comma:',',Slash:'/',Backslash:'\\'})[code];
      return (i ? '⇧' : '') + n;
    }
  }
}
function render(){
  const L = LANGS[lang];
  hidePop();
  board.replaceChildren();
  const rows = symbols ? L.symbols : L.rows;
  rows.forEach((chars, r) => {
    const row = document.createElement('div'); row.className = 'row';
    row.dir = 'ltr';   /* physical keyboard order, as on a desktop */
    chars.forEach(ch => {
      const shown = symbols ? ch : cased(ch);
      const mark = /\p{M}/u.test(ch);
      const k = makeKey(mark ? '◌' + ch : shown, () => insert(symbols ? ch : cased(ch)), !symbols && L.own.includes(ch) ? 'own' : '');
      k.alts = symbols ? [] : (L.alts[ch] || []).map(cased);
      k.base = shown;
      const h = !symbols && hintFor(ch);
      if (h) { const s = document.createElement('small'); s.textContent = h; k.append(s); }
      row.append(k);
    });
    const actionRow = symbols ? rows.length - 1 : (L.dir === 'ltr' ? 2 : rows.length - 1);
    if (r === actionRow) {
      const del = makeKey('⌫', backspace, 'fn', 'Backspace'); del.repeat = true;
      if (L.dir === 'ltr' && !symbols) row.prepend(makeKey(shift === 2 ? '⇪' : '⇧', () => { shift = (shift + 1) % 3; render(); }, 'fn' + (shift ? ' on' : ''), 'Shift and caps lock'));
      row.append(del);
    }
    board.append(row);
  });
  const last = document.createElement('div'); last.className = 'row';
  last.append(makeKey(symbols ? (L.dir === 'rtl' ? 'ابپ' : 'ABC') : '123', () => { symbols = !symbols; render(); }, 'fn', 'Switch letters and numbers'));
  if (L.dir === 'rtl') last.append(makeKey('نیم‌فاصله', () => insert(ZWNJ), 'fn', 'Zero-width non-joiner'));
  else last.append(makeKey(',', () => insert(','), 'fn'));
  last.append(makeKey(L.space, () => insert(' '), 'fn space', 'Space'));
  last.append(makeKey('.', () => insert('.'), 'fn'));
  last.append(makeKey('↵', () => insert('\n'), 'fn', 'New line'));
  board.append(last);
}
function setLang(id){
  lang = id; shift = 0; symbols = false; store.set('lang', id);
  const L = LANGS[id];
  // Changing textarea direction can move the caret in some browsers. Preserve
  // the logical UTF-16 selection so switching writing systems never relocates it.
  editor.dir = L.dir; editor.lang = L.code; editor.placeholder = L.placeholder;
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-selected', b.dataset.lang === id));
  render();
}

/* ---------- Pointer input: tap, hold for variants, hold to repeat ---------- */
let press = null, popOwner = null;
function hidePop(){ pop.hidden = true; pop.replaceChildren(); popOwner = null; }
function showPop(key){
  popOwner = key;
  [key.base, ...key.alts].forEach(ch => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = ch; b.dataset.ch = ch;
    // Pointer selection is handled by the document-level pointerup handler.
    // Keep click handling for keyboard activation only, avoiding double insertion.
    b.addEventListener('click', e => { if (e.detail === 0) { insert(ch); hidePop(); } });
    pop.append(b);
  });
  pop.hidden = false;
  const r = key.getBoundingClientRect(), w = pop.offsetWidth;
  pop.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2)) + 'px';
  pop.style.top = Math.max(6, r.top - pop.offsetHeight - 6) + 'px';
}
const altAt = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('.pop button');
function endPress(){
  if (!press) return;
  clearTimeout(press.timer); clearInterval(press.every);
  press.key.classList.remove('down'); press = null;
}
board.addEventListener('pointerdown', e => {
  const key = e.target.closest('.key');
  if (!key || e.button) return;
  e.preventDefault(); endPress(); hidePop();
  const p = press = { key, held: false };
  key.classList.add('down');
  if (key.repeat) {
    key.action();
    p.held = true;
    p.timer = setTimeout(() => { p.every = setInterval(key.action, 60); }, 400);
  } else if (key.alts?.length) {
    p.timer = setTimeout(() => { p.held = true; showPop(key); }, 420);
  }
});
document.addEventListener('pointermove', e => {
  if (!popOwner) return;
  const target = altAt(e);
  pop.querySelectorAll('button').forEach(b => b.classList.toggle('hover', b === target));
});
document.addEventListener('pointerup', e => {
  if (!press) return;
  const { key, held } = press;
  endPress();
  if (popOwner) {
    const alt = altAt(e);
    if (alt) { insert(alt.dataset.ch); hidePop(); }
  } else if (!held && document.elementFromPoint(e.clientX, e.clientY)?.closest('.key') === key) {
    key.action();
  }
});
document.addEventListener('pointercancel', () => { endPress(); hidePop(); });
document.addEventListener('pointerdown', e => { if (popOwner && !(e.target instanceof Element && e.target.closest('.pop, .board'))) hidePop(); });
/* Enter or Space on a focused key (pointer clicks have detail > 0 and are handled above) */
board.addEventListener('click', e => { if (e.detail === 0) e.target.closest('.key')?.action(); });
board.addEventListener('contextmenu', e => e.preventDefault());

/* ---------- Physical keyboard ---------- */
editor.addEventListener('keydown', e => {
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.code === 'KeyZ') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && e.code === 'KeyY') { e.preventDefault(); redo(); return; }
  if (mod || e.altKey || e.isComposing) return;
  if (e.key === 'Escape') { hidePop(); return; }
  if (e.shiftKey && e.code === 'Space' && LANGS[lang].dir === 'rtl') { e.preventDefault(); insert(ZWNJ); return; }
  const v = LANGS[lang].keys[e.code];
  if (!v) return;
  let ch;
  if (Array.isArray(v)) ch = e.shiftKey ? v[1] || v[0] : v[0];
  else ch = e.shiftKey !== e.getModifierState('CapsLock') ? upper(v) : v;
  e.preventDefault();
  remember();
  const start = caretStart;
  editor.setRangeText(ch, caretStart, caretEnd, 'end');
  caretStart = caretEnd = start + ch.length;
  changed(); click();
});
editor.addEventListener('beforeinput', () => { syncSelection(); remember(); });
editor.addEventListener('input', () => { syncSelection(); changed(); });
editor.addEventListener('select', syncSelection);
editor.addEventListener('keyup', syncSelection);
editor.addEventListener('click', syncSelection);

/* ---------- Toolbar ---------- */
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('undo').addEventListener('click', undo);
$('redo').addEventListener('click', redo);
$('clear').addEventListener('click', () => { if (!editor.value) return; remember(); editor.value = ''; caretStart = caretEnd = 0; try { editor.setSelectionRange(0, 0); } catch {} changed(); });
$('copy').addEventListener('click', async () => {
  const b = $('copy');
  const originalLabel = window.ZAGROS_TRANSLATIONS?.translations?.['keyboard.copy'] || 'Copy text';
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(editor.value);
    } else {
      const savedStart = caretStart, savedEnd = caretEnd;
      editor.focus(); editor.select();
      const copied = document.execCommand('copy');
      if (!copied) {
        b.textContent = window.ZAGROS_TRANSLATIONS?.translations?.['keyboard.copyFallback'] || 'Press Ctrl+C';
        return; // Keep the text selected so the user can complete the copy manually.
      }
      editor.setSelectionRange(savedStart, savedEnd);
      caretStart = savedStart; caretEnd = savedEnd;
    }
    b.textContent = window.ZAGROS_TRANSLATIONS?.translations?.['keyboard.copied'] || 'Copied';
  } catch {
    b.textContent = window.ZAGROS_TRANSLATIONS?.translations?.['keyboard.copyFallback'] || 'Press Ctrl+C';
    editor.focus(); editor.select();
  }
  setTimeout(() => { b.textContent = originalLabel; }, 1800);
});
/* On touch screens, keep the phone's own keyboard closed unless asked for */
const touch = matchMedia('(pointer: coarse)').matches;
$('native').parentElement.hidden = !touch;
const nativeMode = () => (editor.inputMode = touch && !$('native').checked ? 'none' : 'text');
$('native').addEventListener('change', () => {
  nativeMode(); editor.blur();
  if ($('native').checked) { editor.focus(); editor.setSelectionRange(caretStart, caretEnd); }
});

document.addEventListener('zagros:translations-ready', event => {
  const pack = event.detail || {};
  const t = pack.translations || {};
  const copy = $('copy');
  if (copy) copy.textContent = t['keyboard.copy'] || 'Copy text';
  if ($('redo')) $('redo').textContent = t['keyboard.redo'] || 'Redo';
  const editor = $('editor');
  if (editor) editor.placeholder = t['keyboard.placeholder'] || 'Start writing here…';
  if ($('locale') && pack.code) $('locale').value = pack.code;
  changed();
});
// The shared site.js loader owns the language selector and loads locale JSON files.

// Theme persistence and toggling are handled once by the shared site.js.
editor.value = store.get('text') || '';
caretStart = caretEnd = editor.value.length;
nativeMode(); setLang(lang); changed();
})();
