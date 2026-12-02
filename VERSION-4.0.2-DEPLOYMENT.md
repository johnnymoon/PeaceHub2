# Version 4.0.2 deployment

This release updates the Hub forum and dashboard layout only.

1. Extract the ZIP and use it to update the project repository.
2. Keep your existing environment variables and `.env` configuration.
3. Install dependencies if needed: `npm install`.
4. Start locally with `npm run dev:all`.
5. Deploy the Knowledge Hub frontend to Render. Deploy the backend only if you also have other local backend changes not yet deployed. CEWERS frontend is unchanged.

Test:
- Dashboard shows Discussion Forum directly under CEWERS.
- Forum title and subtitle appear in the pale-green header with the search field.
- New Discussion opens as a popup.
- Clicking a discussion opens its detail/replies in a popup; close with X or by clicking outside.
