import { filters, SpotType } from "@/data/thingstodo";

export type FilterValue = SpotType | "all";

const options: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  ...filters,
];

// One slim row, sized so all the choices fit on a phone without swiping
export default function SpotFilter({
  value,
  onChange,
}: {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Show me"
      className="flex items-center justify-center gap-1 border-t border-olive/20 px-1 py-1.5 min-[390px]:gap-1.5 md:gap-2.5"
    >
      <span
        aria-hidden="true"
        className="mr-1 hidden text-sm font-bold text-stone-800 md:inline"
      >
        Show me:
      </span>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          // The ::before makes the tap area as tall as the row
          className={`relative h-8 cursor-pointer rounded-full border border-bloodOrange px-2.5 text-[13px] max-[359px]:px-1.5 min-[390px]:px-3 font-bold whitespace-nowrap transition-colors before:absolute before:inset-x-0 before:-inset-y-1.5 md:px-4 md:text-sm ${
            option.value === value
              ? "bg-bloodOrange text-cream"
              : "text-bloodOrange hover:bg-bloodOrange/10"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
