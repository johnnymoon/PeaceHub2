# Version 4.0.0 — Integrated PeaceHub Discussion Forum

## New forum
- Added a dedicated authenticated discussion forum integrated into the Knowledge and Learning Hub.
- Dashboard shortcut appears directly beneath the CEWERS shortcut.
- Forum home follows the supplied PeaceHub Forum mockup: forum hero/search, discussion list, topic navigation, thread detail and new-discussion form.
- Topics: Early Warning & Alerts, Conflict Prevention, Responses & Security, Peace Actions, Community Engagement, M&E and Learning, Tools and Resources.
- Recent, Trending, Most Viewed and Unanswered views.
- Search by discussion title, content, topic and tags.
- Create discussions, add tags, upload up to five attachments (20 MB each), reply, like, save/bookmark, resolve, report and delete own discussions.
- Groups: create groups and join/leave.
- Members directory and link to Hub resources.
- Responsive desktop and mobile layouts.
- Forum data uses MongoDB models and the existing Hub authentication/user/organisation system.

## Deployment
Deploy the Hub frontend and backend. CEWERS frontend is unchanged.
The backend creates the forum collections automatically through Mongoose when first used.
Ensure `UPLOAD_DIR` points to durable storage if forum attachments must persist across server restarts/redeployments.
