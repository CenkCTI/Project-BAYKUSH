import type { Metadata } from "next";
import {RasatText as T} from "./rasat-language";
import { RasatGlobalMap } from "./global-view/global-map";

export const metadata: Metadata = {
  title: "Global View | RASAT",
  description: "Explore publicly reviewed cyber actor profiles and reported country associations.",
};

export default function RasatPage() {
  return <main className="rasat-dashboard" aria-labelledby="rasat-global-title">
    <h1 id="rasat-global-title" className="rasat-sr-only"><T en="Global cyber landscape" tr="Küresel siber görünüm" pl="Globalny krajobraz cybernetyczny"/></h1>
    <RasatGlobalMap />
  </main>;
}
