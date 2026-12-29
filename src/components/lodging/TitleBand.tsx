interface TitleBandProps {
  title: string;
  children?: React.ReactNode;
}

// Marks the start of each main part of the page
export default function TitleBand({ title, children }: TitleBandProps) {
  return (
    <div className="mb-8 bg-bloodOrange px-6 py-4 text-center text-cream md:mb-11 md:py-6">
      <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
      {children && (
        <p className="mx-auto mt-1 max-w-2xl text-sm leading-snug text-balance md:text-lg">
          {children}
        </p>
      )}
    </div>
  );
}
