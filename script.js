(() => {
'use strict';
const $ = id => document.getElementById(id);
const words = s => s.split(' ');
const TOUCH = matchMedia('(pointer: coarse)').matches;

/* ---------- Layout data ---------- */
// On-screen letter keys sit on the same QWERTY positions as the physical-key map below,
// so the hint under each key is always the physical key that types it.
const LANGS = {
  arabic: {
    code: 'ku', dir: 'rtl', placeholder: 'لێرە بنووسە…', name: 'Arabic',
    top: words('ێ ئ ڕ ڵ ش ج غ ع'),
    rows: ['ق و ە ر ت ی ۊ ح ۆ پ', 'ا س د ف گ ه ژ ک ل', 'ز خ چ ڤ ب ن م'].map(words),
    own: words('پ چ ڕ ژ ڤ گ ڵ ە ۆ ێ ڴ ۊ'),
    comma: '،', period: '.',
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
      'ھ':['h'], 'ء':['ʔ'], 'ڷ':['ʎ'], 'ڭ':['ŋ'], 'ؤ':['w','ʊ'],
      '،':['؛','؟','!',':','…'], '.':['…','!','؟','?']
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
  },
  latin: {
    code: 'ku-Latn', dir: 'ltr', placeholder: 'Li vir binivîse…', name: 'Latin',
    top: words('ç ê î ş û ř ł ğ'),
    rows: ['q w e r t y u i o p', 'a s d f g h j k l', 'z x c v b n m'].map(words),
    own: words('ç ê î ş û â ğ ł ô ř ž'),
    comma: ',', period: '.',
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
      'ŋ':['ڭ','نگ'], 'ʎ':['ڷ'], 'ɫ':['ڵ'], 'ɬ':['ڵ'], 'ɾ':['ر'],
      'æ':['ە'], 'ə':['ە'], 'ɑ':['ا'], 'ɨ':['ی'], 'ü':['ۊ'], 'ö':['ۆ'],
      ',':[';',':','!','?','…'], '.':['…','!','?',':']
    },
    keys: {
      KeyQ:'q',KeyW:'w',KeyE:'e',KeyR:'r',KeyT:'t',KeyY:'y',KeyU:'u',KeyI:'i',KeyO:'o',KeyP:'p',
      KeyA:'a',KeyS:'s',KeyD:'d',KeyF:'f',KeyG:'g',KeyH:'h',KeyJ:'j',KeyK:'k',KeyL:'l',
      KeyZ:'z',KeyX:'x',KeyC:'c',KeyV:'v',KeyB:'b',KeyN:'n',KeyM:'m',
      BracketLeft:'â',BracketRight:'ê',Semicolon:'ş',Quote:'î',Backslash:'ç',
      Comma:'ł',Period:'ô',Slash:'û'
    },
  }
};

// Every extra letter and sound lives behind a related main key (long-press).
// The second layer holds only digits, symbols and punctuation.
const HOMES = {
  arabic: {
    'ئ':'ء ʔ', 'ا':'آ أ إ ٱ ɑ ʔ ا', 'و':'ؤ ۉ ۏ ʷ w̥ ʊ ʉ', 'ۆ':'ø', 'ۊ':'ʉ ʊ', 'ە':'ə æ ɛ', 'ێ':'ɛ',
    'ی':'ؽ ɨ ɪ ɥ', 'ت':'ث ط θ', 'د':'ذ ض ڌ ð', 'س':'ص', 'ز':'ظ', 'ر':'ڒ ɾ', 'ڕ':'ɾ',
    'گ':'ڴ ڳ gʷ', 'ڤ':'ۋ ʋ', 'ن':'ڭ ݩ ŋ', 'ل':'ڷ لٛ ʟ ʎ l̥', 'ڵ':'ɫ ɬ ɾ', 'ک':'کٛ kʰ kʷ',
    'ق':'qʰ ɢ', 'پ':'pʰ', 'چ':'tʃʰ', 'ش':'ʃ', 'ژ':'ʒ', 'ح':'ħ', 'ع':'ʕ', 'خ':'χ', 'غ':'ʁ ɣ', 'ه':'ʰ',
    'ا ':'اٛ اْ'
  },
  latin: {
    a:'ɑ ʔ', e:'ə æ ɛ ʕ', i:'ɨ ɪ', u:'ʊ ʉ ü', o:'ô ø ö', â:'ɑ', ê:'ɛ ə', î:'ɨ ɪ', û:'ʊ ʉ',
    j:'ž ǰ ʒ', z:'ž ẓ ð', c:'ǰ', ç:'tʃʰ', ş:'ʃ', s:'ṣ', t:'ṭ θ tʰ', d:'ḍ ð', h:'ħ ḥ ʰ', x:'χ',
    ğ:'ɣ ʁ', g:'ɣ gʷ', k:'kʰ kʷ', q:'qʰ ɢ', p:'pʰ', n:'ŋ', l:'ʎ ʟ l̥', ł:'ɫ ɬ', r:'ɾ', v:'ʋ',
    y:'ɥ', w:'ẘ ʷ w̥', f:'', b:'', m:''
  }
};
for (const [id, map] of Object.entries(HOMES)) {
  const lg = LANGS[id];
  for (const [base, chars] of Object.entries(map)) {
    const key = base.trim();
    lg.alts[key] = [...new Set([...(lg.alts[key] || []), ...words(chars.trim()).filter(Boolean)])];
  }
  for (const k of Object.keys(lg.alts)) lg.alts[k] = lg.alts[k].filter(v => v !== k);
}
const ZWNJ = '\u200c';
const digitRow = base => Array.from({ length: 10 }, (_, i) => String.fromCharCode(base + (i + 1) % 10));
const ARABIC_DIGITS = digitRow(0x660), PERSIAN_DIGITS = digitRow(0x6F0), LATIN_DIGITS = digitRow(0x30);
const NUMBERS = {
  arabic: [null, words('، ؛ ؟ . ! : ( ) « »'), words('- — … " \' / @ #'), words('& * + = _ $ € ٪')],
  latin: [null, words(', . ? ! : ; ( ) « »'), words('- — … " \' / @ #'), words('& * + = _ $ € %')]
};
const SYMBOL_ALTS = {
  '-':['–','~','‐'], '—':['–','―'], '"':['“','”','„','″'], "'":['‘','’','‚','′'], '/':['\\','÷','|'],
  '@':['©','®','™'], '#':['№','§','¶'], '&':['§','¶'], '*':['×','•','†','‡'], '+':['±'], '=':['≈','≠','≤','≥','<','>'],
  '_':['‾'], '$':['£','¥','¢'], '€':['₤','₺','₽'], '%':['‰','٪'], '٪':['%','‰'], '.':['…','!','؟','?'],
  '(':['[','{'], ')':[']','}'], '«':['‹','<'], '»':['›','>'], '!':['¡'], '?':['¿','؟'], '؟':['?'], '،':['؛',':'], '…':['...']
};
const TO_LATIN = {'ق':'q','و':'w','ە':'e','ر':'r','ت':'t','ی':'y','ێ':'ê','ح':'ḥ','ۆ':'o','پ':'p','ا':'a','س':'s','د':'d','ف':'f','گ':'g','ه':'h','ھ':'h','ژ':'j','ک':'k','ل':'l','ز':'z','خ':'x','چ':'ç','ڤ':'v','ب':'b','ن':'n','م':'m','ڕ':'ř','ڵ':'ł','ڴ':'ğ','ۊ':'û','ئ':'ʔ','ع':'ʕ','غ':'ɣ','ش':'ş','ج':'c'};
const TO_ARABIC = {'q':'ق','w':'و','e':'ە','r':'ر','t':'ت','y':'ی','u':'و','i':'ی','o':'ۆ','p':'پ','a':'ا','s':'س','d':'د','f':'ف','g':'گ','h':'ه','j':'ژ','k':'ک','l':'ل','z':'ز','x':'خ','c':'چ','v':'ڤ','b':'ب','n':'ن','m':'م','â':'ا','ā':'ا','ê':'ێ','ē':'ێ','î':'ی','ô':'ۆ','ō':'ۆ','û':'ۊ','ç':'چ','ş':'ش','š':'ش','ğ':'ڴ','ł':'ڵ','ř':'ڕ','ž':'ژ','ʒ':'ژ','ɣ':'غ','ḥ':'ح','ħ':'ح','ʕ':'ع','ʔ':'ئ'};

/* ---------- Icons, strings, storage ---------- */
const icon = name => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const T = (key, fallback) => {
  const t = window.ZAGROS_TRANSLATIONS && window.ZAGROS_TRANSLATIONS.translations;
  return (t && typeof t[key] === 'string') ? t[key] : fallback;
};
const store = {
  get(k){ try { return localStorage.getItem('zagrosian:' + k); } catch { return null; } },
  set(k, v){ try { localStorage.setItem('zagrosian:' + k, v); } catch {} },
  del(k){ try { localStorage.removeItem('zagrosian:' + k); } catch {} }
};
const DEFAULTS = { preview: true, sound: false, haptic: true, hints: !TOUCH, device: false, cross: false, size: 'm', digits: 'arabic', tip: true };
function loadPrefs(){
  let saved = {};
  try { saved = JSON.parse(store.get('prefs') || '{}') || {}; } catch {}
  if (!('cross' in saved) && store.get('cross') === '1') saved.cross = true; // setting from an earlier version
  return { ...DEFAULTS, ...saved };
}
let prefs = loadPrefs();
const savePrefs = () => store.set('prefs', JSON.stringify(prefs));

/* ---------- State ---------- */
const editor = $('editor'), board = $('board'), pop = $('pop'), bubble = $('bubble');
const savedLang = store.get('lang') === 'arami' ? 'arabic' : store.get('lang'); // id used by earlier versions
let lang = LANGS[savedLang] ? savedLang : 'arabic';
let layer = 'letters';            // letters | numbers
let shift = 0;                    // 0 off, 1 next letter, 2 caps lock
let lastShiftTap = 0;
let caretStart = 0, caretEnd = 0;
let viaPointer = false;
const history = [], redoHistory = [];
let lastEdit = { kind: '', t: 0, pos: -1 };

function syncSelection(){
  if (document.activeElement !== editor) return;
  caretStart = editor.selectionStart; caretEnd = editor.selectionEnd;
}
function setCaret(pos){
  caretStart = caretEnd = pos;
  try { editor.setSelectionRange(pos, pos); } catch {}
}
function toOtherScript(ch){
  const map = lang === 'arabic' ? TO_LATIN : TO_ARABIC;
  return [...ch].map(c => map[c] || map[c.toLowerCase()] || c).join('');
}
const upper = s => s.toLocaleUpperCase('ku');
const cased = s => (lang === 'latin' && shift && layer === 'letters' ? upper(s) : s);
const L = () => LANGS[lang];
const digitSet = () => (prefs.digits === 'latin' ? LATIN_DIGITS : ARABIC_DIGITS);

/* ---------- Editing, with grouped undo ---------- */
function remember(kind, pos){
  const now = performance.now();
  const merge = (kind === 'type' || kind === 'del') && lastEdit.kind === kind && now - lastEdit.t < 1000 && pos === lastEdit.pos && caretStart === caretEnd;
  if (!merge) {
    history.push([editor.value, caretStart, caretEnd]);
    if (history.length > 300) history.shift();
  }
  redoHistory.length = 0;
  lastEdit = { kind, t: now, pos: -1 };
  updateUndoState();
}
function updateUndoState(){
  $('undo').disabled = !history.length;
  $('redo').disabled = !redoHistory.length;
}
function restoreSnapshot(snapshot){
  editor.value = snapshot[0];
  caretStart = snapshot[1]; caretEnd = snapshot[2];
  try { editor.setSelectionRange(caretStart, caretEnd); } catch {}
  lastEdit = { kind: '', t: 0, pos: -1 };
  changed(); updateUndoState();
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
let segmenter = null;
try { segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null; } catch {}
function previousGraphemeStart(value, position){
  if (position <= 0) return 0;
  if (segmenter) {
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
    const ch = String.fromCodePoint(value.codePointAt(start));
    if (!/\p{M}/u.test(ch) && ch !== '\uFE0F' && ch !== '\uFE0E') break;
    start--;
    if (start > 0 && value.charCodeAt(start) >= 0xDC00 && value.charCodeAt(start) <= 0xDFFF) start--;
  }
  return start;
}
function changed(){
  store.set('text', editor.value);
  const chars = segmenter ? [...segmenter.segment(editor.value)].length : [...editor.value].length;
  const t = editor.value.trim();
  const count = t ? t.split(/\s+/).length : 0;
  $('count').textContent = `${chars} ${T('keyboard.characters', 'characters')} · ${count} ${T('keyboard.words', 'words')}`;
}
function focusEditor(){
  if (document.activeElement !== editor) editor.focus({ preventScroll: true });
  try { editor.setSelectionRange(caretStart, caretEnd); } catch {}
}
function revealCaret(){
  // Keep the caret visible in a long text without scrolling the page.
  if (editor.scrollHeight <= editor.clientHeight) return;
  const pos = caretEnd;
  const probe = document.createElement('div');
  const cs = getComputedStyle(editor);
  probe.style.cssText = `position:absolute;visibility:hidden;white-space:pre-wrap;overflow-wrap:break-word;top:0;left:-9999px;width:${editor.clientWidth}px;` +
    `font:${cs.font};line-height:${cs.lineHeight};padding:${cs.padding};direction:${cs.direction};box-sizing:border-box`;
  probe.textContent = editor.value.slice(0, pos);
  const marker = document.createElement('span'); marker.textContent = '\u200b';
  probe.append(marker); document.body.append(probe);
  const y = marker.offsetTop, h = parseFloat(cs.lineHeight) || 24;
  probe.remove();
  if (y < editor.scrollTop) editor.scrollTop = y;
  else if (y + h + 8 > editor.scrollTop + editor.clientHeight) editor.scrollTop = y + h + 8 - editor.clientHeight;
}
function insert(text){
  const start = caretStart;
  remember(/\s/.test(text) ? 'space' : (caretStart !== caretEnd ? 'replace' : 'type'), start);
  editor.setRangeText(text, caretStart, caretEnd, 'end');
  setCaret(start + text.length);
  lastEdit.pos = caretStart;
  changed(); feedback(); revealCaret();
  if (viaPointer) focusEditor();
  if (shift === 1) { shift = 0; render(); }
}
function backspace(){
  let start = caretStart; const end = caretEnd;
  if (start === end) {
    if (!start) return;
    start = previousGraphemeStart(editor.value, start);
  }
  remember('del', caretStart);
  editor.setRangeText('', start, end, 'end');
  setCaret(start);
  lastEdit.pos = start;
  changed(); feedback(); revealCaret();
  if (viaPointer) focusEditor();
}

/* ---------- Feedback: sound, vibration, toast ---------- */
let audio;
function feedback(fn){
  if (prefs.sound) {
    try {
      audio ||= new AudioContext();
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
      o.frequency.value = fn ? 380 : 520; g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + .04);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .05);
    } catch {}
  }
  if (prefs.haptic && lastPointerType !== 'mouse' && navigator.vibrate) { try { navigator.vibrate(6); } catch {} }
}
let toastTimer;
function toast(text, actionLabel, action){
  const box = $('toast'), btn = $('toast-act');
  $('toast-text').textContent = text;
  btn.hidden = !actionLabel;
  btn.textContent = actionLabel || '';
  btn.onclick = () => { box.hidden = true; if (action) action(); };
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.hidden = true; }, actionLabel ? 5000 : 2200);
}

