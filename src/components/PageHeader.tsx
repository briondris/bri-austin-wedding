interface PageHeaderProps {
  /** Only for something guests need to know, like the RSVP date */
  eyebrow?: string;
  title: React.ReactNode;
  /** Keep to a sentence or so, so the page itself shows without scrolling */
  intro?: React.ReactNode;
  /** Optional button or extra content below the intro */
  children?: React.ReactNode;
}

// Shared by every page so the spacing and text sizes always match. The top
// padding includes the height of the header's stripes, which sit over it.
export default function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: PageHeaderProps) {
  return (
    <header className="mx-auto max-w-3xl px-6 pt-9 pb-4 text-center md:pt-12 md:pb-6">
      {eyebrow && (
        <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-bloodOrange md:text-sm">
          {eyebrow}
        </p>
      )}
      <h1 className="font-display text-4xl leading-tight text-balance text-stone-800 md:text-5xl">
        {title}
      </h1>
      {intro && (
        <p className="mx-auto mt-2 max-w-2xl text-base leading-snug text-balance text-stone-600 md:text-lg">
          {intro}
        </p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </header>
  );
}
