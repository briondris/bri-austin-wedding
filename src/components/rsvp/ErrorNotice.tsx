export default function ErrorNotice({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      role="alert"
      className="rounded-sm border-2 border-bloodOrange bg-bloodOrange/5 px-5 py-4 text-center font-sans text-stone-700"
    >
      <p className="mb-1 text-lg font-bold text-bloodOrange">{title}</p>
      <p className="leading-relaxed">
        {children} Reach out to Bri or Austin directly.
      </p>
    </div>
  );
}
