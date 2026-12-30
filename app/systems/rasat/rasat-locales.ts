export type RasatLanguage = "en" | "tr" | "pl";
export function countryName(code:string,lang:RasatLanguage,fallback:string){
 if(code==="XX")return lang==="tr"?"Ülke atanmamış profiller":lang==="pl"?"Profile bez przypisanego kraju":"Unassigned profiles";
 try{return new Intl.DisplayNames([lang],{type:"region",fallback:"none"}).of(code)||fallback;}catch{return fallback;}
}
export function countrySearchNames(code:string,fallback:string){
 return (["en","tr","pl"] as const).map(lang=>countryName(code,lang,fallback));
}
