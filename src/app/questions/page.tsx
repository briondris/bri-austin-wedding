import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { questions } from "@/data/questions";

// Turns **words** in an answer into bold text
function withBold(text: string) {
  return text.split("**").map((piece, i) =>
    i % 2 ? (
      <strong key={i} className="text-stone-800">
        {piece}
      </strong>
    ) : (
      piece
    )
  );
}

export default function Questions() {
  return (
    <main className="flex-1 bg-cream">
      <PageHeader
        eyebrow="For our guests"
        title={
          <>
            Questions &amp; <span className="text-olive">Answers</span>
          </>
        }
        intro="Tap a question to see the answer."
      />

      <div className="mx-auto max-w-3xl px-6 pb-14 md:pb-24">
        <div className="border-b-2 border-olive/30">
          {questions.map(({ question, answer, links }) => (
            <details
              key={question}
              className="group border-t-2 border-olive/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-bold text-stone-800 transition-colors group-open:text-bloodOrange hover:text-bloodOrange md:py-6 md:text-2xl [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="text-4xl leading-none font-normal text-bloodOrange transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="flex flex-col gap-3 pb-7 text-lg leading-relaxed text-stone-700 md:text-xl">
                {answer.map((part) =>
                  typeof part === "string" ? (
                    <p key={part}>{withBold(part)}</p>
                  ) : (
                    <p key={part.label}>
                      <strong className="text-stone-800">
                        {part.label.endsWith("?") ? part.label : `${part.label}:`}
                      </strong>{" "}
                      {part.text}
                    </p>
                  )
                )}
                {links && (
                  <div className="mt-2 flex flex-wrap gap-3">
                    {links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="rounded-sm bg-bloodOrange px-5 py-3 text-base leading-snug font-bold text-cream transition-colors hover:bg-olive md:text-lg"
                      >
                        {link.label} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </main>
  );
}
