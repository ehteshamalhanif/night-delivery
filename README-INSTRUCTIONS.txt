PARCELPILOT ILLUSTRATED GUIDEBOOK UPDATE

Files:
- GUIDEBOOK-REPLACEMENT.html: replace the existing guideSheet block in index.html.
- sw.js: updated service worker cache version, to refresh the app shell.

GitHub steps (iPhone or desktop):
1. Open https://github.com/ehteshamalhanif/night-delivery
2. Open index.html and choose Edit (pencil).
3. Find <div class="sheet" id="guideSheet" hidden>.
4. Replace that entire guideSheet block through its matching closing </div>, immediately before the MapLibre script tag, with GUIDEBOOK-REPLACEMENT.html.
5. Commit to main.
6. Open sw.js, choose Edit, replace its entire contents with the included sw.js, and commit.
7. Reopen ParcelPilot while online. If cached, close Safari and reopen.

The diagrams are inline SVG and require no additional image files.
The GitHub integration write attempt was blocked; this package is for manual upload.
