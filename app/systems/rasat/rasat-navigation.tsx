"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { publicActors, UNASSIGNED_COUNTRY_CODE } from "./global-view/public-actors";

const root = "/systems/rasat";
const links = [
  { href: root, label: "Global View" },
  { href: root + "/reports", label: "Reports" },
  { href: root + "/methodology", label: "Methodology" },
];
const countryCount = new Set(publicActors.map(actor => actor.countryCode).filter(code => code !== UNASSIGNED_COUNTRY_CODE)).size;

export function RasatNavigation() {
  const pathname = usePathname();
  return <header className="rasat-topbar">
    <Link href="/" className="rasat-brand" aria-label="Return to BAYKUSH home">
      <Image src="/branding/BAYKUSH_Emblem_Transparent.png" width={52} height={46} alt="" unoptimized priority />
      <span>BAYKUSH <span className="rasat-brand-separator">/</span> <strong>RASAT</strong></span>
    </Link>
    <nav className="rasat-main-nav" aria-label="RASAT navigation">
      {links.map(({href,label}) => {
        const active = href===root ? pathname===root : pathname===href || pathname.startsWith(href+"/");
        return <Link key={href} href={href} aria-current={active?"page":undefined}>{label}</Link>;
      })}
    </nav>
    <Link href={root+"/methodology#coverage"} className="rasat-coverage">
      <span className="rasat-coverage-label">Research coverage</span>
      <strong>{countryCount} countries <span>·</span> {publicActors.length} profiles</strong>
    </Link>
  </header>;
}
