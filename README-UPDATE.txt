Night Delivery — Phase 2 maintenance update

Files in this package:
- index.html (fixed offline map panel; expanded offline tile zoom coverage to z12–z17; deduplicated download URLs; guard for map-not-ready state)
- sw.js (bumped static cache version so the updated app shell is installed; existing offline map cache is preserved)
- manifest.json (unchanged)
- icon-512.png (unchanged)
- apple-touch-icon.png (unchanged)

Deployment: upload all five files to the same directory, replacing the existing index.html and sw.js. Keep the two icon files and manifest in place. Then reopen the installed app while online so the updated service worker can install.

Notes: Phase 3 multi-stop features already present in the supplied index.html were left intact; this update does not add new Phase 3 functionality. Offline downloads require an internet connection and browser storage. Address search and live route calculation still require internet.
