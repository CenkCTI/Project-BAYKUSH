import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Reports | RASAT" };

export default function RasatReportsPage() {
  return <main className="site-main rasat-reading-page">
    <section className="detail-hero">
      <h1>Intelligence reports</h1>
      <p className="detail-lead">Published research and analytical assessments from Project BAYKUSH.</p>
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
  </main>;
}
