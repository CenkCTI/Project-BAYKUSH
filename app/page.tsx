import Image from "next/image";
import Link from "next/link";
import { modules } from "./modules";

export default function Home() {
  return (
    <main className="site-main">
      <section className="intro" aria-labelledby="mission-title">
        <h1 id="mission-title" className="eyebrow research-title">PROJECT BAYKUSH</h1>
        <figure className="research-quote">
          <blockquote cite="https://atam.gov.tr/yasam-gorusu/">
            <p>“Everything that lives leaves traces. <em>If we are intelligent enough to interpret them, those traces become meaningful.”</em></p>
          </blockquote>
          <figcaption className="research-attribution">
            <Image className="research-portrait" src="/branding/ataturk-portrait.webp" alt="" width={120} height={166} unoptimized />
            <div className="research-attribution-text">
              <strong>Gazi Mustafa Kemal Atatürk</strong>
              <span>1937 · English translation</span>
              <a href="https://atam.gov.tr/yasam-gorusu/">Source: Atatürk Research Center ↗</a>
            </div>
          </figcaption>
        </figure>
        <p className="intro-copy">BAYKUSH is an independent intelligence research and development project focused on understanding cyberspace within its technical, tactical, operational, strategic, and geopolitical dimensions.</p>
        <p className="intro-copy">Its mission is to reduce the cognitive burden on analysts, transform complex information into meaningful intelligence, and strengthen analytical reasoning.</p>
        <p className="intro-copy">Through an integrated ecosystem of intelligence collection, analysis, collaboration, and decision-support systems, BAYKUSH aims to bridge the gap between observation and strategic action.</p>
        <p className="intro-copy">The ultimate objective is not merely to observe events, but to understand the forces shaping them and anticipate their potential consequences.</p>
      </section>
      <section id="systems" aria-labelledby="systems-title">
        <div className="section-heading"><h2 id="systems-title">Intelligence ecosystem</h2><span>01 — 05 / SYSTEMS</span></div>
        <div className="system-list">
          {modules.map((module) => (
            <Link key={module.slug} href={"/systems/" + module.slug} className={"system-card system-" + module.slug}>
              <span className="system-index" aria-hidden="true">{module.number}</span>
              <div className="system-name"><span className="system-label">{module.label}</span><h3>{module.name}{module.slug === "rasat" && <small> / REPORTS</small>}</h3></div>
              <p>{module.description}</p>
              <span className="system-end"><span className="status" data-planned={module.status === "PLANNED"}>{module.status}</span><span className="card-arrow" aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="mission-panel" id="vision">
        <p className="eyebrow">PROJECT VISION</p>
        <h2>Intelligence that supports decisions.</h2>
        <p>Our goal is to reduce analysts’ cognitive load, strengthen collaboration and give managers visibility across the intelligence lifecycle — from collection and validation to analysis, reporting and feedback.</p>
        <p>We distinguish source observations, verified evidence and analytical judgments. Unknown data is not zero, and reporting volume is not attack volume.</p>
      </section>
    </main>
  );
}
