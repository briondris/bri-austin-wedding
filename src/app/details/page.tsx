import Image from "next/image";
import Link from "next/link";
import { features } from "@/config/features";
import ComingSoon from "@/components/ComingSoon";
import JumpMenu from "@/components/JumpMenu";
import PageHeader from "@/components/PageHeader";
import ArchedPhotos from "@/components/details/ArchedPhotos";
import EventDetails from "@/components/details/EventDetails";
import ShuttleInfo from "@/components/details/ShuttleInfo";
import WeekendTimeline from "@/components/details/WeekendTimeline";
import {
  RetroStripeDividerBottom,
  RetroStripeDividerTop,
} from "@/components/RetroStripeDivider";
import {
  anchorInnPhotos,
  bridalShades,
  events,
  goodToKnow,
  jumpLinks,
  palette,
} from "@/data/weekendDetails";

const [welcomeDinner, wedding, afterParty, breakfast] = events;

const lineClass = "border-t-2 border-olive/40";
const eventsClass = "mx-auto max-w-5xl px-6 md:px-16";

export default function Details() {
  if (!features.details) {
    return <ComingSoon pageName="Details " />;
  }

  return (
    <main className="bg-cream">
      <PageHeader
        title={
          <>
            Weekend Schedule{" "}
            <span className="inline-block">
              &amp; <span className="text-olive">Details</span>
            </span>
          </>
        }
        intro="Whimsical, breezy, a little retro, and a little dressed up. Here's what to expect and what to wear."
      >
        <a
          href="#timeline"
          className="inline-block rounded-sm bg-bloodOrange px-6 py-2.5 text-sm font-bold uppercase tracking-widest text-cream transition-colors hover:bg-olive md:text-base"
        >
          See the schedule <span aria-hidden="true">↓</span>
        </a>
      </PageHeader>

      <JumpMenu links={jumpLinks} />

      <div className="relative h-36 md:h-80">
        <Image
          src="/images/details/barn.jpg"
          alt="The barn at The Foxglove Farm, tucked into the woods"
          fill
          priority
          sizes="100vw"
          className="object-cover md:object-[50%_62%]"
        />
      </div>
      <RetroStripeDividerBottom />

      {/* Colors */}
      <section
        id="colors"
        className="scroll-mt-32 px-6 py-9 text-center md:px-16 md:py-14"
      >
        <h2 className="mb-2 font-display text-3xl text-stone-800 md:text-4xl">
          Our Colors
        </h2>
        <p className="mx-auto mb-6 max-w-xl text-base leading-normal text-stone-600 md:mb-8 md:text-lg">
          You don&apos;t have to match, but if you&apos;d like some inspiration,
          these warm, retro shades will look right at home.
        </p>
        {/* Rows of 3 and 4 on small screens, one row on large ones */}
        <div className="flex flex-col gap-y-6 lg:flex-row lg:justify-center lg:gap-x-8">
          {[palette.slice(0, 3), palette.slice(3)].map((row) => (
            <ul
              key={row[0].name}
              className="flex justify-center gap-x-4 md:gap-x-8"
            >
              {row.map(({ name, className }) => (
                <li key={name} className="w-16 md:w-24">
                  <div
                    className={`mb-3 aspect-[3/4] w-full rounded-t-full ${className}`}
                  />
                  <span className="block text-xs font-semibold text-stone-700 md:text-sm">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-md border-y-2 border-bloodOrange py-6 md:mt-10 md:max-w-xl md:py-8">
          <h3 className="mb-2 font-display text-2xl text-bloodOrange md:text-3xl">
            One Small Ask
          </h3>
          <p className="text-base leading-normal text-stone-700 md:text-lg">
            Please save{" "}
            <strong className="font-bold text-stone-900">
              white, ivory, off-white, and pale yellow
            </strong>{" "}
            for the bride. Any other color is wonderful, and the bolder the
            better!
          </p>
          <ul className="mt-6 flex justify-center gap-x-5 md:gap-x-8">
            {bridalShades.map(({ name, color }) => (
              <li key={name} className="w-16">
                <div
                  className="relative mb-2 aspect-[3/4] w-full overflow-hidden rounded-t-full border border-stone-400"
                  style={{ backgroundColor: color }}
                >
                  {/* Diagonal line, so these read as shades to skip */}
                  <svg
                    viewBox="0 0 30 40"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full text-bloodOrange"
                  >
                    <line
                      x1="0"
                      y1="40"
                      x2="30"
                      y2="0"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
                <span className="block text-xs font-semibold text-stone-700 md:text-sm">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Good to know */}
      <RetroStripeDividerBottom />
      <section
        id="good-to-know"
        className="scroll-mt-32 bg-apricot px-6 py-9 md:px-16 md:py-14"
      >
        <h2 className="mb-5 text-center font-display text-3xl text-offWhite md:mb-8 md:text-4xl">
          Good to Know
        </h2>
        <div className="mx-auto grid max-w-5xl gap-3 md:grid-cols-3 md:gap-6">
          {goodToKnow.map(({ title, text }) => (
            <div key={title} className="rounded-sm bg-cream p-4 md:p-6">
              <h3 className="mb-1 font-sans text-lg font-bold text-bloodOrange">
                {title}
              </h3>
              <p className="text-base leading-normal text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <RetroStripeDividerTop />

      <ShuttleInfo />
      <div className="mx-auto max-w-5xl px-6 pt-8 md:px-16 md:pt-12">
        <hr className={lineClass} />
      </div>
      <WeekendTimeline />

      {/* Events */}
      <section
        className={`flex flex-col gap-9 py-9 md:gap-12 md:py-14 ${eventsClass}`}
      >
        <hr className={lineClass} />
        <EventDetails event={welcomeDinner} />
      </section>

      {/* The main event gets its own color */}
      <RetroStripeDividerBottom />
      <section className="bg-darkMoss py-9 md:py-14">
        <div className={eventsClass}>
          <EventDetails event={wedding} tone="dark" />
        </div>
      </section>
      <RetroStripeDividerTop />

      <section className={`py-9 md:py-14 ${eventsClass}`}>
        <div className="flex flex-col gap-9">
          <div className="grid gap-9 md:grid-cols-[1fr_auto_1fr] md:gap-10">
            <EventDetails event={afterParty} />
            {/* Runs across on phones and down the middle on larger screens */}
            <hr className={`md:hidden ${lineClass}`} />
            <div className="hidden w-0.5 bg-olive/40 md:block" />
            <EventDetails event={breakfast} />
          </div>
          <ArchedPhotos images={anchorInnPhotos} />
        </div>
      </section>

      <div className="px-6 pb-12 text-center md:pb-16">
        <p className="mb-3 text-base text-stone-700 md:text-lg">
          Wondering about parking, food, or flights?
        </p>
        <Link
          href="/questions"
          className="inline-block rounded-sm bg-bloodOrange px-6 py-2.5 text-sm font-bold uppercase tracking-widest text-cream transition-colors hover:bg-olive md:text-base"
        >
          See the Q&amp;A
        </Link>
      </div>
    </main>
  );
}
