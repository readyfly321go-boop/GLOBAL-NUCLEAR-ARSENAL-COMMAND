// Geographic coordinates & ISO 3166-1 numeric codes (matching world-atlas countries-110m)
// for the nine nuclear-armed states.

export const COUNTRY_GEO = {
  RU: { isoNumeric: '643', focus: [58.0, 75.0], marker: [55.75, 37.62], zoom: 2.85, color: '#FF4D4F' },
  US: { isoNumeric: '840', focus: [39.5, -98.5], marker: [38.9, -77.04], zoom: 2.75, color: '#3FD8EA' },
  CN: { isoNumeric: '156', focus: [35.8, 104.2], marker: [39.9, 116.4], zoom: 2.7, color: '#F59E0B' },
  FR: { isoNumeric: '250', focus: [46.6, 2.2], marker: [48.85, 2.35], zoom: 2.35, color: '#38BDF8' },
  UK: { isoNumeric: '826', focus: [54.0, -2.5], marker: [51.51, -0.13], zoom: 2.35, color: '#818CF8' },
  IN: { isoNumeric: '356', focus: [21.5, 78.9], marker: [28.61, 77.21], zoom: 2.55, color: '#3FD8EA' },
  PK: { isoNumeric: '586', focus: [30.3, 69.3], marker: [33.68, 73.05], zoom: 2.45, color: '#3FD8EA' },
  IL: { isoNumeric: '376', focus: [31.5, 34.8], marker: [31.77, 35.21], zoom: 2.35, color: '#F2A154' },
  KP: { isoNumeric: '408', focus: [40.0, 127.1], marker: [39.04, 125.76], zoom: 2.4, color: '#F2A154' },
};

export const ISO_TO_COUNTRY_ID = Object.fromEntries(
  Object.entries(COUNTRY_GEO).map(([id, g]) => [g.isoNumeric, id])
);

/**
 * Convert geographic latitude/longitude (degrees) to 3D Cartesian coordinates on a sphere.
 * Matches standard Three.js SphereGeometry UV mapping where lon=0 faces +X?
 * Let's verify: in Three.js SphereGeometry(r, w, h):
 *   x = -r * cos(phi) * sin(theta)
 *   y =  r * cos(theta)
 *   z =  r * sin(phi) * sin(theta)
 * With equirectangular texture where u=0.5 (lon=0) is at phi = PI:
 *   latLonToVec3(lat, lon, r):
 *   phi = (90 - lat) * PI / 180
 *   theta = (lon + 180) * PI / 180
 *   x = -r * sin(phi) * cos(theta)
 *   y =  r * cos(phi)
 *   z =  r * sin(phi) * sin(theta)
 */
export function latLonToArray(lat, lon, radius = 1) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return [x, y, z];
}
