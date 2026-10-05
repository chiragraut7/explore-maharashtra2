# Guide template audit and content contract

## Findings and changes

| Original source | Problem | Resolution |
| --- | --- | --- |
| `components/Header.tsx` | Decorative `0{idx + 1}` spans sat directly against labels; text extraction joined numbers and navigation. CSS-generated hover text repeated labels. | Plain, separated links in semantic navigation lists, grouped destinations and policies, responsive menu and keyboard handling. |
| `[category]/[id]/ItemPageClient.tsx` | Fixed six-link contents menu irrespective of actual data; unconditional section wrappers; duplicated anchors and client effects determined visibility. | Server-rendered `GuideArticle`, with one shared normalized list driving both content and `GuideNavigation`. Empty content produces no wrapper or anchor. |
| `public/data/*/*.json` | All 25 forts, 19 hills, 24 nature and 42 religious records, plus 9 cultural records, reused `marineLife`. Six existing `culturalContext` records were not rendered. | Migrated 119 records to `ecology` or `culturalContext`; removed non-coastal marine boilerplate sentences while preserving relevant existing facts. Explicit marine content remains supported for beaches only. |
| `components/commonComponents/UniversalContent.tsx` | Hardcoded nature-placeholder image ignored supplied image. | Legacy entry point now delegates to the conditional section renderer without a placeholder. |
| `components/commonComponents/HowToReach.tsx` | Hardcoded map-placeholder image on every guide. | Transit content uses text cards; destinations with coordinates offer actual Google Maps directions separately. |
| `components/commonComponents/Geography.tsx` | Empty geography still generated a heading and “map not available” panel. | No output for empty geography. Climate moves into the main guide's season section. |
| `[category]/[id]/page.tsx` | Every record, including cultural practices, was marked as a TouristAttraction. | Article and BreadcrumbList share the rendered guide model. Geographic Place data appears only for physical destinations with valid coordinates. |
| `InteractiveMap.tsx`, `MapExplorer.tsx`, `globals.css` | CARTO tile URLs required a key; attribution was hidden globally. | Standard OpenStreetMap tile configuration and visible linked attribution; CSP allows that provider. No API key needed for the selected service. |

The rewrite improves how existing information is presented. It does **not** verify the historical, cultural or travel claims in the underlying records, and does not guarantee AdSense approval.

## Content model

`src/lib/guideContent.ts` is the pure adapter for every destination/festival guide. The server page uses it for metadata, schema and the visible article. The navigation receives the populated section list rather than a second hardcoded list.

Existing fields remain supported:

- `overview`, `highlights`, `geography`, `activities`, `attractions`
- `geography.climate` becomes Best Time to Visit (Festival timing & season for cultural guides).
- `bookingTips` becomes Practical Travel Tips.
- `howToReach` becomes Local Transit & Routes; entries labelled Best Time to Visit move into timing.
- `culturalContext`, `ecology`, and beach-only `marineLife`

New optional fields, populated only with researched information:

```ts
{
  practicalTips?: Array<{ title?: string; description: string; details?: string[] }>;
  localTransit?: Array<{ title: string; description?: string; details: string[] }>;
  bestTimeToVisit?: { description?: string; items?: Array<{ title?: string; description: string }> };
  estimatedBudget?: {
    description?: string;
    items: Array<{ title: string; description: string; details?: string[] }>;
  };
  entryFees?: string; // Used if estimatedBudget is absent.
  authorId?: string;
  publishedAt?: string; // Actual publication date, not the build date.
  updatedAt?: string;   // Actual editorial update date.
  sources?: Array<{ title: string; url: string }>;
}
```

There is deliberately no default fee, generic “budget coming soon” panel, invented update date or repeated travel disclaimer. Missing sections disappear, including their table-of-contents entries. Store the fee's effective date and conditions in its supplied description/details; do not insert guessed amounts. Inputs containing only blank strings, N/A, TBD, empty cards or empty objects are discarded.

## Authorship and schema

Add genuine, approved profiles to `src/lib/authors.ts` with `id`, `name` and `biography`; set matching `authorId` in the guide. The same registry renders the About profile, visible linked author byline and schema Person. Unknown/missing IDs do not produce a named author. Until the publisher provides those details, the visible line truthfully says “Published by Explore Maharashtra” and links to `/about#publisher`. There is no fabricated “travel expert” profile.

Article is appropriate for these informational guides. TravelAction/Event claims are not generated: the site is not recording a performed trip, booking an itinerary or publishing verified dated event instances. Sources and dates enter markup only when supplied. Dates and source details still require editorial verification.

## Map configuration

`src/lib/mapTiles.ts` centralises the provider. Standard OSM raster tiles do not require a key. Visible attribution, normal browser caching and a valid Referer are retained. No offline download or tile prefetch is implemented. Public OSM tiles are best-effort; use a dedicated provider if traffic exceeds the service policy. Update CSP and attribution together when changing providers. Browser tests must stub tiles or make only a normal, limited viewing request; do not bulk-fetch tiles.

## Validation

Run `node scripts/check-guides.cjs`, `npx tsc --noEmit --incremental false`, and `npm run build`.

The guide check covers all 147 records plus sparse data, cultural-context preservation, transit/timing separation, budget support, unsafe sources, invalid author IDs and schema/visible-section agreement. It reports editorial gaps separately from code failures. No existing guide currently supplies verified budgets, named authors or a structured sources list; those are publisher work, not values the template should fabricate.

Final local results: production build passed with 186 generated routes; 48 desktop/mobile route checks passed without overflow, broken local images, duplicate IDs or runtime errors. Additional checks passed for the 320px menu, keyboard navigation, legal links, saved-guide persistence, empty search, category views, map attribution and guide content with JavaScript disabled. All 147 legacy numeric aliases returned a single correct 308 Location value, and all 147 destination pages returned valid Article/BreadcrumbList JSON-LD. Third-party ad delivery and production deployment are not verified by these local checks.

References: [Google Article guidance](https://developers.google.com/search/docs/appearance/structured-data/article), [AdSense site readiness](https://support.google.com/adsense/answer/7299563), [OSM tile policy](https://operations.osmfoundation.org/policies/tiles/).
