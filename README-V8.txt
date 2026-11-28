NIGHT DELIVERY v8

This package is structured for deployment: index.html, sw.js, manifest.json and both app icons are at the ZIP ROOT. Upload/replace these files in the same public web directory that currently serves Night Delivery. Do not upload the enclosing folder as a nested directory.

Visible controls
- A fixed amber “📖 Guidebook” button is displayed at the top-right on the initial map screen and opens the built-in guidebook.
- A permanent bottom action dock is displayed on the initial map screen. “Live navigation” and “Simulate route” are visible immediately; they remain disabled until a route is calculated.
- To enable the two route tools: tap Route, add a destination, then tap Find route. The permanent dock buttons then become active.
- Live navigation follows the phone GPS, centres the map and shows distance to the next unfinished stop. The simple off-route alert is a heuristic.
- Simulation animates the existing embedded Canada Post delivery-van icon along the calculated route. It is a visual demo only.

Important limitations
- Live mode requires HTTPS (or localhost), GPS permission, and a calculated route.
- Night Delivery does not provide spoken turn-by-turn instructions, lane guidance, traffic-aware rerouting or automatic route recalculation. Use Google Maps for actual turn-by-turn driving navigation, voice prompts, live traffic and rerouting.
- Off-route detection uses approximate proximity to route geometry and can produce false alerts.
- Fresh address searches and route calculations require internet. Downloaded map tiles do not provide offline route calculation.

Update/cache instructions
- The service-worker cache is versioned nd-static-v8.
- After deploying, open the site in Safari while online and refresh it. If the Home Screen app still shows the old version, close it, remove the Home Screen shortcut, clear the website data for that domain in iPhone Settings > Safari > Advanced > Website Data, reopen the URL in Safari, then add it to the Home Screen again if desired.

Original app icon, Apple touch icon, manifest, and embedded delivery-van artwork are retained from v7.