/* ---------- Keys and rendering ---------- */
function makeKey(o){
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'key ' + (o.cls || '');
  if (o.html) b.innerHTML = o.html; else b.textContent = o.label;
  if (o.aria) b.setAttribute('aria-label', o.aria);
  if (o.pressed !== undefined) b.setAttribute('aria-pressed', String(o.pressed));
  b.tabIndex = -1;
  b.action = o.action; b.repeat = !!o.repeat; b.base = o.base ?? o.label ?? ''; b.alts = o.alts || [];
  b.preview = o.preview !== false;
  if (b.alts.length) b.classList.add('has-alts');
  if (o.title) b.title = o.title;
  return b;
}
function hintFor(ch){
  for (const [code, v] of Object.entries(L().keys)) {
    const forms = Array.isArray(v) ? v : [v];
    const i = forms.indexOf(ch);
    if (i > -1) {
      const n = code.startsWith('Key') ? code.slice(3) : ({BracketLeft:'[',BracketRight:']',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Backslash:'\\'})[code];
      return (i ? '⇧' : '') + n;
    }
  }
}
const codepoints = s => [...s].map(c => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')).join(' ');
const out = ch => (prefs.cross && layer === 'letters' ? toOtherScript(ch) : ch);

function letterKey(ch, isTop){
  const lg = L();
  const raw = cased(ch);
  const shown = out(raw);
  const variants = [raw, ...(lg.alts[ch] || []).map(v => (/^[a-zçêîşûâôğłřžüöǰ]$/.test(v) ? cased(v) : v))];
  const alts = [...new Set(variants.map(v => (prefs.cross && v !== raw ? toOtherScript(v) : v)).filter(v => v !== shown))];
  const k = makeKey({ label: shown, cls: (lg.own.includes(ch) || isTop) && !prefs.cross ? 'own' : '', alts, base: shown, action: () => insert(shown) });
  const h = hintFor(ch);
  if (h) { const s = document.createElement('small'); s.textContent = h; k.append(s); }
  return k;
}
function fnKey(name, action, extra = {}){
  const map = {
    backspace: { html: icon('backspace'), aria: T('kb.backspace', 'Backspace'), repeat: true },
    enter: { html: icon('enter'), aria: T('kb.enter', 'New line') }
  };
  return makeKey({ cls: 'fn', preview: false, action, ...map[name], ...extra });
}
function bottomRow(){
  const lg = L(), row = document.createElement('div'); row.className = 'row';
  const layerKey = layer === 'letters'
    ? makeKey({ label: '123', cls: 'fn', preview: false, aria: T('kb.layer.numbers', 'Numbers and punctuation'), action: () => setLayer('numbers') })
    : makeKey({ label: lang === 'arabic' ? 'ئا' : 'ABC', cls: 'fn', preview: false, aria: T('kb.layer.letters', 'Letters'), action: () => setLayer('letters') });
  const comma = makeKey({ label: lg.comma, alts: lg.alts[lg.comma] || [], base: lg.comma, action: () => insert(lg.comma) });
  const period = makeKey({ label: lg.period, alts: lg.alts[lg.period] || [], base: lg.period, action: () => insert(lg.period) });
  const space = makeKey({ label: lg.name, cls: 'sp', preview: false, aria: T('kb.space', 'Space'), action: () => insert(' ') });
  row.append(layerKey, comma, space, period, fnKey('enter', () => insert('\n')));
  return row;
}
function render(){
  const lg = L();
  const focused = document.activeElement?.closest?.('.board') ? [...board.querySelectorAll('.key')].indexOf(document.activeElement) : -1;
  hidePop(); hideBubble();
  board.replaceChildren();
  const rows = [];
  if (layer === 'letters') {
    const top = document.createElement('div'); top.className = 'row';
    lg.top.forEach(ch => top.append(letterKey(ch, true)));
    rows.push(top);
    lg.rows.forEach((chars, r) => {
      const row = document.createElement('div'); row.className = 'row';
      chars.forEach(ch => row.append(letterKey(ch)));
      if (r === 2) {
        if (lg.dir === 'ltr') {
          const label = shift === 2 ? T('kb.caps', 'Caps lock') : T('kb.shift', 'Shift');
          row.prepend(makeKey({ html: icon(shift === 2 ? 'caps' : 'shift'), cls: 'fn' + (shift ? ' on' : ''), preview: false, aria: label, pressed: shift > 0, action: tapShift }));
        } else {
          row.prepend(makeKey({ label: 'ZWNJ', cls: 'fn', preview: false, aria: T('kb.zwnj', 'Zero-width non-joiner'), title: T('kb.zwnj.t', 'Zero-width non-joiner (Shift+Space)'), action: () => insert(ZWNJ) }));
        }
        row.append(fnKey('backspace', backspace));
      }
      rows.push(row);
    });
  } else if (layer === 'numbers') {
    const set = NUMBERS[lang];
    const d = lang === 'arabic' ? digitSet() : LATIN_DIGITS;
    const altDigits = i => lang === 'arabic'
      ? [...new Set([ARABIC_DIGITS[i], PERSIAN_DIGITS[i], LATIN_DIGITS[i]].filter(x => x !== d[i]))] : [];
    [d, ...set.slice(1)].forEach((chars, r) => {
      const row = document.createElement('div'); row.className = 'row';
      chars.forEach((ch, i) => row.append(makeKey({ label: ch, alts: r === 0 ? altDigits(i) : (SYMBOL_ALTS[ch] || []).filter(x => x !== ch), base: ch, action: () => insert(ch) })));
      if (r === 3) row.append(fnKey('backspace', backspace));
      rows.push(row);
    });
  }
  rows.forEach(r => board.append(r));
  board.append(bottomRow());
  board.classList.toggle('hints-on', !!prefs.hints && layer === 'letters');
  // Roving focus: one tab stop, arrows move between keys.
  const items = [...board.querySelectorAll('.key')];
  items.forEach((k, i) => { k.tabIndex = i === (focused > -1 ? focused : 0) ? 0 : -1; });
  if (focused > -1 && items[focused]) items[focused].focus({ preventScroll: true });
}
function tapShift(){
  const now = performance.now();
  if (shift === 2) shift = 0;
  else if (shift === 1 && now - lastShiftTap < 400) shift = 2;
  else shift = shift ? 0 : 1;
  lastShiftTap = now;
  render();
}
function setLayer(name){
  layer = name; shift = 0;
  render();
  announce(name === 'numbers' ? T('kb.layer.numbers', 'Numbers and punctuation') : T('kb.layer.letters', 'Letters'));
}
function announce(msg){
  const live = $('live'); live.textContent = '';
  setTimeout(() => { live.textContent = msg; }, 50);
}
function applyDirection(){
  const lg = L();
  const rtl = prefs.cross ? lg.dir !== 'rtl' : lg.dir === 'rtl';
  editor.dir = rtl ? 'rtl' : 'ltr';
  editor.lang = prefs.cross ? (lang === 'arabic' ? 'ku-Latn' : 'ku') : lg.code;
  editor.placeholder = (prefs.cross ? LANGS[lang === 'arabic' ? 'latin' : 'arabic'] : lg).placeholder;
}
function setLang(id){
  lang = id; shift = 0; layer = 'letters'; store.set('lang', id);
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.lang === id)));
  applyDirection(); render();
}

