import type { Invitation } from "@/types/rsvp";

/** "Sam Smith + guest", "Sam Smith & Jo Smith" */
export function partyName({ guests, canBringPlusOne }: Invitation): string {
  const names = guests.map(({ name }) => name);
  const joined = names.length === 2 ? names.join(" & ") : names.join(", ");
  return canBringPlusOne ? `${joined} + guest` : joined;
}
