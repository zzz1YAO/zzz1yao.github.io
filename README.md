# Ziyi Liu

[Academic homepage](https://zzz1yao.github.io/) · Static site on GitHub Pages

## Updating the site

Edit `index.html` to update the biography, news, education, publications and contact details. Keep the English and simplified Chinese text together using `lang="en"` and `lang="zh-CN"`. Content shared by both languages, such as a paper title, only needs one copy.

- Add news in reverse chronological order to `.news-list`.
- Add each publication as an ordinary list item in `.papers`. Keep the author order, venue, contribution notes and links together.
- Replace `profile.jpg` to change the portrait. Check the crop in `.portrait img` at desktop and phone widths.
- Adjust colors in `styles.css`. The light and dark palettes use the same custom properties.

The initial language is English. The page follows the system color scheme until a visitor chooses a theme. Language and theme preferences are stored in the visitor's browser. The animated background respects reduced motion. All sections and links remain available without JavaScript.

## Preview and checks

No build or package installation is needed. Open `index.html` directly or serve the repository root locally.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Run the static content checks with PowerShell 7. A Node.js syntax check is optional.

```sh
pwsh -NoProfile -File tests/homepage-content.tests.ps1
node --check scripts.js
```

Before publishing, check a phone and desktop layout in both languages. Test section links, the mobile menu, keyboard navigation, theme switching and email copying. When changing styles or scripts, update the corresponding version query in `index.html` to refresh cached assets.

GitHub Pages publishes the repository root on `main`. Check the Pages workflow and the public URL after pushing.

## Font

The site serves a Latin subset of the [DM Sans variable font](https://github.com/google/fonts/tree/main/ofl/dmsans) locally in WOFF2 format. The [SIL Open Font License](fonts/OFL.txt) is included.