/* ---------- Floating preview and variants ---------- */
let lastPointerType = 'mouse';
function hideBubble(){ bubble.hidden = true; }
function showBubble(key){
  if (!prefs.preview || lastPointerType === 'mouse' || !key.preview || !key.base) return hideBubble();
  bubble.replaceChildren(document.createTextNode(key.base));
  if (key.dataset.cp) { const s = document.createElement('small'); s.textContent = key.dataset.cp; bubble.append(s); }
  bubble.hidden = false;
  const r = key.getBoundingClientRect(), w = bubble.offsetWidth;
  bubble.style.left = Math.max(4, Math.min(innerWidth - w - 4, r.left + r.width / 2 - w / 2)) + 'px';
  bubble.style.top = Math.max(4, r.top - bubble.offsetHeight - 6) + 'px';
}
let popOwner = null;
function hidePop(){ pop.hidden = true; pop.replaceChildren(); popOwner = null; }
function showPop(key, focusFirst){
  popOwner = key; hideBubble();
  const items = [key.base, ...key.alts];
  const rect = key.getBoundingClientRect();
  const seq = () => { pop.replaceChildren(); (reverse ? [...items].reverse() : items).forEach(ch => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = /^\p{M}+$/u.test(ch) ? '◌' + ch : ch; b.dataset.ch = ch;
    b.addEventListener('click', e => { if (e.detail === 0) { insert(ch); hidePop(); key.focus(); } });
    pop.append(b);
  }); };
  let reverse = false;
  pop.hidden = false; seq();
  const w = pop.offsetWidth;
  // Open towards the side with room so the base letter stays above the key.
  if (rect.left + w > innerWidth - 6) { reverse = true; seq(); }
  const left = reverse ? rect.right - pop.offsetWidth : rect.left;
  pop.style.left = Math.max(6, Math.min(innerWidth - pop.offsetWidth - 6, left)) + 'px';
  pop.style.top = Math.max(6, rect.top - pop.offsetHeight - 8) + 'px';
  if (focusFirst) pop.querySelector(reverse ? 'button:last-child' : 'button')?.focus();
}
const popItemAt = (x, y) => document.elementFromPoint(x, y)?.closest('.pop button');

