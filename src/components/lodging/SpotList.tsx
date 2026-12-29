import SpotLinks, { type Spot } from "@/components/lodging/SpotLinks";

// The buttons sit beside the text when there's room, and below it otherwise
export default function SpotList({ spots }: { spots: Spot[] }) {
  return (
    <ul className="space-y-5 md:space-y-6">
      {spots.map((spot) => (
        <li
          key={spot.name}
          className="flex flex-wrap items-start gap-x-4 gap-y-2"
        >
          <div className="flex-1 basis-44">
            <p className="font-semibold text-stone-800">{spot.name}</p>
            {spot.description && (
              <p className="leading-snug md:text-lg">{spot.description}</p>
            )}
          </div>
          <SpotLinks spot={spot} />
        </li>
      ))}
    </ul>
  );
}
