import type { Metadata } from "next";
import Link from "next/link";

const pdf = "/reports/BAYKUSH-INT-001-v7-EN.pdf";

export const metadata: Metadata = {
  title: "BAYKUSH-INT-001 | RASAT",
  description: "Microsoft 365 Outage-Themed Credential Phishing Campaign",
};

export default function ReportPage() {
  return (
    <main className="site-main">
      <Link className="back-link" href="/systems/rasat/reports">← Back to reports</Link>
      <section className="detail-hero">
        <p className="eyebrow">RASAT / BAYKUSH-INT-001 / VERSION 7</p>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 46px)" }}>Microsoft 365 Outage-Themed Credential Phishing Campaign</h1>
        <p className="detail-lead">CİTEM · English · 8 pages · Moderate analytic confidence</p>
        <a className="repo-link" href={pdf} download>Download PDF ↓</a>{" "}
        <a className="repo-link" href={pdf} target="_blank" rel="noopener noreferrer">Open PDF separately ↗</a>
      </section>
      <section aria-label="PDF report reader" style={{ marginTop: 24 }}>
        <iframe src={pdf} title="BAYKUSH-INT-001 PDF report" style={{ display: "block", width: "100%", height: "85vh", minHeight: 480, border: "1px solid var(--line)", background: "var(--surface-alt)" }} />
        <p className="detail-lead">If your browser cannot display embedded PDFs, use the download or open PDF link above.</p>
      </section>
    </main>
  );
}

