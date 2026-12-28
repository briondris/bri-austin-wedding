import ArchedPhotos from "@/components/details/ArchedPhotos";
import type { WeekendEvent } from "@/data/weekendDetails";

const labelClass =
  "mb-1 font-sans text-sm font-bold uppercase tracking-[0.15em] text-darkMoss";

export default function EventDetails({
  event,
}: {
  event: WeekendEvent;
}) {
  const hasPhotos = event.images.length > 0;

  return (
    <article
      id={event.id}
      className={`scroll-mt-28 text-center md:scroll-mt-36 lg:scroll-mt-44 ${
        hasPhotos
          ? "grid items-center gap-8 md:grid-cols-2 md:gap-14 md:text-left"
          : "mx-auto max-w-2xl"
      }`}
    >
      <div>
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-bloodOrange md:text-base">
          {event.day}
        </p>
        <h2 className="mb-2 font-display text-4xl text-stone-800 md:text-5xl">
          {event.name}
        </h2>
        <p className="mb-4 text-lg font-semibold text-stone-700">
          {event.place}
          <br />
          {event.time}
        </p>
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(event.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Map to ${event.place} (${event.name})`}
          className="mb-6 inline-block rounded-full border border-olive/40 px-5 py-2 font-sans text-sm font-semibold uppercase tracking-wide text-olive transition-colors hover:bg-olive hover:text-cream"
        >
          Map
        </a>

        <h3 className={labelClass}>What to expect</h3>
        <p className="mb-5 text-lg leading-relaxed text-stone-600">
          {event.expect}
        </p>

        <h3 className={labelClass}>What to wear</h3>
        <p className="text-lg leading-relaxed text-stone-600">
          <span className="font-bold text-stone-800">{event.attire}.</span>{" "}
          {event.attireNote}
        </p>
      </div>

      {hasPhotos && <ArchedPhotos images={event.images} />}
    </article>
  );
}
