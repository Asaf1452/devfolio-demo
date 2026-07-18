# Devfolio — Developer Portfolio Template

A clean, fast, dark-mode-first portfolio template for developers.
**No frameworks. No build tools. No npm install.** Just open `index.html` and edit.

## What's inside

```
devfolio-template/
├── index.html      ← all your content lives here
├── css/style.css   ← colors & styling (theme variables at the top)
└── js/main.js      ← typing effect, theme toggle, scroll animations
```

## Quick start (5 minutes)

1. Unzip the folder anywhere.
2. Open `index.html` in any text editor (VS Code, Notepad++, even Notepad).
3. Search for `EDIT` — every spot you should personalize is numbered
   `EDIT №1` through `EDIT №16` (plus `EDIT №A` in `js/main.js`).
   Work through them top to bottom:
   - **№1** Page title & description (what Google shows)
   - **№2** Your name in the navigation logo
   - **№3–5** Hero: name, tagline, intro
   - **№6–8** About section text, tech list, and your photo
   - **№9** Skill groups
   - **№10** Project cards (copy-paste a card to add more)
   - **№11** Experience timeline
   - **№12–14** Contact text, email address, social links
   - **№15** Footer
   - **№16** Theme colors (top of `css/style.css`)
   - **№A** The phrases the terminal "types" (top of `js/main.js`)
4. Double-click `index.html` to preview in your browser. Done.

## Adding your photo

Create an `img/` folder, drop your photo in it, then replace the
`.photo-frame` div (EDIT №8) with:

```html
<img src="img/me.jpg" alt="Photo of Your Name">
```

## Changing the accent color

Open `css/style.css`, find `--accent` at the top, and change the hex code.
Suggestions: `#7c5cff` violet · `#ff5c8a` pink · `#38bdf8` sky · `#f59e0b` amber.
Both dark and light mode have their own accent — tweak each for best contrast.

## Publishing for free (GitHub Pages)

1. Create a free account at github.com and make a new **public** repository
   named `yourusername.github.io`.
2. Upload the template files (index.html at the repo root).
3. Wait a minute, then visit `https://yourusername.github.io` — you're live.

## License

Personal and commercial use for **your own** portfolio(s) is allowed.
Reselling or redistributing the template itself is not. Thanks!
