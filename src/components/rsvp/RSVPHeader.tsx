import PageHeader from "@/components/PageHeader";

export default function RSVPHeader({ showHelp }: { showHelp: boolean }) {
  return (
    <PageHeader
      title={
        <>
          RSVP:{" "}
          {/* Stays together, so phones break the line after "RSVP:" */}
          <span className="inline-block">
            Will You <span className="text-olive">Join Us?</span>
          </span>
        </>
      }
      intro={
        <>
          <strong className="block font-semibold text-bloodOrange">
            Kindly respond by May 15, 2027
          </strong>
          {showHelp && (
            <span className="mt-1 block text-[13px] [text-wrap-style:auto] md:text-base">
              Find your name to reply, share any food allergies, and request a
              song.
            </span>
          )}
        </>
      }
    />
  );
}
