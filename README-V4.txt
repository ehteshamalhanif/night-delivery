NIGHT DELIVERY v4

Changes
- Destination house-number labels are now placed only when the selected address coordinate falls inside a loaded building footprint. The label is placed inside that footprint. If no matching footprint is available in the loaded map tiles, the app intentionally hides the number rather than placing it on a road or neighbouring property.
- Building labels are refreshed as vector building tiles load and when the map becomes idle.
- Suggest order uses OSRM's driving-time-based trip optimization (not straight-line nearest-neighbour sorting), keeps the start fixed, and recalculates the driving route after applying the suggested order.
- Service-worker static cache version bumped to v4 so installed apps fetch the updated files.

Important limitations
- Building footprint and address data depend on OpenStreetMap/OpenFreeMap coverage. Some houses may not have mapped building polygons or exact house-number coordinates. In those cases the label is suppressed rather than guessed.
- Route optimization and address lookup require internet. Estimated drive times depend on the public OSRM routing data and are not live traffic-aware. For true traffic-aware optimization, a traffic-enabled routing provider/API would be required.
- Please test on the deployed iPhone app. This package received syntax and archive checks, not live-device validation.

Install
1. Back up the current app.
2. Replace index.html and sw.js.
3. Keep manifest.json, icon-512.png and apple-touch-icon.png unchanged.
4. Open the hosted app online, reload, then close and reopen the installed app.
