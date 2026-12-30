import type { Metadata } from "next";
import Link from "next/link";
import {RasatText as T} from "../rasat-language";
export const metadata: Metadata = { title: "Reports | RASAT" };
export default function RasatReportsPage() {
 return <main className="site-main rasat-reading-page">
  <section className="detail-hero"><h1><T en="Intelligence reports" tr="İstihbarat raporları" pl="Raporty wywiadowcze"/></h1><p className="detail-lead"><T en="Published research and analytical assessments from Project BAYKUSH." tr="Project BAYKUSH tarafından yayımlanan araştırma ve analitik değerlendirmeler." pl="Opublikowane badania i oceny analityczne Project BAYKUSH."/></p></section>
  <section className="detail-panel" aria-labelledby="publication-title"><p className="eyebrow"><T en="PUBLICATION ARCHIVE / 01" tr="YAYIN ARŞİVİ / 01" pl="ARCHIWUM PUBLIKACJI / 01"/></p><article>
   <p className="eyebrow">BAYKUSH-INT-001 / CİTEM / <T en="VERSION" tr="SÜRÜM" pl="WERSJA"/> 7</p>
   <h2 id="publication-title"><T en="Microsoft 365 Outage-Themed Credential Phishing Campaign" tr="Microsoft 365 kesintisi temalı kimlik bilgisi avı kampanyası" pl="Kampania phishingowa wykorzystująca awarię Microsoft 365"/></h2>
   <p><T en="Analytical report · English PDF · 8 pages · Reporting period: 12–17 November 2026" tr="Analitik rapor · İngilizce PDF · 8 sayfa · Raporlama dönemi: 12–17 Kasım 2026" pl="Raport analityczny · PDF po angielsku · 8 stron · Okres: 12–17 listopada 2026 r."/></p>
   <p><strong><T en="Analytic confidence:" tr="Analitik güven:" pl="Pewność analityczna:"/></strong> <T en="Moderate" tr="Orta" pl="Umiarkowana"/></p>
   <p><T en="This report examines a phishing campaign exploiting the context of a genuine Microsoft 365 outage. The likely objective was credential theft; successful theft, account compromise and actor identity remain unconfirmed." tr="Rapor, gerçek bir Microsoft 365 hizmet kesintisinin bağlamını kullanan kimlik avı kampanyasını inceler. Muhtemel amaç kimlik bilgilerini çalmaktı; başarılı hırsızlık, hesap ele geçirilmesi ve aktör kimliği doğrulanmamıştır." pl="Raport analizuje kampanię phishingową wykorzystującą rzeczywistą awarię Microsoft 365. Prawdopodobnym celem była kradzież danych logowania; skuteczna kradzież, przejęcie konta i tożsamość aktora nie zostały potwierdzone."/></p>
   <p><T en="Includes technical analysis, 16 unverified indicators, MITRE ATT&CK mappings, detection opportunities, incident response recommendations and intelligence gaps." tr="Teknik analiz, 16 doğrulanmamış gösterge, MITRE ATT&CK eşleştirmeleri, tespit fırsatları, olay müdahalesi önerileri ve istihbarat boşlukları içerir." pl="Obejmuje analizę techniczną, 16 niezweryfikowanych wskaźników, mapowanie MITRE ATT&CK, możliwości detekcji, zalecenia reagowania na incydenty i luki wywiadowcze."/></p>
   <div style={{display:"flex",flexWrap:"wrap",gap:12}}><Link className="repo-link" href="/systems/rasat/reports/baykush-int-001"><T en="View report (PDF) ↗" tr="Raporu görüntüle (PDF) ↗" pl="Wyświetl raport (PDF) ↗"/></Link><a className="repo-link" href="/reports/BAYKUSH-INT-001-v7-EN.pdf" download><T en="Download PDF ↓" tr="PDF indir ↓" pl="Pobierz PDF ↓"/></a></div>
  </article></section>
 </main>;
}
