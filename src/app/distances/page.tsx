import type { Metadata } from 'next';
import Link from 'next/link';
import JournalIntro from '../components/commonComponents/JournalIntro';
import { CITIES, distanceKm } from '@/lib/distance';
import { getMappedDestinations } from '@/lib/destinations';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Distance planner: places near Pune, Mumbai, Nashik and more',
  description: 'Find Maharashtra forts, beaches, hill stations, wildlife areas and temples by distance from six major cities, grouped into day-trip and weekend ranges.',
  alternates: { canonical: `${SITE_URL}/distances` },
};

export default async function DistancesPage() {
  const destinations = await getMappedDestinations();
  return <article className="editorial-page editorial-journal distance-page">
    <JournalIntro eyebrow="Distance planner" title={<>How far is it<br /><em>from your city?</em></>}
      description="Choose where you are starting from. Every mapped guide is sorted by distance and grouped into day-trip, weekend and longer-trip ranges." />
    <section aria-labelledby="cities-heading">
      <h2 id="cities-heading">Choose a starting city</h2>
      <div className="distance-table-wrap"><table className="distance-table">
        <thead><tr><th scope="col">Starting city</th><th scope="col">Within 60 km</th><th scope="col">Within 120 km</th><th scope="col">Within 200 km</th></tr></thead>
        <tbody>{CITIES.map(city => {
          const within = (km: number) => destinations.filter(place => distanceKm(city, place) < km).length;
          return <tr key={city.id}><th scope="row"><Link href={`/distances/${city.id}`}>{city.name}</Link></th><td>{within(60)}</td><td>{within(120)}</td><td>{within(200)}</td></tr>;
        })}</tbody>
      </table></div>
    </section>
    <section aria-labelledby="method-heading">
      <h2 id="method-heading">How the distances are worked out</h2>
      <p>Each figure is the straight-line distance between the city and the map pin on the guide. It is rounded to the nearest 5 km (10 km beyond 100 km) because a pin marks a fort, beach or temple, not your exact parking spot.</p>
      <p>Road distance is always longer. In the Sahyadris and along the Konkan coast, ghat roads and creek crossings can make it much longer than the straight line suggests. These pages show what is near you. For the actual route and travel time, use the directions link on each guide.</p>
      <p>Culture guides cover festivals and traditions that happen in many places, so they are not listed. {destinations.length} guides with map pins are included.</p>
    </section>
  </article>;
}
