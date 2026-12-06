# AGENTS.md

Guidance for AI coding assistants working on this repository.

## Project

Static, trilingual (EN / RU / KZ) personal portfolio for Aitore Zhunuskul. Vanilla HTML5, CSS3 and JavaScript. No framework, no bundler, no npm dependencies. Open `index.html` to run it.

## Layout

- `index.html` — semantic markup only. Visible text has a `data-i18n="key"` attribute with an English default inside.
- `css/style.css` — numbered sections: reset, tokens, base, header, hero, cards, stickers, contact, motion, breakpoints, extras.
- `js/content.js` — `window.PORTFOLIO_CONTENT = { en, ru, kk }`. This is the only place for translated strings.
- `js/main.js` — one IIFE: i18n, mobile menu, `IntersectionObserver` reveal, click-to-reveal email.
- `img/` — photographs, always with localized alt text.

## Rules

### Localization
- Every new visible string needs a key in **all three** languages: `en`, `ru`, `kk`. Keep the key counts equal.
- Use `data-i18n` for text, `data-i18n-alt` for `alt`, and `data-i18n-aria` for `aria-label`.
- `main.js` falls back to `en` for a missing key. Don't rely on that for new work.
- Language persists in `localStorage` under `portfolio_lang` (default `"en"`). Keep `<html lang>` and each button's `aria-pressed` in sync.
- The hero name is localized: EN "Aitore Zhunuskul", RU "Жунускул Айторе", KZ "Жунускул Айтөре". Proper names of peaks, schools, songs and technologies stay as they are in the markup.

### Security and privacy
- Set dynamic text with `textContent` or `setAttribute`. **Never use `innerHTML`.**
- External links use `target="_blank"` with `rel="noopener noreferrer"`.
- The email is assembled in `main.js` on click and must not appear in static HTML.
- Never add a phone number, home address, student or government ID, a Snapchat handle, or photos of other people.

### Style and accessibility
- Use the `:root` tokens in `css/style.css`. Don't hardcode new colors in components.
- Text contrast must be at least 4.5:1. Existing pairings: ink on pink, yellow and mint; white on blue and ink.
- Touch targets must be at least 44px. Grid and flex children need `min-width: 0`. Sections need `scroll-margin-top`.
- The page must not scroll sideways from 360px to 1440px+, including with the longer RU and KZ labels.
- Stickers are tilted via `--r`, have a crisp border and a solid offset shadow, and must never cover key text. Decorative SVGs get `aria-hidden="true"`.
- Any new animation must be disabled or reduced under `@media (prefers-reduced-motion: reduce)`.
- The mobile menu collapses below 768px and uses `aria-expanded`.

## Adding a section

1. Add `<section id="name" class="section">` to `index.html` and a nav link with `data-i18n="nav.name"`.
2. Add all new keys to `en`, `ru` and `kk` in `js/content.js`.
3. Reuse `.card`, `.grid.g2`, `.sticker` and `.reveal`. Add CSS only if those are not enough.

## Checks before finishing

- Run `node -e 'global.window={};require("./js/content.js");const c=window.PORTFOLIO_CONTENT;console.log(Object.keys(c).map(k=>k+":"+Object.keys(c[k]).length))'` and confirm the three counts match.
- Open the page in a browser at 360px and at 1440px, in all three languages, and check for horizontal scroll.
- Check that there are no console errors and that keyboard focus is visible.
