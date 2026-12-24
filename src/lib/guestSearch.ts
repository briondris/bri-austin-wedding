export interface SearchableGuest {
  first_names: string[];
  last_name: string | null;
}

export const MIN_SEARCH_LENGTH = 3;

function tokenize(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’.]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/** 2 = exact, 1 = one is the start of the other (Alejan / Alejandro), 0 = no match */
function compare(typed: string, known: string): number {
  if (typed === known) return 2;
  if (typed.length >= MIN_SEARCH_LENGTH && known.startsWith(typed)) return 1;
  if (known.length >= MIN_SEARCH_LENGTH && typed.startsWith(known)) return 1;
  return 0;
}

function best(typed: string, known: string[]): number {
  return Math.max(0, ...known.map((k) => compare(typed, k)));
}

/** How well a guest matches what someone typed. 0 means no match. */
export function scoreGuest(query: string, guest: SearchableGuest): number {
  const typed = tokenize(query);
  if (typed.join("").length < MIN_SEARCH_LENGTH) return 0;

  const firsts = guest.first_names.flatMap(tokenize);
  const lasts = guest.last_name ? tokenize(guest.last_name) : [];

  const [first, ...rest] = typed;
  const firstScore = best(first, firsts);

  if (rest.length === 0) return Math.max(firstScore, best(first, lasts));
  if (firstScore === 0) return 0;

  // We don't have every last name yet. Rank these as high as a full match so
  // they still show up next to someone with the same first name.
  if (lasts.length === 0) return firstScore + 2;

  const last = rest[rest.length - 1];
  // Some guests are listed with only a last initial
  const isInitialMatch = lasts.some(
    (l) => (l.length === 1 || last.length === 1) && l[0] === last[0]
  );
  // Checking first names too covers two-word names like "Mary Ann"
  const lastScore = isInitialMatch ? 1 : best(last, [...lasts, ...firsts]);

  return lastScore === 0 ? 0 : firstScore + lastScore;
}
