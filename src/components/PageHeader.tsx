interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  /** Optional button or extra content below the intro */
  children?: React.ReactNode;
}

// Shared by every page so the spacing and text sizes always match
export default function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: PageHeaderProps) {
  return (
    <header className="mx-auto max-w-3xl px-6 pt-[66px] pb-10 text-center md:pt-[104px] md:pb-14">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-bloodOrange md:text-base">
        {eyebrow}
      </p>
      <h1 className="mb-5 font-display text-5xl leading-tight text-stone-800 md:mb-7 md:text-7xl">
        {title}
      </h1>
      <p className="mx-auto max-w-2xl text-lg leading-relaxed text-stone-600 md:text-xl">
        {intro}
      </p>
      {children && <div className="mt-8">{children}</div>}
    </header>
  );
}
