# Version 3.9.0 — Hub rejection cleanup, layout refinements and printable operational reports

## Changes
- Rejected Hub materials are now permanently removed from the Content collection after the admin rejection is audited. Uploaded material files are also removed from the configured upload directory.
- Dashboard welcome/header bottom spacing reduced.
- Knowledge repository cards display Thematic, Category, User and Date as stacked field labels above their values.
- CEWERS My Reports: date/status/priority filters occupy their own full-width row; List view, Map view and record count sit together on a separate right-aligned row.
- CEWERS Responses and Peace Actions: added printable report/PDF controls.
- Printable Responses and Peace Actions reports include the filtered data and allow sorting by date/title/state/priority and grouping by state/category/status/priority/agency or organisation. The browser print dialog can save the output as PDF.

## Important
Rejecting a Hub material now deletes it from the database, rather than retaining a rejected record. The review action is recorded in the audit log before deletion. Files are removed from the server upload directory; if uploads are stored externally, external storage cleanup must be configured separately.
