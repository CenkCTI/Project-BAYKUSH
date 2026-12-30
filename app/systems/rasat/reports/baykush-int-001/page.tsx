import type { Metadata } from "next";
import Link from "next/link";
import {RasatText as T} from "../../rasat-language";
const pdf="/reports/BAYKUSH-INT-001-v7-EN.pdf";
export const metadata: Metadata={title:"BAYKUSH-INT-001 | RASAT",description:"Microsoft 365 Outage-Themed Credential Phishing Campaign"};
export default function ReportPage(){return <main className="site-main rasat-reading-page">
 <Link className="back-link" href="/systems/rasat/reports"><T en="← Back to reports" tr="← Raporlara dön" pl="← Wróć do raportów"/></Link>
 <section className="detail-hero">
 <p className="eyebrow">RASAT / BAYKUSH-INT-001 / <T en="VERSION" tr="SÜRÜM" pl="WERSJA"/> 7</p>
 <h1 style={{fontSize:"clamp(28px, 4vw, 46px)"}}><T en="Microsoft 365 Outage-Themed Credential Phishing Campaign" tr="Microsoft 365 kesintisi temalı kimlik bilgisi avı kampanyası" pl="Kampania phishingowa wykorzystująca awarię Microsoft 365"/></h1>
 <p className="detail-lead"><T en="CİTEM · Original English PDF · 8 pages · Moderate analytic confidence" tr="CİTEM · Özgün İngilizce PDF · 8 sayfa · Orta analitik güven" pl="CİTEM · Oryginalny PDF po angielsku · 8 stron · Umiarkowana pewność analityczna"/></p>
 <a className="repo-link" href={pdf} download><T en="Download PDF ↓" tr="PDF indir ↓" pl="Pobierz PDF ↓"/></a>{" "}<a className="repo-link" href={pdf} target="_blank" rel="noopener noreferrer"><T en="Open PDF separately ↗" tr="PDF'yi ayrı aç ↗" pl="Otwórz PDF osobno ↗"/></a>
 </section>
 <section aria-label="PDF" style={{marginTop:24}}><iframe src={pdf} title="BAYKUSH-INT-001 PDF" style={{display:"block",width:"100%",height:"85vh",minHeight:480,border:"1px solid var(--line)",background:"var(--surface-alt)"}}/><p className="detail-lead"><T en="If your browser cannot display embedded PDFs, use the download or open PDF link above." tr="Tarayıcınız gömülü PDF'yi görüntüleyemiyorsa yukarıdaki indirme veya ayrı açma bağlantısını kullanın." pl="Jeśli przeglądarka nie wyświetla osadzonego PDF, skorzystaj z pobrania lub oddzielnego otwarcia."/></p></section>
 </main>;}
