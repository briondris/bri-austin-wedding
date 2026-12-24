"use client";

import { useEffect, useRef } from "react";
import { registryKey } from "@/data/registry";

const SCRIPT_ID = "zola-widget";

declare global {
  interface Window {
    ZolaWidget?: { init: () => void };
  }
}

// Zola's own widget. It shows up to 12 gifts and leaves out cash funds.
export default function ZolaGifts() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Zola swaps this element for its gift grid
    const placeholder = document.createElement("div");
    placeholder.className = "zola-registry-embed";
    placeholder.dataset.registryKey = registryKey;
    container.replaceChildren(placeholder);

    if (window.ZolaWidget) {
      window.ZolaWidget.init();
    } else if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://widget.zola.com/js/widget.js";
      script.async = true;
      document.body.appendChild(script);
    }

    return () => container.replaceChildren();
  }, []);

  return <div ref={containerRef} />;
}
