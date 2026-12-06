# Жунускул Айтөре — Portfolio / Aitore Zhunuskul — Portfolio

A bold, colorful, trilingual (EN / RU / KZ) personal portfolio built with plain HTML, CSS and JavaScript. No build step, no dependencies.

## Run it

Open `index.html` in a browser. To serve it locally instead:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Project structure

```
portfolio/
├── index.html        # semantic markup; text carries data-i18n keys
├── css/style.css     # reset, design tokens (:root), layout, stickers, motion
├── js/content.js     # all translated strings: en, ru, kk
├── js/main.js        # language switcher, mobile menu, scroll reveal, email reveal
├── img/              # portrait.jpg, big-almaty.jpg, kumbel.jpg, serkebayev.jpg
├── README.md
└── AGENTS.md         # rules for AI coding assistants
```

Keep the folders as they are: `index.html` loads `css/`, `js/` and `img/` by relative path.

## Features

- Language switcher (EN / RU / KZ) that updates the page without reloading. The choice is saved in `localStorage` under `portfolio_lang`, and `<html lang>` and each button's `aria-pressed` follow it. Missing keys fall back to English.
- Sticker-style badges, scroll-reveal animations and hover effects. All motion is turned off with `prefers-reduced-motion: reduce`.
- Responsive layout with a collapsible menu below 768px.
- Email is hidden until the visitor clicks "Reveal email", so it is not in the static HTML.

## Customize

| What | Where |
| --- | --- |
| Translated text | `js/content.js` (add the key to `en`, `ru` **and** `kk`) |
| Colors, fonts, radii, shadows | `:root` tokens at the top of `css/style.css` |
| Contact email | the `address` line in `js/main.js` |
| Social links | the contact section in `index.html` |
| Photos | `img/`, plus the matching `photo.*.alt` and `hero.photo.alt` keys |

### Still to replace

- **GitHub** and **LinkedIn** buttons in `index.html` currently point to the sites' home pages. Put in your profile URLs.
- Have a native speaker read the Russian and Kazakh text in `js/content.js`.

## Contact links

Telegram: <https://t.me/zhunuskul> · Instagram: <https://www.instagram.com/aitore.zh/>

## Deploy

Upload the whole folder to any static host, for example GitHub Pages: push the folder to a repository, then turn on Pages in the repository settings and select the branch.

## Privacy

The site shows no phone number, home address, or student or government ID, and no Snapchat handle. Don't add them.
