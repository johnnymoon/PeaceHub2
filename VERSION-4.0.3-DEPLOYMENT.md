# Version 4.0.3 deployment

Deploy the **Hub backend**, **Knowledge Hub frontend**, and **CEWERS frontend**.

1. Update the source repository from this ZIP and retain your existing `.env`/Render environment settings.
2. Install packages from the project root if required: `npm install`.
3. Run locally with `npm run dev:all`.
4. Push to GitHub and deploy:
   - PeaceHub API backend
   - Knowledge and Learning Hub frontend
   - CEWERS frontend

## Event data
Events use the existing MongoDB `NewsItem` collection with `kind='event'`; no new database or collection is required. Existing news records without a `kind` field continue to appear as news. The backend adds:
- `GET /api/events/public` for the public landing page
- `GET /api/events` for authenticated event retrieval
- `POST /api/events` for dashboard event capture

Test event creation from the Hub dashboard, then confirm it appears under the Events tab and is filtered by state.

## CEWERS response location
Select a report in the Record response form. State, LGA, community and report coordinates are copied into the response. If the report has no coordinates but includes a state and LGA, the existing LGA coordinate lookup is attempted.

Run `npm run dev:all` and verify the Hub home page, Dashboard event capture, Knowledge listing, CEWERS dashboard and response creation.
