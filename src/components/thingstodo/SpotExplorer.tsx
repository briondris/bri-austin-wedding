"use client";

import { Suspense, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import JumpMenu from "@/components/JumpMenu";
import PageHeader from "@/components/PageHeader";
import { filters } from "@/data/thingstodo";
import PlaceSection from "./PlaceSection";
import SpotFilter, { FilterValue } from "./SpotFilter";
import { places } from "./places";

/** Keeps matching spots, and drops any group or section left empty */
function filterPlaces(filter: FilterValue) {
  if (filter === "all") return places;
  return places.flatMap((place) => {
    const groups = place.groups.flatMap((group) => {
      const spots = group.spots.filter(({ types }) => types.includes(filter));
      return spots.length > 0 ? [{ ...group, spots }] : [];
    });
    return groups.length > 0 ? [{ ...place, groups }] : [];
  });
}

interface SpotListProps {
  filter: FilterValue;
  onFilterChange: (value: FilterValue) => void;
}

function SpotList({ filter, onFilterChange }: SpotListProps) {
  const results = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => filterPlaces(filter), [filter]);
  const jumpLinks = useMemo(
    () => visible.map(({ id, title }) => ({ id, label: title })),
    [visible]
  );

  // Someone partway down the page goes back to the start of the new results
  function changeFilter(value: FilterValue) {
    onFilterChange(value);
    const list = results.current;
    if (!list) return;
    const margin = parseFloat(getComputedStyle(list).scrollMarginTop);
    if (list.getBoundingClientRect().top < margin) list.scrollIntoView();
  }

  return (
    <>
      <PageHeader
        eyebrow="Leelanau Peninsula"
        title={
          <>
            Things <span className="text-olive">To Do</span>
          </>
        }
        intro="If you're making a weekend of it, here are a few of our favorite spots nearby."
      />

      <JumpMenu links={jumpLinks}>
        <SpotFilter value={filter} onChange={changeFilter} />
      </JumpMenu>

      <div ref={results} className="scroll-mt-44">
        {visible.map((place) => (
          <PlaceSection key={place.id} place={place} />
        ))}
      </div>
    </>
  );
}

// The filter lives in the address, so links can open the page with one already
// picked, like /thingstodo?show=food
function SpotListFromUrl() {
  const show = useSearchParams().get("show");
  const filter = filters.find(({ value }) => value === show)?.value ?? "all";

  function setFilter(value: FilterValue) {
    const { pathname } = window.location;
    window.history.replaceState(
      null,
      "",
      value === "all" ? pathname : `${pathname}?show=${value}`
    );
  }

  return <SpotList filter={filter} onFilterChange={setFilter} />;
}

export default function SpotExplorer() {
  // The full list is what shows until the address can be read
  return (
    <Suspense fallback={<SpotList filter="all" onFilterChange={() => {}} />}>
      <SpotListFromUrl />
    </Suspense>
  );
}
