export type ActorCategory = "State-linked" | "Cybercrime" | "Hacktivist" | "Government institution" | "Volunteer / civil society" | "Other";
export type PublicActor = {
  id: string;
  name: string;
  aliases: readonly string[];
  countryCode: string;
  category: ActorCategory;
  description: string;
  association: string;
  motivations: readonly string[];
  targets: readonly string[];
  sectors: readonly string[];
  activityStatus: string;
  lastObserved: string;
  lastOperation: string;
  techniques: readonly string[];
  reviewedOn: string;
  sources: readonly { title: string; url: string }[];
};

// This is the explicitly reviewed public catalogue. Keep private CİTEM records out.
// Add profiles only after editorial approval and verification of their cited sources.
export const publicActors: readonly PublicActor[] = [];

export function groupActors(actors: readonly PublicActor[]): Record<string, PublicActor[]> {
  const groups: Record<string, PublicActor[]> = Object.create(null);
  for (const actor of actors) (groups[actor.countryCode] ??= []).push(actor);
  for (const list of Object.values(groups)) list.sort((a,b)=>a.name.localeCompare(b.name));
  return groups;
}

export function isPublicSource(url: string): boolean {
  try {
    const value = new URL(url);
    return value.protocol === "https:" && !value.username && !value.password;
  } catch { return false; }
}
