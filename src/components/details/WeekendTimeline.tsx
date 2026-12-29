import { events } from "@/data/weekendDetails";
import {
  CampfireIcon,
  CoffeeIcon,
  DinnerIcon,
  RingsIcon,
} from "./TimelineIcons";

// How each event looks on the timeline, by event id
const looks: Record<
  string,
  { Icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  "welcome-dinner": { Icon: DinnerIcon, color: "bg-olive" },
  wedding: { Icon: RingsIcon, color: "bg-bloodOrange" },
  "after-party": { Icon: CampfireIcon, color: "bg-terracotta" },
  breakfast: { Icon: CoffeeIcon, color: "bg-darkMoss" },
};

const STRIPE = 8;
const stripeColors = ["text-marigold", "text-copperTulip", "text-bloodOrange"];

// The ribbon runs past both edges of the screen: one hill above each of the
// four events, plus four more on either side
const HILLS = 12;
const hillsPath =
  "M0 58" +
  Array.from({ length: HILLS }, (_, i) => {
    const x = i * 100;
    return `C${x + 25} 58 ${x + 25} 14 ${x + 50} 14S${x + 75} 58 ${x + 100} 58`;
  }).join("");

function WideRibbon() {
  return (
    <svg
      viewBox={`0 0 ${HILLS * 100} 88`}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="absolute top-0 left-1/2 hidden h-[88px] w-[300%] -translate-x-1/2 md:block"
    >
      {stripeColors.map((color, i) => (
        <path
          key={color}
          d={hillsPath}
          transform={`translate(0 ${i * STRIPE})`}
          stroke="currentColor"
          strokeWidth={STRIPE + 0.5}
          vectorEffect="non-scaling-stroke"
          className={color}
        />
      ))}
    </svg>
  );
}

// On phones the ribbon runs down the side, one bend per event. It comes in
// from the edge of the screen at the first event and leaves after the last.
function TallRibbon({ first, last }: { first: boolean; last: boolean }) {
  const start = first ? -40 : 17;
  const end = last ? -40 : 17;
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="absolute inset-y-0 left-0 h-full w-[100px] overflow-visible md:hidden"
    >
      {stripeColors.map((color, i) => (
        <path
          key={color}
          d={`M${start} 0C${start} 25 50 25 50 50S${end} 75 ${end} 100`}
          transform={`translate(${(i - 1) * STRIPE} 0)`}
          stroke="currentColor"
          strokeWidth={STRIPE + 0.5}
          vectorEffect="non-scaling-stroke"
          className={color}
        />
      ))}
    </svg>
  );
}

export default function WeekendTimeline() {
  return (
    <section
      id="timeline"
      className="scroll-mt-32 overflow-hidden pt-8 md:pt-12"
    >
      <h2 className="mb-3 px-6 text-center font-display text-3xl text-stone-800 md:mb-10 md:text-4xl">
        The Weekend at a Glance
      </h2>

      <div className="relative mx-auto max-w-5xl">
        <WideRibbon />
        <ol className="relative md:grid md:grid-cols-4">
          {events.map(({ id, day, name, shortTime, place }, i) => {
            const { Icon, color } = looks[id];
            return (
              <li
                key={id}
                className="relative flex min-h-36 items-center md:min-h-0 md:flex-col md:text-center"
              >
                <TallRibbon first={i === 0} last={i === events.length - 1} />
                <span
                  className={`relative ml-[10px] flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-cream text-cream md:-mt-5 md:ml-0 md:h-24 md:w-24 ${color}`}
                >
                  <Icon className="h-11 w-11 md:h-14 md:w-14" />
                </span>
                <div className="relative py-3 pr-6 pl-5 md:px-2 md:pt-6 md:pb-0">
                  <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-bloodOrange">
                    {day}
                  </p>
                  <h3 className="font-display text-2xl leading-tight lg:text-3xl">
                    <a
                      href={`#${id}`}
                      className="text-stone-800 transition-colors hover:text-bloodOrange"
                    >
                      {name}
                    </a>
                  </h3>
                  <p className="text-base font-bold text-stone-800 md:text-lg">
                    {shortTime}
                  </p>
                  <p className="text-base leading-snug md:text-lg text-stone-600">{place}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
