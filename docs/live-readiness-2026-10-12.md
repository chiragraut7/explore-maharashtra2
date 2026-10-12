# Live readiness check — 12 October 2026

The public HTTPS site was checked with HTTP requests. Full results are in `live-site-check.json`; rerun the checks with `node scripts/check-live-site.mjs`.

- All 161 sitemap URLs returned 200, had matching canonical URLs and did not contain a robots noindex directive.
- Sitemap URLs were unique and used the canonical host.
- robots.txt exposed the sitemap and did not block the whole site.
- ads.txt matched the local publisher entry.
- Five numeric destination aliases returned permanent redirects to their correct slugs.
- All five selected destination pages contained parseable Article and BreadcrumbList structured data.
- A missing route returned 404; the apex domain redirected to the canonical www host.
- All five revised guide subtitles were absent from production: the content batch still needs deployment.

This was an HTTP/content audit, not a browser or mobile-layout test. Viewport metadata was present on the initial page sample, but responsive layout, interactions, consent, actual ad delivery and mailbox delivery were not verified. Search Console and AdSense account settings were not accessed. The prior local production build remains blocked by the Google Fonts fetch failure.

Next: complete a production build in a network-enabled build environment, deploy the reviewed changes through the existing hosting workflow, and rerun this check. Publisher identity and confirmation that the public mailbox receives mail still require the owner's information.

## Build and local browser follow-up

The font failure is resolved: Quicksand is bundled with its SIL Open Font License under `src/app/fonts`, loaded through `next/font/local`, and referenced by the shared CSS variable. No Google Fonts download is required at build time.

- Production build passed, including TypeScript and generation of 188 pages. Windows worker spawning required execution outside the restricted sandbox.
- All 147 guide validation checks passed; `git diff --check` passed.
- Local production browser checks passed on eight routes at 390px and 1440px: home, About, Contact and the five revised guides. All returned 200, loaded the bundled Quicksand font, had no horizontal overflow and produced no page runtime errors. External requests were blocked, so this does not validate ads or external services.
- The initial browser assertion expected the wrong generated font name; correcting it to the observed `quicksand` family produced the passing result above.

Deployment remains pending. The repository remote is `https://github.com/chiragraut7/explore-maharashtra2.git`, on local branch `main`. No linked hosting project or deployment configuration was found in the workspace, and no push or deployment was performed. Confirm the hosting project and whether pushing this branch triggers production before publishing. Use the normal Next.js build command `npm run build`; a Node host runs the result with `npm run start` (not the unrelated demo `server.js`).
