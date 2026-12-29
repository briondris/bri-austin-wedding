import Image from "next/image";
import { PinIcon } from "@/components/icons";
import { events } from "@/data/weekendDetails";

// Every position is a percentage across (x) and down (y) the picture

interface Label {
  name: string;
  x: number;
  y: number;
  /** Which way the label runs from that point */
  side: "left" | "right";
}

interface Spot extends Label {
  mapQuery?: string;
}

interface Area extends Label {
  /** The section of the page with places to stay there */
  href: string;
  circle: { cx: number; cy: number; rx: number; ry: number; tilt?: number };
}

const queryFor = (place: string) =>
  events.find((event) => event.place === place)?.mapQuery;

const spots: Spot[] = [
  {
    name: "Foxglove Farm",
    mapQuery: queryFor("The Foxglove Farm"),
    x: 63,
    y: 35.6,
    side: "right",
  },
  {
    name: "Starry Night",
    mapQuery: queryFor("Starry Night Barn"),
    x: 56.5,
    y: 31,
    side: "left",
  },
  {
    name: "Anchor Inn",
    mapQuery: queryFor("Anchor Inn"),
    x: 54,
    y: 80.9,
    side: "right",
  },
  {
    name: "Airport (TVC)",
    mapQuery: "Cherry Capital Airport TVC",
    x: 66.5,
    y: 94.6,
    side: "right",
  },
];

// Rough areas, just to show which part of the peninsula each town is in
const areas: Area[] = [
  {
    name: "Northport",
    href: "#northport",
    x: 58,
    y: 9,
    side: "left",
    circle: { cx: 70, cy: 15, rx: 14.5, ry: 9.5, tilt: -50 },
  },
  {
    name: "Leland",
    href: "#leland",
    x: 27.5,
    y: 42,
    side: "left",
    circle: { cx: 36, cy: 42, rx: 9.5, ry: 8 },
  },
  {
    name: "Suttons Bay",
    href: "#suttons-bay",
    x: 60.5,
    y: 58.5,
    side: "right",
    circle: { cx: 55.5, cy: 51.5, rx: 10.5, ry: 8.5 },
  },
  {
    name: "Traverse City",
    href: "#traverse-city",
    x: 46.5,
    y: 93,
    side: "left",
    circle: { cx: 60.5, cy: 92.5, rx: 15, ry: 7.5 },
  },
];

const labelClass =
  "absolute inline-flex -translate-y-1/2 items-center gap-0.5 whitespace-nowrap rounded-full px-1.5 py-1 text-[11px] leading-4 font-bold shadow-sm md:gap-1 md:px-3.5 md:py-1.5 md:text-base";

const placeLabel = ({ x, y, side }: Label) =>
  side === "right"
    ? { top: `${y}%`, left: `${x}%` }
    : { top: `${y}%`, right: `${100 - x}%` };

export default function WeekendMap() {
  return (
    <figure className="mx-auto mb-12 max-w-2xl px-6 md:mb-20">
      <div className="relative">
        <Image
          src="/images/leelanau-map.webp"
          alt="Illustrated map of the Leelanau Peninsula. Northport is at the tip, Leland is on the Lake Michigan side, and Suttons Bay is on the Grand Traverse Bay side. The Foxglove Farm and Starry Night Barn are close together north of Suttons Bay. The Anchor Inn is south along the bay, and Traverse City and the airport are at the bottom."
          width={1400}
          height={1400}
          sizes="(min-width: 672px) 624px, 100vw"
          className="h-auto w-full rounded-sm"
        />

        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        >
          {/* Keeps the circles inside the picture's border */}
          <clipPath id="map-frame">
            <rect x="2.6" y="2.6" width="94.7" height="94.7" />
          </clipPath>
          <g clipPath="url(#map-frame)" className="fill-darkMoss/20">
            {areas.map(({ name, href, circle: { tilt = 0, ...circle } }) => (
              // The name tag is the link for keyboards and screen readers
              <a key={name} href={href} tabIndex={-1}>
                <ellipse
                  {...circle}
                  transform={`rotate(${tilt} ${circle.cx} ${circle.cy})`}
                  className="transition-colors hover:fill-darkMoss/40"
                />
              </a>
            ))}
          </g>
          {/* Joins Starry Night's label to its dot */}
          <path
            d="M55.2 33v4.4"
            className="stroke-bloodOrange"
            strokeWidth="0.6"
          />
          {/* The airport isn't in the picture, so it gets a matching dot */}
          <circle
            cx="64.5"
            cy="95.4"
            r="1.2"
            className="fill-[#d04a0c] stroke-cream"
            strokeWidth="0.4"
          />
        </svg>

        {areas.map((area) => (
          <a
            key={area.name}
            href={area.href}
            aria-label={`Places to stay in ${area.name}`}
            style={placeLabel(area)}
            className={`${labelClass} bg-darkMoss text-cream transition-colors after:absolute after:-inset-2 hover:bg-cream hover:text-darkMoss`}
          >
            {area.name}
          </a>
        ))}
        {spots.map((spot) => (
          <a
            key={spot.name}
            href={`https://maps.google.com/?q=${encodeURIComponent(spot.mapQuery ?? spot.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Map to ${spot.name}`}
            style={placeLabel(spot)}
            className={`${labelClass} bg-cream text-bloodOrange transition-colors after:absolute after:-inset-2 hover:bg-bloodOrange hover:text-cream`}
          >
            <PinIcon className="h-3 w-3 md:h-4 md:w-4" />
            {spot.name}
          </a>
        ))}
      </div>
      <figcaption className="mt-4 text-center leading-relaxed text-balance text-stone-600 md:text-lg">
        Tap a red name for directions, or a green town to see places to stay.
      </figcaption>
    </figure>
  );
}
