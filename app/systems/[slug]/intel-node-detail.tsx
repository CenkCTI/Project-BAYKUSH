import Link from "next/link";
import { sections } from "./intel-node-content";
import styles from "./intel-node-detail.module.css";

const pipelineStages = [
  ["Collection", "Scheduler · Source adapters · Checkpoints"],
  ["Raw Evidence Preservation", "Original records · Source provenance"],
  ["Normalization", "Canonical records · Historical revisions"],
  ["Measurement & Discovery", "Time series · Coverage · Convergence · Entity activity"],
  ["Intelligence API", "Authenticated · Versioned · Traceable"],
];

function DataPipeline() {
  return (
    <figure className={styles.pipeline} aria-labelledby="node-pipeline-title">
      <figcaption id="node-pipeline-title">
        <p className="eyebrow">BAYKUSH INTELLIGENCE NODE</p>
        <h2>Intelligence Data Pipeline</h2>
      </figcaption>
      <div className={styles.inputs}>
        {["Vulnerability Intelligence", "Malware & IOC Intelligence", "Security Advisories", "Internet Infrastructure"].map((source) => <span key={source}>{source}</span>)}
      </div>
      <span className={styles.arrow} aria-hidden="true">↓</span>
      <ol className={styles.stages}>
        {pipelineStages.map(([title, detail], index) => (
          <li key={title}>
            <div className={styles.stage}>
              <span className={styles.stageIndex}>{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{title}</strong><span>{detail}</span></div>
            </div>
            <span className={styles.arrow} aria-hidden="true">↓</span>
          </li>
        ))}
      </ol>
      <div className={styles.outputs}>
        <Link href="/systems/citem"><strong>CİTEM</strong><span>Technical Intelligence</span></Link>
        <Link href="/systems/anlak" className={styles.future}><strong>ANLAK</strong><span>Strategic Intelligence</span><small>Future integration</small></Link>
      </div>
      <p className={styles.diagramNote}>Conceptual architecture. The diagram does not indicate live source availability or operational status.</p>
    </figure>
  );
}

export default function IntelNodeDetail() {
  return (
    <div className={styles.content}>
      <section id="node-overview" className={styles.overview} aria-labelledby="node-overview-title">
        <p className={styles.subtitle}>Intelligence Collection &amp; Data Infrastructure</p>
        <p className={styles.motto}>Collect once. Preserve source truth. Normalize once. Project many times.</p>
        <h2 id="node-overview-title">Overview</h2>
        <p>BAYKUSH Intelligence Node is the shared intelligence data infrastructure of the BAYKUSH ecosystem, designed for the continuous collection, processing, preservation, and distribution of intelligence derived from public and open sources.</p>
        <p>Its primary objective is to establish a reliable and traceable intelligence foundation, enabling analysts to examine historical developments, identify emerging patterns, and discover relationships across multiple intelligence sources.</p>
        <p>By centralizing intelligence collection and processing, the Node allows BAYKUSH analytical systems to focus on interpretation and intelligence production rather than repetitive data acquisition.</p>
      </section>
      <DataPipeline />
      <nav className={styles.contents} aria-label="Intelligence Node capabilities">
        <span className="eyebrow">EXPLORE CAPABILITIES</span>
        {sections.map((section) => <a key={section.id} href={"#node-" + section.id}>{section.title} ↗</a>)}
      </nav>
      {sections.map((section, index) => (
        <section key={section.id} id={"node-" + section.id} className={section.id === "integrity" ? styles.integrity : styles.panel} aria-labelledby={"node-title-" + section.id}>
          <p className="eyebrow">{String(index + 1).padStart(2, "0")} / INTELLIGENCE INFRASTRUCTURE</p>
          <h2 id={"node-title-" + section.id}>{section.title}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.items && <>
            {section.id !== "integrity" && <h3>Key capabilities</h3>}
            <ul className={styles.capabilities}>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </>}
          {section.groups && <div className={styles.sourceGrid}>
            {section.groups.map((group) => <div key={group.title} className={styles.sourceGroup}>
              <h3>{group.title}</h3>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>)}
          </div>}
          {section.closing && <p>{section.closing}</p>}
        </section>
      ))}
      <section className={styles.panel} aria-labelledby="node-explore">
        <h2 id="node-explore">Explore the Intelligence Node</h2>
        <div className={styles.links}>
          <a className="repo-link" href="https://github.com/CenkCTI/BAYKUSH-Intel-Node">GitHub Repository ↗</a>
          <a className="repo-link" href="https://github.com/CenkCTI/BAYKUSH-Intel-Node/tree/main/docs">Architecture &amp; Technical Documentation ↗</a>
        </div>
        <p className={styles.finalMotto}>Where Sight Ends, Insight Begins.</p>
      </section>
    </div>
  );
}
