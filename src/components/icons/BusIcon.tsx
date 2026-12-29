export default function BusIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 24h58c8 0 14 7 14 15v35H10V32a8 8 0 0 1 8-8z" />
      {/* Windows and retro side stripe */}
      <path d="M10 48h80M32 24v24M54 24v24M10 58h80" />
      <circle cx="29" cy="75" r="8" className="fill-cream" />
      <circle cx="71" cy="75" r="8" className="fill-cream" />
    </svg>
  );
}
