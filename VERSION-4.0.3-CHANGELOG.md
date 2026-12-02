# Version 4.0.3 — Hub and CEWERS improvements

## Knowledge and Learning Hub
- Dashboard Forum shortcut now uses the same secondary button style and color as CEWERS and is captioned FORUM.
- Admin menu and its Content, Users and Settings submenus are collapsed by default.
- Knowledge listing labels use a consistent small bold style matching the Contributing organisation label.
- Thematic occupies its own line; Category, User and Date are arranged in aligned label/value columns.
- View details, Download and Open link actions are moved beneath the content-type icon and label.
- Landing-page Filter by state card is shorter; explanatory text removed and filter icon placed beside the title.
- News and Events tabs added to the landing page; News is selected by default.
- State filter applies to both news and events.
- Dashboard includes Add Events directly beneath Add News.
- Events are stored in the existing NewsItem collection using `kind='event'`, with public and authenticated API endpoints.

## CEWERS
- Dashboard has a red Report incident button next to Refresh, linking to the Reports page.
- Selecting a report when recording a response copies the report's state, LGA, community and available coordinates. If coordinates are missing but state/LGA exist, the existing LGA coordinate lookup is used.
- Knowledge and Forum links are added to the sidebar, with Forum immediately below Knowledge.
- Admin navigation is collapsed by default.
