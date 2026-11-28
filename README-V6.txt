NIGHT DELIVERY v6

Updates from v5
- Prominent 📖 User Guide button in the top bar. It opens a full guidebook dialog with sections for map controls, single-stop and multi-stop workflows, Google Maps handoff, offline behavior, optimization methods, and building/address labels. Close, backdrop tap, and Escape key dismiss the guide.
- Vehicle route simulation using the existing embedded delivery-van image asset. After calculating a route, open the route bar and tap Simulate. The van animates along the actual route geometry. Pause/resume and stop controls are provided.
- Simulation is visual playback at approximately 30x estimated route time (clamped to 12–90 seconds); it does not drive the vehicle, alter GPS, provide live navigation, or replace Google Maps. On stop, the vehicle marker returns to the latest GPS position when available.
- Existing branding, manifest, icon assets, map styling, address/building matching and three optimization modes retained.

Install/update
Replace the hosted files with the contents of this ZIP in the same app directory. Open the app online once to receive the nd-static-v6 service worker cache.

Validation
JavaScript syntax and ZIP integrity are checked. The app has not been live-tested on every browser/device or across all map regions.
