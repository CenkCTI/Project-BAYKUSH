"use client";
import {createContext,useContext,useSyncExternalStore} from "react";

import type {RasatLanguage} from "./rasat-locales";
export type {RasatLanguage} from "./rasat-locales";
const key="rasat-language";
const event="rasat-language-change";
const isLanguage=(v:string|null):v is RasatLanguage=>v==="en"||v==="tr"||v==="pl";
let fallback:RasatLanguage="en";
const snapshot=()=>{try{const saved=localStorage.getItem(key);return isLanguage(saved)?saved:fallback;}catch{return fallback;}};
const subscribe=(fn:()=>void)=>{window.addEventListener(event,fn);window.addEventListener("storage",fn);return()=>{window.removeEventListener(event,fn);window.removeEventListener("storage",fn);}};
const update=(lang:RasatLanguage)=>{fallback=lang;try{localStorage.setItem(key,lang);}catch{}window.dispatchEvent(new Event(event));};
const LanguageContext=createContext<{lang:RasatLanguage;setLang:(lang:RasatLanguage)=>void}>({lang:"en",setLang:()=>{}});
export function RasatLanguageProvider({children}:{children:React.ReactNode}){
 const lang=useSyncExternalStore(subscribe,snapshot,()=>"en" as RasatLanguage);
 return <LanguageContext.Provider value={{lang,setLang:update}}><div className="rasat-language-content" lang={lang}>{children}</div></LanguageContext.Provider>;
}
export function useRasatLanguage(){
 const {lang,setLang}=useContext(LanguageContext);
 const t=(en:string,tr:string,pl:string)=>lang==="tr"?tr:lang==="pl"?pl:en;
 return {lang,setLang,t};
}
export function RasatText({en,tr,pl}:{en:string;tr:string;pl:string}){
 const {t}=useRasatLanguage();return <>{t(en,tr,pl)}</>;
}
