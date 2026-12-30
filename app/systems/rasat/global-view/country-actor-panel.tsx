"use client";
import { useEffect, useRef, useState } from "react";
import { isPublicSource, UNASSIGNED_COUNTRY_CODE, type PublicActor } from "./public-actors";
import { AtlasIcon } from "./atlas-icon";

type Country = { iso2: string; name: string; region: string | null };
type PanelView="actors"|"targeting"|"sources";
const tabs=[
 {id:"actors",label:"Actor profiles",icon:"actors"},
 {id:"targeting",label:"Reported targeting",icon:"target"},
 {id:"sources",label:"Sources",icon:"source"},
] as const;
const displayNames:Record<string,string>={RU:"Russia",MD:"Moldova",CZ:"Czechia",TR:"Türkiye"};

export function CountryActorPanel({ country, actors, initialActorId="", onClose }: {
  country: Country; actors: readonly PublicActor[]; initialActorId?:string; onClose: () => void;
}) {
  const closeButton=useRef<HTMLButtonElement>(null);
  const detailTitle=useRef<HTMLHeadingElement>(null);
  const [query,setQuery]=useState("");
  const [selectedId,setSelectedId]=useState(initialActorId);
  const [view,setView]=useState<PanelView>("actors");
  const selected=actors.find(a=>a.id===selectedId);
  const matches=actors.filter(actor=>[actor.name,actor.category,...actor.aliases].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const sourceMap=new Map<string,{title:string;url:string}>();
  for(const a of actors)for(const source of a.sources)if(isPublicSource(source.url))sourceMap.set(source.url,source);
  const targets=actors.filter(a=>a.targets.length||a.sectors.length);
  useEffect(()=>{closeButton.current?.focus();},[]);
  const showActor=(id:string)=>{setSelectedId(id);setView("actors");window.requestAnimationFrame(()=>detailTitle.current?.focus());};
  return <aside className="rasat-country-panel" aria-labelledby="rasat-country-title">
    <header className="rasat-panel-header">
      <div>
        <span className="rasat-panel-region">{country.region||"Country or territory"} <span> / </span> {country.iso2===UNASSIGNED_COUNTRY_CODE?"Unassigned":country.iso2}</span>
        <h2 id="rasat-country-title">{displayNames[country.iso2]||country.name}</h2>
        <p>{actors.length} published cyber actor {actors.length===1?"profile":"profiles"}</p>
      </div>
      <button ref={closeButton} type="button" aria-label="Close country profiles" title="Close panel" className="rasat-panel-close" onClick={onClose}><AtlasIcon name="close"/></button>
    </header>
    <div className="rasat-panel-tabs" aria-label="Country profile sections">
      {tabs.map(tab=><button type="button" key={tab.id} aria-pressed={view===tab.id} onClick={()=>{setView(tab.id);setSelectedId("");}}>
        <AtlasIcon name={tab.icon}/><span>{tab.label}</span><small>{tab.id==="actors"?actors.length:tab.id==="targeting"?targets.length:sourceMap.size}</small>
      </button>)}
    </div>
    <div className="rasat-panel-content" aria-live="polite">
      {view==="actors"&&(selected?<section className="rasat-actor-detail" aria-label="Actor profile">
        <button type="button" className="rasat-back-to-list" onClick={()=>setSelectedId("")}><AtlasIcon name="back" size={15}/> All actors</button>
        <span className="rasat-panel-region">{selected.category}</span>
        <h3 ref={detailTitle} tabIndex={-1}>{selected.name}</h3>
        {selected.aliases.length>0&&<p className="rasat-aliases">{selected.aliases.join(" · ")}</p>}
        <p className="rasat-actor-description">{selected.description}</p>
        <dl>
          <dt>Reported association</dt><dd>{selected.association}</dd>
          <dt>Motivations</dt><dd>{selected.motivations.join(" · ")||"Not established"}</dd>
          <dt>Reported targets</dt><dd>{selected.targets.join(" · ")||"Not established"}</dd>
          <dt>Sectors</dt><dd>{selected.sectors.join(" · ")||"Not established"}</dd>
          <dt>Activity status</dt><dd>{selected.activityStatus}</dd>
          <dt>Last observed</dt><dd>{selected.lastObserved}</dd>
          <dt>Last documented operation</dt><dd>{selected.lastOperation}</dd>
          {selected.techniques.length>0&&<><dt>Reported techniques</dt><dd>{selected.techniques.join(" · ")}</dd></>}
          <dt>Last reviewed</dt><dd>{selected.reviewedOn}</dd>
        </dl>
        <h4>Sources</h4>
        {selected.sources.length===0&&<p>No direct source links recorded in the CİTEM profile.</p>}
        <ul className="rasat-source-list">{selected.sources.filter(s=>isPublicSource(s.url)).map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title} ↗</a></li>)}</ul>
      </section>:actors.length===0?<Empty icon="actors" title="No profiles published" message="This country has no entries in the public catalogue."/>:
        <section className="rasat-actor-list">
          <label className="rasat-panel-search"><AtlasIcon name="search" size={16}/><input aria-label="Filter country actors" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find an actor"/></label>
          {matches.length===0&&<p>No matching profiles.</p>}
          {matches.map(actor=><button type="button" key={actor.id} onClick={()=>showActor(actor.id)}><span><strong>{actor.name}</strong><small>{actor.category}</small></span><AtlasIcon name="chevron" size={15}/></button>)}
        </section>)}
      {view==="targeting"&&(targets.length===0?<Empty icon="target" title="No targeting published" message="No source-reported targeting entries are available for this country."/>:
        <section className="rasat-target-list">{targets.map(actor=><article key={actor.id}><button type="button" onClick={()=>showActor(actor.id)}>{actor.name} <AtlasIcon name="chevron" size={15}/></button><dl><dt>Reported targets</dt><dd>{actor.targets.join(" · ")||"Not established"}</dd><dt>Sectors</dt><dd>{actor.sectors.join(" · ")||"Not established"}</dd></dl></article>)}</section>)}
      {view==="sources"&&(sourceMap.size===0?<Empty icon="source" title="No sources published" message="Sources appear here when reviewed public profiles are added."/>:
        <ul className="rasat-source-list">{Array.from(sourceMap.values()).map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul>)}
    </div>
    <footer className="rasat-panel-footer">Imported CİTEM research; source claims have not been independently reverified for this catalogue. Country association is not proof of physical origin, state sponsorship or malicious activity.</footer>
  </aside>;
}

function Empty({icon,title,message}:{icon:"actors"|"target"|"source";title:string;message:string}){
  return <div className="rasat-panel-empty"><AtlasIcon name={icon} size={40}/><h3>{title}</h3><p>{message}</p></div>;
}
