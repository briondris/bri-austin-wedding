import Image from "next/image";
import { features } from "@/config/features";
import ComingSoon from "@/components/ComingSoon";
import ArchedPhotos from "@/components/details/ArchedPhotos";
import EventDetails from "@/components/details/EventDetails";
import {
  RetroStripeDividerBottom,
  RetroStripeDividerTop,
} from "@/components/RetroStripeDivider";
import {
  anchorInnPhotos,
  events,
  goodToKnow,
  jumpLinks,
  palette,
} from "@/data/weekendDetails";

const [welcomeDinner, wedding, afterParty, breakfast] = events;

const lineClass = "border-t-2 border-olive/30";

export default function Details() {
  if (!features.details) {
    return <ComingSoon pageName="Details " />;
  }

  return (
    <main className="bg-cream">
      <section className="mx-auto max-w-3xl px-6 py-12 text-center md:py-20">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-bloodOrange md:text-base">
          For our guests
        </p>
        <h1 className="mb-5 font-display text-5xl leading-tight text-stone-800 md:mb-7 md:text-7xl">
          Weekend <span className="text-olive">Details</span>
        </h1>
        <p className="text-lg leading-relaxed text-stone-600 md:text-xl">
          Wildflowers, vinyl records, disco balls, and warm July nights. We&apos;re
          dreaming of a weekend that feels whimsical and breezy, a little retro,
          and a little dressed up. Here&apos;s what to expect at each event, and
          what to wear.
        </p>
      </section>

      {/* Jump menu. On desktop it stays just below the site header. */}
      <nav
        aria-label="On this page"
        className="z-40 border-y border-olive/20 bg-cream py-4 lg:sticky lg:top-[92px]"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-3 px-4 md:gap-x-7 md:gap-y-2 md:px-6">
          {jumpLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm font-semibold uppercase tracking-[0.1em] text-stone-700 transition-colors hover:text-bloodOrange"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="relative h-56 md:h-[26rem]">
        <Image
          src="/images/details/barn.jpg"
          alt="The barn at The Foxglove Farm, tucked into the woods"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <RetroStripeDividerBottom />

      {/* Colors */}
      <section
        id="colors"
        className="scroll-mt-20 px-6 py-12 text-center md:scroll-mt-28 lg:scroll-mt-32 md:px-16 md:py-20"
      >
        <h2 className="mb-4 font-display text-4xl text-stone-800 md:text-5xl">
          Our Colors
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-stone-600 md:text-xl">
          You don&apos;t have to match, but if you&apos;d like some inspiration,
          these warm, retro shades will look right at home. We just ask that you
          leave white and ivory to the bride.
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
      </section>

      {/* Events */}
      <section className="mx-auto flex max-w-5xl flex-col gap-12 px-6 pb-14 md:gap-16 md:px-16 md:pb-24">
        <hr className={lineClass} />
        <EventDetails event={welcomeDinner} />
        <hr className={lineClass} />
        <EventDetails event={wedding} />
        <hr className={lineClass} />
        <div className="flex flex-col gap-12">
          <div className="grid gap-12 md:grid-cols-[1fr_auto_1fr] md:gap-10">
            <EventDetails event={afterParty} />
            {/* Runs across on phones and down the middle on larger screens */}
            <div className="h-0.5 bg-olive/30 md:h-auto md:w-0.5" />
            <EventDetails event={breakfast} />
          </div>
          <ArchedPhotos images={anchorInnPhotos} />
        </div>
      </section>

      {/* Good to know */}
      <RetroStripeDividerBottom />
      <section
        id="good-to-know"
        className="scroll-mt-20 bg-apricot px-6 py-12 md:scroll-mt-32 lg:scroll-mt-36 md:px-16 md:py-20"
      >
        <h2 className="mb-8 text-center font-display text-4xl text-offWhite md:mb-10 md:text-5xl">
          Good to Know
        </h2>
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3 md:gap-8">
          {goodToKnow.map(({ title, text }) => (
            <div key={title} className="rounded-sm bg-cream p-6 md:p-8">
              <h3 className="mb-2 font-sans text-xl font-bold text-bloodOrange">
                {title}
              </h3>
              <p className="text-lg leading-relaxed text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <RetroStripeDividerTop />
    </main>
  );
}