/* ---------- Pointer input: tap, slide, hold for variants, hold to repeat ---------- */
const presses = new Map();
function clearPress(p){
  clearTimeout(p.timer); clearTimeout(p.every);
  p.key.classList.remove('down');
}
function armKey(p, key){
  clearPress(p);
  p.key = key; p.held = false;
  key.classList.add('down');
  showBubble(key);
  if (key.repeat) {
    key.action(); p.held = true;
    let delay = 90;
    const step = () => { key.action(); delay = Math.max(35, delay - 6); p.every = setTimeout(step, delay); };
    p.timer = setTimeout(() => { p.every = setTimeout(step, delay); }, 380);
  } else if (key.alts.length) {
    p.timer = setTimeout(() => { p.held = true; showPop(key); }, 380);
  }
}
board.addEventListener('pointerdown', e => {
  const key = e.target.closest('.key');
  if (!key || e.button) return;
  e.preventDefault();
  lastPointerType = e.pointerType; viaPointer = true;
  hidePop();
  const p = { id: e.pointerId, key };
  presses.set(e.pointerId, p);
  armKey(p, key);
  document.activeElement?.blur?.();
});
document.addEventListener('pointermove', e => {
  const p = presses.get(e.pointerId);
  if (!p) return;
  if (popOwner && p.held) {
    const target = popItemAt(e.clientX, e.clientY);
    pop.querySelectorAll('button').forEach(b => b.classList.toggle('hover', b === target));
    return;
  }
  if (p.key.repeat) return;
  const k = document.elementFromPoint(e.clientX, e.clientY)?.closest('.board .key');
  if (k && k !== p.key) armKey(p, k);
});
function finish(e, cancelled){
  const p = presses.get(e.pointerId);
  if (!p) return;
  presses.delete(e.pointerId);
  const { key, held } = p;
  clearPress(p); hideBubble();
  if (cancelled) { hidePop(); return; }
  if (popOwner) {
    const alt = popItemAt(e.clientX, e.clientY);
    const overKey = document.elementFromPoint(e.clientX, e.clientY)?.closest('.key') === key;
    hidePop();
    if (alt) insert(alt.dataset.ch);
    else if (overKey) insert(key.base);
    return;
  }
  if (key.repeat && held) return;
  const r = board.getBoundingClientRect(), slop = 24;
  if (e.clientX < r.left - slop || e.clientX > r.right + slop || e.clientY < r.top - slop || e.clientY > r.bottom + slop) return;
  key.action();
}
document.addEventListener('pointerup', e => finish(e, false));
document.addEventListener('pointercancel', e => finish(e, true));
document.addEventListener('pointerdown', e => { if (popOwner && !(e.target instanceof Element && e.target.closest('.pop, .board'))) hidePop(); });
board.addEventListener('contextmenu', e => e.preventDefault());

