import type { Party } from "@/types/rsvp";

/** "Luca Ondris + guest", "Kent, Julia + 2 kids" */
export function partyName({ guests, extraGuests, extraLabel }: Party): string {
  const names = guests.map((g) => g.name);
  const joined = names.length === 2 ? names.join(" & ") : names.join(", ");
  if (extraGuests === 0) return joined;

  const one = extraLabel === "child" ? "kid" : "guest";
  return extraGuests === 1
    ? `${joined} + ${one}`
    : `${joined} + ${extraGuests} ${one}s`;
}
