"use client";

import { useCallback,useEffect,useMemo,useRef,useState } from "react";
import countries from "./countries.json";
import world from "./world-110m.json";
import { MAP_WIDTH, MAP_HEIGHT, geometryPath, getWorldLabels, visibleMapLabels, type WorldFeature } from "./world-map-labels";
import { publicActors,groupActors,UNASSIGNED_COUNTRY_CODE } from "./public-actors";
import { CountryActorPanel } from "./country-actor-panel";
import { AtlasIcon } from "./atlas-icon";
import { clampCenter, viewportFor, type CameraPoint, type CameraMode } from "./atlas-camera";
import { searchAtlas } from "./atlas-search";
import { earthTextureDataUri } from "../../../earth-texture";
import "./global-map.css";

const W=MAP_WIDTH,H=MAP_HEIGHT;
const countryLookup=Object.fromEntries(countries.map(c=>[c.iso3,{code:c.iso2,name:c.name}]));
const iso3to2=new Map(countries.map(c=>[c.iso3,c.iso2]));
const features=world.features as WorldFeature[];
const mapShapes=features.map(f=>({...f,path:geometryPath(f.geometry)}));
const mapLabels=getWorldLabels(features,countryLookup);
const actorGroups=groupActors(publicActors);
const linkedCodes=new Set(Object.keys(actorGroups).filter(code=>code!==UNASSIGNED_COUNTRY_CODE));
const unassignedCountry={iso2:UNASSIGNED_COUNTRY_CODE,iso3:"",name:"Unassigned profiles",region:"No recorded country",subregion:null};
const searchCountries=[...countries,...(actorGroups[UNASSIGNED_COUNTRY_CODE]?.length?[unassignedCountry]:[])];
const worldCenter:CameraPoint=[W/2,H/2];

