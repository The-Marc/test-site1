# marcboyer.com — Jekyll migration draft

**Do not merge into main until reviewed.** This package is a proposed replacement tree, not a live deployment. The supplied `test-site1-main.zip` is the original backup (commit `37a755ac263c0430287e608756c76bdb522f2530`). Preserve a tag/branch at the original main commit before any merge.

## Current GitHub Pages settings
Deploy from a branch → `main` → `/(root)`. Custom domain `marcboyer.com`, HTTPS enforced. No `.nojekyll` file in the source ZIP. No changes to Pages or DNS needed. Keep `CNAME` in root.

## Structure
- `_layouts/default.html` and `_includes/`: common document, header, footer.
- `_data/navigation.yml`: all five menu links; current page marked automatically.
- `_data/career.yml`, `golf.yml`, `payment.yml`: original content separated from presentation.
- `assets/css/site.css`, `assets/js/site.js`: theme, menu and shared styling.
- `assets/css/embi.css`, `assets/js/embi.js`, `assets/logos/`: approved EmBi showcase.
- `index.html`, `hireme/index.html`, `golf/index.html`, `payme/index.html`, `embi/index.html`: actual draft pages.
- `hireme.html`, `golf.html`, `payme.html`, `mb/index.html`: static HTML redirects with fallback links.

## Review decisions
- Homepage removes filler and preserves three displayed personal photos. Other original photos remain in the original repository backup.
- Hire Me carries over the public privacy-redacted experience and certification text. Dates/statuses are not updated from private context; review the current résumé before release.
- Golf retains the original 2024 planned itinerary and course links, removes the expired countdown and remote images. Spreadsheet links are preserved but loaded only on click; verify visibility before release.
- Pay Me keeps the exact original Venmo link and QR image and links to the existing expenses sheet instead of embedding it. Verify account/QR and spreadsheet sharing before publishing.
- Generic/Elements are omitted from this replacement draft and from navigation. Confirm retirement before deleting old files; they remain in the original backup.
- No third-party template, libraries or remote fonts are required for the new pages.

## Safe migration
1. Create a backup branch/tag from current `main`, then a `jekyll-redesign` branch. Keep Pages publishing from `main`.
2. Place this package's contents at repository root on the development branch. Do not remove old files until their retention/deletion is reviewed; if replacing the entire tree, make sure the original is backed up. Do not include this ZIP itself in the site.
3. With Ruby and Bundler available: `bundle install`, `bundle exec jekyll serve`, then `bundle exec jekyll build`. Source templates are not directly openable as complete HTML.
4. Check all navigation, redirects, EmBi controls, payment QR, external links and both themes. Review résumé and archived spreadsheets, including whether they should remain public.
5. Merge only after approval. GitHub Pages publishes from main; revert release commit if rollback is necessary.

No live deployment or repository changes made by this package.
