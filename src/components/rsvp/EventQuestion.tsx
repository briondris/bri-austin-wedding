import type { WeekendEvent } from "@/data/weekendDetails";
import type { EventAnswer } from "@/types/rsvp";
import EventDetails from "./EventDetails";
import { choiceClass } from "./styles";

const choices: { value: EventAnswer; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "maybe", label: "Maybe" },
  { value: "no", label: "No" },
];

export interface EventRow {
  id: string;
  name: string;
  value: EventAnswer | null;
  onChange: (value: EventAnswer) => void;
}

interface EventQuestionProps {
  event: WeekendEvent;
  /** One for each person who's coming */
  rows: EventRow[];
}

export default function EventQuestion({ event, rows }: EventQuestionProps) {
  // Someone replying on their own doesn't need to see their name again
  const showNames = rows.length > 1;

  return (
    <div>
      <p className="font-bold text-stone-800">{event.name}</p>
      <EventDetails event={event} />
      <div className="mt-2 space-y-2">
        {rows.map((row) => (
          <div
            key={row.id}
            role="radiogroup"
            aria-label={`${event.name}: ${row.name}`}
            className="flex items-center gap-3"
          >
            {showNames && (
              <span
                aria-hidden="true"
                className="min-w-0 flex-1 text-sm leading-snug font-semibold break-words text-stone-800"
              >
                {row.name}
              </span>
            )}
            <div
              className={`grid grid-cols-3 gap-1.5 ${
                showNames ? "w-[186px] shrink-0 text-sm md:w-60" : "w-full"
              }`}
            >
              {choices.map(({ value, label }) => (
                <label key={value} className={choiceClass}>
                  <input
                    type="radio"
                    name={`${event.id}-${row.id}`}
                    required
                    checked={row.value === value}
                    onChange={() => row.onChange(value)}
                    className="sr-only"
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
