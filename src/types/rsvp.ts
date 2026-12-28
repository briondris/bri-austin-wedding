export interface PartyGuest {
  id: string;
  name: string;
}

export interface Party {
  id: string;
  guests: PartyGuest[];
  extraGuests: number;
  extraLabel: "guest" | "child";
  hasReplied: boolean;
}

export type SearchResult =
  | { success: true; parties: Party[] }
  | { success: false };

export interface RSVPSubmission {
  partyId: string;
  guests: { guestId: string; attending: boolean; dietary: string }[];
  extras: { name: string; relationship: string; dietary: string }[];
  songRequest: string;
  message: string;
}

export interface RSVPResult {
  success: boolean;
}
