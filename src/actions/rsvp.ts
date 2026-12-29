"use server";

import { supabase } from "@/lib/supabase";
import { scoreGuest } from "@/lib/guestSearch";
import type { RSVPResult, RSVPSubmission, SearchResult } from "@/types/rsvp";

const MAX_TEXT = 1000;

interface InvitationRow {
  id: string;
  plus_one: boolean;
  ask_kids: boolean;
  replied_at: string | null;
  rsvp_people: {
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
      .from("rsvp_invitations")
      .select(
        "id, plus_one, ask_kids, replied_at, rsvp_people(id, name, first_names, last_name, sort_order)"
      )
      // Plus-ones and kids are found through the person bringing them
      .eq("rsvp_people.is_plus_one", false);
    if (error) throw error;

    const scored = (data as unknown as InvitationRow[])
      .map((invitation) => ({
        invitation,
        score: Math.max(
          0,
          ...invitation.rsvp_people.map((person) =>
            scoreGuest(String(query).slice(0, 100), person)
          )
        ),
      }))
      .filter(({ score }) => score > 0);

    // Only show the closest matches, so "Chris" doesn't also list every Christina
    const topScore = Math.max(0, ...scored.map(({ score }) => score));

    return {
      success: true,
      invitations: scored
        .filter(({ score }) => score === topScore)
        .map(({ invitation }) => ({
          id: invitation.id,
          guests: [...invitation.rsvp_people]
            .sort((a, b) => a.sort_order - b.sort_order)
            .map(({ id, name }) => ({ id, name })),
          canBringPlusOne: invitation.plus_one,
          asksAboutKids: invitation.ask_kids,
          hasReplied: invitation.replied_at !== null,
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
    const { plusOne, kids } = submission;

    // The database checks that these guests belong to this invitation, and
    // answers whether they're family
    const { data, error } = await supabase.rpc("submit_rsvp", {
      p_invitation_id: submission.invitationId,
      // The database only accepts yes, maybe, no, or nothing for the events
      p_guests: submission.guests.map((guest) => ({
        id: guest.id,
        coming: guest.coming,
        welcome_dinner: guest.coming ? guest.welcomeDinner : null,
        farewell_breakfast: guest.coming ? guest.farewellBreakfast : null,
        dietary: guest.coming ? clean(guest.dietary) : "",
      })),
      p_plus_one: plusOne && {
        name: clean(plusOne.name).trim() || "Guest (name to come)",
        welcome_dinner: plusOne.welcomeDinner,
        farewell_breakfast: plusOne.farewellBreakfast,
        dietary: clean(plusOne.dietary),
      },
      p_kids: kids && {
        count: kids.count,
        welcome_dinner: kids.welcomeDinner,
        farewell_breakfast: kids.farewellBreakfast,
        dietary: clean(kids.dietary),
      },
      p_song: clean(submission.songRequest),
      p_message: clean(submission.message),
    });
    if (error) throw error;
    return { success: true, isFamily: data === true };
  } catch (error) {
    console.error("RSVP submit failed:", error);
    return { success: false };
  }
}
