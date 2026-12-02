# Version 3.9.0 Deployment

1. Update the repository from this archive.
2. Deploy the Hub frontend (`client`) to apply the dashboard header and knowledge card layout changes.
3. Deploy the CEWERS frontend (`cewers`) to apply My Reports alignment and printable Peace Actions/Responses reports.
4. Deploy the backend (`server`) to apply the admin rejection deletion behavior.
5. Verify:
   - Submit a test material and reject it as an admin; confirm it no longer appears in the knowledge base and the audit log records the rejection.
   - Open Hub dashboard and knowledge repository.
   - Open CEWERS My Reports and confirm date/status/priority filters and the right-aligned List/Map/count row.
   - On Peace Actions and Responses, set filters, open Printable report/PDF, select sorting/grouping and use Print or Save as PDF.

The source archive contains no production secrets. Keep Render environment variables and MongoDB credentials in the deployment environment.
