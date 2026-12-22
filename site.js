(() => {
  'use strict';

  const LOCALE_KEY = 'zagrosian:locale';
  const THEME_KEY = 'zagrosian:theme';
  const SUPPORTED = ['en', 'fa'];
  const root = document.documentElement;
  const selector = document.getElementById('locale');
  const scriptUrl = document.currentScript && document.currentScript.src
    ? document.currentScript.src
    : new URL('site.js', location.href).href;
  const localeBase = new URL('locales/', scriptUrl);
  const mediaDark = window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : { matches: false, addEventListener() {} };

  let localeRequest = 0;
  let channel = null;
  try {
    if ('BroadcastChannel' in window) channel = new BroadcastChannel('zagrosian-preferences');
  } catch (_) {}

  function read(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function broadcast(type, value) {
    try { if (channel) channel.postMessage({ type, value }); } catch (_) {}
    try { window.dispatchEvent(new CustomEvent('zagros:preference-change', { detail: { type, value } })); } catch (_) {}
  }

  function safeTranslation(el, value) {
    // Locale files are editable data. Permit only a small set of harmless tags.
    const parsed = new DOMParser().parseFromString('<body>' + value + '</body>', 'text/html');
    const allowed = new Set(['A', 'BR', 'EM', 'STRONG', 'CODE']);
    function clean(parent) {
      [...parent.childNodes].forEach(node => {
        if (node.nodeType !== Node.ELEMENT_NODE) {
          if (node.nodeType !== Node.TEXT_NODE) node.remove();
          return;
        }
        if (!allowed.has(node.tagName)) {
          const children = [...node.childNodes];
          node.replaceWith(...children);
          children.forEach(child => { if (child.nodeType === Node.ELEMENT_NODE) clean(child); });
          return;
        }
        [...node.attributes].forEach(attr => {
          const allowedAttr = node.tagName === 'A' && ['href', 'target'].includes(attr.name);
          if (!allowedAttr) node.removeAttribute(attr.name);
        });
        if (node.tagName === 'A') {
          const href = node.getAttribute('href') || '';
          const safe = /^(https:|mailto:)/i.test(href) ||
            /^\/(?!\/)/.test(href) || /^\.\.?\//.test(href) || /^#[\w-]*$/.test(href);
          if (!safe) node.removeAttribute('href');
          node.setAttribute('rel', 'noopener noreferrer');
        }
        clean(node);
      });
    }
    clean(parsed.body);
    el.replaceChildren(...[...parsed.body.childNodes].map(node => document.importNode(node, true)));
  }

  function updateTranslations(pack) {
    root.lang = pack.code;
    root.dir = pack.dir === 'rtl' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = pack.translations[el.dataset.i18n];
      if (typeof value === 'string') safeTranslation(el, value);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const value = pack.translations[el.dataset.i18nTitle];
      if (typeof value === 'string') el.title = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const value = pack.translations[el.dataset.i18nPlaceholder];
      if (typeof value === 'string') el.placeholder = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const value = pack.translations[el.dataset.i18nAria];
      if (typeof value === 'string') el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('#locale').forEach(select => { select.value = pack.code; });
    window.ZAGROS_TRANSLATIONS = pack;
    document.dispatchEvent(new CustomEvent('zagros:translations-ready', { detail: pack }));
  }

  async function setLocale(code, shouldBroadcast = true) {
    const chosen = SUPPORTED.includes(code) ? code : 'en';
    const request = ++localeRequest;
    try {
      const response = await fetch(new URL(chosen + '.json', localeBase), { cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status + ' loading ' + chosen + '.json');
      const pack = await response.json();
      if (request !== localeRequest) return false;
      if (!pack || pack.code !== chosen || !pack.translations || typeof pack.translations !== 'object') {
        throw new Error('Invalid locale file: ' + chosen);
      }

      updateTranslations(pack);
      write(LOCALE_KEY, chosen);
      if (shouldBroadcast) broadcast('locale', chosen);
      return true;
    } catch (error) {
      if (request !== localeRequest) return false;
      console.error('[Zagrosian] Locale load failed:', error);
      if (chosen !== 'en') return setLocale('en', shouldBroadcast);
      return false;
    }
  }

  function effectiveTheme() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function paintTheme(theme) {
    const chosen = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = chosen;
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
      meta.setAttribute('content', chosen === 'dark' ? '#191d19' : '#f4f1e9');
    });
    document.querySelectorAll('[data-theme-toggle], #theme').forEach(button => {
      const dark = chosen === 'dark';
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      button.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    });
  }

  function setTheme(theme, shouldBroadcast = true) {
    const chosen = theme === 'dark' ? 'dark' : 'light';
    paintTheme(chosen);
    write(THEME_KEY, chosen);
    if (shouldBroadcast) broadcast('theme', chosen);
  }

  // Delegate events so controls remain functional if a page updates its header.
  document.addEventListener('change', event => {
    if (event.target && event.target.matches('#locale')) {
      setLocale(event.target.value);
    }
  });

  document.addEventListener('click', event => {
    const button = event.target.closest && event.target.closest('[data-theme-toggle], #theme');
    if (!button) return;
    setTheme(effectiveTheme() === 'dark' ? 'light' : 'dark');
  });

  window.addEventListener('storage', event => {
    if (event.key === LOCALE_KEY && SUPPORTED.includes(event.newValue)) setLocale(event.newValue, false);
    if (event.key === THEME_KEY) paintTheme(event.newValue === 'dark' ? 'dark' : 'light');
  });

  if (channel) {
    channel.addEventListener('message', event => {
      const data = event.data || {};
      if (data.type === 'locale' && SUPPORTED.includes(data.value)) setLocale(data.value, false);
      if (data.type === 'theme') paintTheme(data.value);
    });
  }

  // Respond to operating-system theme changes only until the visitor chooses a theme.
  if (mediaDark.addEventListener) {
    mediaDark.addEventListener('change', event => {
      if (!read(THEME_KEY)) paintTheme(event.matches ? 'dark' : 'light');
    });
  }

  const initialLocale = SUPPORTED.includes(read(LOCALE_KEY)) ? read(LOCALE_KEY) : 'en';
  const initialTheme = read(THEME_KEY);
  paintTheme(initialTheme === 'dark' ? 'dark' : initialTheme === 'light' ? 'light' : (mediaDark.matches ? 'dark' : 'light'));
  setLocale(initialLocale, false);

  // Load project social links relative to this script, including GitHub Pages subpaths.
  fetch(new URL('community-links.json', scriptUrl), { cache: 'no-cache' })
    .then(response => response.ok ? response.json() : {})
    .then(config => {
      document.querySelectorAll('[data-community-link]').forEach(anchor => {
        const value = anchor.dataset.communityLink.split('.').reduce((obj, key) => obj && obj[key], config);
        const pending = anchor.nextElementSibling;
        if (typeof value === 'string' && /^https:\/\//i.test(value)) {
          anchor.href = value;
          anchor.hidden = false;
          if (pending) pending.hidden = true;
        } else {
          anchor.hidden = true;
          if (pending) pending.hidden = false;
        }
      });
    })
    .catch(() => {});

  // Label table cells with their column heading so tables can stack on small screens.
  function labelTables() {
    document.querySelectorAll('table.sound-table').forEach(table => {
      const heads = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent.trim());
      table.querySelectorAll('tbody tr').forEach(row => {
        Array.from(row.children).forEach((cell, i) => {
          if (cell.tagName === 'TD' && heads[i]) cell.setAttribute('data-label', heads[i]);
        });
      });
    });
  }
  labelTables();
  document.addEventListener('zagros:translations-ready', labelTables);

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();