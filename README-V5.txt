NIGHT DELIVERY v5
================

What changed
------------
- Preserved the existing Night Delivery branding, app icon, Apple touch icon and manifest.
- Added a built-in User Guide accessible from the top bar. It explains map controls, one-stop and multi-stop workflows, Google Maps handoff, offline use, route optimization, and address/building labels.
- Added three route optimization modes:
  1. Shortest time: OSRM driving-time trip optimization (estimated; no live traffic).
  2. Shortest distance: OSRM road-distance matrix with nearest-neighbour ordering and 2-opt improvement.
  3. Safer turns (beta): tests a limited set of route-order alternatives and penalizes left turns and U-turns in the returned maneuver steps.
- Improved destination house-number placement: match a building's address-number tags when present; otherwise snap a geocoder point to a nearby footprint only when the candidate is close and unambiguous. Ambiguous/missing map data may still result in no label rather than a potentially incorrect label.
- Updated service-worker static cache version to nd-static-v5.

Important limitations
---------------------
- The safer-turn mode is a heuristic preference, not a safety guarantee. It tests a limited number of stop-order alternatives and uses left-turn/U-turn counts as proxies. It does not have complete signal, driveway, pedestrian, parking, traffic, weather, or road-hazard information. Always follow posted signs and local laws.
- Shortest-time optimization does not include live traffic. Google Maps can provide its own live traffic and turn-by-turn navigation after handoff.
- Building footprints and address tags vary by region and map-data coverage. Some addresses may not have a mapped footprint or exact building address tag. The app avoids inventing a number on a neighbouring building when the match is ambiguous.
- Address search and fresh route optimization require internet. Previously downloaded map tiles and locally saved routes remain available subject to device/browser storage.

Files
-----
index.html, sw.js, manifest.json, icon-512.png, apple-touch-icon.png

Install/update
--------------
Replace the previous hosted app files with these files. Keep all files in the same directory. After deployment, close and reopen the installed app; if an old version remains cached, refresh once while online so the v5 service worker can activate.

Validation
----------
JavaScript syntax check and ZIP integrity check passed. This package has not been live-tested on every phone/browser or with every regional map dataset.
