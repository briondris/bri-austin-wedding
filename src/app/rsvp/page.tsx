import RSVPFlow from "@/components/rsvp/RSVPFlow";
import { features } from "@/config/features";
import ComingSoon from "@/components/ComingSoon";

export default function RSVP() {
  if (!features.rsvp) {
    return <ComingSoon pageName="RSVP " />;
  }

  return (
    <main className="bg-cream min-h-screen px-6 py-24">
      <div className="max-w-lg mx-auto text-center mb-12">
        <p className="text-sm md:text-base font-bold uppercase tracking-[0.2em] text-bloodOrange mb-3">
          Kindly Respond By May 15, 2027
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-stone-800 mb-4">
          RSVP
        </h1>
        <p className="text-xl text-stone-600">
          We can&apos;t wait to celebrate with you. Look up your name to let us
          know if you&apos;ll be joining us at The Foxglove Farm, any food
          allergies you have, and a song you&apos;d want to hear at the wedding.
        </p>
      </div>

      <RSVPFlow />
    </main>
  );
}
