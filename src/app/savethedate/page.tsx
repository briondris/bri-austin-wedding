import Link from "next/link";

export default function SaveTheDate() {
  return (
    <main className="min-h-screen bg-cream px-6 py-16 md:py-28">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-sans font-semibold text-xs md:text-sm uppercase tracking-[0.28em] text-bloodOrange mb-2 md:mb-3">
          This Page Has Closed
        </p>

        <h1 className="font-display text-4xl md:text-7xl leading-none text-stone-800 mb-3 md:mb-5">
          Save the <span className="italic text-olive">Date</span>
        </h1>

        <p className="font-display text-lg md:text-3xl leading-snug mb-5 md:mb-8">
          <span className="text-stone-800">
            July 31, 2027 · The Foxglove Farm
          </span>
          <br />
          <span className="text-olive">Suttons Bay, MI</span>
        </p>

        <p className="max-w-xl mx-auto font-sans text-base md:text-lg text-stone-600 leading-relaxed mb-8 md:mb-10">
          This page isn&apos;t needed anymore. Please visit our new RSVP page to
          let us know if you&apos;ll be joining us!
        </p>

        <Link
          href="/rsvp"
          className="inline-block bg-apricot text-cream rounded-sm px-8 py-3 text-sm md:text-lg font-bold uppercase tracking-widest hover:bg-olive transition-colors"
        >
          Go to RSVP
        </Link>
      </div>
    </main>
  );
}
