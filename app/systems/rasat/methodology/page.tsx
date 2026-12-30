import type { Metadata } from "next";
import { publicActors } from "../global-view/public-actors";

export const metadata: Metadata = { title: "Methodology | RASAT" };
const countryCount = new Set(publicActors.map(actor=>actor.countryCode)).size;

export default function RasatMethodology() {
  return <main className="site-main rasat-reading-page">
    <section className="detail-hero">
      <h1>Methodology</h1>
      <p className="detail-lead">An evidence-led public research catalogue, not a live attack feed or a country risk ranking.</p>
    </section>
    <section className="detail-panel" id="coverage">
      <h2>Research coverage</h2>
      <p>Currently published: {publicActors.length} profiles across {countryCount} country associations. Unhighlighted countries have no published profiles in this catalogue; this is not evidence that cyber activity is absent.</p>
    </section>
    <section className="detail-panel">
      <h2>Country associations and attribution</h2>
      <p>Country associations describe connections reported by sources. They do not establish physical origin, state sponsorship, responsibility or malicious intent. Government institutions, defensive units, cybercrime groups and hacktivists are distinguished by profile category.</p>
    </section>
    <section className="detail-panel">
      <h2>Evidence and publication</h2>
      <p>Profiles are selected for publication only after editorial review. The catalogue records reported motivations, targeting, activity status, techniques, source links and review dates where established. Unknowns remain explicit. Targeting summaries describe source-reported associations rather than measured attack counts.</p>
      <p>Private CİTEM research remains separate from the public catalogue. Map outlines use reference geography from the CİTEM atlas; boundaries are not political endorsements. Historical satellite imagery is decorative and does not indicate current cyber operations.</p>
    </section>
  </main>;
}
