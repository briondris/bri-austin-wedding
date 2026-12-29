"use client";

import { useState } from "react";
import { searchGuests } from "@/actions/rsvp";
import { MIN_SEARCH_LENGTH } from "@/lib/guestSearch";
import type { Invitation } from "@/types/rsvp";
import ErrorNotice from "./ErrorNotice";
import PartyForm from "./PartyForm";
import RSVPHeader from "./RSVPHeader";
import RSVPSuccess from "./RSVPSuccess";
import { partyName } from "./partyName";
import { buttonClass, inputClass, labelClass } from "./styles";

const contentClass = "px-6 pt-5 pb-16 md:pt-6";

export default function RSVPFlow() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"idle" | "searching" | "done" | "error">(
    "idle"
  );
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [selected, setSelected] = useState<Invitation | null>(null);
  const [reply, setReply] = useState<{
    comingCount: number;
    isFamily: boolean;
  } | null>(null);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setStatus("searching");
    try {
      const result = await searchGuests(query);
      if (!result.success) return setStatus("error");
      setInvitations(result.invitations);
      setStatus("done");
    } catch {
      // The request never reached the server, e.g. no internet connection
      setStatus("error");
    }
  }

  if (reply) return <RSVPSuccess {...reply} />;

  if (selected) {
    return (
      <>
        <RSVPHeader showHelp={false} />
        <div className={contentClass}>
          <PartyForm
            invitation={selected}
            onBack={() => setSelected(null)}
            onSuccess={(sent) => {
              setReply(sent);
              window.scrollTo({ top: 0 });
            }}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <RSVPHeader showHelp />
      <div className={contentClass}>
        <div className="mx-auto flex max-w-md flex-col gap-6">
          <form onSubmit={handleSearch} className="flex flex-col gap-4">
            <div>
              <label htmlFor="guest-search" className={labelClass}>
                Find your invitation
              </label>
              <input
                id="guest-search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setStatus("idle");
                }}
                placeholder="First and last name"
                autoComplete="name"
                maxLength={100}
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              disabled={
                status === "searching" ||
                query.trim().length < MIN_SEARCH_LENGTH
              }
              className={buttonClass}
            >
              {status === "searching" ? "Searching..." : "Search"}
            </button>
          </form>

          <div aria-live="polite" className="flex flex-col gap-3">
            {status === "done" && invitations.length > 0 && (
              <>
                <p className="text-center text-lg text-stone-700">
                  {invitations.length === 1
                    ? "Is this you? Tap to RSVP."
                    : "Which one is you? Tap to RSVP."}
                </p>
                {invitations.map((invitation) => (
                  <button
                    key={invitation.id}
                    type="button"
                    onClick={() => setSelected(invitation)}
                    className="rounded-sm border-2 border-olive/40 bg-white/50 px-5 py-4 text-left font-sans transition-colors hover:border-olive hover:bg-white/80"
                  >
                    <span className="block text-lg font-bold text-stone-800">
                      {partyName(invitation)}
                    </span>
                    {invitation.hasReplied && (
                      <span className="mt-1 block text-sm text-stone-600">
                        Already replied. You can still change your answer.
                      </span>
                    )}
                  </button>
                ))}
              </>
            )}

            {status === "done" && invitations.length === 0 && (
              <ErrorNotice title="We couldn't find that name">
                Try just your first name, or the name of the person you&apos;re
                coming with. Still stuck?
              </ErrorNotice>
            )}

            {status === "error" && (
              <ErrorNotice title="The search isn't working right now">
                Please try again in a minute. Still not working?
              </ErrorNotice>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
