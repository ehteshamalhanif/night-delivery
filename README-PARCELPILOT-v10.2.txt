PARCELPILOT v10.2 — MAINTENANCE + LIVE DISPLAY UPDATE
=====================================================

Changed files in this package
-----------------------------
- index.html — targeted fixes for GeoJSON redraws, map controls layout, Overpass retry/timeout, nearest street-point opt-in, segment-based off-route checks, safer-turn request spacing, wake lock, GPS freshness warning, guide/privacy wording, and version label.
- sw.js — bumped static app-shell cache to nd-static-v10-2-parcelpilot.
- manifest.json — ParcelPilot v10.2 description.
- icon-512.png and apple-touch-icon.png — new full-bleed, text-free ParcelPilot artwork.

What changed
------------
1. Stop GeoJSON sources now compare serialized feature data before setData(), avoiding repeated map-source updates when nothing changed. Building source features are queried for destination labels only when at least one stop has a house number.
2. Locate / scan radius / colour controls move upward when the route bar is visible, leaving room above the bottom navigation tabs on narrow screens.
3. Offline vector-tile downloads use zoom levels 12–14 (OpenFreeMap vector tiles available to this app's source).
4. Locate and stopping live navigation/simulation reset map bearing and pitch to 0.
5. Off-route distance is measured to the closest route segment, not only route vertices.
6. Address Scan tries Overpass API plus two mirrors, with a 10-second timeout per server. Failed scans retain the last successful results and show an error on Live View and Address Scan.
7. Safer-turn OSRM requests are spaced at least 1.1 seconds apart; throttling/failure is surfaced in the status message.
8. If no exact house number is found, the app offers an explicit “Use nearest street point” action. It is never selected automatically; verify the location manually.
9. The guide explains that GPS is sent to Overpass about every 12 seconds and address/route searches go to Nominatim, Photon and OSRM.
10. Top status label is “Live · v10.2”; service worker cache updated.
11. App icons are full-bleed artwork without text or white corner padding.
12. Screen Wake Lock is requested when Live Navigation or Simulation starts and released when they stop/finish. It is reacquired after visibility returns or an unexpected release. Unsupported/denied wake lock displays an Auto-Lock warning. A GPS freshness warning appears after 20 seconds without a GPS update during Live Navigation.

Important iPhone limitation
---------------------------
iOS may pause a web app when the screen is locked or when you switch to another app. Wake Lock can request that the display stay awake while ParcelPilot is active, but it cannot guarantee that iOS will keep the web app running, and it does not provide background GPS tracking. Keep ParcelPilot in the foreground. If the screen still sleeps, set Settings > Display & Brightness > Auto-Lock > Never for the delivery session (and restore your preferred setting afterward).

Upload/update steps (GitHub Pages)
----------------------------------
1. Download and unzip this package on a computer, or use the Files app on iPhone to open the ZIP.
2. Open your repository: https://github.com/ehteshamalhanif/night-delivery
3. Open the repository's main file list. Make sure you are on the branch used by GitHub Pages (usually main).
4. Upload/replace these five files in the same folder as the existing index.html: index.html, sw.js, manifest.json, icon-512.png, apple-touch-icon.png. Do not put them inside a new subfolder.
5. Also upload/replace README-PARCELPILOT-v10.2.txt if you want the release notes stored in the repository. The previous README file is not needed by the app itself.
6. Commit the changes to the Pages branch. Wait for GitHub Pages to finish publishing.
7. On iPhone, open the website in Safari while online and refresh it. If it still shows the old version, close the Home Screen app, open Safari and reload the site, wait a minute, then reopen the Home Screen app. If the old icon remains, remove the Home Screen shortcut and add it again from Safari.

6-step iPhone test checklist
----------------------------
1. Open ParcelPilot and confirm the top label reads “Live · v10.2” and the new icon is displayed on the Home Screen after re-adding it if needed.
2. Add a short route with several stops. Confirm the route bar appears and Locate, Scan radius and Mixed remain visible above the bottom tabs on a 375px-wide iPhone; repeat with no route bar.
3. Tap Locate after rotating/tilting the map and confirm the map returns to north-up, flat view. Start and stop Live Navigation and Simulation; confirm both stop with bearing/pitch reset.
4. Run Address Scan while online. Confirm results refresh; if Overpass is unavailable, confirm the last good results remain and the error appears on Live View and Address Scan. Exact-number search should offer the clearly labelled nearest-street-point button only when no exact match exists.
5. Download an offline map area and confirm it completes with the reduced zoom range. Try Safer turns and confirm the app spaces requests and reports service throttling if encountered.
6. Start Live Navigation, keep ParcelPilot open in the foreground for 5 minutes, and confirm the screen stays awake. Also check the status if GPS is interrupted. This does not test background tracking: iOS may pause the app when locked or switched away.

Testing performed by the package builder
----------------------------------------
JavaScript syntax and targeted simulated logic checks are run separately before delivery. Map rendering, live GPS, Screen Wake Lock behavior, iOS Auto-Lock behavior, background suspension, and the 5-minute physical iPhone test cannot be confirmed from this development environment; please complete the checklist on your device.
