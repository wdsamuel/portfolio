# 003 - Portfolio Redesign and GitHub Pages Asset Fix

Date: 2026-05-02

## Summary

Redesigned the portfolio into a more modern standard portfolio layout and fixed likely GitHub Pages asset loading issues that could cause styles and scripts to appear missing after deployment.

## Implementation

- Reworked the homepage structure around portfolio sections instead of a CV-style page: hero, proof metrics, work focus, selected projects, expertise, experience, education, documents, and contact.
- Updated stylesheet references to explicit `/portfolio/assets/...` paths with a cache-busting version query.
- Updated script references to explicit `/portfolio/assets/...` paths with a cache-busting version query.
- Normalized document links to explicit `/portfolio/docs/...` paths.
- Added `.nojekyll` so GitHub Pages serves static folders directly without Jekyll processing.
- Added the professional portrait image from `assets/wds_image.jpg` to the hero as the primary visual asset.
- Added organization and university images for IDI, Makerere University, UEDCL, and UMEME to make the experience and education sections more visual.
- Reused available assets in selected project cards so the project section has meaningful visuals instead of text-only cards.
- Rebuilt the global stylesheet for a more polished modern layout with stronger spacing, cards, dark featured project section, mobile navigation, and responsive grids.

## Impact

The deployed site should now load styling reliably under `https://wdsamuel.github.io/portfolio/` and present as a designed portfolio rather than a direct CV reproduction.

## Risk

The explicit `/portfolio/...` paths are correct for the current GitHub Pages project URL. If the site is later moved to a custom domain or a different repository name, those paths should be adjusted.

## Suggested Commit Message

Redesigned the portfolio and fixed GitHub Pages asset paths for visible styling.
