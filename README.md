# David Samuel Wogute Portfolio

Static-first portfolio hosted on GitHub Pages at:

https://wdsamuel.github.io/portfolio/

## Structure

- `index.html` - public portfolio shell.
- `assets/styles.css` - global styling.
- `assets/content.js` - editable portfolio content source.
- `assets/main.js` - frontend rendering and navigation behavior.
- `docs/` - public resume, research, project documents, and update notes.
- `.github/workflows/deploy-pages.yml` - automated GitHub Pages deployment workflow.

## Updating Content

For the current frontend-only phase, edit `assets/content.js` to update skills, projects, and document links. This keeps content management simple while the site remains compatible with GitHub Pages.

## Deployment

The GitHub Actions workflow deploys the static site every time changes are pushed to `main`. In the repository settings, configure Pages to use GitHub Actions as the source.

## Backend Direction

GitHub Pages cannot run Laravel or a database. If authenticated content management is needed later, the recommended approach is to add a Laravel app with Filament or Statamic and host it on a PHP-capable platform with a managed database.
