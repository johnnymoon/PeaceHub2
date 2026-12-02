# Version 4.0.4 deployment

This release updates the Hub and CEWERS frontends.

1. Update your repository with the files in this ZIP; retain your existing environment variables.
2. Install dependencies if needed with `npm install`.
3. Test locally using `npm run dev:all`.
4. Push to GitHub and redeploy the Knowledge Hub Static Site and CEWERS Static Site on Render.

The backend API does not require redeployment for these changes.

Test:
- Hub sidebar shows Forum immediately under Knowledge.
- Knowledge listing metadata labels appear before values and the User/Date pairs share a row.
- Dashboard purpose statement appears beneath the existing description.
- Landing navigation reads News & Events and the news description is updated.
- CEWERS sidebar no longer has Knowledge or Forum.
- CEWERS Dashboard Report incident opens the New report form.
- Report incident and Refresh are right-aligned on the same row.
