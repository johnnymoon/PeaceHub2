# Version 3.8.3 – Hub Dashboard, Landing Page and News Management

## Knowledge & Learning Hub
- Added a CEWERS shortcut to the Dashboard header, alongside Add Material and Add News.
- Moved Add Material and Add News actions to the top-right of the Dashboard header.
- Removed the Dashboard tools panel and its former-position buttons.
- Removed the CEWERS link from the public landing-page navigation.
- Moved partner logos to the landing-page footer and aligned them horizontally in one row.
- Made Peace Hub and CEWERS brand/logo areas link to their respective home routes, including login screens.

## News Management
- Changed Add news item to open a modal popup; editing an existing item uses the same popup.
- Added a visible, editable Google News RSS feed URL field.
- Added a Save feed URL action and made the import action use the saved/current URL.

## Backend
- Added authenticated GET/PUT endpoints for reading and saving the Google News RSS feed URL in the Settings collection.
- Updated the Google News import endpoint to use the configured feed URL, while retaining the default feed when no custom URL is saved.
