import type { WeekendEvent } from "@/data/weekendDetails";

/** The day, time, and place under an event's name */
export default function EventDetails({ event }: { event: WeekendEvent }) {
  return (
    <p className="text-sm text-stone-700">
      {event.day}, {event.shortTime}
      <br />
      {event.place}
    </p>
  );
}
