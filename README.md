# Zagrosian Keyboard

A responsive, keyboard-first writing tool for the writing sounds of the Zagros in two writing systems: an Arabic-script layout and a Latin layout. It runs as a static website and can be hosted with GitHub Pages.

## Repository

- **Source:** https://github.com/umerfettahi/Zagrosian-Keyboard
- **Issues:** https://github.com/umerfettahi/Zagrosian-Keyboard/issues
- **Pull requests:** https://github.com/umerfettahi/Zagrosian-Keyboard/pulls
- **License:** GPL-3.0 is the declared licence. As of the 22 December 2026 review, the repository contains no `LICENSE` file. Add the GPL-3.0 text as `LICENSE` in the repository root so GitHub and users can see it.

Clone with GitHub CLI:

```bash
gh repo clone umerfettahi/Zagrosian-Keyboard
```

Or with Git over SSH:

```bash
git clone git@github.com:umerfettahi/Zagrosian-Keyboard.git
```

## Pages

- `index.html` - introduction, an interactive keyboard preview and a short summary of the scripts covered.
- `keyboard.html` - the full, distraction-free keyboard workspace.
- `about.html` - what the project is, the two writing systems, what is and is not covered, and how the keyboard works.
- `dialects.html` ("Sounds by region") - what published sources say about the sounds and letters of the northern, central, southern and western-mountain areas, with the sources consulted. English only, like the references page. Areas with no sound description found are listed as such.
- `references.html` - sound inventories, terminology, review log and bibliography.
- `contribute.html`, `contact.html` - how to report problems and suggest corrections.
- `privacy.html` - what is stored in the browser and which outside hosts are contacted.
- `404.html` - custom not-found page for GitHub Pages.

## Responsive design

Pages are checked at 320, 360, 390, 667 (landscape), 768, 1024 and 1440 px in English and Persian, with no horizontal overflow. Tables stack into labelled blocks below 600 px. This was tested in a desktop browser engine, not on real phones.

## Features

- Character coverage for the northern, central, southern and south-eastern Zagros in Arabic and Latin layouts. Sounds of the neighbouring north-western and western-mountain varieties are documented with classification notes.
- On-screen and physical-keyboard input with every core letter on one layer, a second layer for digits, symbols and punctuation only, every other letter and sound (Arabic-origin, dialect, IPA) behind a related main key with long-press, key preview, grouped undo and redo, copy, cut, download and share, and a settings panel (key preview, sound, vibration, hints, text size, digit style, optional other-script output).
- Undo and redo, grapheme-aware backspace (where `Intl.Segmenter` is available), clear, a copy fallback, optional key sound and a light/dark theme.
- English and Persian interface languages.
- Browser-local draft and preference storage, with no project backend. See `privacy.html`.
- One webfont, Noto Sans Arabic from Google Fonts, with system sans-serif fallbacks. Check the less common letters on your target browsers, because coverage can differ by font release and device.

## Run locally

The interface loads translation JSON files at runtime, so serve the folder over HTTP instead of opening `index.html` with `file://`.

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. No build step or package manager is needed.

## Deploy with GitHub Pages

1. Push the site files to the repository's `master` branch.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `master` and `/ (root)`, then save.
5. Wait for the deployment. GitHub shows the published URL in Settings > Pages.

Internal navigation uses relative links, so the pages work on a project-site URL. The `.nojekyll` file stops GitHub from running Jekyll on the folder.

## Interface languages

All public interface text is in `locales/`. The language selector offers **English** (`en.json`) and **Persian** (`fa.json`) only, and the choice is shared by every page.

- Keep the same keys in `en.json` and `fa.json`. When you add text, add its key to both.
- `ckb.json` and `lrc.json` are kept for possible reactivation. They are not selectable and have **not** been updated for the pages revised on 22 December 2026, so some of their text is out of date. Update them before making either language selectable.
- Mark elements with `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria` or `data-i18n-title`. Translation values may contain only `a`, `br`, `em`, `strong` and `code` markup.

Keyboard settings are stored as `zagrosian:prefs`. The language and theme choices are stored as `zagrosian:locale` and `zagrosian:theme` in local storage and synchronised between open tabs with `BroadcastChannel` (or the `storage` event as a fallback).

## References and community links

`references.html` documents the alphabet reference supplied to the project and the linguistic and Unicode sources used. It separates phonemes, phonetic variants, orthographic letters and project conventions, and it does not claim that every listed sound occurs in every dialect. Its review log records what was checked on 22 December 2026 and what could not be verified.

Social-account links are kept in `community-links.json` so they can be updated without editing page markup. Leave unknown values empty; the page then shows a "not added yet" note.

On `keyboard.html`, the "Other-script output" setting sends the output of the main keys to the other script. It is an input aid, not a fully reversible transliteration.

## Contributing and privacy

See `CONTRIBUTING.md` or the contribution page. Report bugs and linguistic corrections through GitHub Issues; the `.github/ISSUE_TEMPLATE` folder holds the two forms. Draft text and preferences are stored in browser local storage, and the project operates no server-side text store.

## About and contact

Zagrosian Keyboard is a project of Zagrosian Projects (in Persian, زاگروسیان پروژه).

- Email: zagrosiyanprojects@gmail.com
- Instagram: [@zagrosiyanprojects](https://www.instagram.com/zagrosiyanprojects/)

Bug reports and linguistic corrections work best as GitHub issues, because they are public and can be tracked. Please do not send private personal information or text you typed in the keyboard.
