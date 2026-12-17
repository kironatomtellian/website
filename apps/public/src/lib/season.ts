import upcomingJson from "../data/concerts-upcoming.json";
import pastJson from "../data/concerts-past.json";
import { type Concert, splitByDate } from "./concert";

const split = splitByDate(upcomingJson as Concert[], pastJson as Concert[]);

export const upcomingConcerts: Concert[] = split.upcoming;
export const pastConcerts: Concert[] = split.past;

/** The last few concerts played, oldest first, so the home page always shows activity. */
export const recentConcerts: Concert[] = split.past.slice(0, 3).reverse();

/** "Wolfgang Amadeus Mozart & Maurice Ravel" becomes "Mozart & Ravel", the form the kit already uses. */
function surnames(programme: string): string {
  return programme
    .split(/\s*(,|&)\s*/)
    .map((part) => (part === "," || part === "&" ? part : part.trim().split(" ").pop()))
    .join(" ")
    .replace(/ , /g, ", ");
}

/**
 * Distinct recital programmes played (or booked) between two dates, newest first.
 * Programmes not yet announced are left out.
 */
export function recitalProgrammes(from: string, to: string): string[] {
  const seen = new Set<string>();
  return [...(upcomingJson as Concert[]), ...(pastJson as Concert[])]
    .filter((c) => c.type === "recital" && c.date >= from && c.date <= to)
    .filter((c) => c.programme && !/^(tba|to be announced)$/i.test(c.programme.trim()))
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((c) => surnames(c.programme as string))
    .filter((p) => {
      // Same pieces in a different order count as one programme.
      const key = p.split(/,|&/).map((x) => x.trim()).sort().join("|");
      return seen.has(key) ? false : (seen.add(key), true);
    });
}
