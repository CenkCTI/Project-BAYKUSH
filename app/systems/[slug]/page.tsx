import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { modules } from "../../modules";
import CitemDetail from "./citem-detail";
import IntelNodeDetail from "./intel-node-detail";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return modules.filter(({ slug }) => slug !== "rasat").map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const system = modules.find((entry) => entry.slug === slug);
  return system ? { title: system.name, description: system.description } : {};
}
export default async function SystemPage({ params }: Props) {
  const { slug } = await params;
  const system = modules.find((entry) => entry.slug === slug);
  if (!system || slug === "rasat") notFound();

  return (
    <main className="site-main">
      <Link className="back-link" href="/#systems">← Back to ecosystem</Link>
      <section className="detail-hero">
        <p className="eyebrow">SYSTEM {system.number} / {system.label}</p>
        <h1>{slug === "intel-node" ? "BAYKUSH Intelligence Node" : system.name}</h1>
        <span className="status" data-planned={system.status === "PLANNED"}>{system.status}</span>
        {slug !== "citem" && slug !== "intel-node" && <p className="detail-lead">{system.purpose}</p>}
      </section>
      {slug === "citem" ? <CitemDetail /> : slug === "intel-node" ? <IntelNodeDetail /> : <>
      <div className="detail-grid">
        <section className="detail-panel">
          <p className="eyebrow">CURRENT SCOPE</p>
          <h2>Documented capabilities</h2>
          {system.capabilities.length ? (
            <ul>{system.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
          ) : (
            <p>This system is a project concept. No operational capability is claimed yet.</p>
          )}
        </section>
        <section className="detail-panel roadmap-panel">
          <p className="eyebrow">DEVELOPMENT DIRECTION</p>
          <h2>Objectives</h2>
          <ul>{system.roadmap.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
      {system.repository && <a className="repo-link" href={system.repository}>Explore source repository ↗</a>}
      </>}
      <nav className="detail-nav" aria-label="Other systems">
        {modules.filter((entry) => entry.slug !== slug).map((entry) => <Link key={entry.slug} href={"/systems/" + entry.slug}>{entry.name} ↗</Link>)}
      </nav>
    </main>
  );
}

