import PageHeader from "@/components/PageHeader";

export default function Photos() {
  return (
    <main className="flex-1 bg-cream">
      <PageHeader
        eyebrow="Coming soon"
        title={
          <>
            Engagement <span className="text-olive">Photos</span>
          </>
        }
        intro="Our photos are on their way! Check back soon to see them here."
      />
    </main>
  );
}
