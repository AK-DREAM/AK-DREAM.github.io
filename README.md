# Ke Li's personal homepage

Live site: [ak-dream.github.io](https://ak-dream.github.io/).

This site adapts the official **HTML version** of
[yaoyao-liu/minimal-light](https://github.com/yaoyao-liu/minimal-light).
The original theme's compiled styles and CC0 license are kept under
`assets/vendor/minimal-light/`. Local layout adjustments live in `style.css`.
The site is static HTML/CSS/JavaScript; no Jekyll build is required.

## Editing content

Edit `config.js`. Its existing format is preserved:

- Basic fields update the sidebar and About Me.
- `news` is displayed in the order written; put new items first.
- `publications` fills **Publications and Preprints**.
- `experience` fills **Experiences** (optional `advisor` is supported).
- `projects` fills the independent **Projects** section.
- `education` fills **Education**.
- `contactIntro` updates the contact paragraph.
- Use `[]` to hide a section and `""` to hide an optional link.

## Adding a paper figure

Put the figure in `assets/papers/`, then add these fields to its publication:

```js
image: "assets/papers/your-paper.png",
imageAlt: "Description of the figure.",
conference_short: "AAAI 2027",
```

Clicking the thumbnail opens the full image. Figures use `object-fit: contain`
so diagrams are never cropped. Papers without an image also render normally.
The author's English name is highlighted even when the profile name includes Chinese.

## Local preview and deployment

From the repository root, run `python -m http.server 8080` and open
[localhost:8080](http://localhost:8080/).

GitHub Pages publishes `main / (root)` automatically after a push.
The `.nojekyll` file keeps deployment buildless.

```sh
git add config.js assets/papers/
git commit -m "Update homepage content"
git push origin main
```
