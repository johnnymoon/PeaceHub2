# Version 3.8.8 deployment

1. Update the Hub `client` source and CEWERS `cewers` source in GitHub.
2. Commit and push the changes.
3. Redeploy the Knowledge Hub Static Site and CEWERS Static Site on Render.
4. The public news endpoint is in `server/src/index.js` at `/api/news/public`, before `app.use('/api', api)`, and is intentionally unauthenticated. If the live backend lacks this endpoint, deploy the updated `server` service too.
5. Keep the existing backend API URL environment variables.

Production builds were not run because frontend dependencies are not installed in this workspace.
