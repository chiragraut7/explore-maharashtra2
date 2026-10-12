# Five-guide source review — 12 October 2026

Updated Raigad, Pratapgad, Mahabaleshwar, Matheran and Alibaug. These were selected as a varied first batch, not from traffic analytics. Each record now carries source links, the research date, method and specific verification limits. This is AI-assisted online research, not a field visit or completed human editorial review.

## Evidence and scope

| Record | Sources and supported facts | Still unconfirmed |
| --- | --- | --- |
| `forts/01.json` | [Raigad district](https://raigad.gov.in/en/tourist-place/forts-in-raigad/): capital in 1674, approximate distance from Mahad, court, lake, main gateway and existence of a ropeway. | Ropeway operation, fares, queues, entry, base transport and accessibility. |
| `forts/03.json` | [Maharashtra Tourism](https://maharashtratourism.gov.in/fort/pratapgad/): construction in 1656, battle in 1659, approximate Mahabaleshwar distance, temple and seasonal guidance. [Satara district](https://www.satara.gov.in/en/places-of-interest/): fort and temple listing. | Direct buses, admission, parking, opening hours and accessible routes. |
| `hills/01.json` | [Maharashtra Tourism](https://maharashtratourism.gov.in/nature/mahabaleshwar/): named sights, boating, seasons and arrival gateways. [Satara district](https://www.satara.gov.in/en/tourist-places/): destination context. | Hotel and activity availability, fares and timetables. Conflicting distance figures on the tourism page were omitted. |
| `hills/05.json` | [Raigad district](https://raigad.gov.in/en/tourist-place/hill-station-in-raigad/): elevation, viewpoints, bazaar and Neral gateway. [Government road record](https://forestsclearance.nic.in/timeline.aspx?pid=FP%2FMH%2FROAD%2F22295%2F2016): Neral-Dasturi approach. | Current train sections, timetables, vehicle exceptions, assistance and fees. District text is dated 2018; neither source establishes current operating rules. |
| `beaches/01.json` | [Raigad beaches guide](https://raigad.gov.in/en/tourist-place/famous-beaches-in-raigad/): town beach and incoming-tide issue. [District forts guide](https://raigad.gov.in/en/tourist-place/forts-in-raigad/): Kolaba history. [M2M](https://m2mferries.com/): Mumbai-Mandwa service. | Date-specific sailings, transfers, tariffs, tide windows, fort access, swimming conditions and lifeguard coverage. |

Source dates are review dates, not invented publication dates. Itineraries, comparisons and cost worksheets are explicitly planning suggestions. No numerical prices were added without verified tariffs. Old blanket ferry availability, swimming suitability, biodiversity counts, exact transfer times and placeholder hotel offers were removed. Existing identifiers, coordinates and gallery assets were retained; their accuracy and licensing remain outside this review.

## Follow-up

Obtain dated operator or counter confirmations before adding exact prices and schedules. A human editor should review the text and image rights before publication. Deploy separately and inspect the live destination pages; local validation does not prove production content has changed.

## Validation

- `node scripts/check-guides.cjs` passed for all 147 guides, including content normalization and structured-data regressions. Seven records now have sources and budget sections; 140 still lack those sections.
- `git diff --check` passed.
- `npm run build` could not complete because `next/font` could not fetch Quicksand from Google Fonts in this environment. No successful production build or browser check is claimed for this batch.