/* ---------- Keyboard access for the on-screen keys ---------- */
board.addEventListener('click', e => {
  if (e.detail !== 0) return; // pointer clicks are handled above
  const k = e.target.closest('.key');
  if (k) { viaPointer = false; k.action(); }
});
board.addEventListener('keydown', e => {
  const items = [...board.querySelectorAll('.key')];
  const cur = items.indexOf(document.activeElement);
  if (cur < 0) return;
  viaPointer = false;
  const rows = [...board.querySelectorAll('.row')];
  const row = document.activeElement.closest('.row'), ri = rows.indexOf(row);
  const rowItems = [...row.querySelectorAll('.key')], ci = rowItems.indexOf(document.activeElement);
  let target = null;
  if (e.key === 'ArrowRight') target = items[cur + 1];
  else if (e.key === 'ArrowLeft') target = items[cur - 1];
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    const next = rows[ri + (e.key === 'ArrowDown' ? 1 : -1)];
    const list = next && [...next.querySelectorAll('.key')];
    if (list && list.length) target = list[Math.min(ci, list.length - 1)];
  } else if (e.key === 'Home') target = rowItems[0];
  else if (e.key === 'End') target = rowItems[rowItems.length - 1];
  else if ((e.key === 'Enter' && e.shiftKey) || e.key === 'ContextMenu') {
    const k = document.activeElement;
    if (k.alts?.length) { e.preventDefault(); showPop(k, true); }
    return;
  }
  if (target) { e.preventDefault(); items.forEach(i => { i.tabIndex = -1; }); target.tabIndex = 0; target.focus(); }
});
board.addEventListener('focusin', e => {
  const k = e.target.closest('.key');
  if (!k) return;
  board.querySelectorAll('.key').forEach(i => { i.tabIndex = -1; });
  k.tabIndex = 0;
});
pop.addEventListener('keydown', e => {
  const items = [...pop.querySelectorAll('button')], i = items.indexOf(document.activeElement);
  if (e.key === 'Escape') { const k = popOwner; hidePop(); k?.focus(); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
});

/* ---------- Physical keyboard ---------- */
editor.addEventListener('keydown', e => {
  viaPointer = false; lastPointerType = 'mouse';
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.code === 'KeyZ') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && e.code === 'KeyY') { e.preventDefault(); redo(); return; }
  if (mod || e.altKey || e.isComposing) return;
  if (e.key === 'Escape') { hidePop(); return; }
  syncSelection();
  const lg = L();
  if (e.shiftKey && e.code === 'Space' && lg.dir === 'rtl') { e.preventDefault(); insert(ZWNJ); return; }
  if (lang === 'arabic' && !prefs.cross && /^Digit\d$/.test(e.code) && !e.shiftKey) {
    e.preventDefault(); insert(digitSet()[(Number(e.code.slice(5)) + 9) % 10]); return;
  }
  const v = lg.keys[e.code];
  if (!v) return;
  let ch;
  if (Array.isArray(v)) ch = e.shiftKey ? v[1] || v[0] : v[0];
  else ch = e.shiftKey !== e.getModifierState('CapsLock') ? upper(v) : v;
  if (prefs.cross) ch = toOtherScript(ch);
  e.preventDefault();
  insert(ch);
});
editor.addEventListener('beforeinput', e => {
  syncSelection();
  remember(e.inputType === 'insertText' && caretStart === caretEnd ? 'type' : e.inputType || 'native', caretStart);
});
editor.addEventListener('input', () => { syncSelection(); lastEdit.pos = caretStart; changed(); });
['select', 'keyup', 'click', 'touchend', 'focus'].forEach(ev => editor.addEventListener(ev, syncSelection));
document.addEventListener('selectionchange', syncSelection);

