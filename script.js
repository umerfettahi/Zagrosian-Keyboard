(() => {
'use strict';
const $ = id => document.getElementById(id);
const words = s => s.split(' ');

/* ---------- Layouts ---------- */
const LANGS = {
  arami: {
    code: 'ku', dir: 'rtl', placeholder: 'لێرە بنووسە…',
    // QWERTY physical positions. Long-press exposes dialectal, IPA and Latin counterparts.
    rows: ['ق و ە ر ت ی ێ ح ۆ پ', 'ا س د ف گ ه ژ ک ل', 'ز خ چ ڤ ب ن م'].map(words),
    own: words('پ چ ڕ ژ ڤ گ ڵ ە ۆ ێ ڴ ۊ'),
    alts: {
      'ا':['a','â','ā','آ','أ','إ'], 'ب':['b'], 'پ':['p','pʰ'],
      'ت':['t','tʰ','ṭ'], 'ج':['j','dʒ','ǰ'], 'چ':['ç','c','tʃ','tʃʰ'],
      'ح':['ḥ','ħ','h'], 'خ':['x','χ'], 'د':['d','dʰ','ḍ'],
      'ر':['r','ɾ','ř'], 'ڕ':['ř','ṛ','r̄','ɾ'], 'ز':['z','ẓ'],
      'ژ':['j','ž','ʒ'], 'س':['s','ṣ','sˤ'], 'ش':['ş','š','ʃ'],
      'ع':['ʕ','ʔ','ء'], 'غ':['ğ','ɣ','γ','ʁ'], 'ف':['f'],
      'ڤ':['v','w','ʋ'], 'ق':['q'], 'ک':['k','kh','kʰ'],
      'گ':['g','ŋ'], 'ڴ':['ğ','ɣ'], 'ل':['l'], 'ڵ':['ł','ɫ','ɬ','l̥'],
      'م':['m'], 'ن':['n','ŋ'], 'و':['w','u','û'], 'ۊ':['ʊ','ü','u'],
      'ه':['h'], 'ی':['y','i','î','j'], 'ە':['e','æ','ə'],
      'ێ':['ê','ē','eː'], 'ۆ':['o','ô','ö','ō'], 'ئ':['ʔ','ء'],
      'ھ':['h'], 'ث':['s','θ'], 'ذ':['z','ð'], 'ص':['ṣ','sˤ'],
      'ض':['ḍ','dˤ'], 'ط':['ṭ','tˤ'], 'ظ':['ẓ','zˤ'], 'ء':['ʔ'],
      'ڷ':['ʎ'], 'ڭ':['ŋ'], 'ؤ':['w','ʊ']
    },
    keys: {
      KeyQ:['ق','پ'], KeyW:['و','ؤ'], KeyE:['ە','ێ'], KeyR:['ر','ڕ'], KeyT:['ت','ط'],
      KeyY:['ی','ئ'], KeyU:['ۊ','و'], KeyI:['ح','ع'], KeyO:['ۆ','ؤ'], KeyP:['پ','ڤ'],
      KeyA:['ا','ئ'], KeyS:['س','ش'], KeyD:['د','ض'], KeyF:['ف','ڤ'], KeyG:['گ','غ'],
      KeyH:['ه','ھ'], KeyJ:['ژ','ج'], KeyK:['ک','ق'], KeyL:['ل','ڵ'],
      KeyZ:['ز','ظ'], KeyX:['خ','ح'], KeyC:['چ','ج'], KeyV:['ڤ','و'], KeyB:['ب','پ'],
      KeyN:['ن','ڭ'], KeyM:['م','ڷ'],
      BracketLeft:['ڴ'], BracketRight:['ۊ'], Semicolon:['؛',':'],
      Quote:['ء','ع'], Comma:['،','<'], Period:['.','>'], Slash:['/','؟']
    },
    symbols: ['١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ٠', 'ء آ أ إ ث ذ ص ض ط ظ', 'pʰ tʰ kʰ tʃʰ ṭ ḍ ṣ ẓ ḥ ħ', 'ʕ ʔ ŋ ʎ ɫ ɬ l̥ ɾ r ř', 'ɣ ʁ ɢ ʟ ɪ ʊ ə æ ɑ ɨ', 'ʉ ø ü ö ǰ ẘ w̥ θ ð', 'ɛ ɥ ʷ ʰ qʰ kʷ gʷ ʋ', 'ؽ ۋ ۉ ۏ ؤ ٱ ݩ ڳ ڒ ڌ', 'لٛ اٛ کٛ اْ'].map(words)
  },
  latin: {
    code: 'ku-Latn', dir: 'ltr', placeholder: 'Start writing here…',
    rows: ['q w e r t y u i o p', 'a s d f g h j k l', 'z x c v b n m'].map(words),
    own: words('ç ê î ş û â ğ ł ô ř ž'),
    alts: {
      a:['â','á','ā','ا','ە'], b:['ب'], p:['پ','pʰ'], t:['ت','tʰ','ṭ'],
      j:['ژ','ج','ǰ','ʒ'], c:['چ','ج','ی','ç','tʃ','tʃʰ'], d:['د','ḍ'],
      r:['ر','ڕ','ř','ɾ'], ř:['ڕ','r','ɾ'], z:['ز','ẓ'],
      ž:['ژ','ʒ'], s:['س','ṣ','sˤ'], ş:['ش','š','ʃ'], x:['خ','χ'],
      ğ:['ڴ','غ','ɣ','γ'], g:['گ'], f:['ف'], v:['ڤ','و','ʋ'],
      q:['ق'], k:['ک'], l:['ل'], ł:['ڵ','ɫ','ɬ','l̥'],
      m:['م'], n:['ن','ڭ','ŋ'], w:['و'], u:['و','ۊ','ʊ'],
      û:['ۊ','و'], i:['ی'], î:['ی','ێ'], e:['ە'],
      ê:['ێ','ە'], o:['ۆ'], ô:['ۆ'], h:['ه','ح','ħ','ḥ'],
      'ʕ':['ع'], 'ʔ':['ئ','ء'], 'ŋ':['ڭ','نگ'], 'ʎ':['ڷ'],
      'ɫ':['ڵ'], 'ɬ':['ڵ'], 'ɾ':['ر'], 'æ':['ە'], 'ə':['ە'],
      'ɑ':['ا'], 'ɨ':['ی'], 'ü':['ۊ'], 'ö':['ۆ']
    },
    keys: {
      KeyQ:'q',KeyW:'w',KeyE:'e',KeyR:'r',KeyT:'t',KeyY:'y',KeyU:'u',KeyI:'i',KeyO:'o',KeyP:'p',
      KeyA:'a',KeyS:'s',KeyD:'d',KeyF:'f',KeyG:'g',KeyH:'h',KeyJ:'j',KeyK:'k',KeyL:'l',
      KeyZ:'z',KeyX:'x',KeyC:'c',KeyV:'v',KeyB:'b',KeyN:'n',KeyM:'m',
      BracketLeft:'â',BracketRight:'ê',Semicolon:'ş',Quote:'î',Backslash:'ç',
      Comma:'ł',Period:'ô',Slash:'û'
    },
    symbols: ['1 2 3 4 5 6 7 8 9 0', 'ç ê î ş û â ğ ł ô ř', 'pʰ tʰ kʰ tʃʰ ṭ ḍ ṣ ẓ ḥ ħ', 'ʕ ʔ ŋ ʎ ɫ ɬ l̥ ɾ r ř', 'ɣ ʁ ɢ ʟ ɪ ʊ ə æ ɑ ɨ', 'ʉ ø ü ö ǰ ẘ w̥ θ ð', 'ɛ ɥ ʷ ʰ qʰ kʷ gʷ ʋ'].map(words)
  }
};
const ZWNJ = '\u200c';
const TO_LATIN = {'ق':'q','و':'w','ە':'e','ر':'r','ت':'t','ی':'y','ێ':'ê','ح':'ḥ','ۆ':'o','پ':'p','ا':'a','س':'s','د':'d','ف':'f','گ':'g','ه':'h','ھ':'h','ژ':'j','ک':'k','ل':'l','ز':'z','خ':'x','چ':'ç','ڤ':'v','ب':'b','ن':'n','م':'m','ڕ':'ř','ڵ':'ł','ڴ':'ğ','ۊ':'û','ئ':'ʔ','ع':'ʕ','غ':'ɣ'};
const TO_ARABIC = {'q':'ق','w':'و','e':'ە','r':'ر','t':'ت','y':'ی','u':'و','i':'ی','o':'ۆ','p':'پ','a':'ا','s':'س','d':'د','f':'ف','g':'گ','h':'ه','j':'ژ','k':'ک','l':'ل','z':'ز','x':'خ','c':'چ','v':'ڤ','b':'ب','n':'ن','m':'م','â':'ا','ā':'ا','ê':'ێ','ē':'ێ','î':'ی','ô':'ۆ','ō':'ۆ','û':'ۊ','ç':'چ','ş':'ش','š':'ش','ğ':'ڴ','ł':'ڵ','ř':'ڕ','ž':'ژ','ʒ':'ژ','ɣ':'غ','ḥ':'ح','ħ':'ح','ʕ':'ع','ʔ':'ئ'};
function toOtherScript(ch) { const map = lang === 'arami' ? TO_LATIN : TO_ARABIC; return [...ch].map(c => map[c] || map[c.toLowerCase()] || c).join(''); }


/* ---------- State ---------- */
const editor = $('editor'), board = $('board'), pop = $('pop');
const store = {
  get(k){ try { return localStorage.getItem('zagrosian:' + k); } catch { return null; } },
  set(k, v){ try { localStorage.setItem('zagrosian:' + k, v); } catch {} }
};
let lang = LANGS[store.get('lang')] ? store.get('lang') : 'arami';
let shift = 0;          // 0 off, 1 next letter, 2 caps lock
let symbols = false;
let cross = store.get('cross') === '1';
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
  $('count').textContent = `◈ ${chars} · ¶ ${count}`;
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
  board.classList.toggle('symbols-mode', symbols);
  const rows = symbols ? L.symbols : L.rows;
  rows.forEach((chars, r) => {
    const row = document.createElement('div'); row.className = 'row';
    row.dir = 'ltr';
    chars.forEach(ch => {
      const raw = symbols ? ch : cased(ch);
      const shown = (!symbols && cross) ? toOtherScript(raw) : raw;
      const mark = /\p{M}/u.test(ch);
      const k = makeKey(mark ? '◌' + ch : shown, () => insert(symbols ? ch : (cross ? toOtherScript(cased(ch)) : cased(ch))), !symbols && L.own.includes(ch) ? 'own' : '');
      const variants = [raw, ...(L.alts[ch] || []).map(cased)];
      k.alts = symbols ? [] : [...new Set(variants.map(v => cross && v !== raw ? toOtherScript(v) : v).filter(v => v !== shown))];
      k.base = shown;
      const h = !symbols && hintFor(ch);
      if (h) { const s = document.createElement('small'); s.textContent = h; k.append(s); }
      row.append(k);
    });
    if (r === 2 && !symbols) {
      if (L.dir === 'ltr') row.prepend(makeKey('⇧', () => { shift = (shift + 1) % 3; render(); }, 'fn' + (shift ? ' on' : ''), 'Shift'));
      const del = makeKey('⌫', backspace, 'fn', 'Backspace'); del.repeat = true;
      row.append(del);
    }
    board.append(row);
  });
  const last = document.createElement('div'); last.className = 'row action-row';
  last.append(makeKey('#+=', () => { symbols = !symbols; render(); }, 'fn compact', 'Symbols'));
  if (symbols) { const del = makeKey('⌫', backspace, 'fn compact', 'Backspace'); del.repeat = true; last.append(del); }
  last.append(makeKey('↔', () => insert(ZWNJ), 'fn compact', 'Zero-width non-joiner'));
  last.append(makeKey('␣', () => insert(' '), 'fn space', 'Space'));
  last.append(makeKey('↵', () => insert('\n'), 'fn compact', 'New line'));
  board.append(last);
}
function setLang(id){
  lang = id; shift = 0; symbols = false; store.set('lang', id);
  const L = LANGS[id];
  // Changing textarea direction can move the caret in some browsers. Preserve
  // the logical UTF-16 selection so switching writing systems never relocates it.
  editor.dir = cross ? (L.dir === 'rtl' ? 'ltr' : 'rtl') : L.dir;
  editor.lang = cross ? (id === 'arami' ? 'ku-Latn' : 'ku') : L.code;
  editor.placeholder = L.placeholder;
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
  if (cross) ch = toOtherScript(ch);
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
$('cross-script').addEventListener('click', () => {
  cross = !cross; store.set('cross', cross);
  const activeLayout = LANGS[lang];
  editor.dir = cross ? (activeLayout.dir === 'rtl' ? 'ltr' : 'rtl') : activeLayout.dir;
  editor.lang = cross ? (lang === 'arami' ? 'ku-Latn' : 'ku') : activeLayout.code;
  $('cross-script').classList.toggle('on', cross);
  $('cross-script').setAttribute('aria-pressed', String(cross));
  render();
});
$('cross-script').classList.toggle('on', cross);
$('cross-script').setAttribute('aria-pressed', String(cross));
$('undo').addEventListener('click', undo);
$('redo').addEventListener('click', redo);
$('clear').addEventListener('click', () => { if (!editor.value) return; remember(); editor.value = ''; caretStart = caretEnd = 0; try { editor.setSelectionRange(0, 0); } catch {} changed(); });
$('copy').addEventListener('click', async () => {
  const b = $('copy');
  const originalLabel = '⧉';
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(editor.value);
    } else {
      const savedStart = caretStart, savedEnd = caretEnd;
      editor.focus(); editor.select();
      const copied = document.execCommand('copy');
      if (!copied) {
        b.textContent = '⌁';
        return; // Keep the text selected so the user can complete the copy manually.
      }
      editor.setSelectionRange(savedStart, savedEnd);
      caretStart = savedStart; caretEnd = savedEnd;
    }
    b.textContent = '✓';
  } catch {
    b.textContent = '⌁';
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
  if (copy) copy.textContent = '⧉';
  if ($('redo')) $('redo').textContent = '↷';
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
