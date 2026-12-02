# Version 4.0.0 Deployment

1. Replace/update the repository with the contents of this ZIP.
2. Commit and push to the GitHub repository connected to Render.
3. Deploy the **PeaceHub backend** service and the **Knowledge & Learning Hub frontend** static site.
4. No CEWERS frontend redeployment is required.
5. Test after deployment:
   - Sign in and open Dashboard.
   - Click **Discussion Forum** immediately beneath **CEWERS**.
   - Create a discussion, open it, post a reply, like and save it.
   - Test topics, search, My Discussions, Saved Posts, groups and member directory.
   - Upload an attachment and verify it opens.
6. Forum endpoints are mounted at `/api/forum`; they require the existing Hub JWT authentication.
7. Forum uploads are stored under `UPLOAD_DIR/forum`. On Render, use durable object storage or a persistent disk if files must survive redeployments. The forum database collections are created automatically by Mongoose.

Frontend build check should be run with `npm install --prefix client && npm run build --prefix client`; backend syntax check with `node --check server/src/routes/forum.js` and `node --check server/src/index.js`.
