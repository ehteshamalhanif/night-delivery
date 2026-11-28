PARCELPILOT v10.1 — BRANDING UPDATE
=================================

This is a branding refresh of the v10 feature release. The app is now named ParcelPilot and includes a new parcel-delivery/navigation icon. The existing v10 functionality is retained.

Included features
-----------------
- Three bottom navigation pages: Route, Live View, and Address Scan.
- Address Radar queries OpenStreetMap Overpass for mapped house/building address points within the selected scan radius around the moving GPS position.
- Address results are sorted by distance and shown on the map and in a nearby-address list.
- Left/right is estimated relative to GPS course/observed movement. It is marked Side unclear when heading is unavailable or the user is stationary.
- The existing radius selector (10 m to 200 m) controls the nearby scan and existing building highlight ring.
- Route planning, route optimization, Guidebook, simulation, GPS follow, Google Maps handoff, offline map tiles, and the blue location arrow are retained.

Address data limitations
------------------------
- Nearby address scan depends on OpenStreetMap address coverage and the public Overpass API. Some buildings, apartment towers, private complexes, and unit/suite numbers may not be mapped.
- For ways/relations, Overpass returns a centre coordinate; it is a mapped building-centre approximation, not a guaranteed entrance or exact door location.
- Address points and map labels are informational. GPS error and incomplete map data can affect the apparent distance/side.
- The app refreshes the scan after meaningful GPS movement and periodically while open. It does not guarantee a real-time update at every metre.
- The scan requires internet access. Previously cached map tiles may remain visible offline, but new nearby-address queries cannot be made offline.

Live navigation limitations
----------------------------
- In-app live mode follows GPS and provides route progress; it does not provide spoken turn-by-turn directions, lane guidance, traffic-aware rerouting, or automatic route recalculation. Use Google Maps for those features.
- This is a mobile web app. GPS tracking while the app is backgrounded or the iPhone is locked is subject to iOS Safari/PWA restrictions. Keep the app open for continuous scanning.

Install/update
--------------
1. Extract this ZIP.
2. Upload the six app files directly into the website's app root (not inside an extra folder), replacing the previous release: index.html, sw.js, manifest.json, icon-512.png, apple-touch-icon.png, and this README.
3. Open the site in Safari and refresh. If the old name/icon remains, remove the old Home Screen shortcut, clear that website's stored data, reopen the site, and add it to the Home Screen again.

Note: v10.1 is a branding/package update; the address scan and navigation behavior remain the v10 implementation.
