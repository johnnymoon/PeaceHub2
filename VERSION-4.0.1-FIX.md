# Version 4.0.1 — Forum JSX fix

Fixed the Reply button in `client/src/pages/ForumPage.jsx`. The click handler now uses a block callback so both setting the reply target and pre-filling the reply text execute inside the callback.

This fixes the Vite/esbuild parse error:
`Expected "}" but found ";"`

The npm `esbuild` install-script approval warning is separate. If npm has blocked the install script, approve it using the npm command shown in the install warning, then reinstall dependencies.
