import type { Metadata } from "next";
import { RasatGlobalMap } from "./global-view/global-map";

export const metadata: Metadata = {
  title: "Global View | RASAT",
  description: "Explore publicly reviewed cyber actor profiles and reported country associations.",
};

export default function RasatPage() {
  return <main className="rasat-dashboard" aria-label="Global cyber landscape">
    <h1 className="rasat-sr-only">Global cyber landscape</h1>
    <RasatGlobalMap />
  </main>;
}
