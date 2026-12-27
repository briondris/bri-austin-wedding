"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Next.js keeps the old scroll position when the new page's top is still on
// screen, which leaves the title hidden behind the sticky header. This always
// starts a new page at the top, except when using the back/forward buttons.
export default function ScrollToTop() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const historyTarget = useRef<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      historyTarget.current = window.location.pathname;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;

    const usedHistory = historyTarget.current === pathname;
    historyTarget.current = null;
    if (!usedHistory && !window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
