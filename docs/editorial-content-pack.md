# Editorial content pack — source research, 1 October 2026

## What can honestly be published

The publisher confirmed that the site's information was generated with ChatGPT. No founder identity, field visits, qualifications, interviews, receipts or operator confirmations were supplied. The new About page therefore describes an AI-assisted regional reference, not a team of experienced local travellers. The policy sets evidence standards; it does not claim that a human review has already happened.

Implemented copy and data:

- About: `src/app/about/AboutPageContent.tsx`
- Editorial policy: `src/lib/editorial.ts`, rendered at `/editorial-policy`
- Sinhagad: `public/data/forts/04.json`
- Harihareshwar: `public/data/beaches/12.json`
- Author contract: `src/lib/authors.ts`
- Structured data: `src/lib/guideSchema.ts`

Both guide records use the existing `overview`, `highlights`, `geography`, `bestTimeToVisit`, `activities`, `practicalTips`, `localTransit`, `estimatedBudget` and `sources` fields. A new optional `research` object exposes the source-review date, method and limitations. It is distinct from `publishedAt` or `updatedAt`; no publication date has been invented. Previous unresearched copy in these two records was replaced, including unsafe assumptions about calm sea water.

## Evidence register and unresolved exact figures

| Claim | Evidence and scope | Publication treatment |
| --- | --- | --- |
| Sinhagad rail gateway | [Pune district guide](https://pune.gov.in/en/tourist-place/sinhagad/) identifies Pune. Its access section gives 35–40 km from Pune city. | Pune Junction as the gateway; distance is a city-level reference, not exact door-to-door mileage. |
| Sinhagad local bus | [Independent route 50 listing](https://punecitybus.in/route-no/50/) identifies Sinhgad Payatha. The official PMPML timetable could not be retrieved. Other listings disagree about the city terminus and service pattern. | Route 50 is a lead to confirm with **PMPML**, not an asserted current MSRTC service. No departure times or frequency published. |
| Sinhagad vehicle fee | [Punekar News, 12 January 2026](https://www.punekarnews.in/pune-tourist-rush-at-sinhagad-fort-surges-96000-visitors-recorded-in-20-days/) reports INR 50/two-wheeler and INR 100/four-wheeler for forest access. | Dated secondary reporting. Not certified current; not labelled ASI entry or duplicated as separate parking. |
| Sinhagad food | [StayVista, 9 July 2026](https://www.stayvista.com/blog/sinhagad-fort-in-monsoon/) reports INR 100–150 for pithla-bhakri. | Secondary price report, not a stall quote. Other operational assertions on that page were not adopted. A larger meal allowance is explicitly an estimate. |
| Harihareshwar location and heritage | [Raigad district](https://raigad.gov.in/en/tourist-place/religious-places-in-raigad/) identifies the town and temple context. | Raigad, not Ratnagiri. Do not infer a specific bus service from the district's general connectivity paragraph. |
| Harihareshwar rail gateway | [MTDC brochure, printed page 10](https://www.mtdc.co/en/citizen-corner/e-brochure.pdf) gives Mangaon, 65 km, for its resort. | Resort-specific distance; not a universal distance to the beach. |
| Harihareshwar buses | No current official route timetable or depot confirmation obtained. | Origin-to-Shrivardhan/Harihareshwar and Mangaon interchange are enquiries to make, not guaranteed through routes. Frequency omitted. |
| Harihareshwar admission and parking | No applicable current tariff obtained. | No invented ASI/forest fee, free-entry assertion or two-/four-wheeler parking rate. |
| Harihareshwar meals | No current restaurant menu or direct quote obtained. | INR 200–300 vegetarian / INR 300–500 fish are **chosen planning allowances**, not researched typical prices. Replace with a real establishment's dated quote. |
| Access, hours, permits and drinking water | No current site-specific authoritative operating notice or potable-water check obtained. | No fixed opening hours, blanket monsoon ban, permit exemption or guaranteed refill. Practical advice explicitly requires a current check. |

Official tourism material can contain errors or disagree. A Maharashtra Tourism Harihareshwar web page encountered in research conflicted with Raigad district information; its location and distance claims were not used. The district and MTDC sources take precedence here. A department homepage in a source list is labelled as an authority/update portal, not evidence for a tariff.

Road corridors in the guides are planning suggestions, not a surveyed route, live traffic report, or the routing of a confirmed bus. Existing destination coordinates and image assets were retained from the project, not field-verified during this research. Images must not be described as the founder's visit photographs without evidence of their origin and rights.

## Founder profile and bio

There is no truthful personal travel biography to generate from the information supplied. The production `AUTHORS` array stays empty. Existing brand social links must not be reused as a person's `sameAs` links without establishing ownership and identity.

The honest publisher bio used by the About copy is:

> Explore Maharashtra is an AI-assisted regional travel reference covering forts, Western Ghats walks, Konkan coastal trips, pilgrimage places and cultural traditions. Its guides distinguish source-based information from planning suggestions. Coverage does not establish a personal visit or local expertise.

This is a website description, not a Person profile. For a future real contributor, the supported contract is:

```ts
interface AuthorProfile {
  id: string;
  name: string;
  biography: string;
  role?: string;
  travelExperience?: string;
  socialLinks?: { label: string; url: string }[];
}
```

Record only supplied facts. A useful biography names the person's actual role, what they personally did, the places and approximate visit dates, and the limits of their contribution. A site owner who only researches online can accurately describe that work; they should not be called a lead traveller or local expert. Do not paste template placeholders into the public author registry.

## JSON-LD

`docs/sinhagad-jsonld.html` is a complete script element generated from the same guide model used by the page. It contains Article, BreadcrumbList and TouristAttraction nodes, with Article.about linked to the attraction. It can be embedded in a page head; the existing Next.js page already renders equivalent JSON-LD, so do not add a duplicate.

No personal author is fabricated. The Article identifies the actual website publisher as an Organization. Once a real contributor is added to `AUTHORS` and the guide's `authorId` points to that profile, the generator includes Person name, biography, role, profile URL and approved HTTP(S) social links. These are also shown on the About page. Source-review dates do not become publication dates. Opening hours, Offer prices, ratings, free-entry claims and TravelAction are intentionally absent because the data does not establish them.

Reference: [Google Article structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/article) and [Schema.org TouristAttraction](https://schema.org/TouristAttraction). Schema describes supported page facts; it does not establish expertise or guarantee a search enhancement.

## Remaining work before an AdSense resubmission

These changes make the two guides more transparent and useful. They do not convert the rest of the AI-generated catalogue into verified editorial material. Obtain dated fee/parking evidence, operating-depot confirmation, local meal quotes and an actual human review. Record who checked each item, when and how. Real visit notes, original photographs with permission to publish, or carefully attributed local interviews can provide additional original value.

Google's [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) discusses experience, transparency and the who/how/why of production; E-E-A-T is not a single score that this code can satisfy. [AdSense site-readiness guidance](https://support.google.com/adsense/answer/7299563) asks for original, useful content and a good experience. Adding two guides, a policy or schema does not guarantee approval.
