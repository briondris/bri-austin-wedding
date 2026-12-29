"use client";

import { useEffect, useRef, useState } from "react";

interface JumpMenuProps {
  links: { id: string; label: string }[];
  /** Optional second row that stays in view with the links */
  children?: React.ReactNode;
}

// How far past its resting spot a section can be and still count as current
const TOLERANCE = 24;

/** The sections being read. Two that sit side by side both count. */
function findCurrent(ids: string[]): string[] {
  const sections = ids.flatMap((id) => {
    const element = document.getElementById(id);
    if (!element) return [];
    const top = element.getBoundingClientRect().top;
    const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
    return [{ id, top, reached: top <= margin + TOLERANCE }];
  });

  // The last few sections can be too short to ever reach the top of the screen.
  // At the bottom, go with the one that was just tapped if it's in view.
  const { scrollHeight } = document.documentElement;
  const atBottom = window.scrollY + window.innerHeight >= scrollHeight - 2;
  const tapped = sections.find(
    ({ id, top, reached }) =>
      `#${id}` === window.location.hash && !reached && top < window.innerHeight
  );
  const current = atBottom
    ? (tapped ?? sections.at(-1))
    : sections.filter(({ reached }) => reached).at(-1);

  if (!current) return [];
  return sections
    .filter(({ top }) => Math.abs(top - current.top) < 2)
    .map(({ id }) => id);
}

interface ArrowProps {
  side: "left" | "right";
  onClick: () => void;
}

// Shows there are more sections to that side, and moves the row when tapped.
// Hidden from screen readers and the tab key, which reach every link already.
function Arrow({ side, onClick }: ArrowProps) {
  return (
    <button
      type="button"
      aria-hidden="true"
      tabIndex={-1}
      onClick={onClick}
      className={`absolute inset-y-0 flex w-10 cursor-pointer items-center justify-center text-bloodOrange ${
        side === "left" ? "left-0" : "right-0"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={side === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

// Links to sections further down the page. Stays just below the site header
// (86px on phones, 92px from md up), so each section needs enough scroll
// margin to clear both. On small screens it is one row that swipes sideways.
// The space at the top sits behind the header's animated stripes, so the page
// doesn't show through their gaps.
export default function JumpMenu({ links, children }: JumpMenuProps) {
  const [current, setCurrent] = useState<string[]>([]);
  const [more, setMore] = useState({ left: false, right: false });
  const scroller = useRef<HTMLDivElement>(null);

  function updateMore() {
    const row = scroller.current;
    if (!row) return;
    const left = row.scrollLeft > 4;
    const right = row.scrollLeft + row.clientWidth < row.scrollWidth - 4;
    setMore((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  }

  function moveRow(direction: 1 | -1) {
    const row = scroller.current;
    if (row) row.scrollLeft += direction * row.clientWidth * 0.6;
  }

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const next = findCurrent(links.map(({ id }) => id));
      setCurrent((prev) => (prev.join() === next.join() ? prev : next));
      updateMore();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [links]);

  // Links fade out before they reach an arrow
  const fade = `linear-gradient(to right, transparent ${
    more.left ? "40px, black 60px" : "0, black 0"
  }, ${
    more.right
      ? "black calc(100% - 60px), transparent calc(100% - 40px)"
      : "black 100%"
  })`;

  // Keep the current section's link in view on small screens. Not animated: a
  // smooth scroll here can stop a tapped link from moving the page.
  const first = current[0];
  useEffect(() => {
    const row = scroller.current;
    if (!row) return;
    const link = first
      ? row.querySelector<HTMLElement>(`a[href="#${first}"]`)
      : null;
    row.scrollLeft = link
      ? link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2
      : 0;
  }, [first]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[68px] z-40 -mt-[18px] border-b border-olive/20 bg-cream pt-[18px] md:-mt-6 md:pt-6"
    >
      <div className="relative border-t border-olive/20">
        <div
          ref={scroller}
          onScroll={updateMore}
          style={{ maskImage: fade }}
          className="relative overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="mx-auto flex w-max gap-x-5 px-6 md:gap-x-7">
            {links.map(({ id, label }) => {
              const isCurrent = current.includes(id);
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`border-b-2 pt-3 pb-2.5 text-[13px] leading-5 font-semibold whitespace-nowrap uppercase tracking-[0.08em] transition-colors hover:text-bloodOrange ${
                    isCurrent
                      ? "border-bloodOrange text-bloodOrange"
                      : "border-transparent text-stone-700"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </div>
        </div>
        {more.left && <Arrow side="left" onClick={() => moveRow(-1)} />}
        {more.right && <Arrow side="right" onClick={() => moveRow(1)} />}
      </div>
      {children}
    </nav>
  );
}
