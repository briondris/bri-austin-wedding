import { Fragment } from "react";
import { BusIcon, PinIcon } from "@/components/icons";
import { shuttleStops } from "@/data/shuttle";

export default function ShuttleInfo() {
  return (
    <section
      id="shuttle"
      className="scroll-mt-32 px-6 pt-10 text-center md:px-16 md:pt-16"
    >
      <BusIcon className="mx-auto h-16 w-16 text-bloodOrange md:h-20 md:w-20" />
      <h2 className="mb-2 font-display text-4xl text-stone-800 md:text-5xl">
        Saturday Shuttle
      </h2>
      <p className="mb-3 text-lg font-bold text-stone-800 md:text-xl">
        To the wedding at The Foxglove Farm
      </p>
      <p className="mx-auto mb-8 max-w-xl text-balance text-lg leading-relaxed text-stone-600 md:mb-10">
        Hop on at either stop, and we&apos;ll bring you back there at the end of
        the night.
      </p>

      <ol className="mx-auto grid max-w-2xl gap-7 md:grid-cols-[1fr_auto_1fr] md:gap-10">
        {shuttleStops.map((stop, i) => (
          <Fragment key={stop.name}>
            {/* Runs across on phones and down the middle on larger screens */}
            {i > 0 && (
              <li
                aria-hidden="true"
                className="mx-auto h-0.5 w-24 bg-olive/30 md:h-auto md:w-0.5"
              />
            )}
            <li>
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-bloodOrange">
                {stop.label}
              </p>
              <h3 className="mb-1 font-display text-3xl text-stone-800 md:text-4xl">
                {stop.name}
              </h3>
              <p className="text-lg font-bold text-stone-800">{stop.time}</p>
              {stop.waits && (
                <p className="text-lg text-stone-600">{stop.waits}</p>
              )}
              <p className="text-lg text-stone-600">{stop.where}</p>
              {stop.mapQuery && (
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(stop.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Map to the ${stop.name} shuttle stop`}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-bloodOrange px-5 py-2 text-sm font-bold uppercase tracking-wide text-bloodOrange transition-colors hover:bg-bloodOrange hover:text-cream"
                >
                  <PinIcon className="h-5 w-5" />
                  Map
                </a>
              )}
            </li>
          </Fragment>
        ))}
      </ol>

      <p className="mt-8 text-base text-stone-600 md:mt-10 md:text-lg">
        Planning to use the Suttons Bay stop? Let Bri or Austin know.
      </p>
    </section>
  );
}
