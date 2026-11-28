Night Delivery — Phase 2 address-number correction

What changed
- Address searches now request structured address details from Nominatim.
- If the typed address begins with a house number (for example, "361 Wheeler St"), search results are restricted to an exact house-number match. A nearby address with a different or missing house number is not offered as a substitute.
- Verified destination house numbers are stored with the stop and drawn as a dedicated map label at the geocoded destination coordinate.
- Vector-tile house-number labels remain limited to the selected radius around the live GPS position, rather than being widened around destination points.
- Existing Night Delivery branding, icon files, manifest, route workflow, and offline map behaviour are retained.

Important data limitation
The exact destination number is shown only when the address search provider returns a verified house_number value. If OpenStreetMap/Nominatim has no exact address record for an address, the app now reports no exact match instead of silently selecting a neighbouring property. Check the full street and city spelling or correct the address data in OpenStreetMap.

Install
1. Back up the current app folder.
2. Replace index.html and sw.js with the files in this package.
3. Keep manifest.json, icon-512.png, and apple-touch-icon.png. The supplied copies are unchanged.
4. Open the app while online and reload it so the new service worker (nd-static-v3) activates.
5. Search for the full destination address, e.g. 361 Wheeler St, [City]. Select the exact result.

Validation
- JavaScript syntax checked with Node.js.
- ZIP package includes index.html, sw.js, manifest.json, icon-512.png, apple-touch-icon.png, and this README.
- Live geocoder and iPhone/Safari behaviour still require on-device testing.
