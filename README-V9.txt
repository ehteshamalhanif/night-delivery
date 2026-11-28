NIGHT DELIVERY V9
=================

V9 changes
- Replaced the Canada Post delivery-van marker with a neutral 2D blue location arrow.
- The location arrow rotates to the GPS heading; if the device does not provide a heading, movement between GPS fixes is used to estimate direction.
- Guidebook, Live Navigation and Simulate Route controls are now inside the Route page only. They are not shown on the live map view.
- Live and simulation controls remain visible on the Route page and are enabled after a route is calculated.
- Range is now a dropdown: 10, 20, 30, 50, 80, 100, 150 or 200 metres.
- The A/start marker is pinned to the route's original start coordinate. It no longer follows the moving GPS location.
- Exact house/building numbers returned by address search are displayed at the matched building footprint when available. For high-rises where the map vector tiles do not expose a building footprint, the number is shown at the exact geocoder address point rather than being omitted or assigned to a neighbouring building.

Important limitations
- Live Navigation is GPS map-follow with next-stop distance and a basic off-route proximity warning. It does not provide voice turn-by-turn, lane guidance, traffic-aware rerouting or automatic route recalculation. Use Google Maps for full turn-by-turn navigation.
- House/building number display depends on the address database returning an exact number. Apartment/unit numbers are not inferred. If the address provider has no number, the app cannot safely invent one.
- The location arrow orientation uses device GPS heading when available, otherwise heading inferred from movement between GPS fixes. At a standstill, orientation may remain at the last known heading.
- GPS and fresh address/route searches require HTTPS and an internet connection. Offline map tiles do not provide offline geocoding or routing.

Deployment
- Extract this ZIP and upload the six files directly into the website's app/root folder, replacing the existing files. Do not upload the enclosing folder.
- Reload the site in Safari while online. Service worker cache is versioned nd-static-v9.
