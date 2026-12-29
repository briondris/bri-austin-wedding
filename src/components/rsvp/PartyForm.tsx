"use client";

import { useState } from "react";
import { submitRSVP } from "@/actions/rsvp";
import { events } from "@/data/weekendDetails";
import type { EventAnswers, Invitation } from "@/types/rsvp";
import ErrorNotice from "./ErrorNotice";
import EventDetails from "./EventDetails";
import EventQuestion from "./EventQuestion";
import { partyName } from "./partyName";
import { buttonClass, choiceClass, inputClass, labelClass } from "./styles";

interface PartyFormProps {
  invitation: Invitation;
  onBack: () => void;
  onSuccess: (reply: { comingCount: number; isFamily: boolean }) => void;
}

const weddingEvent = events.find(({ id }) => id === "wedding")!;
const welcomeDinnerEvent = events.find(({ id }) => id === "welcome-dinner")!;
const breakfastEvent = events.find(({ id }) => id === "breakfast")!;
const NO_ANSWERS: EventAnswers = {
  welcomeDinner: null,
  farewellBreakfast: null,
};
const MAX_KIDS = 5; // The database has the same limit
const DIETARY_PLACEHOLDER = "Allergies or dietary restrictions (optional)";

export default function PartyForm({
  invitation,
  onBack,
  onSuccess,
}: PartyFormProps) {
  const [answers, setAnswers] = useState(
    invitation.guests.map(({ id }) => ({
      id,
      coming: null as boolean | null,
      dietary: "",
      ...NO_ANSWERS,
    }))
  );
  const [plusOne, setPlusOne] = useState({
    coming: null as boolean | null,
    name: "",
    dietary: "",
    ...NO_ANSWERS,
  });
  const [kids, setKids] = useState({
    coming: null as boolean | null,
    count: "",
    dietary: "",
    ...NO_ANSWERS,
  });
  const [songRequest, setSongRequest] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");

  const someoneIsComing = answers.some((a) => a.coming);
  const bringsPlusOne =
    invitation.canBringPlusOne && someoneIsComing && plusOne.coming === true;
  const bringsKids =
    invitation.asksAboutKids && someoneIsComing && kids.coming === true;
  const kidsCount = bringsKids ? Number(kids.count) : 0;

  function updateAnswer(
    index: number,
    change: Partial<(typeof answers)[number]>
  ) {
    setAnswers((prev) =>
      prev.map((a, i) => (i === index ? { ...a, ...change } : a))
    );
  }

  function updatePlusOne(change: Partial<typeof plusOne>) {
    setPlusOne((prev) => ({ ...prev, ...change }));
  }

  function updateKids(change: Partial<typeof kids>) {
    setKids((prev) => ({ ...prev, ...change }));
  }

  // Everyone who's coming, for the questions they each answer
  const comingPeople = [
    ...invitation.guests.flatMap(({ id, name }, i) =>
      answers[i].coming
        ? [
            {
              id,
              name,
              answers: answers[i],
              update: (change: Partial<EventAnswers>) =>
                updateAnswer(i, change),
            },
          ]
        : []
    ),
    ...(bringsPlusOne
      ? [
          {
            id: "plus-one",
            name: plusOne.name.trim() || "Your guest",
            answers: plusOne,
            update: (change: Partial<EventAnswers>) => updatePlusOne(change),
          },
        ]
      : []),
    ...(bringsKids
      ? [
          {
            id: "kids",
            name: kidsCount === 1 ? "Your kid" : "Your kids",
            answers: kids,
            update: (change: Partial<EventAnswers>) => updateKids(change),
          },
        ]
      : []),
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const result = await submitRSVP({
        invitationId: invitation.id,
        guests: answers.map((a) => ({ ...a, coming: a.coming === true })),
        plusOne: bringsPlusOne
          ? {
              name: plusOne.name,
              dietary: plusOne.dietary,
              welcomeDinner: plusOne.welcomeDinner,
              farewellBreakfast: plusOne.farewellBreakfast,
            }
          : null,
        kids: bringsKids
          ? {
              count: kidsCount,
              dietary: kids.dietary,
              welcomeDinner: kids.welcomeDinner,
              farewellBreakfast: kids.farewellBreakfast,
            }
          : null,
        songRequest,
        message,
      });
      if (!result.success) return setStatus("error");
      onSuccess({
        comingCount:
          answers.filter((a) => a.coming).length +
          (bringsPlusOne ? 1 : 0) +
          kidsCount,
        isFamily: result.isFamily,
      });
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
        <p className="text-xl font-bold text-stone-800">
          {partyName(invitation)}
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-1 text-stone-600 underline underline-offset-4 hover:text-bloodOrange"
        >
          Not you? Search again
        </button>
      </div>

      {invitation.hasReplied && (
        <p className="rounded-sm bg-marigold/25 px-4 py-3 text-center text-stone-800">
          We already have a reply for this invitation. Sending this form
          replaces it, so please fill in everything again.
        </p>
      )}

      <fieldset className="flex flex-col gap-5 rounded-sm border border-olive/30 bg-white/30 p-4">
        <legend className="px-1 text-lg font-bold text-stone-800">
          {weddingEvent.name}
        </legend>
        <EventDetails event={weddingEvent} />
        {invitation.guests.map((guest, i) => (
          <div
            key={guest.id}
            role="radiogroup"
            aria-label={`${weddingEvent.name}: ${guest.name}`}
          >
            {/* Someone replying on their own already sees their name above */}
            {invitation.guests.length > 1 && (
              <p className="mb-2 font-bold text-stone-800">{guest.name}</p>
            )}
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: true, label: "Will be there" },
                { value: false, label: "Can't make it" },
              ].map(({ value, label }) => (
                <label key={label} className={choiceClass}>
                  <input
                    type="radio"
                    name={`coming-${guest.id}`}
                    required
                    checked={answers[i].coming === value}
                    onChange={() => updateAnswer(i, { coming: value })}
                    className="sr-only"
                  />
                  {label}
                </label>
              ))}
            </div>
            {answers[i].coming && (
              <input
                aria-label={`Allergies or dietary restrictions for ${guest.name}`}
                placeholder={DIETARY_PLACEHOLDER}
                value={answers[i].dietary}
                maxLength={1000}
                onChange={(e) => updateAnswer(i, { dietary: e.target.value })}
                className={`${inputClass} mt-3`}
              />
            )}
          </div>
        ))}
      </fieldset>

      {someoneIsComing && invitation.canBringPlusOne && (
        <fieldset className="flex flex-col gap-3 rounded-sm border border-olive/30 bg-white/30 p-4">
          <legend className="px-1 text-lg font-bold text-stone-800">
            Bringing a plus-one?
          </legend>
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
                  checked={plusOne.coming === value}
                  onChange={() => updatePlusOne({ coming: value })}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
          {plusOne.coming && (
            <>
              <input
                aria-label="Guest's name"
                placeholder="Guest's full name"
                required
                pattern=".*\S.*"
                title="Please enter your guest's name"
                value={plusOne.name}
                maxLength={200}
                onChange={(e) => updatePlusOne({ name: e.target.value })}
                className={inputClass}
              />
              <input
                aria-label="Allergies or dietary restrictions for your guest"
                placeholder={DIETARY_PLACEHOLDER}
                value={plusOne.dietary}
                maxLength={1000}
                onChange={(e) => updatePlusOne({ dietary: e.target.value })}
                className={inputClass}
              />
            </>
          )}
        </fieldset>
      )}

      {someoneIsComing && invitation.asksAboutKids && (
        <fieldset className="flex flex-col gap-3 rounded-sm border border-olive/30 bg-white/30 p-4">
          <legend className="px-1 text-lg font-bold text-stone-800">
            Bringing any kids under 18?
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: true, label: "Yes" },
              { value: false, label: "No" },
            ].map(({ value, label }) => (
              <label key={label} className={choiceClass}>
                <input
                  type="radio"
                  name="kids"
                  required
                  checked={kids.coming === value}
                  onChange={() => updateKids({ coming: value })}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
          {kids.coming && (
            <>
              <p className="text-stone-700">
                Please leave out anyone with their own invitation.
              </p>
              <div className="relative">
                <select
                  aria-label="How many kids?"
                  required
                  value={kids.count}
                  onChange={(e) => updateKids({ count: e.target.value })}
                  className={`${inputClass} appearance-none pr-11`}
                >
                  <option value="">How many kids?</option>
                  {Array.from({ length: MAX_KIDS }, (_, i) => i + 1).map(
                    (n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "kid" : "kids"}
                      </option>
                    )
                  )}
                </select>
                {/* Browsers put their own arrow right against the edge */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-stone-700"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <input
                aria-label="Allergies or dietary restrictions for your kids"
                placeholder={DIETARY_PLACEHOLDER}
                value={kids.dietary}
                maxLength={1000}
                onChange={(e) => updateKids({ dietary: e.target.value })}
                className={inputClass}
              />
            </>
          )}
        </fieldset>
      )}

      {someoneIsComing && (
        <fieldset className="flex flex-col gap-5 rounded-sm border border-olive/30 bg-white/30 p-4">
          <legend className="px-1 text-lg font-bold text-stone-800">
            Can you make these too?
          </legend>
          <p className="text-stone-700">
            Your best guess helps us plan the food.
          </p>
          <EventQuestion
            event={welcomeDinnerEvent}
            rows={comingPeople.map(({ id, name, answers, update }) => ({
              id,
              name,
              value: answers.welcomeDinner,
              onChange: (welcomeDinner) => update({ welcomeDinner }),
            }))}
          />
          <EventQuestion
            event={breakfastEvent}
            rows={comingPeople.map(({ id, name, answers, update }) => ({
              id,
              name,
              value: answers.farewellBreakfast,
              onChange: (farewellBreakfast) => update({ farewellBreakfast }),
            }))}
          />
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
