# Deploying Version 3.8.4

This update changes both the Knowledge Hub frontend and the API.

1. Deploy the updated `server` directory to the existing Render API service. The server package now includes `pdf-parse`, `mammoth` and `sanitize-html`; Render should install these from `server/package.json`.
2. Deploy the updated `client` directory to the Knowledge Hub Static Site.
3. CEWERS has no feature changes in this version, but its package version is aligned to 3.8.4.
4. Sign in to the Hub and open **Share knowledge**. Confirm the Category dropdown loads and the Manage button can add/rename categories.
5. Test Article and Post content using the toolbar.
6. Upload a text-based PDF or DOCX, click **Extract text to excerpt**, edit the excerpt if needed, and submit. Search the Knowledge page for a distinctive phrase from the excerpt.
7. Confirm material titles open their details page and formatted article content displays correctly.
8. Check Admin menu groups: Content, Users and Settings.

Text extraction supports PDF, DOCX, TXT and RTF. Scanned/image-only PDFs are not OCR processed and will require OCR software or a text-based source document.
