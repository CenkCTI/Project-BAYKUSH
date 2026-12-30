"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {useRasatLanguage, type RasatLanguage} from "./rasat-language";
import { publicActors, UNASSIGNED_COUNTRY_CODE } from "./global-view/public-actors";

const root = "/systems/rasat";
const links = [
  { href: root, labels: ["Global View","Küresel Görünüm","Widok globalny"] },
  { href: root + "/reports", labels: ["Reports","Raporlar","Raporty"] },
  { href: root + "/methodology", labels: ["Methodology","Metodoloji","Metodyka"] },
];
const countryCount = new Set(publicActors.map(actor => actor.countryCode).filter(code => code !== UNASSIGNED_COUNTRY_CODE)).size;

export function RasatNavigation() {
  const pathname = usePathname();
  const {lang,setLang,t}=useRasatLanguage();
  return <header className="rasat-topbar">
    <Link href="/" className="rasat-brand" aria-label={t("Return to BAYKUSH home","BAYKUSH ana sayfasına dön","Wróć do strony BAYKUSH")}>
      <Image src="/branding/BAYKUSH_Emblem_Transparent.png" width={52} height={46} alt="" unoptimized priority />
      <span>BAYKUSH <span className="rasat-brand-separator">/</span> <strong>RASAT</strong></span>
    </Link>
    <nav className="rasat-main-nav" aria-label={t("RASAT navigation","RASAT menüsü","Nawigacja RASAT")}>
      {links.map(({href,labels}) => {
        const active = href===root ? pathname===root : pathname===href || pathname.startsWith(href+"/");
        return <Link key={href} href={href} aria-current={active?"page":undefined}>{t(labels[0],labels[1],labels[2])}</Link>;
      })}
    </nav>
    <div className="rasat-header-right"><label className="rasat-language-picker"><span className="rasat-sr-only">{t("Language","Dil","Język")}</span><select aria-label={t("Language","Dil","Język")} value={lang} onChange={e=>setLang(e.target.value as RasatLanguage)}><option value="tr">TR · Türkçe</option><option value="en">EN · English</option><option value="pl">PL · Polski</option></select></label><Link href={root+"/methodology#coverage"} className="rasat-coverage">
      <span className="rasat-coverage-label">{t("Research coverage","Araştırma kapsamı","Zakres badań")}</span>
      <strong>{countryCount} {t("countries","ülke","krajów")} <span>·</span> {publicActors.length} {t("profiles","profil","profili")}</strong>
    </Link></div>
  </header>;
}
