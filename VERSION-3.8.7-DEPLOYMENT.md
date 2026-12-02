# Version 3.8.7 deployment

This is a Knowledge & Learning Hub frontend layout change.

1. Replace/update the Hub frontend `client` source in the GitHub repository with this version.
2. Commit and push the changes.
3. Render should rebuild the Knowledge Hub Static Site from the updated client source.
4. No backend or CEWERS frontend deployment is required for this layout change.

The production build was not run in this workspace because frontend dependencies (`vite`) are not installed here. Run `npm install` in `client` before `npm run build` if validating locally.
