"use client";

import { useEffect, useRef, useState } from "react";

interface PlayfulIconProps {
  /** Which animation to play. The motion itself lives in globals.css. */
  animation: "calendar" | "leaf" | "wave";
  className?: string;
  children: React.ReactNode;
}

const DURATION_MS = 2000;

// Plays an icon animation on hover or tap. It always runs to the end, so the
// pieces never snap back halfway when the mouse leaves.
export default function PlayfulIcon({
  animation,
  className = "",
  children,
}: PlayfulIconProps) {
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  function play() {
    if (timer.current) return;
    setPlaying(true);
    timer.current = setTimeout(() => {
      timer.current = null;
      setPlaying(false);
    }, DURATION_MS);
  }

  return (
    <div
      onPointerEnter={play}
      onClick={play}
      className={`${className} ${playing ? `play-${animation}` : ""}`}
    >
      {children}
    </div>
  );
}
