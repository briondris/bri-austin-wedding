"use client";

import { useEffect, useRef } from "react";
import type { Spot } from "@/components/lodging/SpotLinks";
import SpotList from "@/components/lodging/SpotList";

/** Closed until tapped, or until someone follows a link to #groceries */
export default function GroceryList({ spots }: { spots: Spot[] }) {
  const list = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const openIfLinked = () => {
      if (window.location.hash === "#groceries" && list.current) {
        list.current.open = true;
      }
    };
    openIfLinked();
    window.addEventListener("hashchange", openIfLinked);
    return () => window.removeEventListener("hashchange", openIfLinked);
  }, []);

  return (
    <details ref={list} className="group border-y-2 border-olive/30">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-stone-800 transition-colors group-open:text-bloodOrange hover:text-bloodOrange md:py-4 [&::-webkit-details-marker]:hidden">
        See grocery stores
        <span
          aria-hidden="true"
          className="text-4xl leading-none font-normal text-bloodOrange transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>

      <div className="pt-2 pb-6">
        <SpotList spots={spots} />
      </div>
    </details>
  );
}
