import type {PublicActor} from "./public-actors";
import translations from "./actor-translations.json";
import motivations from "./motivation-translations.json";
import type {RasatLanguage} from "../rasat-locales";
type Translation={category:string;overview:string;techniques?:string;targets?:string};
const profiles:Record<string,{en:Translation;pl:Translation}>=translations;
const motives:Record<string,{en:string;pl:string}>=motivations;
export function actorTranslation(actor:PublicActor,lang:RasatLanguage){
 if(lang==="tr")return {category:actor.category.replace("State-linked / APT","Devlet bağlantılı APT").replace("Cybercrime / reported cluster","Siber suç / bildirilen küme").replace("Hacktivist / reported cluster","Hacktivist / bildirilen küme"),overview:actor.description,translated:false,techniques:actor.techniques.join(" · "),targets:[...actor.targets,...actor.sectors].join(" · ")};
 const result=profiles[actor.id]?.[lang];
 return result?{...result,translated:true}:{category:actor.category,overview:actor.description,translated:false,techniques:undefined,targets:undefined};
}
export function localMotivations(actor:PublicActor,lang:RasatLanguage){
 return actor.motivations.map(m=>lang==="tr"?m:motives[m]?.[lang]??m);
}
