# Deployment checklist

## Validated locally

- Final production build passed after the guide-button changes: TypeScript passed and 188 pages generated.
- All 147 destination records passed `node scripts/check-guides.cjs`.
- Guide controls were checked at 390px and 1440px: matching 50px heights, SVG icons, no horizontal overflow, and saved state retained after reload.
- Quicksand is bundled locally with its license; builds no longer fetch it from Google Fonts.

## Publish through the existing host

1. Confirm the hosting project for `www.goexploremaharashtra.in` and its production branch. The repository is `chiragraut7/explore-maharashtra2`; local branch is `main`. Do not assume a push is only a source backup: it may trigger production.
2. Review the staged changes, including the five guide revisions, About/footer updates, guide controls, local font and audit files. Keep `.env.local` out of version control.
3. Commit and deploy through the confirmed hosting workflow. Build with `npm run build`; a Node deployment starts with `npm run start`. The root `server.js` is a separate translation demo, not the Next.js production entry point.
4. Run `node scripts/check-live-site.mjs` after deployment. Expect no failures and an empty `pendingDeployment` array.
5. Check the live guide controls on a phone, save and unsave a guide, reload, and follow the Explore link. Check ads and consent separately from the local browser audit, which blocked external services.

Publisher identity, public mailbox delivery and AdSense account configuration remain unconfirmed. This checklist does not establish AdSense approval readiness by itself.
