"use server";

import { supabase } from "@/lib/supabase";
import { scoreGuest } from "@/lib/guestSearch";
import type { RSVPResult, RSVPSubmission, SearchResult } from "@/types/rsvp";

const MAX_TEXT = 1000;

interface PartyRow {
  id: string;
  extra_guests: number;
  extra_label: "guest" | "child";
  rsvp_guests: {
    id: string;
    name: string;
    first_names: string[];
    last_name: string | null;
    sort_order: number;
  }[];
}

export async function searchGuests(query: string): Promise<SearchResult> {
  try {
    const { data, error } = await supabase
      .from("rsvp_parties")
      .select(
        "id, extra_guests, extra_label, rsvp_guests(id, name, first_names, last_name, sort_order)"
      );
    if (error) throw error;

    const scored = (data as unknown as PartyRow[])
      .map((party) => ({
        party,
        score: Math.max(
          0,
          ...party.rsvp_guests.map((g) =>
            scoreGuest(String(query).slice(0, 100), g)
          )
        ),
      }))
      .filter(({ score }) => score > 0);

    // Only show the closest matches, so "Chris" doesn't also list every Christina
    const topScore = Math.max(0, ...scored.map(({ score }) => score));
    const matches = scored
      .filter(({ score }) => score === topScore)
      .map(({ party }) => party);
    if (matches.length === 0) return { success: true, parties: [] };

    const { data: replies, error: repliesError } = await supabase
      .from("rsvp_responses")
      .select("party_id")
      .in(
        "party_id",
        matches.map((p) => p.id)
      );
    if (repliesError) throw repliesError;
    const replied = new Set(replies.map((r) => r.party_id as string));

    return {
      success: true,
      parties: matches.map((p) => ({
        id: p.id,
        guests: [...p.rsvp_guests]
          .sort((a, b) => a.sort_order - b.sort_order)
          .map(({ id, name }) => ({ id, name })),
        extraGuests: p.extra_guests,
        extraLabel: p.extra_label,
        hasReplied: replied.has(p.id),
      })),
    };
  } catch (error) {
    console.error("RSVP guest search failed:", error);
    return { success: false };
  }
}

export async function submitRSVP(
  submission: RSVPSubmission
): Promise<RSVPResult> {
  try {
    const clean = (text: string) => String(text ?? "").slice(0, MAX_TEXT);

    // The database checks that these guests belong to this invitation
    const { error } = await supabase.rpc("submit_party_rsvp", {
      p_party_id: submission.partyId,
      p_guests: submission.guests.map((g) => ({
        guest_id: g.guestId,
        attending: g.attending,
        dietary: g.attending ? clean(g.dietary) : "",
      })),
      p_extras: submission.extras.map((e) => ({
        // Kept with the name so it shows up in the headcount list
        name: [
          clean(e.name).trim() || "Guest (name to come)",
          clean(e.relationship).trim(),
        ]
          .filter(Boolean)
          .join(" – "),
        dietary: clean(e.dietary),
      })),
      p_song: clean(submission.songRequest),
      p_message: clean(submission.message),
    });
    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error("RSVP submit failed:", error);
    return { success: false };
  }
}
