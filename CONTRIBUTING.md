# Contributing

Thanks for helping improve Zagrosian Keyboard. Please keep contributions focused, testable and respectful of regional writing practices.

## Report an issue

Use the [GitHub issue tracker](https://github.com/umerfettahi/Zagrosian-Keyboard/issues/new) and pick the bug report or the linguistic correction form. Include the affected layout, browser/device, steps to reproduce, expected behaviour and actual behaviour. For character or spelling changes, name the language variety and provide a source or usage context.

## Submit a code change

1. [Fork the repository](https://github.com/umerfettahi/Zagrosian-Keyboard).
2. Create a focused branch.
3. Make one logically grouped change.
4. Test the keyboard in a modern browser and at a mobile viewport.
5. Check keyboard navigation and visible focus states.
6. [Open a pull request](https://github.com/umerfettahi/Zagrosian-Keyboard/compare) describing the change and its rationale.

Do not change unrelated keyboard layouts as part of a character correction. Avoid adding dependencies unless they provide a clear benefit.

## Project conventions

- Preserve the two keyboard tabs: Arabic and Latin. All letters of the region belong in the combined script inventories, not separate language tabs.
- Keep the combined character inventory consistent within each script, and document regional variants.
- Do not invent phonetic values for characters without a reliable source.
- Test right-to-left and left-to-right text rendering where relevant.


## Translating the interface

Translations live in `locales/*.json`, not in page HTML. Edit the appropriate file and preserve the translation keys exactly. Please use natural wording for the target language, keep technical labels consistent, and ask a fluent speaker to review regional terminology where possible. English and Persian (`en.json`, `fa.json`) are the selectable languages, so a new string needs its key in both. The two other locale files (`ckb.json`, `lrc.json`) are parked and out of date. When adding a new interface string, mark the corresponding HTML element with `data-i18n="key"`. For placeholders use `data-i18n-placeholder`; for accessible labels use `data-i18n-aria`.

## Not on GitHub?

You can send a correction or suggestion by email to zagrosiyanprojects@gmail.com or by message to Zagrosian Projects on Instagram ([@zagrosiyanprojects](https://www.instagram.com/zagrosiyanprojects/)). Include the same details a GitHub report would: the writing system, the exact character or sequence, the language variety, and a source or a short explanation from usage.
