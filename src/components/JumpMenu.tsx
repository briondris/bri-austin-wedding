interface JumpMenuProps {
  links: { id: string; label: string }[];
}

// Links to sections further down the page. On desktop it stays just below the
// 92px site header, so each section needs enough scroll margin to clear both.
export default function JumpMenu({ links }: JumpMenuProps) {
  return (
    <nav
      aria-label="On this page"
      className="z-40 border-y border-olive/20 bg-cream py-4 lg:sticky lg:top-[92px]"
    >
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-3 px-4 md:gap-x-7 md:gap-y-2 md:px-6">
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="text-sm font-semibold uppercase tracking-[0.1em] text-stone-700 transition-colors hover:text-bloodOrange"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