// CİTEM Fusion geometry; strictly public, reviewed records only.
export function RasatGlobalMap(){
 const [countryCode,setCountryCode]=useState("");
 const [initialActor,setInitialActor]=useState("");
 const [panelKey,setPanelKey]=useState(0);
 const mapStage=useRef<HTMLDivElement>(null);
 const searchInput=useRef<HTMLInputElement>(null);
 const searchBox=useRef<HTMLDivElement>(null);
 const layersBox=useRef<HTMLDivElement>(null);
 const previousFocus=useRef<HTMLElement|SVGElement|null>(null);
 const [dimensions,setDimensions]=useState<[number,number]>([960,480]);
 const [zoom,setZoom]=useState(1);
 const [cameraMode,setCameraMode]=useState<CameraMode>("fill");
 const [center,setCenter]=useState<CameraPoint>(worldCenter);
 const [query,setQuery]=useState("");
 const [searchOpen,setSearchOpen]=useState(false);
 const [layersOpen,setLayersOpen]=useState(false);
 const [publishedOnly,setPublishedOnly]=useState(false);
 const [showActors,setShowActors]=useState(true);
 const [showTerrain,setShowTerrain]=useState(true);
 const [showLabels,setShowLabels]=useState(true);
 const [hover,setHover]=useState("");
 const gesture=useRef<{x:number;y:number;cx:number;cy:number;dragged:boolean}|null>(null);
 const suppressClick=useRef(false);
 const viewport=viewportFor(...dimensions,zoom,cameraMode);
 const camera=clampCenter(center,viewport);
 const selected=searchCountries.find(c=>c.iso2===countryCode);
 const labelPriority=useMemo(()=>new Set([...(showActors?linkedCodes:[]),...(countryCode?[countryCode]:[])]),[showActors,countryCode]);
 const displayedLabels=visibleMapLabels(mapLabels,zoom,camera,labelPriority);
 const results=useMemo(()=>searchAtlas(searchCountries,publicActors,query,publishedOnly),[query,publishedOnly]);
 const reset=()=>{setZoom(1);setCenter(worldCenter);};
 const go=useCallback((code:string,actorId="",focusMap=false)=>{
  const active=document.activeElement;
  previousFocus.current=active instanceof HTMLElement||active instanceof SVGElement?active:null;
  setCountryCode(code);setInitialActor(actorId);setPanelKey(n=>n+1);setSearchOpen(false);setQuery("");
  const label=mapLabels.find(l=>l.code===code);
  if(label){if(focusMap)setZoom(2.5);setCenter([label.x,label.y]);}
 },[]);
 const close=useCallback(()=>{
  setCountryCode("");setInitialActor("");
  window.requestAnimationFrame(()=>{if(previousFocus.current?.isConnected)previousFocus.current.focus();else searchInput.current?.focus();});
 },[]);
 useEffect(()=>{
  if(!mapStage.current||typeof ResizeObserver==="undefined")return;
  const observer=new ResizeObserver(entries=>{
   if(entries[0])setDimensions([entries[0].contentRect.width,entries[0].contentRect.height]);
  });
  observer.observe(mapStage.current);return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  const outside=(e:PointerEvent)=>{
   if(!searchBox.current?.contains(e.target as Node))setSearchOpen(false);
   if(!layersBox.current?.contains(e.target as Node))setLayersOpen(false);
  };
  document.addEventListener("pointerdown",outside);
  return ()=>document.removeEventListener("pointerdown",outside);
 },[]);
 useEffect(()=>{
  const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"){if(searchOpen)setSearchOpen(false);else if(layersOpen)setLayersOpen(false);else if(countryCode)close();}};
  document.addEventListener("keydown",escape);
  return ()=>document.removeEventListener("keydown",escape);
 },[countryCode,close,searchOpen,layersOpen]);
 const zoomBy=(amount:number)=>{
  const next=Math.min(8,Math.max(1,zoom*amount));
  setZoom(next);setCenter(clampCenter(camera,viewportFor(...dimensions,next,cameraMode)));
 };
 const onPointerDown=(e:React.PointerEvent<SVGSVGElement>)=>{
  if(e.button!==0)return;
  gesture.current={x:e.clientX,y:e.clientY,cx:camera[0],cy:camera[1],dragged:false};
  suppressClick.current=false;
 };
 const onPointerMove=(e:React.PointerEvent<SVGSVGElement>)=>{
  const start=gesture.current;if(!start)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  if(!start.dragged&&Math.hypot(dx,dy)>6){
   start.dragged=true;suppressClick.current=true;e.currentTarget.setPointerCapture(e.pointerId);
  }
  if(start.dragged)setCenter(clampCenter([start.cx-dx/viewport.scale,start.cy-dy/viewport.scale],viewport));
 };
 const onPointerUp=(e:React.PointerEvent<SVGSVGElement>)=>{
  suppressClick.current=gesture.current?.dragged??false;gesture.current=null;
  if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
 };
 const approxKm=40075*100/(W*viewport.scale);
 const mapFont=Math.max(2.5,12/viewport.scale);
 const openSearch=()=>{setSearchOpen(true);searchInput.current?.focus();};
 return <section className="rasat-atlas" aria-label="Global cyber actor map">
  <div ref={mapStage} className="rasat-map-stage">
   <svg viewBox={`${camera[0]-viewport.width/2} ${camera[1]-viewport.height/2} ${viewport.width} ${viewport.height}`}
    preserveAspectRatio="xMidYMid meet" className="rasat-map-svg" role="group" aria-label="Interactive world map with selectable country boundaries"
    onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}
    onPointerCancel={e=>{gesture.current=null;suppressClick.current=false;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}>
    <defs>
      <linearGradient id="rasat-land" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#303a3e"/><stop offset="1" stopColor="#20282c"/></linearGradient>
      <clipPath id="rasat-land-mask">{mapShapes.map(f=><path key={f.id} d={f.path}/>)}</clipPath>
    </defs>
    <g aria-hidden="true" pointerEvents="none" fill="url(#rasat-land)">{mapShapes.map(f=><path key={"terrain-"+f.id} d={f.path}/>)}</g>
    {showTerrain&&<image href={earthTextureDataUri} clipPath="url(#rasat-land-mask)" x={0} y={0} width={W} height={H} preserveAspectRatio="none" pointerEvents="none" className="rasat-map-terrain"/>}
    <g aria-hidden="true" pointerEvents="none" stroke="#71808a" strokeOpacity=".15" strokeWidth=".6" vectorEffect="non-scaling-stroke">
      {Array.from({length:13},(_,i)=><line key={"lon-"+i} x1={i*W/12} y1={0} x2={i*W/12} y2={H}/>)}
      {Array.from({length:7},(_,i)=><line key={"lat-"+i} x1={0} y1={i*H/6} x2={W} y2={i*H/6}/>)}
    </g>
    <g strokeLinejoin="round">
     {mapShapes.map(f=>{
      const code=iso3to2.get(f.id);
      const linked=code&&showActors&&linkedCodes.has(code);
      const chosen=Boolean(code&&code===countryCode);
      return <path key={f.id} d={f.path} className={`rasat-map-country ${chosen?"is-selected":linked?"has-intelligence":""}`}
        fill={chosen?"rgba(194,145,67,.28)":linked?"rgba(187,139,70,.20)":"rgba(24,30,34,.10)"}
        stroke={chosen?"#f2c578":linked?"#d0aa69":"#788287"}
        strokeWidth={chosen?1.7:linked?1.1:.7} strokeOpacity={chosen?1:.70} vectorEffect="non-scaling-stroke"
        role={code?"button":undefined} tabIndex={code?0:undefined}
        aria-label={code?`${f.properties.name}: ${actorGroups[code]?.length??0} published profiles`:f.properties.name}
        onMouseEnter={()=>setHover(f.properties.name)} onMouseLeave={()=>setHover("")}
        onFocus={()=>setHover(f.properties.name)} onBlur={()=>setHover("")}
        onKeyDown={e=>{if(code&&(e.key==="Enter"||e.key===" ")){e.preventDefault();go(code);}}}
        onClick={()=>{if(code&&!suppressClick.current)go(code);}}>
        <title>{f.properties.name}</title>
       </path>;
     })}
    </g>
    {showLabels&&<g aria-hidden="true" pointerEvents="none" className="rasat-ocean-labels">
      {[["ARCTIC OCEAN",725,26],["ATLANTIC OCEAN",365,202],["PACIFIC OCEAN",78,234],["INDIAN OCEAN",690,316],["SOUTHERN OCEAN",480,452]].map(([label,x,y])=><text key={label} x={Number(x)} y={Number(y)} fontSize={mapFont*.78} fill="#8197a4" opacity=".65" textAnchor="middle" letterSpacing={mapFont*.24}>{label}</text>)}
    </g>}
    {showLabels&&<g aria-hidden="true" pointerEvents="none" className="rasat-country-labels">
      {displayedLabels.map(label=><text key={label.code} x={label.x} y={label.y} textAnchor="middle" dominantBaseline="middle" fontSize={mapFont} letterSpacing={mapFont*.055} stroke="#10171a" strokeWidth={2/viewport.scale} paintOrder="stroke" fill={countryCode===label.code?"#ffdb9c":"#c5ced1"}>{label.label}</text>)}
    </g>}
    {showActors&&<g pointerEvents="none" aria-hidden="true">{mapLabels.filter(l=>actorGroups[l.code]?.length).map(l=><g key={l.code} transform={`translate(${l.x},${l.y-16/viewport.scale})`}><circle r={9/viewport.scale} fill="#a87b3b" stroke="#eac78b" strokeWidth={1/viewport.scale}/><text textAnchor="middle" dominantBaseline="central" fontSize={10/viewport.scale} fill="#fff">{actorGroups[l.code].length}</text></g>)}</g>}
   </svg>
   <div className="rasat-map-top-tools">
    <div className="rasat-tool-rail" ref={layersBox}>
     <button type="button" aria-label={cameraMode==="fill"?"Fit entire world":"Fill map canvas"} title={cameraMode==="fill"?"Fit entire world":"Fill map canvas"} aria-pressed={cameraMode==="fit"} onClick={()=>{setCameraMode(v=>v==="fill"?"fit":"fill");reset();}}><AtlasIcon name="map"/></button>
     <button type="button" aria-label="Map layers" title="Map layers" aria-expanded={layersOpen} onClick={()=>{setLayersOpen(v=>!v);setSearchOpen(false);}}><AtlasIcon name="layers"/></button>
     <button type="button" aria-label="Search map" title="Search map" onClick={openSearch}><AtlasIcon name="search"/></button>
     {layersOpen&&<div className="rasat-layer-popover">
      <h2>Map layers</h2>
      <label><input type="checkbox" checked={showActors} onChange={e=>setShowActors(e.target.checked)}/> Published actors</label>
      <label><input type="checkbox" checked={showTerrain} onChange={e=>setShowTerrain(e.target.checked)}/> Historical terrain</label>
      <label><input type="checkbox" checked={showLabels} onChange={e=>setShowLabels(e.target.checked)}/> Geographic labels</label>
     </div>}
    </div>
    <div className="rasat-map-search" ref={searchBox}>
     <div className="rasat-search-field">
      <AtlasIcon name="search" size={17}/>
      <input ref={searchInput} aria-label="Search country or actor" value={query} onFocus={()=>{setSearchOpen(true);setLayersOpen(false);}} onChange={e=>{setQuery(e.target.value);setSearchOpen(true);}} placeholder="Search country or actor" maxLength={100}/>
      {query&&<button type="button" aria-label="Clear search" onClick={()=>{setQuery("");openSearch();}}><AtlasIcon name="close" size={16}/></button>}
     </div>
     {searchOpen&&<div className="rasat-search-results" aria-label="Search results">
      <label className="rasat-search-filter"><input type="checkbox" checked={publishedOnly} onChange={e=>setPublishedOnly(e.target.checked)}/> Profiles only</label>
      {results.actorResults.length>0&&<><h3>Actors</h3>{results.actorResults.map(actor=><button type="button" key={actor.id} onClick={()=>go(actor.countryCode,actor.id,true)}><span>{actor.name}</span><small>{actor.countryCode===UNASSIGNED_COUNTRY_CODE?"Unassigned":actor.countryCode}</small></button>)}</>}
      {results.countryResults.length>0&&<><h3>Countries</h3>{results.countryResults.map(c=><button type="button" key={c.iso2} onClick={()=>go(c.iso2,"",true)}><span>{c.name}</span><small>{c.iso2===UNASSIGNED_COUNTRY_CODE?"Unassigned":c.iso2}</small></button>)}</>}
      {results.countryResults.length===0&&results.actorResults.length===0&&<p>No matching published entries or countries.</p>}
     </div>}
    </div>
   </div>
   <div className="rasat-map-legend" aria-label="Map legend">
    <span><i className="rasat-legend-published"/> Published profiles</span>
    <span><i className="rasat-legend-empty"/> No published profiles</span>
    {!!actorGroups[UNASSIGNED_COUNTRY_CODE]?.length&&<button type="button" className="rasat-unassigned-link" onClick={()=>go(UNASSIGNED_COUNTRY_CODE)}>{actorGroups[UNASSIGNED_COUNTRY_CODE].length} unassigned profiles</button>}
   </div>
   <div className="rasat-map-footer"><span>Reported associations · not verified attribution</span><span className="rasat-map-hover" aria-live="polite">{hover||selected?.name||"World view"}</span></div>
   <div className="rasat-map-controls">
    <button type="button" aria-label="Zoom in" disabled={zoom>=8} onClick={()=>zoomBy(1.35)}>+</button>
    <button type="button" aria-label="Zoom out" disabled={zoom<=1} onClick={()=>zoomBy(1/1.35)}>−</button>
    <span>{Math.round(zoom*100)}%</span>
    <button type="button" aria-label="Reset map view" title="Reset map view" onClick={reset}><AtlasIcon name="reset" size={18}/></button>
   </div>
   <div className="rasat-scale" aria-label="Approximate map scale at the equator"><span>≈ {Math.round(approxKm).toLocaleString("en-US")} km</span><i/></div>
  </div>
  {selected&&<CountryActorPanel key={panelKey} country={selected} actors={actorGroups[countryCode]??[]} initialActorId={initialActor} onClose={close}/>}
 </section>;
}
