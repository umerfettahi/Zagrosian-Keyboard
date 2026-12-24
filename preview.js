(() => {
  'use strict';
  const editor = document.getElementById('preview-editor');
  const board = document.getElementById('preview-board');
  const tabs = [...document.querySelectorAll('[data-preview-layout]')];
  const clear = document.getElementById('preview-clear');
  if (!editor || !board || !tabs.length) return;

  const layouts = {
    arabic: ['ق و ە ر ڕ ت ی ێ ئ ۆ پ', 'ا س ش د ف گ ھ ژ ک ل ڵ', 'ز خ ج چ ڤ ب ن م ح ع غ', 'ڴ ۊ ه'],
    latin: ['q w e r t y u i o p', 'a s d f g h j k l', 'z x c v b n m', 'â ç ê ğ î ł ô ř ş û ž']
  };
  let active = 'arabic';

  function insert(value) {
    const start = editor.selectionStart ?? editor.value.length;
    const end = editor.selectionEnd ?? start;
    editor.setRangeText(value, start, end, 'end');
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    editor.focus();
  }
  function render() {
    board.replaceChildren();
    board.dir = active === 'arabic' ? 'rtl' : 'ltr';
    editor.dir = active === 'arabic' ? 'rtl' : 'ltr';
    layouts[active].forEach(line => {
      const row = document.createElement('div');
      row.className = 'preview-key-row';
      line.split(' ').forEach(character => {
        const key = document.createElement('button');
        key.type = 'button';
        key.className = 'preview-key';
        key.textContent = character;
        key.setAttribute('aria-label', character);
        key.addEventListener('click', () => insert(character));
        row.append(key);
      });
      board.append(row);
    });
    tabs.forEach(tab => {
      const selected = tab.dataset.previewLayout === active;
      tab.classList.toggle('active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
  }
  tabs.forEach(tab => tab.addEventListener('click', () => {
    active = tab.dataset.previewLayout === 'latin' ? 'latin' : 'arabic';
    render();
  }));
  clear?.addEventListener('click', () => { editor.value = ''; editor.focus(); });
  render();
})();
