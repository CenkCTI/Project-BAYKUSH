"use client";
import { useEffect, useRef, useState } from "react";
import { isPublicSource, UNASSIGNED_COUNTRY_CODE, type PublicActor } from "./public-actors";
import { AtlasIcon } from "./atlas-icon";
import {useRasatLanguage} from "../rasat-language";
import {countryName} from "../rasat-locales";
import {actorTranslation,localMotivations} from "./actor-localization";

type Country = { iso2: string; name: string; region: string | null };
type PanelView="actors"|"targeting"|"sources";
const tabs=[
 {id:"actors",label:"Actor profiles",icon:"actors"},
 {id:"targeting",label:"Reported targeting",icon:"target"},
 {id:"sources",label:"Sources",icon:"source"},
] as const;


export function CountryActorPanel({ country, actors, initialActorId="", onClose }: {
  country: Country; actors: readonly PublicActor[]; initialActorId?:string; onClose: () => void;
}) {
  const {lang,t}=useRasatLanguage();
  const closeButton=useRef<HTMLButtonElement>(null);
  const detailTitle=useRef<HTMLHeadingElement>(null);
  const [query,setQuery]=useState("");
  const [selectedId,setSelectedId]=useState(initialActorId);
  const [view,setView]=useState<PanelView>("actors");
  const selected=actors.find(a=>a.id===selectedId);
  const localized=selected?actorTranslation(selected,lang):null;
  const matches=actors.filter(actor=>[actor.name,actor.category,actorTranslation(actor,lang).category,...actor.aliases].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const sourceMap=new Map<string,{title:string;url:string}>();
  for(const a of actors)for(const source of a.sources)if(isPublicSource(source.url))sourceMap.set(source.url,source);
  const targets=actors.filter(a=>a.targets.length||a.sectors.length);
  useEffect(()=>{closeButton.current?.focus();},[]);
  const showActor=(id:string)=>{setSelectedId(id);setView("actors");window.requestAnimationFrame(()=>detailTitle.current?.focus());};
  return <aside className="rasat-country-panel" aria-labelledby="rasat-country-title">
    <header className="rasat-panel-header">
      <div>
        <span className="rasat-panel-region">{country.iso2===UNASSIGNED_COUNTRY_CODE?t("No recorded country","Ülke kaydı yok","Brak kraju"):country.region==="Europe"?t("Europe","Avrupa","Europa"):country.region==="Asia"?t("Asia","Asya","Azja"):country.region==="Africa"?t("Africa","Afrika","Afryka"):country.region==="Americas"?t("Americas","Amerika","Ameryki"):country.region==="Oceania"?t("Oceania","Okyanusya","Oceania"):t("Country or territory","Ülke veya bölge","Kraj lub terytorium")} <span> / </span> {country.iso2===UNASSIGNED_COUNTRY_CODE?t("Unassigned","Atanmamış","Nieprzypisany"):country.iso2}</span>
        <h2 id="rasat-country-title">{countryName(country.iso2,lang,country.name)}</h2>
        <p>{actors.length} {t("published cyber actor profiles","yayımlanmış siber aktör profili","opublikowanych profili cyberaktorów")}</p>
      </div>
      <button ref={closeButton} type="button" aria-label={t("Close country profiles","Ülke profillerini kapat","Zamknij profile kraju")} title={t("Close panel","Paneli kapat","Zamknij panel")} className="rasat-panel-close" onClick={onClose}><AtlasIcon name="close"/></button>
    </header>
    <div className="rasat-panel-tabs" aria-label={t("Country profile sections","Ülke profil bölümleri","Sekcje profili kraju")}>
      {tabs.map(tab=><button type="button" key={tab.id} aria-pressed={view===tab.id} onClick={()=>{setView(tab.id);setSelectedId("");}}>
        <AtlasIcon name={tab.icon}/><span>{tab.id==="actors"?t("Actor profiles","Aktör profilleri","Profile aktorów"):tab.id==="targeting"?t("Reported targeting","Bildirilen hedefleme","Raportowane cele"):t("Sources","Kaynaklar","Źródła")}</span><small>{tab.id==="actors"?actors.length:tab.id==="targeting"?targets.length:sourceMap.size}</small>
      </button>)}
    </div>
    <div className="rasat-panel-content" aria-live="polite">
      {view==="actors"&&(selected?<section className="rasat-actor-detail" aria-label={t("Actor profile","Aktör profili","Profil aktora")}>
        <button type="button" className="rasat-back-to-list" onClick={()=>setSelectedId("")}><AtlasIcon name="back" size={15}/> {t("All actors","Tüm aktörler","Wszyscy aktorzy")}</button>
        <span className="rasat-panel-region">{localized?.category}</span>
        <h3 ref={detailTitle} tabIndex={-1}>{selected.name}</h3>
        {selected.aliases.length>0&&<p className="rasat-aliases">{selected.aliases.join(" · ")}</p>}
        <p className="rasat-actor-description">{localized?.overview}</p>
        {localized?.translated&&<p className="rasat-translation-note">{t("Translated overview · the full original record is available below.","","Przetłumaczony opis skrócony · pełny oryginalny zapis znajduje się poniżej.")}</p>}
        {lang!=="tr"&&!localized?.translated&&<p>{t("Translation pending; original Turkish profile shown.","","Tłumaczenie oczekuje; wyświetlono oryginalny profil turecki.")}</p>}
        {lang!=="tr"&&<dl>
          <dt>{t("Reported association","Bildirilen bağlantı","Raportowane powiązanie")}</dt><dd>{countryName(selected.countryCode,lang,selected.countryCode)} · {t("see overview for attribution limits","","ograniczenia atrybucji w opisie")}</dd>
          <dt>{t("Motivations","Motivasyonlar","Motywacje")}</dt><dd>{localMotivations(selected,lang).join(" · ")||t("Not established","Belirlenmedi","Nie ustalono")}</dd>
          {localized?.targets&&<><dt>{t("Reported targets and sectors","Bildirilen hedefler ve sektörler","Raportowane cele i sektory")}</dt><dd>{localized.targets}</dd></>}
          {localized?.techniques&&<><dt>{t("Reported techniques","Bildirilen teknikler","Raportowane techniki")}</dt><dd>{localized.techniques}</dd></>}
          {selected.reviewedOn!=="Not specified separately in CİTEM"&&<><dt>{t("Last reviewed","Son inceleme","Ostatni przegląd")}</dt><dd>{selected.reviewedOn}</dd></>}
        </dl>}
        {lang!=="tr"?<details className="rasat-original-profile" lang="tr"><summary>{t("Full original CİTEM record","","Pełny oryginalny zapis CİTEM")}</summary><p className="rasat-actor-description">{selected.description}</p><OriginalFields actor={selected}/></details>:<OriginalFields actor={selected}/>}
        <h4>{t("Sources","Kaynaklar","Źródła")}</h4>
        {selected.sources.length===0&&<p>{t("No direct source links recorded in the CİTEM profile.","CİTEM profilinde doğrudan kaynak bağlantısı yok.","Brak bezpośrednich linków źródłowych w profilu CİTEM.")}</p>}
        <ul className="rasat-source-list">{selected.sources.filter(s=>isPublicSource(s.url)).map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title} ↗</a></li>)}</ul>
      </section>:actors.length===0?<Empty icon="actors" title={t("No profiles published","Yayımlanmış profil yok","Brak opublikowanych profili")} message={t("This country has no entries in the public catalogue.","Bu ülke için katalogda kayıt yok.","Brak wpisów tego kraju w katalogu.")}/>:
        <section className="rasat-actor-list">
          <label className="rasat-panel-search"><AtlasIcon name="search" size={16}/><input aria-label={t("Filter country actors","Ülkedeki aktörleri filtrele","Filtruj aktorów kraju")} value={query} onChange={e=>setQuery(e.target.value)} placeholder={t("Find an actor","Aktör ara","Znajdź aktora")}/></label>
          {matches.length===0&&<p>{t("No matching profiles.","Eşleşen profil yok.","Brak pasujących profili.")}</p>}
          {matches.map(actor=><button type="button" key={actor.id} onClick={()=>showActor(actor.id)}><span><strong>{actor.name}</strong><small>{actorTranslation(actor,lang).category}</small></span><AtlasIcon name="chevron" size={15}/></button>)}
        </section>)}
      {view==="targeting"&&(targets.length===0?<Empty icon="target" title={t("No targeting published","Yayımlanmış hedefleme yok","Brak opublikowanych celów")} message={t("No source-reported targeting entries are available for this country.","Bu ülke için kaynakların bildirdiği hedefleme kaydı yok.","Brak celów raportowanych przez źródła dla tego kraju.")}/>:
        <section className="rasat-target-list">{targets.map(actor=><article key={actor.id}><button type="button" onClick={()=>showActor(actor.id)}>{actor.name} <AtlasIcon name="chevron" size={15}/></button>{lang==="tr"?<dl><dt>Bildirdiği hedefler</dt><dd>{actor.targets.join(" · ")||"Belirlenmedi"}</dd><dt>Sektörler</dt><dd>{actor.sectors.join(" · ")||"Belirlenmedi"}</dd></dl>:<dl><dt>{t("Reported targets and sectors","Bildirilen hedefler ve sektörler","Raportowane cele i sektory")}</dt><dd>{actorTranslation(actor,lang).targets||t("Not established","Belirlenmedi","Nie ustalono")}</dd></dl>}</article>)}</section>)}
      {view==="sources"&&(sourceMap.size===0?<Empty icon="source" title={t("No sources published","Yayımlanmış kaynak yok","Brak opublikowanych źródeł")} message={t("Sources appear here when reviewed public profiles are added.","İncelenen profiller eklendiğinde kaynaklar burada görünür.","Źródła pojawią się po dodaniu profili.")}/>:
        <ul className="rasat-source-list">{Array.from(sourceMap.values()).map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul>)}
    </div>
    <footer className="rasat-panel-footer">{t("Imported CİTEM research; source claims have not been independently reverified for this catalogue. Country association is not proof of physical origin, state sponsorship or malicious activity.","CİTEM araştırması aktarılmıştır; kaynak iddiaları yeniden bağımsız doğrulanmamıştır. Ülke bağlantısı fiziksel köken, devlet sponsorluğu veya zararlı faaliyet kanıtı değildir.","Badania zaimportowane z CİTEM; twierdzenia źródeł nie zostały ponownie niezależnie zweryfikowane. Powiązanie kraju nie dowodzi pochodzenia, sponsoringu państwowego ani szkodliwej działalności.")}</footer>
  </aside>;
}

