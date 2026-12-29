import { Fragment } from "react";
import { BusIcon, PinIcon } from "@/components/icons";
import { shuttleStops } from "@/data/shuttle";

export default function ShuttleInfo() {
  return (
    <section
      id="shuttle"
      className="scroll-mt-32 px-6 pt-7 text-center md:px-16 md:pt-10"
    >
      <BusIcon className="mx-auto h-12 w-12 text-bloodOrange md:h-16 md:w-16" />
      <h2 className="mb-1 font-display text-3xl text-stone-800 md:text-4xl">
        Saturday Shuttle
      </h2>
      <p className="mb-1 text-base font-bold text-stone-800 md:text-lg">
        To the wedding at The Foxglove Farm
      </p>
      <p className="mx-auto mb-6 max-w-xl text-balance text-base leading-normal text-stone-600 md:mb-8 md:text-lg">
        Hop on at either stop, and we&apos;ll bring you back there at the end of
        the night.
      </p>

      <ol className="mx-auto grid max-w-2xl gap-5 md:grid-cols-[1fr_auto_1fr] md:gap-10">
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
              <h3 className="font-display text-2xl text-stone-800 md:text-3xl">
                {stop.name}
              </h3>
              <p className="text-base font-bold text-stone-800 md:text-lg">{stop.time}</p>
              {stop.waits && (
                <p className="text-lg text-stone-600">{stop.waits}</p>
              )}
              <p className="text-base text-stone-600 md:text-lg">{stop.where}</p>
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

      <p className="mt-6 text-base text-stone-600 md:mt-8">
        Planning to use the Suttons Bay stop? Let Bri or Austin know.
      </p>
    </section>
  );
}
