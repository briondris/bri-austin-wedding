"use client";

import { useState } from "react";
import { submitRSVP } from "@/actions/rsvp";
import Checkbox from "@/components/Checkbox";
import type { Party } from "@/types/rsvp";
import ErrorNotice from "./ErrorNotice";
import { partyName } from "./partyName";
import { buttonClass, inputClass, labelClass } from "./styles";

interface PartyFormProps {
  party: Party;
  onBack: () => void;
  onSuccess: (comingCount: number) => void;
}

const choiceClass =
  "cursor-pointer rounded-sm border-2 border-olive/40 bg-white/50 px-2 py-3 text-center font-semibold text-stone-800 transition-colors hover:border-olive has-checked:border-darkMoss has-checked:bg-darkMoss has-checked:text-cream has-focus-visible:ring-2 has-focus-visible:ring-olive";
const DIETARY_PLACEHOLDER = "Allergies or dietary restrictions (optional)";

export default function PartyForm({ party, onBack, onSuccess }: PartyFormProps) {
  const [answers, setAnswers] = useState(
    party.guests.map((g) => ({
      guestId: g.id,
      attending: null as boolean | null,
      dietary: "",
    }))
  );
  const [extras, setExtras] = useState(
    Array.from({ length: party.extraGuests }, () => ({
      coming: null as boolean | null,
      name: "",
      relationship: "",
      dietary: "",
    }))
  );
  const [songRequest, setSongRequest] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");

  // One extra guest gets a yes/no question, several get a checkbox each
  const isPlusOne = party.extraGuests === 1 && party.extraLabel === "guest";
  const someoneIsComing = answers.some((a) => a.attending);
  const comingExtras = someoneIsComing ? extras.filter((e) => e.coming) : [];

  function updateAnswer(
    index: number,
    change: Partial<(typeof answers)[number]>
  ) {
    setAnswers((prev) =>
      prev.map((a, i) => (i === index ? { ...a, ...change } : a))
    );
  }

  function updateExtra(index: number, change: Partial<(typeof extras)[number]>) {
    setExtras((prev) =>
      prev.map((e, i) => (i === index ? { ...e, ...change } : e))
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const result = await submitRSVP({
        partyId: party.id,
        guests: answers.map((a) => ({ ...a, attending: a.attending === true })),
        extras: comingExtras.map(({ name, relationship, dietary }) => ({
          name,
          relationship,
          dietary,
        })),
        songRequest,
        message,
      });
      if (!result.success) return setStatus("error");
      onSuccess(
        answers.filter((a) => a.attending).length + comingExtras.length
      );
    } catch {
      // The request never reached the server, e.g. no internet connection
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-md flex-col gap-6 font-sans"
    >
      <div className="text-center">
        <p className="text-xl font-bold text-stone-800">{partyName(party)}</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-1 text-stone-600 underline underline-offset-4 hover:text-bloodOrange"
        >
          Not you? Search again
        </button>
      </div>

      {party.hasReplied && (
        <p className="rounded-sm bg-marigold/25 px-4 py-3 text-center text-stone-800">
          We already have a reply for this invitation. Sending this form
          replaces it, so please fill in everything again.
        </p>
      )}

      {party.guests.map((guest, i) => (
        <fieldset
          key={guest.id}
          className="rounded-sm border border-olive/30 bg-white/30 p-4"
        >
          <legend className="px-1 text-lg font-bold text-stone-800">
            {guest.name}
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: true, label: "Will be there" },
              { value: false, label: "Can't make it" },
            ].map(({ value, label }) => (
              <label key={label} className={choiceClass}>
                <input
                  type="radio"
                  name={`attending-${guest.id}`}
                  required
                  checked={answers[i].attending === value}
                  onChange={() => updateAnswer(i, { attending: value })}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
          {answers[i].attending && (
            <input
              aria-label={`Allergies or dietary restrictions for ${guest.name}`}
              placeholder={DIETARY_PLACEHOLDER}
              value={answers[i].dietary}
              maxLength={1000}
              onChange={(e) => updateAnswer(i, { dietary: e.target.value })}
              className={`${inputClass} mt-3`}
            />
          )}
        </fieldset>
      ))}

      {someoneIsComing && extras.length > 0 && (
        <fieldset className="flex flex-col gap-4 rounded-sm border border-olive/30 bg-white/30 p-4">
          <legend className="px-1 text-lg font-bold text-stone-800">
            {party.extraLabel === "child"
              ? "Bringing the kids?"
              : isPlusOne
              ? "Would you like to bring a plus-one?"
              : "Who else is coming?"}
          </legend>
          {extras.map((extra, i) => {
            const kind = party.extraLabel === "child" ? "Child" : "Guest";
            const title = extras.length === 1 ? kind : `${kind} ${i + 1}`;
            return (
              <div key={i} className="flex flex-col gap-3">
                {isPlusOne ? (
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: true, label: "Yes, please" },
                      { value: false, label: "No, just me" },
                    ].map(({ value, label }) => (
                      <label key={label} className={choiceClass}>
                        <input
                          type="radio"
                          name="plus-one"
                          required
                          checked={extra.coming === value}
                          onChange={() => updateExtra(i, { coming: value })}
                          className="sr-only"
                        />
                        {party.guests.length > 1 && !value
                          ? "No, just us"
                          : label}
                      </label>
                    ))}
                  </div>
                ) : (
                  <Checkbox
                    checked={extra.coming === true}
                    onChange={(coming) => updateExtra(i, { coming })}
                  >
                    <span className="text-base font-semibold">
                      {`${title} is coming`}
                    </span>
                  </Checkbox>
                )}
                {extra.coming && (
                  <>
                    <input
                      aria-label={`${title} name`}
                      placeholder={`${title}'s full name (if you know it)`}
                      value={extra.name}
                      maxLength={200}
                      onChange={(e) => updateExtra(i, { name: e.target.value })}
                      className={inputClass}
                    />
                    {isPlusOne && (
                      <input
                        aria-label="Who are they to you?"
                        placeholder="Who are they to you? (partner, friend...)"
                        value={extra.relationship}
                        maxLength={100}
                        onChange={(e) =>
                          updateExtra(i, { relationship: e.target.value })
                        }
                        className={inputClass}
                      />
                    )}
                    <input
                      aria-label={`Allergies or dietary restrictions for ${title}`}
                      placeholder={DIETARY_PLACEHOLDER}
                      value={extra.dietary}
                      maxLength={1000}
                      onChange={(e) =>
                        updateExtra(i, { dietary: e.target.value })
                      }
                      className={inputClass}
                    />
                  </>
                )}
              </div>
            );
          })}
        </fieldset>
      )}

      {someoneIsComing && (
        <div>
          <label htmlFor="song" className={labelClass}>
            Song request
          </label>
          <input
            id="song"
            placeholder="What gets you on the dance floor?"
            value={songRequest}
            maxLength={1000}
            onChange={(e) => setSongRequest(e.target.value)}
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label htmlFor="message" className={labelClass}>
          {someoneIsComing ? "Anything else we should know?" : "Message for us"}
        </label>
        {someoneIsComing && (
          <p id="message-help" className="mb-2 text-stone-700">
            Accessibility needs, questions, or just a sweet note. We&apos;d love
            to hear from you!
          </p>
        )}
        <textarea
          id="message"
          aria-describedby={someoneIsComing ? "message-help" : undefined}
          placeholder="Leave us a note (optional)"
          rows={4}
          value={message}
          maxLength={1000}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </div>

      {status === "error" && (
        <ErrorNotice title="Your RSVP did not go through">
          Your answers are still here, so please press the button to try again.
          Still not working?
        </ErrorNotice>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={buttonClass}
      >
        {status === "submitting"
          ? "Sending..."
          : status === "error"
          ? "Try again"
          : "Send RSVP"}
      </button>
    </form>
  );
}
