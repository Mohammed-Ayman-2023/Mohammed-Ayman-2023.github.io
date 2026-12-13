# mohammed-ayman-2023.github.io

Personal academic website of **Mohammed Ayman (MoAyman)**. It is plain HTML, CSS and a little JavaScript, with no build step. It is served by GitHub Pages at **https://mohammed-ayman-2023.github.io**.

## Editing

Edit any `.html` file directly on GitHub (pencil icon) or locally, then commit. GitHub Pages republishes within a minute or two.

| File | Page |
|---|---|
| `index.html` | Home: bio, Brownian Labs, affiliations, news, writing, featured work, collaborators, mentoring, photos |
| `research.html` | Research experience (RX1–RX8, medical imaging) |
| `publications.html` | Papers, work under review and preprints, with BibTeX you can show and copy |
| `projects.html` | All 12 projects, with category filters |
| `experience.html` | Industry timeline (IX1–IX6) |
| `mentoring.html` | Mentoring services and all 14 LinkedIn recommendations |
| `blog.html`, `blog/*.html` | Blog index with filters, and one page per post |
| `cv.html` | Education, honors, talks, leadership, certifications, skills |
| `assets/site.css`, `assets/site.js` | Shared styles and interactions |
| `assets/img/` | All figures, photos and logos (WebP) |

Interactions: sticky header, mobile menu, fade-in sections on scroll, project and blog filters, BibTeX toggle and copy, back-to-top button, reading-progress bar on posts. All animations respect "reduce motion".

## Still to add

Buttons whose links weren't known yet are left out for now. Add them when you have the URLs:

- **Google Scholar** profile: hero buttons and footers.
- **CV PDF**: put `cv.pdf` in the root, then add `<a href="cv.pdf">CV (PDF)</a>` buttons on `index.html` and `cv.html`.
- **Papers**: "Paper", "Code" and "Slides" pills on `publications.html` (C2, C1, The Lossless Gene).
- **Talks**: the two YouTube links in "Talks & presentations" on `cv.html`.

To add a button, copy an existing one next to where it belongs and change its `href`.

## 3D scenes

`assets/scene3d.js` is a minified bundle (Three.js, tree-shaken) that draws:

- the home hero: a point cloud that flows between a torus knot, the "MA" monogram, a dotted sphere and a double helix (click it to morph, drag to rotate);
- Brownian-motion trails in the Brownian Labs band;
- a small point sculpture in each page header (`<div class="glyph" data-shape="...">`; shapes: landscape, sheets, lattice, helix, sphere, torus).

Scenes pause when off-screen, respect "reduce motion", and fall back to `assets/img/hero_poster.webp` without WebGL.
To remove a scene, delete its `data-scene` element. Cards tilt in 3D on hover (see `assets/site.js`).
