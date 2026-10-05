// Standard OSM tiles need no API key. Respect normal browser caching and visible attribution.
// Switch to a dedicated provider if traffic outgrows the public tile service policy.
export const MAP_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const MAP_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';
