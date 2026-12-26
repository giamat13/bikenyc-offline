# BikeNYC Offline Mirror

Offline mirror of **[Ride a bike through New York (`bikenyc.netlify.app`)](https://bikenyc.netlify.app/)**.

> **Original site:** [https://bikenyc.netlify.app/](https://bikenyc.netlify.app/)
> Offline mirror by [markldn](https://github.com/markldn/bikenyc-offline). Hosted at <https://bikenyc.giamat13.com>.
> All credit for the game goes to its original author and the open map/asset contributors listed in `files/credits__index-*.html` and `files/notices-*.txt`.

## Screenshots

| Street level (Flatiron) | Aerial Manhattan |
| :---: | :---: |
| ![Riding past the Flatiron Building](screenshots/street-flatiron.jpg) | ![Aerial view of Manhattan](screenshots/aerial-manhattan.jpg) |

*Offline boot verification (headless Chrome):*

![Offline mirror loading aerial Manhattan map](screenshots/offline-loading.png)

## Run Offline

Serve the repository root over HTTP (ES modules and Web Workers will not run from `file://`):

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Contents

- `index.html` — entry point with inline `globalThis.__fwFiles` manifest (802 logical asset entries)
- `code/` — 264 ES-module JavaScript chunks and 24 Web Workers
- `files/` — `.crate` bundles, `.bin` world/model chunks, AVIF textures, audio, manifests, and attribution notices
- `screenshots/` — street view, aerial cover, and offline boot capture

## Open Data Credits (from `files/world__manifest-*.json`)

- **OpenStreetMap** (`ODbL-1.0`) — © OpenStreetMap contributors
- **Overture Maps Foundation** (`ODbL-1.0; CDLA-Permissive-2.0`)
- **NYC Open Data** — planimetric kerbs, elevation points, tax lots (PLUTO), street tree census, ramp survey, landmark designations
- **USDA NAIP** — roof colours from aerial imagery (public domain)
- **USGS** — elevation data (public domain)
- **MTA** — subway entrance positions (not affiliated with or endorsed by the MTA)
- **Lyft Bikes and Scooters, LLC** — bike share station data (not affiliated with or endorsed by the provider)

## Drone

The fifth vehicle (`O`, or Settings > Vehicle) is a drone you fly. `W`/`S` and `A`/`D` move it, the mouse turns it, `Space` climbs, `C` descends, `Shift` goes faster and `V` switches between its camera and the view from behind. On a phone, Up and Down buttons appear while it is in use. It stops at walls, lands on streets and roofs, and climbs to 400 m. The model and its sound are made in code, so there is no file to download.

## Motorcycle model

[Harley-Davidson Seventy-Two HD FXT 2015](https://sketchfab.com/3d-models/harley-davidson-seventy-two-hd-fxt-2015-15e67a3076494bb99ba7504c9913ceb5) by Alex.Ka., [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). `files/moto-seventy-two-v2.glb`

## Cabin models

[Car interior](https://sketchfab.com/3d-models/c5f830a811af4917972de8fa47949de9) by Gerhald and [City Bus - rigged](https://sketchfab.com/3d-models/36646fcf41da498ca24a02f4b6fb1d95) by grox777 (windows removed; car sun visors removed and windscreen raised), both CC BY 4.0. `files/cabin-car-v3.glb`, `files/cabin-bus-v2.glb`
