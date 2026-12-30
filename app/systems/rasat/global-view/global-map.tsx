"use client";

import { useCallback,useEffect,useMemo,useRef,useState } from "react";
import countries from "./countries.json";
import world from "./world-110m.json";
import {
 MAP_WIDTH,MAP_HEIGHT,geometryPath,getWorldLabels,visibleMapLabels,
 type WorldFeature
} from "./world-map-labels";
import { publicActors, groupActors } from "./public-actors";
import { CountryActorPanel } from "./country-actor-panel";
import "./global-map.css";
const W=MAP_WIDTH,H=MAP_HEIGHT;
const countryLookup=Object.fromEntries(countries.map(c=>[c.iso3,{code:c.iso2,name:c.name}]));
const iso3to2=new Map(countries.map(c=>[c.iso3,c.iso2]));
const features=world.features as WorldFeature[];
const mapShapes=features.map(f=>({...f,path:geometryPath(f.geometry)}));
const mapLabels=getWorldLabels(features,countryLookup);

// Adapted from CİTEM Fusion, PR #113 (aeb7d359). Public, read-only data only.
const actorGroups=groupActors(publicActors);
const linkedCodes=new Set(Object.keys(actorGroups));
export function RasatGlobalMap(){
 const [popupCountry,setPopupCountry]=useState("");
 const previousFocus=useRef<HTMLElement|SVGElement|null>(null);
 const mapStage=useRef<HTMLDivElement|null>(null);
 const [mapDimensions,setMapDimensions]=useState<[number,number]>([960,480]);
 const [zoom,setZoom]=useState(1);
 const [center,setCenter]=useState<[number,number]>([W/2,H/2]);
 const [query,setQuery]=useState("");
 const [showLinked,setShowLinked]=useState(false);
 const [showActors,setShowActors]=useState(true);
 const [hover,setHover]=useState("");
 const gesture=useRef<{x:number;y:number;cx:number;cy:number;dragged:boolean}|null>(null);
 const suppressClick=useRef(false);
 const go=useCallback((code:string)=>{
  const active=document.activeElement;
  previousFocus.current=active instanceof HTMLElement||active instanceof SVGElement?active:null;
  setPopupCountry(code);
 },[]);
 const close=useCallback(()=>{
  setPopupCountry("");
  window.requestAnimationFrame(()=>previousFocus.current?.focus());
 },[]);
 useEffect(()=>{
  if(!mapStage.current||typeof ResizeObserver==="undefined")return;
  const observer=new ResizeObserver(entries=>{
   if(entries[0])setMapDimensions([entries[0].contentRect.width,entries[0].contentRect.height]);
  });
  observer.observe(mapStage.current);
  return ()=>observer.disconnect();
 },[]);
 const displayedLabels=useMemo(()=>visibleMapLabels(mapLabels,zoom,center,showActors?linkedCodes:new Set<string>()),[zoom,center,showActors]);
 const selected=countries.find(c=>c.iso2===popupCountry);
 const capitalAliases:Record<string,string[]>={
  MD:["Moldova","Chisinau"],CZ:["Czechia","Prague"],
  PL:["Warsaw","Warszawa"],TR:["Ankara","Istanbul","İstanbul"],
  US:["Washington","New York","Los Angeles"],GB:["London"],DE:["Berlin"],
  FR:["Paris"],UA:["Kyiv","Kiev"],RU:["Moscow"],CN:["Beijing","Shanghai"],
  JP:["Tokyo"],IT:["Rome"],ES:["Madrid"],IN:["New Delhi","Mumbai"],
  CA:["Ottawa","Toronto"],AU:["Canberra","Sydney"],BR:["Brasilia","Brasília"],
  AR:["Buenos Aires"],MX:["Mexico City"],EG:["Cairo"],SA:["Riyadh"],
  IR:["Tehran"],KR:["Seoul"],ZA:["Pretoria","Johannesburg","Cape Town"],
  NG:["Abuja","Lagos"],DZ:["Algiers"],ID:["Jakarta"],VN:["Hanoi"]
 };
 const matches=countries.filter(c=>
  (!showLinked||linkedCodes.has(c.iso2))&&
  (c.name.toLocaleLowerCase().includes(query.toLocaleLowerCase())||
   c.region?.toLocaleLowerCase().includes(query.toLocaleLowerCase())||
   c.subregion?.toLocaleLowerCase().includes(query.toLocaleLowerCase())||
   capitalAliases[c.iso2]?.some(name=>name.toLocaleLowerCase().includes(query.toLocaleLowerCase()))||
   c.iso2.toLowerCase()===query.toLowerCase()))
  .slice(0,50);
 const zoomBy=(amount:number)=>{const next=Math.min(8,Math.max(1,zoom*amount));setZoom(next);setCenter(([x,y])=>[Math.max(W/(2*next),Math.min(W-W/(2*next),x)),Math.max(H/(2*next),Math.min(H-H/(2*next),y))]);};
 const pixelsPerUnit=Math.min(Math.max(1,mapDimensions[0])/(W/zoom),Math.max(1,mapDimensions[1])/(H/zoom));
 const approxKm=40075*(mapDimensions[0]<=640?115:165)/(W*pixelsPerUnit);
 const onPointerDown=(e:React.PointerEvent<SVGSVGElement>)=>{
  if(e.button!==0)return;
  gesture.current={x:e.clientX,y:e.clientY,cx:center[0],cy:center[1],dragged:false};
  suppressClick.current=false;
  // A tap/click remains on the country path. Capturing immediately on the SVG
  // would retarget the click to the parent and prevent the Country Popup opening.
 };
 const onPointerMove=(e:React.PointerEvent<SVGSVGElement>)=>{
  const start=gesture.current;if(!start)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  if(!start.dragged&&Math.hypot(dx,dy)>6){
   start.dragged=true;suppressClick.current=true;
   if(e.currentTarget.setPointerCapture && !e.currentTarget.hasPointerCapture?.(e.pointerId))e.currentTarget.setPointerCapture(e.pointerId);
  }
  if(!start.dragged)return;
  const bounds=e.currentTarget.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return;
  const scale=Math.max(W/bounds.width,H/bounds.height)/zoom;
  setCenter([
   Math.max(W/(2*zoom),Math.min(W-W/(2*zoom),start.cx-dx*scale)),
   Math.max(H/(2*zoom),Math.min(H-H/(2*zoom),start.cy-dy*scale))
  ]);
 };
 const onPointerUp=(e:React.PointerEvent<SVGSVGElement>)=>{
  const dragged=gesture.current?.dragged??false;
  suppressClick.current=dragged;
  gesture.current=null;
  if(e.currentTarget.hasPointerCapture?.(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
 };
 return <section className="fusion-map-workspace" aria-label="Global cyber actor map">
  <div ref={mapStage} className="fusion-atlas-stage"
    aria-label="Interactive worldwide country intelligence map">
   <svg viewBox={`${center[0]-W/(zoom*2)} ${center[1]-H/(zoom*2)} ${W/zoom} ${H/zoom}`}
    preserveAspectRatio="xMidYMid meet"
    className="rasat-map-svg"
    role="group" aria-label="Interactive map of the world with selectable country boundaries and labels"
    onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}
    onPointerCancel={e=>{gesture.current=null;suppressClick.current=false;if(e.currentTarget.hasPointerCapture?.(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}>
    <rect x="0" y="0" width={W} height={H} fill="#081316" pointerEvents="none"/>
    <g aria-hidden="true" pointerEvents="none" fill="#34443e">
      {mapShapes.map(f=><path key={"terrain-"+f.id} d={f.path}/>)}
    </g>
    <image href="/api/rasat/atlas-texture"
      x={0} y={0} width={W} height={H} preserveAspectRatio="none"
      pointerEvents="none" className="fusion-atlas-satellite"/>
    <g aria-hidden="true" pointerEvents="none" stroke="#817961" strokeOpacity=".08" strokeWidth={.35/zoom}>
     {Array.from({length:11},(_,i)=><line key={`lon-${i}`} x1={i*W/10} y1="0" x2={i*W/10} y2={H}/>)}
     {Array.from({length:7},(_,i)=><line key={`lat-${i}`} x1="0" y1={i*H/6} x2={W} y2={i*H/6}/>)}
    </g>
    <g strokeLinejoin="round">
     {mapShapes.map(f=>{
      const code=iso3to2.get(f.id);
      const linked=code&&showActors?linkedCodes.has(code):false;
      const chosen=Boolean(code&&code===popupCountry);
      const actorCount=code&&showActors?(actorGroups[code]?.length??0):0;
      return <path key={f.id} d={f.path}
        className={`fusion-map-country ${chosen?"is-selected":linked?"has-intelligence":""}`}
        fill={chosen?"rgba(167,115,57,.37)":actorCount?"rgba(190,110,65,.42)":linked?"rgba(104,92,63,.2)":"rgba(24,43,37,.12)"}
        stroke={chosen?"#d7b37f":actorCount?"#e8a36d":linked?"#9c8966":"#9b8669"}
        strokeWidth={(chosen?1.5:linked?0.81:0.68)/zoom} strokeOpacity={chosen?1:.63}
        role={code?"button":undefined} tabIndex={code?0:undefined}
        aria-label={code?`${f.properties.name}: ${actorGroups[code]?.length??0} published actor profiles`:f.properties.name}
        onMouseEnter={()=>setHover(f.properties.name)} onMouseLeave={()=>setHover("")}
        onFocus={()=>setHover(f.properties.name)} onBlur={()=>setHover("")}
        onKeyDown={e=>{if(code&&(e.key==="Enter"||e.key===" ")){e.preventDefault();go(code);}}}
        onClick={()=>{if(code&&!suppressClick.current)go(code);}}>
        <title>{code?`${f.properties.name} · Open country actor profiles`:f.properties.name}</title>
       </path>;
     })}
    </g>
    <g aria-hidden="true" pointerEvents="none" className="fusion-atlas-ocean-labels">
      {[
       ["A R C T I C   O C E A N",725,25],
       ["A T L A N T I C",370,200],["O C E A N",370,219],
       ["P A C I F I C",84,230],["O C E A N",84,248],
       ["I N D I A N",694,306],["O C E A N",694,324],
       ["S O U T H E R N  O C E A N",485,452]
      ].map(([label,x,y],i)=><text key={i} x={Number(x)} y={Number(y)}
       fontSize={8.2/zoom} fill="#9baca9" opacity=".63"
       textAnchor="middle" letterSpacing={2/zoom}>{label}</text>)}
    </g>
    <g aria-hidden="true" pointerEvents="none" className="fusion-map-labels">
     {displayedLabels.map(label=><text key={label.code}
       x={label.x} y={label.y} textAnchor="middle" dominantBaseline="middle"
       fontSize={(label.area>1000?9.3:8.4)/zoom} letterSpacing={1.16/zoom}
       stroke="#0c1617" strokeWidth={1.85/zoom} paintOrder="stroke"
       fill={popupCountry===label.code?"#f4d8a9":"#d9d6cb"}
       className="fusion-map-country-name">{label.label}</text>)}
    </g>
    {showActors&&<g pointerEvents="none" aria-hidden="true">{mapLabels.filter(l=>actorGroups[l.code]?.length).map(l=><g key={l.code} transform={`translate(${l.x},${l.y-13/zoom})`}><circle r={8/zoom} fill="#b86d40" stroke="#f4d8a9" strokeWidth={.8/zoom}/><text textAnchor="middle" dominantBaseline="central" fontSize={8/zoom} fill="white">{actorGroups[l.code].length}</text></g>)}</g>}
   </svg>
   <aside className="fusion-atlas-search" aria-label="Country quick search">
    <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg>
    <input aria-label="Find a country or territory" value={query} onChange={e=>setQuery(e.target.value)}
      placeholder="Search countries, regions, or cities..." maxLength={100}
      className="fusion-atlas-search-input"/>
    <button aria-label="Toggle countries with published profiles" title="Show only countries with published profiles"
      type="button" onClick={()=>setShowLinked(v=>!v)} aria-pressed={showLinked}
      className="fusion-atlas-filter-toggle">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.4">
       <path d="M4 7h16M4 17h16"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>
      </svg>
    </button>
    {(query.trim()!==""||showLinked)&&<div className="fusion-atlas-results" aria-label="Country search results">
     {matches.map(c=><button type="button" key={c.iso2} onClick={()=>{go(c.iso2);setShowLinked(false);}}
      className="fusion-atlas-search-item"><span>{c.name}</span><span>{c.iso2}</span></button>)}
     {matches.length===0&&<p className="rasat-search-empty">No matching countries.</p>}
    </div>}
   </aside>
   <div className="fusion-atlas-compass" aria-hidden="true">
    <svg viewBox="0 0 70 70" width="70" height="70">
     <circle cx="35" cy="35" r="21" stroke="#a6b2ac" strokeWidth=".7" fill="none"/>
     <circle cx="35" cy="35" r="14" stroke="#a6b2ac" strokeWidth=".5" fill="none"/>
     <path d="M35 8 39 32 35 35 31 32Z M62 35 38 39 35 35 38 31Z M35 62 31 38 35 35 39 38Z M8 35 32 31 35 35 32 39Z"
      fill="#afb5ac" opacity=".7"/>
     <path d="M35 9V61M9 35H61" stroke="#d7d4c3" strokeWidth=".4"/>
     <g fontSize="7" textAnchor="middle" fill="#d1d4c8" fontFamily="Georgia, serif">
      <text x="35" y="6">N</text><text x="35" y="69">S</text><text x="65" y="37">E</text><text x="5" y="37">W</text>
     </g>
    </svg>
   </div>
   <div className="fusion-atlas-scale" aria-label="Approximate map scale at the equator">
    <div className="fusion-atlas-scale-text"><span>0</span>
     <span>{Math.round(approxKm*.32).toLocaleString("en-US")}</span>
     <span>{Math.round(approxKm*.65).toLocaleString("en-US")}</span>
     <span>{Math.round(approxKm).toLocaleString("en-US")} km</span></div>
    <div className="fusion-atlas-scale-rule"/>
   </div>
   <div className="fusion-atlas-controls">
    <div className="fusion-atlas-zoom">
     <button type="button" aria-label="Zoom in" onClick={()=>zoomBy(1.3)}>+</button>
     <button type="button" aria-label="Zoom out" onClick={()=>zoomBy(1/1.3)}>−</button>
    </div>
    <button type="button" className="fusion-atlas-recenter" aria-label="Reset map view"
      onClick={()=>{setZoom(1);setCenter([W/2,H/2]);}}>
     <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" stroke="currentColor" fill="none" strokeWidth="1.2">
      <circle cx="10" cy="10" r="6"/><circle cx="10" cy="10" r="2"/>
      <path d="M10 0v4M10 16v4M0 10h4M16 10h4"/>
     </svg>
    </button>
   </div>
   <span className="fusion-atlas-corner-status" aria-live="polite">{hover||selected?.name||""} · {Math.round(zoom*100)}%</span>
  </div>
  <div className="rasat-map-legend">
    <button type="button" aria-pressed={showActors} onClick={()=>setShowActors(v=>!v)}>Actor layer</button>
    <span><i className="rasat-map-dot"/> Published country associations</span>
    <span>Unhighlighted countries: no published profiles, not an absence of cyber activity.</span>
  </div>
  {popupCountry&&selected&&<CountryActorPanel key={popupCountry} country={selected} actors={actorGroups[popupCountry]??[]} onClose={close}/>}
 </section>;
}
