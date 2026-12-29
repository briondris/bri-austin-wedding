import { features } from "@/config/features";
import ComingSoon from "@/components/ComingSoon";
import PageHeader from "@/components/PageHeader";
import ZolaGifts from "@/components/registry/ZolaGifts";
import { registryUrl } from "@/data/registry";

export default function Registry() {
  if (!features.registry) {
    return <ComingSoon pageName="Registry " />;
  }

  return (
    <main className="flex-1 bg-cream pb-12 md:pb-20">
      <PageHeader
        title={
          <>
            Thank You for{" "}
            <span className="text-olive">Thinking of Us</span>
          </>
        }
        intro="Anything you choose is so generous and so appreciated."
      >
        <a
          href={registryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-sm bg-bloodOrange px-6 py-2.5 text-sm font-bold uppercase tracking-widest text-cream transition-colors hover:bg-darkMoss md:text-base"
        >
          See all gifts &amp; funds
        </a>
      </PageHeader>

      <div className="px-6 md:px-16">
        <div className="mx-auto max-w-6xl rounded-sm border-2 border-olive/30 bg-white p-3 md:p-6">
          <ZolaGifts />
        </div>
      </div>

      <div className="mt-8 px-6 text-center md:mt-12">
        <p className="mb-1 font-display text-3xl text-olive md:text-4xl">
          Thank you!
        </p>
        <p className="text-base text-stone-600 md:text-lg">
          For coming, for thinking of us, and for all your love.
        </p>
      </div>
    </main>
  );
}
