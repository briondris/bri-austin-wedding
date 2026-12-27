import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export default function SaveTheDate() {
  return (
    <main className="flex-1 bg-cream">
      <PageHeader
        eyebrow="This page has closed"
        title={
          <>
            Save the <span className="text-olive">Date</span>
          </>
        }
        intro={
          <>
            This page isn&apos;t needed anymore. Please visit our new RSVP page
            to let us know if you&apos;ll be joining us at The Foxglove Farm on
            July 31, 2027!
          </>
        }
      >
        <Link
          href="/rsvp"
          className="inline-block rounded-sm bg-apricot px-8 py-3 text-sm font-bold uppercase tracking-widest text-cream transition-colors hover:bg-olive md:text-lg"
        >
          Go to RSVP
        </Link>
      </PageHeader>
    </main>
  );
}
