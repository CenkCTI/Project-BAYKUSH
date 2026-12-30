"use client";
import { useEffect, useRef, useState } from "react";
import { isPublicSource, type PublicActor } from "./public-actors";

type Country = { iso2: string; name: string; region: string | null };
export function CountryActorPanel({ country, actors, onClose }: {
  country: Country; actors: readonly PublicActor[]; onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const selected = actors.find(actor => actor.id === selectedId);
  const matches = actors.filter(actor =>
    [actor.name, actor.category, ...actor.aliases, ...actor.motivations].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    closeButton.current?.focus();
    return () => { if (element?.open) element.close(); };
  }, []);
  return <dialog ref={dialog} className="rasat-country-dialog" aria-labelledby="rasat-country-title"
    onCancel={e=>{ e.preventDefault(); onClose(); }}
    onClick={e=>{ if(e.target === e.currentTarget) {const r=e.currentTarget.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) onClose();} }}>
    <header className="rasat-dialog-header">
      <div><span className="eyebrow">{country.iso2} / {country.region || "Country or territory"}</span>
      <h2 id="rasat-country-title">{country.name}</h2><p>{actors.length} published cyber actor {actors.length===1?"profile":"profiles"}</p></div>
      <button ref={closeButton} type="button" aria-label="Close country profiles" onClick={onClose}>×</button>
    </header>
    <p className="rasat-association-note">Country association is descriptive, not proof of physical origin, state sponsorship or malicious activity.</p>
    {actors.length===0 ? <div className="rasat-empty"><h3>No published profiles yet</h3><p>This country has no entries in the public catalogue. It may still have cyber activity or research in progress.</p></div> :
      <div className="rasat-dialog-grid">
        <aside className="rasat-actor-list">
          <label htmlFor="rasat-actor-search">Find an actor</label>
          <input id="rasat-actor-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, alias or category" />
          {matches.length===0&&<p>No matching profiles.</p>}
          {matches.map(actor=><button type="button" key={actor.id} onClick={()=>setSelectedId(actor.id)} aria-pressed={selectedId===actor.id}>
            <strong>{actor.name}</strong><span>{actor.category}</span>
          </button>)}
        </aside>
        <section className="rasat-actor-detail" aria-label="Actor profile" aria-live="polite">
          {selected ? <>
            <span className="eyebrow">{selected.category}</span><h3>{selected.name}</h3>
            {selected.aliases.length>0&&<p>{selected.aliases.join(" · ")}</p>}
            <p>{selected.description}</p>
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
            <ul>{selected.sources.filter(source=>isPublicSource(source.url)).map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul>
          </>:<p>Select an actor to read its profile and sources.</p>}
        </section>
      </div>}
  </dialog>;
}
