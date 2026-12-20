import type { Award } from "@/data/awards";

/** The placing ("1st Runner Up") and the event name, split from an award title like "1st Runner Up, AI Thailand Hackathon". */
export function awardParts(a: Award): { placing: string; name: string; placed: boolean } {
  const cut = a.title.indexOf(", ");
  const placing = a.tag ?? (cut > 0 ? a.title.slice(0, cut) : a.title);
  const name = cut > 0 ? a.title.slice(cut + 2) : a.event;
  // Finalist rows sit one step down from placings, grants and papers
  return { placing, name, placed: !/^finalist/i.test(placing) };
}
