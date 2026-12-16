# HASHTAGPAID — V1 evidence register
Status: PARTIAL / original-source recovery HOLD. Observation date: 2026-12-16.
## Evidence
- Public rendered text and links retrieved from https://hashtagpaid.com/ and the 13 other paths in src/config/routes.json.
- Numerous public media references point to framerusercontent.com. Framer is likely; original React, Vite, router and module structure are not verified.
- Direct container curl failed with DNS resolution error (curl exit 6); web reader did not provide raw HTML/scripts/headers. robots.txt and sitemap.xml were unavailable via that reader, not confirmed absent.
- Zero validated original JS bundles, source maps, original module IDs, API contracts, environment keys, or visual comparisons.
- Source map inventory utility is provided but remote results remain unverified until executed. No bypass of authentication or access controls.
## Observed surface -> independent module (not original bundle mappings)
| Surface | Implementation | Status |
|---|---|---|
| Shared navigation/footer | src/components/Header.tsx, Footer.tsx | OBSERVED_STRUCTURE / NEW_CODE |
| Home: introduction, creator/workflow/data groups, comparisons, cases, closing | src/pages/Home.tsx, Hero.tsx, FeatureGrid.tsx, ConceptArt.tsx | PARTIAL / NEW_CODE |
| Creator onboarding overview and FAQ | src/pages/Creators.tsx | PARTIAL / NEW_CODE |
| Resource listing with search/category affordances | src/pages/Listing.tsx | OBSERVED_UI / local behavior inferred |
| Case studies index | src/pages/Listing.tsx | PARTIAL / synthetic entries |
| Company + 4 partner routes | src/pages/Info.tsx | ROUTES_ONLY / generic template |
| Join + brand demo | src/pages/Join.tsx | ROUTES_ONLY / local-only preview |
| 3 legal routes | src/pages/Info.tsx | ROUTES_ONLY / external official link |
| Router/lazy modules | src/app/App.tsx | NEW_CODE / original HOLD |
| Tokens and responsive layout | src/styles/global.css | NEW_CODE / visual parity HOLD |
## Decisions
Vite selected for an isolated reconstruction baseline following the latest brief, not a claim about original stack. Next.js migration is not performed. Synthetic assets/data, neutral branding and visible research notice. No production credentials, forms, analytics or live service integration. No public deployment. Public repository contains independently authored code and evidence metadata only.
## Acceptance
Route inventory verified by public reader; exact original source, module graph, motion, full sitemap, CMS detail pages, backend, visual parity and behavioral parity all HOLD. CI results must be read from actual run; authored tests do not imply PASS.
