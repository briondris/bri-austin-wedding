interface TopicProps {
  id?: string;
  Icon: React.ComponentType<{ className?: string }>;
  /** Background color of the circle behind the icon */
  color: string;
  title: string;
  children: React.ReactNode;
}

// Every topic on the page uses this, so it all lines up on the way down. The
// circles match the weekend timeline. Text lines up with the title on larger
// screens, and uses the full width on phones.
export default function Topic({
  id,
  Icon,
  color,
  title,
  children,
}: TopicProps) {
  return (
    <section id={id} className="scroll-mt-40 md:scroll-mt-44">
      <div className="mb-3 flex items-center gap-3 md:mb-2 md:gap-6">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-cream md:h-20 md:w-20 ${color}`}
        >
          <Icon className="h-7 w-7 md:h-12 md:w-12 [&_*]:[stroke-width:5] md:[&_*]:[stroke-width:4]" />
        </span>
        <h3 className="font-display text-3xl leading-tight text-stone-800 md:text-5xl">
          {title}
        </h3>
      </div>
      <div className="space-y-3 leading-relaxed text-stone-600 md:space-y-4 md:pl-[104px] md:text-xl">
        {children}
      </div>
    </section>
  );
}
