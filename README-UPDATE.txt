Night Delivery – House Number Visibility Update (Phase 2)

What changed
- House-number labels now appear from zoom level 15 instead of 16.
- The house-number search radius is at least 60 m around the current location, selected start, and pending destination stops. This helps when the geocoded destination pin and mapped house-number label are slightly offset.
- Selecting a start or destination search result now zooms the map to that point so its nearby house numbers can be inspected.
- The selected building-glow ring remains at the user's chosen range.
- Service-worker static cache version was incremented so the updated app shell can install. The offline map cache name was kept unchanged to preserve previously downloaded map tiles.

Icon and app identity
- Night Delivery name and both existing icon files are unchanged.

Install
1. Back up the currently deployed app.
2. Replace index.html and sw.js with these versions.
3. Keep manifest.json, icon-512.png, and apple-touch-icon.png unchanged.
4. Open the app online once and reload it to allow the service worker to update.
5. Search/select a destination and confirm the map zooms to it and displays nearby house-number labels.

Note
House numbers are supplied by the OpenFreeMap vector tiles. Coverage depends on the underlying OpenStreetMap data; an address number cannot be displayed if the map data provider has no house-number feature for that location. This update improves visibility and proximity filtering but cannot create missing map data.
