NIGHT DELIVERY v7

Key changes
- Prominent fixed User Guide button, always visible above the map controls. Opens the in-app guidebook modal.
- Route bar now contains explicit Start Live Navigation / Stop Live controls and Simulate route / Pause / Stop controls.
- Live Navigation follows the device's real GPS position, keeps the map centred and displays distance to the next unfinished stop. It provides a basic off-route warning when GPS is more than about 100 m from the planned route geometry.
- Google Maps remains the external turn-by-turn navigation provider, including voice guidance, live traffic and rerouting.
- Vehicle simulation animates the existing embedded delivery-van icon along the calculated route. It is a visual demo, not real vehicle control or GPS navigation.
- Original app icon, Apple touch icon, manifest and embedded van artwork retained.

Important limitations
- Live mode requires HTTPS (or localhost), GPS permission, and a calculated route. Location accuracy depends on the device and surroundings.
- Night Delivery does not currently provide spoken turn-by-turn instructions, lane guidance, traffic-aware rerouting or automatic route recalculation. Tap Google Maps for real turn-by-turn driving navigation.
- Off-route detection is a simple distance-to-route-geometry heuristic and can produce false alerts, especially near parallel roads, parking areas or GPS drift.
- Live GPS navigation and route calculations need connectivity for fresh routing; downloaded offline map tiles are not a substitute for a live routing engine.

Installation
Replace the hosted app files with the contents of this package in the same directory. Open the hosted app online once and reload. The service-worker cache is versioned nd-static-v7.