function Empty({icon,title,message}:{icon:"actors"|"target"|"source";title:string;message:string}){
  return <div className="rasat-panel-empty"><AtlasIcon name={icon} size={40}/><h3>{title}</h3><p>{message}</p></div>;
}

function OriginalFields({actor}:{actor:PublicActor}){
 const val=(v:string)=>v==="Not specified separately in CİTEM"?"CİTEM’de ayrı olarak belirtilmedi":v;
 const country=countryName(actor.countryCode,"tr",actor.countryCode);
 return <dl lang="tr">
 <dt>Bildirilen ülke bağlantısı</dt><dd>{country} · Atıf sınırları için açıklamayı inceleyin. {actor.association}</dd>
 <dt>Motivasyonlar</dt><dd>{actor.motivations.join(" · ")||"Belirlenmedi"}</dd>
 <dt>Bildirilen hedefler</dt><dd>{actor.targets.join(" · ")||"Belirlenmedi"}</dd>
 <dt>Sektörler</dt><dd>{actor.sectors.join(" · ")||"Belirlenmedi"}</dd>
 <dt>Faaliyet durumu</dt><dd>{val(actor.activityStatus)}</dd>
 <dt>Son gözlem</dt><dd>{val(actor.lastObserved)}</dd>
 <dt>Son belgelenen operasyon</dt><dd>{val(actor.lastOperation)}</dd>
 {actor.techniques.length>0&&<><dt>Bildirilen teknikler</dt><dd>{actor.techniques.join(" · ")}</dd></>}
 <dt>Son inceleme</dt><dd>{val(actor.reviewedOn)}</dd>
 </dl>
}
