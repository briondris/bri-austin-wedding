export interface InvitedGuest {
  id: string;
  name: string;
}

/** A person, couple or family that replies together */
export interface Invitation {
  id: string;
  guests: InvitedGuest[];
  canBringPlusOne: boolean;
  /** Family whose kids aren't already on the guest list by name */
  asksAboutKids: boolean;
  hasReplied: boolean;
}

export type SearchResult =
  { success: true; invitations: Invitation[] } | { success: false };

export type EventAnswer = "yes" | "maybe" | "no";

/** Null for anyone who isn't coming to the wedding */
export interface EventAnswers {
  welcomeDinner: EventAnswer | null;
  farewellBreakfast: EventAnswer | null;
}

export interface RSVPSubmission {
  invitationId: string;
  guests: ({ id: string; coming: boolean; dietary: string } & EventAnswers)[];
  plusOne: ({ name: string; dietary: string } & EventAnswers) | null;
  kids: ({ count: number; dietary: string } & EventAnswers) | null;
  songRequest: string;
  message: string;
}

export type RSVPResult =
  { success: true; isFamily: boolean } | { success: false };
