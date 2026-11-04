# geoXML3

Vendored from https://github.com/geocodezip/geoxml3, `polys/geoxml3.js` on 2026-11-04.
Apache 2.0; original copyright notices are retained. See [license](geoxml3-LICENSE.txt).

ASL loads this script only when a Google Maps KML layer is requested.
ZIP extraction and sanitized descriptions are handled by ASL's shared KML module.
Ground overlays use Google's native GroundOverlay through the parser callback;
ProjectedOverlay.js is not required.
