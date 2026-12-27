"use client";

import { type MouseEvent, type ReactNode, useEffect, useRef } from "react";

// The hero logo doubles as a replay button for the intro. The intro itself is pure CSS,
// keyed on the hero's data-intro attribute; removing it for two frames restarts every animation.
export function HeroLogo({ label, children }: { label: string; children: ReactNode }) {
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function replay(event: MouseEvent<HTMLButtonElement>) {
    const hero = event.currentTarget.closest(".hero");
    if (!hero || frame.current) return;
    hero.removeAttribute("data-intro");
    frame.current = requestAnimationFrame(() => {
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        hero.setAttribute("data-intro", "play");
      });
    });
  }

  return (
    <button className="lg" type="button" onClick={replay} aria-label={label}>
      {children}
    </button>
  );
}
