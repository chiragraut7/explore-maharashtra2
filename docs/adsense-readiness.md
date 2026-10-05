# Site design and AdSense review — 1 October 2026

## Implemented

- Shared responsive spacing, readable guide introductions, mobile section navigation, keyboard focus styles, a skip link and clearer empty/error states.
- Home destination collections and cuisine content render in the initial HTML. Counts reflect records rather than animated zero placeholders. Core guide copy is visible without scroll animations.
- Removed the automatic, outdated March promotion. Location permission is requested only after choosing “Use my location” in the atlas.
- Standardised canonical URLs on `https://www.goexploremaharashtra.in`, matching the configured host redirect. Missing destinations return 404; numeric destination aliases redirect to their slug.
- Sitemap uses resolvable destination identifiers and only supplies modification dates when the records contain them. JavaScript/CSS rendering resources are no longer blocked in robots.txt.
- Ad units use “Advertisements”, without a crown, endorsement label or editorial loading message. Requests queue when a slot has measurable width; unfilled units collapse. Category placements are spaced every six entries.
- The existing ads.txt publisher entry matches the configured fallback publisher ID. Added the AdSense account meta tag. New script loading is limited to travel-content routes; this does not replace Auto ads exclusions configured in AdSense.
- Added publisher-purpose and corrections information without inventing an author, credentials or firsthand travel claims.
- Login/dashboard were incomplete demos (any credentials navigated to a missing API). They now show clear unavailable states and are noindex. The unrelated supplies catalogue remains accessible, noindex, with functioning email enquiries and proper product 404s. Missing product-image placeholders were removed.

## Work required before another review

1. **Improve the actual guides.** Technical fixes and styling do not establish original value. Review the 147 destination records for accuracy and overlap. Start with the guides readers use most; add verified route options, useful comparisons, dated practical details, sources and original observations/photos where available. Do not pad word counts or claim visits that did not happen.
2. **Supply publisher details.** Add the real owner/editor name and a truthful explanation of the research process. Confirm the published contact mailbox works. The project alone cannot verify identity, image rights or editorial history.
3. **Configure AdSense.** Complete ownership/payment steps shown by the account. Check the publisher ID against ads.txt if changing the environment variable. Exclude utility, error, product and legal pages from Auto ads in the account; an already-loaded script can persist during client navigation.
4. **Review consent settings.** For personalised advertising to visitors in the EEA, UK and Switzerland, configure a Google-certified CMP, such as the appropriate Privacy & messaging setup in AdSense. No certified CMP is implemented or verified by this code change. Review the privacy disclosure against the services actually enabled in production.
5. **Deploy and inspect the live site.** Verify HTTPS, ads.txt, robots.txt, sitemap and representative pages using Search Console URL Inspection. Check mobile navigation, guide content and images, and ad behaviour on the deployed domain. Local success does not establish that the production deployment is identical.
6. **Request review after the improvements are live.** Google makes the approval decision. No specific article count, word count, traffic purchase or metadata change guarantees approval.

## Verification

- Production build generated 186 routes.
- Checked 159 sitemap URLs locally, plus destination alias and missing-page behaviour.
- Browser checks covered 24 routes at desktop and mobile widths: all six categories, one destination per category plus Nag Panchami, home, about, contact, privacy, terms, cuisine, catalogue/detail, account states and 404.
- Third-party requests were blocked during the layout audit to avoid requesting live ads; map tiles, ad delivery, consent and external services need separate production checks.
- All 147 primary destination banner paths exist in the repository. Historical facts, travel prices, opening times and photo licensing have not been independently verified.
- The detailed follow-up architecture audit, content contract and 119-record boilerplate migration are documented in [guide-architecture.md](guide-architecture.md).

## Google guidance

- [Make sure your pages are ready for AdSense](https://support.google.com/adsense/answer/7299563)
- [Ad placement policies and permitted labels](https://support.google.com/adsense/answer/1346295)
- [Ads.txt guide](https://support.google.com/adsense/answer/12171612)
- [Consent management requirements](https://support.google.com/adsense/answer/13554116)
- [Site review guidance](https://support.google.com/adsense/answer/12176698)
