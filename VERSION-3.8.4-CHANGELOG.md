# Version 3.8.4 – Knowledge Content, Excerpts and Admin Navigation

## Knowledge & Learning Hub
- Changed the primary navigation and page heading from “Knowledge Repository” to “Knowledge”.
- Made each knowledge material title clickable to open its content details page.
- Changed the Add Material category field from free text to a dropdown populated from a persisted category list.
- Added category management controls to add, rename and delete content categories.
- Added a simple rich-text editor for Article and Post body content.
- Added a searchable Excerpt field to the contribution form and content model.
- Added server-side text extraction from PDF, DOCX, TXT and RTF uploads, placing up to the first 500 words into the editable excerpt field.
- Added excerpt and category to Knowledge search matching.
- Sanitized rich-text HTML before saving and render the sanitized formatted content on the details page.

## Admin menu
- Reorganized Admin into three nested groups:
  - Content: Approvals, News Management, Landing Page Slider
  - Users: User Management, User Invitations, Organisation Management, Access Control
  - Settings: Administrative Dashboard, Settings

## Backend dependencies
- Added pdf-parse, mammoth and sanitize-html for text extraction and safe rich-text handling.
