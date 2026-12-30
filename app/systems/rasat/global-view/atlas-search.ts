import type { PublicActor } from "./public-actors";
import {countrySearchNames} from "../rasat-locales.ts";
export type AtlasCountry = {iso2:string; iso3:string; name:string; region:string|null; subregion:string|null};
const countryAliases:Record<string,string[]> = {
  RU:["Russia","Moscow"], MD:["Moldova","Chisinau"], CZ:["Czechia","Prague"],
  PL:["Warsaw","Warszawa"],TR:["Turkey","Türkiye","Ankara","Istanbul"],
  US:["USA","United States","Washington"],GB:["UK","United Kingdom","London"],
  UA:["Kyiv","Kiev"],BY:["Minsk"],DE:["Berlin"],FR:["Paris"],CN:["Beijing"],
  KR:["South Korea"],KP:["North Korea"],IR:["Iran"],SY:["Syria"],VN:["Vietnam"]
};
const normalize=(value:string)=>value.normalize("NFKD").replace(/\p{Diacritic}/gu,"").replace(/ł/g,"l").replace(/Ł/g,"L").replace(/ı/g,"i").toLowerCase().trim();

export function searchAtlas(countries:readonly AtlasCountry[], actors:readonly PublicActor[], value:string, publishedOnly:boolean) {
  const query=normalize(value);
  const published=new Set(actors.map(actor=>actor.countryCode));
  const names=(country:AtlasCountry)=>[country.name,country.iso2,country.iso3,...countrySearchNames(country.iso2,country.name),...(countryAliases[country.iso2]??[])].map(normalize);
  const countryResults=countries.filter(c=> (!publishedOnly||published.has(c.iso2)) &&
    [...names(c),normalize(c.region??""),normalize(c.subregion??"")].some(field=>field.includes(query)))
    .sort((a,b)=>Number(names(b).some(n=>n===query))-Number(names(a).some(n=>n===query))||a.name.localeCompare(b.name)).slice(0,40);
  const actorResults=query?actors.filter(actor=>[actor.name,...actor.aliases].map(normalize).some(name=>name.includes(query))).slice(0,20):[];
  return {countryResults,actorResults};
}
