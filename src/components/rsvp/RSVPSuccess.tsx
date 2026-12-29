import Image from "next/image";
import Link from "next/link";
import { buttonClass } from "./styles";

const nextSteps = [
  { href: "/lodging", label: "Find a place to stay" },
  { href: "/details", label: "See the weekend schedule" },
  { href: "/questions", label: "Read the Q&A" },
];

interface RSVPSuccessProps {
  comingCount: number;
  isFamily: boolean;
}

export default function RSVPSuccess({
  comingCount,
  isFamily,
}: RSVPSuccessProps) {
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
      {isComing && isFamily && (
        <div className="mb-6 border-y-2 border-bloodOrange py-4">
          <h2 className="mb-1 font-display text-2xl text-bloodOrange">
            Family Photos
          </h2>
          <p className="text-base leading-normal text-balance text-stone-700">
            Since you&apos;re family, please hang back after the ceremony on
            Saturday for some group photos!
          </p>
        </div>
      )}
      {isComing && (
        <div className="flex flex-col gap-3">
          {nextSteps.map(({ href, label }) => (
            <Link key={href} href={href} className={`block ${buttonClass}`}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
