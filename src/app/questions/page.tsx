import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { questionGroups } from "@/data/questions";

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
        title={
          <>
            Questions &amp; <span className="text-olive">Answers</span>
          </>
        }
      />

      <div className="mx-auto max-w-3xl space-y-8 px-6 pt-1 pb-14 md:space-y-10 md:pb-24">
        {questionGroups.map(({ title, questions }) => (
          <section key={title}>
            <h2 className="mb-2 font-display text-2xl text-bloodOrange md:text-3xl">
              {title}
            </h2>
            <div className="border-b border-olive/40">
              {questions.map(({ question, answer, links }) => (
                <details
                  key={question}
                  className="group border-t border-olive/40"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-base leading-snug font-bold text-stone-800 transition-colors group-open:text-bloodOrange hover:text-bloodOrange md:py-3.5 md:text-lg [&::-webkit-details-marker]:hidden">
                    {question}
                    <span
                      aria-hidden="true"
                      className="text-3xl leading-none font-normal text-bloodOrange transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="flex flex-col gap-2.5 pb-5 text-base leading-normal text-stone-700">
                    {answer.map((part) =>
                      typeof part === "string" ? (
                        <p key={part}>{withBold(part)}</p>
                      ) : (
                        <p key={part.label}>
                          <strong className="text-stone-800">
                            {part.label.endsWith("?")
                              ? part.label
                              : `${part.label}:`}
                          </strong>{" "}
                          {part.text}
                        </p>
                      )
                    )}
                    {links && (
                      <div className="mt-1 flex flex-wrap gap-3">
                        {links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="rounded-sm bg-bloodOrange px-4 py-2.5 text-sm leading-snug font-bold text-cream transition-colors hover:bg-olive md:text-base"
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
          </section>
        ))}
      </div>
    </main>
  );
}
