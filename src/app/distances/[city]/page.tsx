import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JournalIntro from '../../components/commonComponents/JournalIntro';
import { BANDS, CITIES, bandFor, direction, distanceKm, getCity, roundKm } from '@/lib/distance';
import { getMappedDestinations } from '@/lib/destinations';
import { CATEGORY_LABELS } from '@/lib/guideContent';
import { SITE_URL } from '@/lib/site';

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return CITIES.map(city => ({ city: city.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCity((await params).city);
  if (!city) return {};
  const destinations = await getMappedDestinations();
  const dayTrips = destinations.filter(place => distanceKm(city, place) < 120).length;
  return {
    title: `Places to visit near ${city.name}, by distance`,
    description: `${dayTrips} forts, beaches, hill stations, wildlife areas and temples within 120 km of ${city.name}, grouped into day-trip and weekend distances.`,
    alternates: { canonical: `${SITE_URL}/distances/${city.id}` },
  };
}

export default async function CityDistancesPage({ params }: Props) {
  const city = getCity((await params).city);
  if (!city) notFound();
  const destinations = (await getMappedDestinations())
    .map(place => ({ ...place, km: distanceKm(city, place), direction: direction(city, place) }))
    .sort((a, b) => a.km - b.km);
  const bands = BANDS.map(band => ({ ...band, places: destinations.filter(place => bandFor(place.km).id === band.id) }))
    .filter(band => band.places.length);
  const nearest = destinations.slice(0, 3);

  return <article className="editorial-page editorial-journal distance-page">
    <JournalIntro eyebrow="Distance planner" title={<>Places near<br /><em>{city.name}.</em></>}
      description={`All ${destinations.length} mapped destinations on Explore Maharashtra, sorted by distance from ${city.name} (${city.reference}).`} />
    <aside className="editorial-notice" aria-label="How these distances are calculated">
      <p><strong>Straight-line distances.</strong> Each figure is measured from {city.name} to the map pin of the guide, then rounded. Roads are longer, often much longer across the Ghats, and this page does not estimate driving time. Use the directions link on each guide for the actual route.</p>
    </aside>
    {nearest.length > 0 && <p className="distance-summary">Closest to {city.name}: {nearest.map((place, index) => <span key={`${place.category}/${place.slug}`}>{index > 0 && ', '}<Link href={`/${place.category}/${place.slug}`}>{place.title}</Link> (about {roundKm(place.km)} km {place.direction})</span>)}.</p>}
    <nav aria-label="Distance bands"><ul>{bands.map(band => <li key={band.id}><Link href={`#${band.id}`}>{band.title} ({band.places.length})</Link></li>)}</ul></nav>
    {bands.map(band => <section key={band.id} id={band.id} aria-labelledby={`${band.id}-heading`}>
      <h2 id={`${band.id}-heading`}>{band.title} from {city.name}</h2>
      <p>{band.description}</p>
      <div className="distance-table-wrap"><table className="distance-table">
        <thead><tr><th scope="col">Place</th><th scope="col">Type</th><th scope="col">Distance</th><th scope="col">Direction</th></tr></thead>
        <tbody>{band.places.map(place => <tr key={`${place.category}/${place.slug}`}>
          <th scope="row"><Link href={`/${place.category}/${place.slug}`}>{place.title}</Link></th>
          <td>{CATEGORY_LABELS[place.category]}</td>
          <td>~{roundKm(place.km)} km</td>
          <td>{place.direction}</td>
        </tr>)}</tbody>
      </table></div>
    </section>)}
    <footer>Other starting points: {CITIES.filter(other => other.id !== city.id).map((other, index) => <span key={other.id}>{index > 0 && ' · '}<Link href={`/distances/${other.id}`}>{other.name}</Link></span>)}</footer>
  </article>;
}
