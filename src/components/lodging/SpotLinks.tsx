import { PinIcon } from "@/components/icons";

export interface Spot {
  name: string;
  description?: string;
  website?: string;
  mapQuery?: string;
}

const linkClass =
  "inline-flex items-center gap-1 rounded-full border-2 border-olive/50 px-3.5 py-1 text-sm font-bold text-olive transition-colors hover:bg-olive hover:text-cream md:text-base";

export default function SpotLinks({ spot }: { spot: Spot }) {
  if (!spot.website && !spot.mapQuery) return null;

  return (
    <div className="flex shrink-0 gap-2">
      {spot.website && (
        <a
          href={spot.website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${spot.name} website`}
          className={linkClass}
        >
          Website
        </a>
      )}
      {spot.mapQuery && (
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(spot.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Map to ${spot.name}`}
          className={linkClass}
        >
          <PinIcon className="h-4 w-4" />
          Map
        </a>
      )}
    </div>
  );
}
