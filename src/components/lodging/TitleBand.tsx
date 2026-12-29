interface TitleBandProps {
  title: string;
  children?: React.ReactNode;
}

// Marks the start of each main part of the page
export default function TitleBand({ title, children }: TitleBandProps) {
  return (
    <div className="mb-10 bg-bloodOrange px-6 py-7 text-center text-cream md:mb-16 md:py-10">
      <h2 className="font-display text-4xl md:text-6xl">{title}</h2>
      {children && (
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-balance md:text-xl">
          {children}
        </p>
      )}
    </div>
  );
}
