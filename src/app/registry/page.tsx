import { features } from "@/config/features";
import ComingSoon from "@/components/ComingSoon";
import ZolaGifts from "@/components/registry/ZolaGifts";
import { registryUrl } from "@/data/registry";

export default function Registry() {
  if (!features.registry) {
    return <ComingSoon pageName="Registry " />;
  }

  return (
    <main className="bg-cream px-6 py-12 md:px-16 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-bloodOrange md:text-base">
          Registry
        </p>
        <h1 className="mb-5 font-display text-5xl leading-tight text-stone-800 md:mb-7 md:text-7xl">
          Thank You for{" "}
          <span className="block text-olive">Thinking of Us</span>
        </h1>
        <p className="mb-8 text-lg leading-relaxed text-stone-600 md:text-xl">
          We&apos;ve picked out some things we&apos;d love for our home, and
          we&apos;re also saving for our honeymoon and our first house. Anything
          you choose is so generous and so appreciated.
        </p>
        <a
          href={registryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-sm bg-bloodOrange px-10 py-4 text-base font-bold uppercase tracking-widest text-cream transition-colors hover:bg-darkMoss md:text-lg"
        >
          See all gifts &amp; funds
        </a>
      </div>

      <div className="mx-auto mt-10 max-w-6xl rounded-sm border-2 border-olive/30 bg-white p-3 md:mt-14 md:p-6">
        <ZolaGifts />
      </div>

      <div className="mt-12 text-center md:mt-16">
        <p className="mb-2 font-display text-4xl text-olive md:text-5xl">
          Thank you!
        </p>
        <p className="text-lg text-stone-600">
          For coming, for thinking of us, and for all your love.
        </p>
      </div>
    </main>
  );
}
