# RASAT global cyber landscape
The read-only public atlas fills the viewport at /systems/rasat. Reports and methodology have separate routes under /systems/rasat. The desktop country panel is non-modal and can be closed to restore the full map; on small screens it appears as a bottom sheet. Country sections derive their actor, targeting and source data exclusively from reviewed public profiles. Geometry, country catalogue, projection, label placement and interaction originate in CİTEM Fusion PR #113 (aeb7d359aa56742519dace6e1bbf4b0ee077558a). The optional decorative NASA Black Marble 2016 image uses the existing CİTEM proxy pattern; the vector map remains usable if it fails. Country outlines are low-resolution reference geometry, not a political endorsement. Small territories may only be accessible via search.

## Publishing
Edit app/systems/rasat/global-view/public-actors.ts with explicitly approved public profiles. Use a valid ISO 3166-1 alpha-2 code from countries.json, a stable slug ID, category, source-supported descriptive association, activity and observation dates (or explicit unknown), and HTTPS primary source links. Keep official defensive institutions distinct from malicious actors. Do not copy internal IDs, notes, private links, credentials, or raw CİTEM exports. Never infer sponsorship or current activity from country membership. Empty coverage is not absence of activity; markers count published profiles, not attacks or risk.

The initial catalogue is intentionally empty. No Supabase connection, automatic publication, admin access or live attack data is included. Future authenticated editorial tooling should maintain exactly this public-data boundary and require review before publication.

## Test
Run `node --test tests/rasat-global-map.test.mjs`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
Verify on /systems/rasat: search Russia/Moldova, select an outline, inspect empty state, close with Escape and keyboard, pan at zoom, reset, toggle actor/terrain/label layers and published-country search filter, navigate to Reports and Methodology, and verify existing report links. After approved data is added, verify an actor shows only in its declared country and opens its description and references.

