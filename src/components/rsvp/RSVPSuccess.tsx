import Link from "next/link";
import ExploreLinks from "./ExploreLinks";
import { buttonClass } from "./styles";

export default function RSVPSuccess({ comingCount }: { comingCount: number }) {
  const isComing = comingCount > 0;

  return (
    <div role="status" className="mx-auto max-w-md text-center">
      <h2 className="mb-4 font-display text-5xl text-olive">
        {isComing ? "See you there!" : "We'll miss you!"}
      </h2>
      <p className="mb-8 text-lg leading-relaxed text-stone-700">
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
      <ExploreLinks />
    </div>
  );
}
