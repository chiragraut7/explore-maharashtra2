// Straight-line ("as the crow flies") distances between a guide's map pin and major cities.
// Computed from coordinates only; never presented as road distance or travel time.

export interface City { id: string; name: string; reference: string; lat: number; lng: number; }

export const CITIES: City[] = [
  { id: 'pune', name: 'Pune', reference: 'Shivajinagar', lat: 18.5308, lng: 73.8475 },
  { id: 'mumbai', name: 'Mumbai', reference: 'Chhatrapati Shivaji Maharaj Terminus', lat: 18.9400, lng: 72.8353 },
  { id: 'nashik', name: 'Nashik', reference: 'city centre', lat: 19.9975, lng: 73.7898 },
  { id: 'kolhapur', name: 'Kolhapur', reference: 'city centre', lat: 16.7050, lng: 74.2433 },
  { id: 'chhatrapati-sambhajinagar', name: 'Chhatrapati Sambhajinagar', reference: 'city centre', lat: 19.8762, lng: 75.3433 },
  { id: 'nagpur', name: 'Nagpur', reference: 'city centre', lat: 21.1458, lng: 79.0882 },
];

export const getCity = (id: string) => CITIES.find(city => city.id === id);

export interface Point { lat: number; lng: number; }

const radians = (degrees: number) => degrees * Math.PI / 180;

export function distanceKm(from: Point, to: Point): number {
  const dLat = radians(to.lat - from.lat);
  const dLng = radians(to.lng - from.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(radians(from.lat)) * Math.cos(radians(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

const DIRECTIONS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];

/** Compass direction of `to` as seen from `from`. */
export function direction(from: Point, to: Point): string {
  const y = Math.sin(radians(to.lng - from.lng)) * Math.cos(radians(to.lat));
  const x = Math.cos(radians(from.lat)) * Math.sin(radians(to.lat)) - Math.sin(radians(from.lat)) * Math.cos(radians(to.lat)) * Math.cos(radians(to.lng - from.lng));
  const bearing = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  return DIRECTIONS[Math.round(bearing / 45) % 8];
}

/** Distance rounded for display: to 5 km under 100 km, to 10 km beyond. Pins are not precise enough for more. */
export function roundKm(km: number): number {
  return km < 100 ? Math.max(5, Math.round(km / 5) * 5) : Math.round(km / 10) * 10;
}

export const BANDS = [
  { id: 'under-60', max: 60, title: 'Under 60 km', description: 'Close enough for a half-day or an early-start day trip.' },
  { id: '60-120', max: 120, title: '60–120 km', description: 'A full day trip; an overnight stay makes it easier.' },
  { id: '120-200', max: 200, title: '120–200 km', description: 'Usually a weekend: one long travel day each way.' },
  { id: '200-350', max: 350, title: '200–350 km', description: 'Plan at least two nights, or combine with nearby places.' },
  { id: 'over-350', max: Infinity, title: 'Over 350 km', description: 'A longer trip; consider rail or a base in a closer city.' },
] as const;

export function bandFor(km: number) {
  return BANDS.find(band => km < band.max) ?? BANDS[BANDS.length - 1];
}

export function nearestCities(point: Point, count = 3) {
  return CITIES.map(city => ({ city, km: distanceKm(city, point), direction: direction(city, point) }))
    .sort((a, b) => a.km - b.km).slice(0, count);
}
