# Version 3.8.8 — Public news, knowledge metadata and CEWERS layout

## Knowledge & Learning Hub
- Landing-page news and slider data use a public Axios client that does not attach a stored login token.
- Landing news remains accessible without signing in and loads from `/api/news/public`.
- Knowledge metadata is arranged as thematic areas on their own line, category on its own line, contributor and date together, contributing organisation on its own line, then the existing action links.

## CEWERS
- Report details show the report title in place of “Report information”.
- Removed “Back to reports”; the report action is labelled “End Report”.
- List/Map controls and report count are on their own line below date/status/priority filters.
- Date, status and priority controls expand across the available row width.
- Responders, Peace Actors and Conflict Groups search/state/LGA filters align on one desktop row and wrap responsively.
- Administration links are displayed in a table with title, description and an Open button.