/* ---------- Toolbar, menu and actions ---------- */
function selectedOrAll(){ return caretStart !== caretEnd ? editor.value.slice(caretStart, caretEnd) : editor.value; }
async function writeClipboard(text){
  if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select();
  const ok = document.execCommand('copy'); ta.remove(); return ok;
}
async function doCopy(){
  if (!editor.value) return;
  const b = $('copy');
  try {
    if (!(await writeClipboard(selectedOrAll()))) throw new Error('copy');
    b.classList.add('done'); $('copy-icon').firstElementChild.setAttribute('href', '#i-check');
    toast(T('keyboard.copied', 'Copied'));
    setTimeout(() => { b.classList.remove('done'); $('copy-icon').firstElementChild.setAttribute('href', '#i-copy'); }, 1600);
  } catch {
    editor.focus(); editor.select();
    toast(T('keyboard.copyFallback', 'Press Ctrl+C'));
  }
}
function clearText(){
  if (!editor.value) return;
  const before = [editor.value, caretStart, caretEnd];
  remember('clear', caretStart);
  editor.value = ''; setCaret(0); changed();
  toast(T('kb.cleared', 'Text cleared'), T('keyboard.undo', 'Undo'), () => { if (history.length && history[history.length - 1][0] === before[0]) undo(); });
}
const actions = {
  select(){ editor.focus(); editor.select(); syncSelection(); },
  async cut(){
    if (!editor.value) return;
    const had = caretStart !== caretEnd;
    try { await writeClipboard(selectedOrAll()); } catch { return; }
    remember('cut', caretStart);
    if (had) editor.setRangeText('', caretStart, caretEnd, 'end'); else { editor.value = ''; }
    setCaret(had ? Math.min(caretStart, editor.value.length) : 0); changed(); toast(T('kb.cut.done', 'Cut'));
  },
  download(){
    if (!editor.value) return;
    const blob = new Blob(['\ufeff' + editor.value], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'zagrosian-text.txt';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast(T('kb.downloaded', 'Saved as zagrosian-text.txt'));
  },
  async share(){ try { await navigator.share({ text: selectedOrAll() }); } catch {} },
  clear: clearText
};
$('share-item').hidden = typeof navigator.share !== 'function';
$('undo').addEventListener('click', () => { undo(); focusEditor(); });
$('redo').addEventListener('click', () => { redo(); focusEditor(); });
$('copy').addEventListener('click', doCopy);
const moreBtn = $('more-btn'), more = $('more');
function closeMore(){ more.hidden = true; moreBtn.setAttribute('aria-expanded', 'false'); }
moreBtn.addEventListener('click', () => {
  const open = more.hidden;
  closeSettings();
  more.hidden = !open; moreBtn.setAttribute('aria-expanded', String(open));
  if (open) more.querySelector('button:not([hidden])').focus();
});
more.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  closeMore(); actions[b.dataset.act]?.();
});
more.addEventListener('keydown', e => {
  const items = [...more.querySelectorAll('button:not([hidden])')], i = items.indexOf(document.activeElement);
  if (e.key === 'Escape') { closeMore(); moreBtn.focus(); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
});
document.addEventListener('pointerdown', e => { if (!more.hidden && !e.target.closest('.menu-wrap')) closeMore(); });
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('tip-close').addEventListener('click', () => { prefs.tip = false; savePrefs(); $('tip').hidden = true; });

/* ---------- Settings ---------- */
const sheet = $('settings'), scrim = $('scrim'), settingsBtn = $('settings-btn');
function openSettings(){
  closeMore(); sheet.hidden = false; scrim.hidden = false; settingsBtn.setAttribute('aria-expanded', 'true');
  sheet.querySelector('input:not([disabled])')?.focus();
}
function closeSettings(){
  if (sheet.hidden) return;
  sheet.hidden = true; scrim.hidden = true; settingsBtn.setAttribute('aria-expanded', 'false');
}
settingsBtn.addEventListener('click', () => (sheet.hidden ? openSettings() : closeSettings()));
$('settings-close').addEventListener('click', () => { closeSettings(); settingsBtn.focus(); });
scrim.addEventListener('click', closeSettings);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) { closeSettings(); settingsBtn.focus(); } });
function applyPrefs(){
  document.querySelectorAll('[data-pref]').forEach(el => {
    const v = prefs[el.dataset.pref];
    if (el.type === 'checkbox') el.checked = !!v; else if (el.type === 'radio') el.checked = el.value === v;
  });
  editor.dataset.size = prefs.size;
  editor.inputMode = TOUCH && !prefs.device ? 'none' : 'text';
  $('tip').hidden = !prefs.tip;
  applyDirection();
}
document.querySelectorAll('[data-pref]').forEach(el => el.addEventListener('change', () => {
  const key = el.dataset.pref;
  prefs[key] = el.type === 'checkbox' ? el.checked : el.value;
  savePrefs(); applyPrefs();
  if (key === 'device') { editor.blur(); if (prefs.device) focusEditor(); }
  if (['cross', 'digits', 'hints'].includes(key)) render();
}));
$('haptic-row').hidden = typeof navigator.vibrate !== 'function';
$('device-row').hidden = !TOUCH;
$('reset-data').addEventListener('click', () => {
  ['text', 'prefs', 'cross', 'lang'].forEach(k => store.del(k));
  prefs = { ...DEFAULTS }; history.length = 0; redoHistory.length = 0;
  editor.value = ''; setCaret(0); changed(); updateUndoState();
  applyPrefs(); setLang('arabic'); closeSettings();
  toast(T('kb.reset.done', 'Saved text and settings deleted'));
});

/* ---------- Start up ---------- */
document.addEventListener('zagros:translations-ready', () => {
  if ($('locale') && window.ZAGROS_TRANSLATIONS) $('locale').value = window.ZAGROS_TRANSLATIONS.code;
  render(); changed();
});
editor.value = store.get('text') || '';
caretStart = caretEnd = editor.value.length;
applyPrefs(); setLang(lang); changed(); updateUndoState();
})();
