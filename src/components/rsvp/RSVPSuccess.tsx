import Image from "next/image";
import Link from "next/link";
import ExploreLinks from "./ExploreLinks";
import { buttonClass } from "./styles";

export default function RSVPSuccess({ comingCount }: { comingCount: number }) {
  const isComing = comingCount > 0;

  return (
    <div
      role="status"
      className="mx-auto max-w-lg px-6 pt-9 pb-16 text-center md:pt-12"
    >
      {/* mix-blend-multiply lets the white paper fade into the cream page */}
      <Image
        src="/images/lake-watercolor.jpg"
        alt="Bri's watercolor of two geese flying over a lake at sunset"
        width={1200}
        height={809}
        sizes="(max-width: 400px) 85vw, 340px"
        className="mx-auto mb-6 h-auto w-full max-w-[340px] mix-blend-multiply"
      />
      <h1 className="mb-2 font-display text-4xl text-olive md:text-5xl">
        {isComing ? "See you there!" : "We'll miss you!"}
      </h1>
      <p className="mb-6 text-base leading-normal text-balance text-stone-700 md:text-lg">
        {isComing
          ? `Your RSVP is saved for ${comingCount} ${
              comingCount === 1 ? "person" : "people"
            }.`
          : "Your RSVP is saved. Thank you for letting us know."}{" "}
        If anything changes, search your name again to update it.
      </p>
      {isComing && (
        <Link href="/lodging" className={`block ${buttonClass}`}>
          Find a place to stay
        </Link>
      )}
      <div className="mt-8">
        <ExploreLinks />
      </div>
    </div>
  );
}
