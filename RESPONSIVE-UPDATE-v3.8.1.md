# Responsive update — v3.8.1

This update improves mobile and small-screen usability for both the Knowledge & Learning Hub and CEWERS.

## Changes
- Added a mobile menu button and slide-in navigation drawer to both authenticated layouts.
- Added a dismissible backdrop and close button; navigation closes after selecting a route.
- Kept desktop sidebar behavior while replacing the previous compressed mobile sidebar/icon rail.
- Added small-screen rules for page headers, dashboard cards, forms, filters, tables, report details, modals, maps and buttons.
- Added touch-friendly minimum button heights and overflow safeguards.
- Added narrow-phone adjustments at 420px and reduced-motion support.

## Deployment
1. Replace the source in your working project with this ZIP's source (or copy the changed files into your existing project).
2. Run the normal build command for each frontend (`npm run build` in `client` and `cewers`).
3. Commit and push to GitHub; Render should rebuild the two static frontend services.
4. Test at widths of approximately 360px, 390px, 430px, 768px and desktop.

No backend or database changes are included.
