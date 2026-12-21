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

- Combined Kurdish and Luri character inventories in Arami and Latin layouts.
- On-screen and physical-keyboard input.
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

## Community polls (Supabase setup)

The poll pages are `polls.html` (public voting) and `admin.html` (administrator dashboard). They require a Supabase project; GitHub Pages alone cannot securely store shared votes or protect administrator actions.

1. Create a Supabase project and enable **Anonymous Sign-Ins** under Authentication → Providers. This lets visitors vote without creating an account; each anonymous browser identity can vote once per poll.
2. In the Supabase SQL Editor, run all statements in `supabase-polls.sql`.
3. Create the administrator's account in Supabase Authentication (email/password).
4. Copy that account's user UUID from Authentication → Users. Replace `ADMIN_USER_UUID` in the final example comment in the SQL file and run that `insert into public.poll_admins ...` statement. Do not grant admin access to ordinary users.
5. Put the Supabase Project URL and public anon key in `supabase-config.js`. The anon key is intended for browser use; **never** put a service-role key in this file.
6. Commit and deploy the files. Open `polls.html` to vote and `admin.html` to sign in and manage polls.

The administrator can create, edit, publish/unpublish, and delete polls, with 2–8 options and optional Persian question text. Results can be made public or hidden. Supabase Row Level Security restricts poll management to UUIDs listed in `poll_admins`, and restricts each voter to one vote per poll. Anonymous voter identity is browser/session based and is not a strong identity check; users may be able to vote again from another browser or after clearing their auth storage. For stronger identity assurance, require verified accounts instead.

The Supabase project URL and anon key are intentionally blank in `supabase-config.js`. The poll service will display a setup message until the project is configured.
