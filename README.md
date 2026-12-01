# Ke Li's personal homepage

Live site: [ak-dream.github.io](https://ak-dream.github.io/).

The current layout is inspired by
[Zhicheng Yang's academic homepage](https://yangzhch6.github.io/) and its
[source](https://github.com/yangzhch6/yangzhch6.github.io): a top navigation bar,
profile sidebar, compact lists, and illustrated publication/project rows.
Presentation lives in `style.css`; old Minimal Light vendor assets are retained
for provenance but are no longer loaded.
The site is static HTML/CSS/JavaScript; no Jekyll build is required.

## Editing content

Edit `config.js`. Its existing format is preserved:

- Basic fields update the sidebar and About Me.
- `news` is displayed in the order written; put new items first.
- `publications` fills **Publications**, including both accepted papers and preprints.
- `researchInterests` lists research interests below the introduction.
- `honors` fills **Honors and Awards**, sorted by date descending.
- `experience` fills **Internships**, headed by institution (optional `advisor` is supported).
- `projects` fills **Projects**; `image`, `imageAlt`, and `paper` supply illustrations and paper links.
- `education` fills **Education**.
- `contactIntro` updates the contact paragraph.
- `bio` supports paragraph breaks (`\n\n`) and bold text (`**text**`).
- `sidebarBio`, `location`, and `affiliationLink` configure the sidebar. Empty URLs remain unset; `links.scholar`, `links.linkedin`, and `links.website` are ready to fill.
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
