import { ThingToDo } from "@/data/thingstodo";
import CategoryLabel from "./CategoryLabel";
import SpotLinks from "./SpotLinks";
import SpotRow from "./SpotRow";

export interface Place {
  id: string;
  title: string;
  Icon: React.ComponentType<{ className?: string }>;
  /** Background and borders */
  className: string;
  /** "light" text for the colored backgrounds, "dark" for cream */
  tone: "light" | "dark";
  iconClass?: string;
  /** Which side the title sits on for larger screens */
  titleSide: "left" | "right";
  blurb?: string;
  /** Shows each spot's name on its own line, in larger text */
  largeNames?: boolean;
  groups: { label?: string; spots: ThingToDo[] }[];
}

export default function PlaceSection({ place }: { place: Place }) {
  const { Icon, tone, titleSide, groups } = place;
  const titleOnRight = titleSide === "right";

  return (
    <section
      id={place.id}
      className={`scroll-mt-44 px-6 py-10 md:px-16 md:py-20 ${place.className}`}
    >
      <div
        className={`mx-auto grid max-w-5xl gap-6 md:gap-10 ${
          titleOnRight ? "md:grid-cols-[2fr_1fr]" : "md:grid-cols-[1fr_2fr]"
        }`}
      >
        <div
          className={`flex flex-col items-center gap-2 md:gap-4 ${
            titleOnRight ? "md:order-2 md:items-end" : "md:items-start"
          }`}
        >
          <Icon
            className={`h-14 w-14 md:h-24 md:w-24 ${
              place.iconClass ?? "text-cream"
            }`}
          />
          <h2
            className={`font-display text-4xl md:text-5xl ${
              tone === "dark" ? "text-stone-800" : ""
            }`}
          >
            {place.title}
          </h2>
          {place.blurb && (
            <p className="max-w-sm text-center text-sm leading-relaxed md:text-left md:text-lg">
              {place.blurb}
            </p>
          )}
        </div>

        <div className="space-y-7 md:space-y-10">
          {groups.map(({ label, spots }) => (
            <div key={label ?? place.id}>
              {label && <CategoryLabel tone={tone}>{label}</CategoryLabel>}
              <div
                className={
                  place.largeNames
                    ? "space-y-5 md:space-y-8"
                    : "space-y-4 md:space-y-5"
                }
              >
                {spots.map((spot) =>
                  place.largeNames ? (
                    <div key={spot.name}>
                      <h3 className="mb-1 font-sans text-lg font-semibold md:text-3xl">
                        {spot.name}
                      </h3>
                      <p className="text-sm leading-relaxed md:text-xl">
                        {spot.description}
                      </p>
                      <SpotLinks spot={spot} tone={tone} />
                    </div>
                  ) : (
                    <SpotRow key={spot.name} spot={spot} tone={tone} />
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
