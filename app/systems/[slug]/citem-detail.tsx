import { features, overview } from "./citem-content";
import styles from "./citem-detail.module.css";

// Stable section IDs and captioned slots allow real screenshots to be inserted later.
function ScreenshotSlot({ id, caption }: { id: string; caption: string }) {
  return (
    <figure id={id} className={styles.screenshot}>
      <div className={styles.placeholder}>
        <svg aria-hidden="true" width="36" height="28" viewBox="0 0 36 28" fill="none">
          <rect x="1" y="1" width="34" height="22" rx="2" stroke="currentColor" />
          <path d="M18 23V27M10 27H26" stroke="currentColor" />
        </svg>
        <span>Screenshot to be added</span>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function CitemDetail() {
  return (
    <div className={styles.content}>
      <section id="overview" className={styles.overview} aria-labelledby="citem-overview">
        <h2 id="citem-overview">Overview</h2>
        {overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <ScreenshotSlot id="citem-dashboard-screenshot" caption="CİTEM Dashboard" />
      </section>
      <nav className={styles.contents} aria-label="CİTEM capabilities">
        <span className="eyebrow">EXPLORE CAPABILITIES</span>
        {features.map((feature) => <a key={feature.id} href={"#" + feature.id}>{feature.title} ↗</a>)}
      </nav>
      {features.map((feature, index) => (
        <section key={feature.id} id={feature.id} className={styles.feature} aria-labelledby={feature.id + "-title"}>
          <div className={styles.heading}>
            <span className="eyebrow">{String(index + 1).padStart(2, "0")} / CAPABILITIES</span>
            <h2 id={feature.id + "-title"}>{feature.title}</h2>
            <p className={styles.tagline}>{feature.tagline}</p>
          </div>
          <div className={styles.featureBody}>
            <div className={styles.copy}>
              {feature.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <h3>{feature.listTitle ?? "Key capabilities"}</h3>
              <ul>
                {feature.items.map((item) => typeof item === "string" ? <li key={item}>{item}</li> : <li key={item[0]}><strong>{item[0]}:</strong> {item[1]}</li>)}
              </ul>
              {feature.closing?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {feature.objectives && <ul>{feature.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>}
            </div>
            <div className={styles.gallery}>
              {feature.screens.map((caption, i) => <ScreenshotSlot key={caption} id={feature.id + "-screenshot-" + (i + 1)} caption={caption} />)}
            </div>
          </div>
        </section>
      ))}
      <section className={styles.philosophy} aria-labelledby="citem-philosophy">
        <h2 id="citem-philosophy">Analytical Philosophy</h2>
        <p>CİTEM is built upon the principle that intelligence is not merely the accumulation of information, but the disciplined transformation of information into understanding.</p>
        <p>The system is designed to preserve the distinction between observation, evidence, assumption, hypothesis, and analytical judgment.</p>
        <p>Uncertainty must remain visible. Confidence must be justified. Conclusions must remain open to revision when new evidence emerges.</p>
        <p className={styles.tagline}>Technology should strengthen the analyst&apos;s reasoning, not replace it.</p>
      </section>
      <section className={styles.info} aria-labelledby="citem-architecture">
        <h2 id="citem-architecture">Technical Architecture</h2>
        <p>CİTEM is developed using Next.js, TypeScript, React, PostgreSQL, and Supabase, with an architecture that incorporates project-scoped data isolation, authenticated access controls, structured intelligence records, and server-side intelligence integrations.</p>
      </section>
      <section className={styles.info} aria-labelledby="citem-status">
        <h2 id="citem-status">Development Status</h2>
        <p>CİTEM is an active research and development project within the BAYKUSH intelligence ecosystem. Its capabilities are being progressively implemented, tested, and refined.</p>
        <p>Certain integrations, collaborative workflows, and intelligence production capabilities remain under development.</p>
      </section>
      <section className={styles.explore} aria-labelledby="citem-explore">
        <h2 id="citem-explore">Explore CİTEM</h2>
        <div className={styles.links}>
          <a className="repo-link" href="https://cip-omega.vercel.app/demo">Public Demonstration ↗</a>
          <a className="repo-link" href="https://github.com/CenkCTI/CIP">GitHub Repository ↗</a>
          <a className="repo-link" href="https://github.com/CenkCTI/CIP/tree/main/docs">Technical Documentation ↗</a>
        </div>
        <p className={styles.motto}>Where Sight Ends, Insight Begins.</p>
      </section>
    </div>
  );
}
