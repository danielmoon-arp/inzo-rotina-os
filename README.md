# INZO Rotina OS

Progressive Web App for personal routine planning. The site is served as static files; personal routine data is saved in the browser on the device and is not synchronized to a server.

## Open on a tablet

1. Open the GitHub Pages address in the tablet browser.
2. Keep the connection available for the first visit so the app and Bible data can load and be cached.
3. Use the browser menu to choose **Add to Home screen** or **Install app**.
4. Open INZO from the new home-screen icon. Previously cached files can then work offline.

Browser support for notifications and speech features varies by device. Allow permissions only if you want to use those features.

## Files

- `index.html`, `app.css`, `app.js` — app interface and behavior
- `bible.json` — Bible text bundled with the app
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png` — PWA installation and offline cache

The app does not have an account or cloud backup. Clearing browser/site data can erase locally saved routine information; export a backup from the app before changing or resetting the device.
