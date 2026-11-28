NIGHT DELIVERY — PHASE 3 UPDATE

Included: index.html, sw.js, manifest.json, icon-512.png, apple-touch-icon.png.

Phase 3 capabilities retained and checked in the code:
- Multiple stops (up to 25) and editable stop order
- Suggested visit order using OSRM trip service
- Route drawing and route summary
- Done / undo stop marks
- Save and load named routes in local device storage
- Google Maps handoff for the next batch of up to 8 pending stops
- Offline map tile download and service-worker caching

Fixes in this build:
- Selecting a destination sets the map camera as user-controlled so a late GPS update cannot snap it back to the current location.
- Destination house-number marker is rendered from the verified geocoder result as a separate high-contrast marker, independent of the neighbourhood house-number glow radius.
- Address search uses Nominatim first and Photon as a fallback; when a house number is typed, results must return that exact house number. No neighbouring number is substituted.
- Service-worker static cache version bumped so the installed app can receive the update.

Deployment:
1. Back up the current app files.
2. Replace index.html and sw.js with these versions.
3. Keep the supplied manifest and both original icon images unchanged.
4. Open the hosted app online, reload, and allow the service worker to update. On iPhone, close and reopen the installed app if it still shows the old version.
5. Test adding a destination, adding multiple stops, Find route, Suggest order, Done/undo, Save/Load, Google Maps, and offline tiles.

Notes: Routing (OSRM) and geocoding (Nominatim/Photon) require internet. Exact address matching depends on provider house-number data. A picked map point has no verified house number unless supplied by map data. This package has code-level validation only; live iPhone testing remains necessary.
