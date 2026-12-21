# Zagrosian Keyboard

Finally, the Zagrosian Residents' United Keyboard.

A responsive, keyboard-first writing tool combining Kurdish and Luri character inventories in two writing-system layouts. It runs as a static website and can be hosted with GitHub Pages.

## Repository

- **Source:** https://github.com/umerfettahi/Zagrosian-Keyboard
- **Issues:** https://github.com/umerfettahi/Zagrosian-Keyboard/issues
- **Pull requests:** https://github.com/umerfettahi/Zagrosian-Keyboard/pulls
- **License:** GPL-3.0 (the repository already contains `LICENSE`)

Clone with GitHub CLI:

```bash
gh repo clone umerfettahi/Zagrosian-Keyboard
```

Or with Git over SSH:

```bash
git clone git@github.com:umerfettahi/Zagrosian-Keyboard.git
```

## Project pages

- `index.html` — project introduction and keyboard preview.
- `about.html` — project purpose and design principles.
- `contribute.html` — contribution guidance and GitHub workflow.
- `contact.html` — support and issue-reporting guidance.
- `privacy.html` — local storage and third-party font disclosure.
- `404.html` — custom not-found page for GitHub Pages.

## Features

- Kurdish (Northern, Central/Sorani and Southern) and Luri character coverage in Arami and Latin layouts; related Zazaki and Gorani sounds are documented with classification notes.
- QWERTY on-screen and physical-keyboard input, cross-script output mode, long-press alternatives and an IPA/special-character layer.
- Long-press alternatives for supported characters.
- Undo and redo, grapheme-aware backspace, clear, reliable copy fallback, optional key sound and light/dark theme.
- English and Persian interface languages (Kurdish and Luri translation files are retained but not selectable).
- Browser-local draft and preference storage; no project backend.
- One primary webfont, Noto Sans Arabic, used consistently for Latin and Arabic-derived writing; system sans-serif fallbacks remain available.

## Run locally

The interface loads translation JSON files at runtime, so serve the folder over HTTP rather than opening `index.html` directly with `file://`.

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. No build step or package manager is required.

## Deploy with GitHub Pages

1. Push the website files to the repository's `master` branch (or your chosen publishing branch).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `master` and `/ (root)`, then save.
5. Wait for the Pages deployment to finish. GitHub will display the published URL in Settings → Pages.

All internal site navigation uses relative links, so the pages work on a GitHub Pages project-site URL.

## Fonts

The site requests only Noto Sans Arabic from Google Fonts and uses it consistently across the interface and keyboard. A generic system sans-serif is retained as a fallback if the font service is unavailable. Verify the full regional character inventory on target browsers: coverage of less-common letters can vary by font release and device.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) or the [contribution page](contribute.html). To report a bug or linguistic correction, use [GitHub Issues](https://github.com/umerfettahi/Zagrosian-Keyboard/issues/new). For code changes, submit a [Pull Request](https://github.com/umerfettahi/Zagrosian-Keyboard/compare).

## Privacy

See [privacy.html](privacy.html). Draft text and preferences are stored in browser local storage. The project does not operate a server-side text store.


## Pages

- `index.html` — project introduction and a small keyboard preview.
- `keyboard.html` — dedicated, distraction-free keyboard workspace.
- `about.html`, `contribute.html`, `contact.html`, `privacy.html` — supporting project pages.


## Interface translations

All public interface text is stored in editable JSON files under `locales/`:

- `locales/en.json` — English (source language)
- `locales/fa.json` — Persian
- `locales/ckb.json` — Central Kurdish / Sorani
- `locales/lrc.json` — Luri (project wording; native-speaker review is welcome)

To add or improve a translation, edit the `translations` object in the relevant JSON file. Keep the existing keys unchanged; add the same key to every locale file when new interface text is introduced. The site loads these files at runtime, so translations can be edited without changing page markup or JavaScript.

The language selector applies to the homepage, project pages and keyboard workspace. The Arami and Latin keyboard tabs are writing-system tabs and are not changed by the interface language.


## References and community links

The `references.html` page documents the project's supplied alphabet reference and selected linguistic/Unicode research. The social account URLs are intentionally kept separate in `community-links.json`, so maintainers can update official developer and project Instagram/Telegram links without editing page markup. Leave unknown links empty; the page will show a translated “not added yet” note.

The `locales/` JSON files contain the page's interface translations, including the References page. Keep the same translation keys in every locale file when editing translations.

## Interface translations

The interface is translated from the JSON files in `locales/`:

- `locales/en.json` — English
- `locales/fa.json` — Persian
- `locales/ckb.json` — Sorani Kurdish
- `locales/lrc.json` — Luri

Each file uses the same `translations` keys. When adding or changing interface copy, update all four files and keep the key names identical. The language selector and colour theme preference are stored in browser local storage and are shared by the homepage, keyboard and information pages on the same site origin.

The homepage keyboard preview is interactive: visitors can switch between Arami and Latin, type into the preview field, insert characters by clicking preview keys, and clear the preview text. The full keyboard remains on `keyboard.html`.


## Shared interface preferences

The interface language and colour theme are shared across every page on the same
origin. `site.js` stores them as `zagrosian:locale` and `zagrosian:theme` in
local storage, applies them on page load, and synchronises open tabs with the
`BroadcastChannel` API (with the browser `storage` event as a fallback).

Supported interface locale files live in `locales/`: `en.json`, `fa.json`,
`ckb.json`, and `lrc.json`. Edit the JSON values without changing their keys.


## Interface languages

The public interface currently exposes **English** and **Persian** only. Kurdish and Luri locale JSON files are retained in `locales/` for possible future reactivation, but they are not selectable.


## Linguistic inventory and sources

`references.html` documents the Kurdish variety scope, peripheral and dialect-specific sounds, Luri phonology, the Keyman Paprik Northern Luri layout, and the project-supplied Luritin alphabet. It distinguishes phonemes, phonetic variants, orthographic letters and project-specific input conventions. It does not claim that every listed sound occurs in every dialect.

The Paprik character layer is based on the published Keyman keyboard source. The Luritin list is based on project-supplied material and is not presented as a universal Luri standard. Kurdish dialect inventories are summarized from the cited phonological and dialectological sources; dialect-specific claims should be checked against the cited variety and locality.

On `keyboard.html`, the ⇄ control toggles the main QWERTY key output to the other writing system. Long-press alternatives expose corresponding forms and extended IPA symbols. This is a practical entry aid, not a fully reversible transliteration engine.
