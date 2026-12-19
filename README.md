# Asyraf Reeza Studio

**Official portfolio of Asyraf Reeza Studio** — showcasing architectural design, 3D visualisation, interior and exterior concepts, and selected project work.

🌐 **Live website:** [https://asyrafreeza.hellogomogie.com](https://asyrafreeza.hellogomogie.com)

## About

Asyraf Reeza Studio presents selected design work developed with a focus on architectural ideas, spatial experience, visual communication, and digital design workflows.

The portfolio highlights a range of concepts and projects, including residential design, interiors, commercial proposals, parametric studies, and architectural visualisations.

## Website

This repository contains the static website published through **GitHub Pages**.

- **Repository:** [terajuciptabina-eng/AsyrafReeza](https://github.com/terajuciptabina-eng/AsyrafReeza)
- **Production domain:** `asyrafreeza.hellogomogie.com`
- **Hosting:** GitHub Pages
- **Primary branch:** `main`
- **HTTPS:** Enabled

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Main portfolio page and project gallery |
| `images/thumbs/` | Portfolio thumbnail images |
| `images/fulls/` | Full-size portfolio images |
| `img/` | Studio logos and supporting images |
| `assets/css/` | Website stylesheets and visual assets |
| `assets/js/` | Front-end scripts and gallery interactions |
| `assets/sass/` | Sass source files |
| `subdomain/` | Additional website sections, including the store and Archicad-related content |
| `original/` | Preserved original project files |
| `beta test/` | Existing beta-test files and materials |
| `CNAME` | Custom domain configuration for GitHub Pages |

## Local preview

No build step is required for the main static website.

1. Clone or download this repository.
2. Open `index.html` in a web browser.

For a local HTTP preview, run a simple static server from the repository root, for example:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deployment

The production website is hosted by GitHub Pages from this repository.

1. Commit website changes to the `main` branch.
2. GitHub Pages builds and publishes the site.
3. Verify the published website at [https://asyrafreeza.hellogomogie.com](https://asyrafreeza.hellogomogie.com).

Keep the root `CNAME` file in place. Do not remove or rename existing portfolio image folders or supporting assets unless the website references have been updated and verified.

## Maintenance notes

- Preserve the existing portfolio content and image paths.
- Keep thumbnail and full-size image filenames aligned where they represent the same project.
- Test gallery navigation, internal links, the store link, and the contact form after changes.
- Prefer targeted fixes over replacing the existing site with a new template.
- Treat `original/` and `beta test/` as existing repository content; review their contents before making any cleanup decisions.

## Credits

The original website layout is based on **Multiverse** by [HTML5 UP](https://html5up.net/), distributed under the [Creative Commons Attribution 3.0 License](https://html5up.net/license).

---

© Asyraf Reeza Studio. All rights reserved to their respective owners for original portfolio content and assets.
