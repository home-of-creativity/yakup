"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Reveals are scroll-driven CSS animations. Where the browser has none, the boot script in
// the root layout puts `io` on <html> and this observer starts the same reveals instead.
export function MotionFallback() {
  const pathname = usePathname();

  useEffect(() => {
    if (!document.documentElement.classList.contains("io")) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    document.querySelectorAll(".rv, .rvi, .out").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
