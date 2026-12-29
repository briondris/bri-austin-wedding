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
      <div className="mb-2 flex items-center gap-3 md:mb-1 md:gap-4">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-cream md:h-14 md:w-14 ${color}`}
        >
          <Icon className="h-7 w-7 md:h-9 md:w-9 [&_*]:[stroke-width:5] md:[&_*]:[stroke-width:4]" />
        </span>
        <h3 className="font-display text-2xl leading-tight text-stone-800 md:text-3xl">
          {title}
        </h3>
      </div>
      <div className="space-y-2.5 leading-normal text-stone-600 md:pl-[72px] md:text-lg">
        {children}
      </div>
    </section>
  );
}
