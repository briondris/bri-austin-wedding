import RSVPFlow from "@/components/rsvp/RSVPFlow";
import { features } from "@/config/features";
import ComingSoon from "@/components/ComingSoon";

export default function RSVP() {
  if (!features.rsvp) {
    return <ComingSoon pageName="RSVP " />;
  }

  return (
    <main className="flex-1 bg-cream">
      <RSVPFlow />
    </main>
  );
}
