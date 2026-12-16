# darb-fleet-eg.github.io

Darb fleet and road-safety web app.

## Data licence notice (OpenStreetMap / ODbL)

`rl-data.js` is a derived database of OpenStreetMap data. It holds motorway and trunk road segments in Egypt that have an explicit `maxspeed` tag, built on 2026-12-15 from the Geofabrik `egypt-latest.osm.pbf` extract.

Contains information from OpenStreetMap, (c) OpenStreetMap contributors: https://www.openstreetmap.org/copyright

Made available under the Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/

You may copy, distribute and adapt `rl-data.js` under the ODbL, keeping this notice. The values are tags recorded by contributors. They are not verified road signs and are general limits, not truck limits.

## Data licence notice (OpenStreetMap / ODbL) - `data.js`

`data.js` is also a derived database of OpenStreetMap data, made available under the Open Database License (ODbL) 1.0:
https://opendatacommons.org/licenses/odbl/1-0/

Contains information from OpenStreetMap, (c) OpenStreetMap contributors: https://www.openstreetmap.org/copyright

Rebuilt on 2026-12-16 from OpenStreetMap via the Geofabrik Africa extract (OSM base 2026-12-15T21:21:14Z):

- `window.BAKED` - point features: `c` = speed camera / maxspeed enforcement, `k` = checkpoint, `t` = toll booth (`barrier=toll_booth`, point or area centre, refreshed in this build: 375 points).
- `window.RLXC` - railway level crossings (`railway=level_crossing`, new in this build: 4,268 unique points).

These are positions recorded by contributors on the map. They are not live status: a toll gate or level crossing may be open, closed, moved or gone. They are not verified signs and imply no truck-specific restriction. You may copy, distribute and adapt `data.js` under the ODbL, keeping this notice.
