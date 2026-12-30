import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { modules } from "../../modules";
import CitemDetail from "./citem-detail";
import IntelNodeDetail from "./intel-node-detail";
import { RasatGlobalMap } from "../rasat/global-view/global-map";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return modules.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const module = modules.find((entry) => entry.slug === slug);
  return module ? { title: module.name, description: module.description } : {};
}
export default async function SystemPage({ params }: Props) {
  const { slug } = await params;
  const module = modules.find((entry) => entry.slug === slug);
  if (!module) notFound();

  return (
    <main className="site-main">
      <Link className="back-link" href="/#systems">← Back to ecosystem</Link>
      <section className="detail-hero">
        <p className="eyebrow">SYSTEM {module.number} / {module.label}</p>
        <h1>{slug === "intel-node" ? "BAYKUSH Intelligence Node" : module.name}{slug === "rasat" && <em> / Research</em>}</h1>
        <span className="status" data-planned={module.status === "PLANNED"}>{module.status}</span>
        {slug !== "citem" && slug !== "intel-node" && <p className="detail-lead">{module.purpose}</p>}
      </section>
      {slug === "citem" ? <CitemDetail /> : slug === "intel-node" ? <IntelNodeDetail /> : slug === "rasat" ? (
      <>
      <section className="rasat-global-section" aria-labelledby="global-view-title">
        <h2 id="global-view-title">Global Cyber Landscape</h2>
        <p>Explore published cyber actor profiles by country, including reported associations, motivations, targeting and sources. This is a research catalogue, not a live attack feed.</p>
        <RasatGlobalMap />
      </section>
      <section className="detail-panel" aria-labelledby="publication-title">
        <p className="eyebrow">PUBLICATION ARCHIVE / 01</p>
        <article>
          <p className="eyebrow">BAYKUSH-INT-001 / CİTEM / VERSION 7</p>
          <h2 id="publication-title">Microsoft 365 Outage-Themed Credential Phishing Campaign</h2>
          <p>Analytical report · English · 8 pages · Reporting period: 12–17 November 2026</p>
          <p><strong>Analytic confidence:</strong> Moderate</p>
          <p>This report examines a phishing campaign exploiting the context of a genuine Microsoft 365 outage. The likely objective was credential theft; successful theft, account compromise and actor identity remain unconfirmed.</p>
          <p>Includes technical analysis, 16 unverified indicators, MITRE ATT&amp;CK mappings, detection opportunities, incident response recommendations and intelligence gaps.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="repo-link" href="/systems/rasat/reports/baykush-int-001">View report (PDF) ↗</Link>
            <a className="repo-link" href="/reports/BAYKUSH-INT-001-v7-EN.pdf" download>Download PDF ↓</a>
          </div>
        </article>
      </section>
      </>
      ) : <>
      <div className="detail-grid">
        <section className="detail-panel">
          <p className="eyebrow">CURRENT SCOPE</p>
          <h2>{slug === "rasat" ? "Publication status" : "Documented capabilities"}</h2>
          {module.capabilities.length ? (
            <ul>{module.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
          ) : (
            <p>{slug === "rasat" ? "The publication area is being prepared. No published report archive is claimed here." : "This system is a project concept. No operational capability is claimed yet."}</p>
          )}
        </section>
        <section className="detail-panel roadmap-panel">
          <p className="eyebrow">DEVELOPMENT DIRECTION</p>
          <h2>Objectives</h2>
          <ul>{module.roadmap.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
      {module.repository && <a className="repo-link" href={module.repository}>Explore source repository ↗</a>}
      </>}
      <nav className="detail-nav" aria-label="Other systems">
        {modules.filter((entry) => entry.slug !== slug).map((entry) => <Link key={entry.slug} href={"/systems/" + entry.slug}>{entry.name} ↗</Link>)}
      </nav>
    </main>
  );
}
