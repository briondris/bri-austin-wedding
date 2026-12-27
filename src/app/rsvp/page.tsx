import RSVPFlow from "@/components/rsvp/RSVPFlow";
import { features } from "@/config/features";
import ComingSoon from "@/components/ComingSoon";
import PageHeader from "@/components/PageHeader";

export default function RSVP() {
  if (!features.rsvp) {
    return <ComingSoon pageName="RSVP " />;
  }

  return (
    <main className="flex-1 bg-cream">
      <PageHeader
        eyebrow="Kindly respond by May 15, 2027"
        title="RSVP"
        intro={
          <>
            We can&apos;t wait to celebrate with you. Look up your name to let
            us know if you&apos;ll be joining us at The Foxglove Farm, any food
            allergies you have, and a song you&apos;d want to hear at the
            wedding.
          </>
        }
      />

      <div className="px-6 pb-24">
        <RSVPFlow />
      </div>
    </main>
  );
}
