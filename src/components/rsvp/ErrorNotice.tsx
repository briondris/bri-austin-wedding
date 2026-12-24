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
        {children} Text or call Bri at{" "}
        <a href="tel:+18622680148" className="font-semibold underline">
          (862) 268-0148
        </a>{" "}
        or email{" "}
        <a href="mailto:bbondris@gmail.com" className="font-semibold underline">
          bbondris@gmail.com
        </a>
        .
      </p>
    </div>
  );
}
