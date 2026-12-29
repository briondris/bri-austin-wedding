import ArchedPhotos from "@/components/details/ArchedPhotos";
import type { WeekendEvent } from "@/data/weekendDetails";

const tones = {
  light: {
    accent: "text-bloodOrange",
    title: "text-stone-800",
    strong: "text-stone-700",
    label: "text-darkMoss",
    body: "text-stone-600",
    button: "border-olive/40 text-olive hover:bg-olive hover:text-cream",
  },
  // For a dark background
  dark: {
    accent: "text-cream",
    title: "text-offWhite",
    strong: "text-cream",
    label: "text-offWhite",
    body: "text-cream",
    button: "border-cream/70 text-cream hover:bg-cream hover:text-darkMoss",
  },
};

export default function EventDetails({
  event,
  tone = "light",
}: {
  event: WeekendEvent;
  tone?: keyof typeof tones;
}) {
  const colors = tones[tone];
  const labelClass = `mb-1 font-sans text-sm font-bold uppercase tracking-[0.15em] ${colors.label}`;
  const hasPhotos = event.images.length > 0;

  return (
    <article
      id={event.id}
      className={`scroll-mt-40 text-center md:scroll-mt-44 ${
        hasPhotos
          ? "grid items-center gap-8 md:grid-cols-2 md:gap-14 md:text-left"
          : "mx-auto max-w-2xl"
      }`}
    >
      <div>
        <p
          className={`mb-1 text-xs font-bold uppercase tracking-[0.2em] md:text-sm ${colors.accent}`}
        >
          {event.day}
        </p>
        <h2
          className={`mb-1 font-display text-3xl md:text-4xl ${colors.title}`}
        >
          {event.name}
        </h2>
        <p
          className={`mb-3 text-base font-semibold md:text-lg ${colors.strong}`}
        >
          <span className="block">{event.place}</span>
          <span className="block text-balance">{event.time}</span>
        </p>
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(event.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Map to ${event.place} (${event.name})`}
          className={`mb-4 inline-block rounded-full border px-4 py-1.5 font-sans text-sm font-semibold uppercase tracking-wide transition-colors ${colors.button}`}
        >
          Map
        </a>

        <h3 className={labelClass}>What to expect</h3>
        <p
          className={`mb-4 text-base leading-normal md:text-lg ${colors.body}`}
        >
          {event.expect}
        </p>

        <h3 className={labelClass}>What to wear</h3>
        <p className={`text-base leading-normal md:text-lg ${colors.body}`}>
          <span className={`font-bold ${colors.title}`}>{event.attire}.</span>{" "}
          {event.attireNote}
        </p>
      </div>

      {hasPhotos && <ArchedPhotos images={event.images} />}
    </article>
  );
}
