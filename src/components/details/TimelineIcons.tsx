interface IconProps {
  className?: string;
}

const svgProps = {
  viewBox: "0 0 100 100",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function DinnerIcon({ className = "" }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <circle cx="50" cy="50" r="20" />
      <circle cx="50" cy="50" r="11" />
      {/* Fork */}
      <path d="M11 26v12a7 7 0 0 0 14 0V26M18 26v48" />
      {/* Knife */}
      <path d="M82 74V26c-7 5-9 16-7 28h7" />
    </svg>
  );
}

export function RingsIcon({ className = "" }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <circle cx="37" cy="60" r="22" />
      <circle cx="63" cy="60" r="22" />
      {/* Diamond */}
      <path d="M28 18h18l6 8-15 12-15-12zM22 26h30" />
    </svg>
  );
}

export function CampfireIcon({ className = "" }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M50 14c3 13 20 20 20 37a20 20 0 0 1-40 0c0-8 4-13 8-18 1 6 3 9 6 11 1-11 1-20 6-30z" />
      <path d="M50 66c-5 0-8-3-8-7 0-5 5-8 8-13 3 5 8 8 8 13 0 4-3 7-8 7z" />
      {/* Logs */}
      <path d="M22 88l56-12M22 76l56 12" />
    </svg>
  );
}

export function CoffeeIcon({ className = "" }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M22 44h46v20a18 18 0 0 1-18 18H40a18 18 0 0 1-18-18z" />
      <path d="M68 49h5a9 9 0 0 1 0 18h-5" />
      {/* Steam */}
      <path d="M36 33c-4-5 4-8 0-14M52 33c-4-5 4-8 0-14" />
    </svg>
  );
}
