"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll-in animation for every `[data-reveal]` block on the page.
 *
 * Lifted out of useHeroScrub, which is homepage-only — the reveal is used by
 * every route, so it lives in the shared chrome instead.
 *
 * The elements are found by query rather than by ref because the canvas export
 * marks them with a bare attribute and nothing else; the effect is therefore
 * keyed on the pathname, so a client-side navigation re-observes the new page's
 * blocks instead of holding an observer over nodes React has already unmounted.
 */
export function useReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    nodes.forEach((n, i) => {
      n.style.transform = "translateY(30px)";
      n.style.transition =
        "opacity 1000ms cubic-bezier(.16,1,.3,1), transform 1000ms cubic-bezier(.16,1,.3,1)";
      // Staggered in threes, so a row of cards arrives as a sweep.
      n.style.transitionDelay = (i % 3) * 90 + "ms";
      n.style.willChange = "opacity, transform";
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    nodes.forEach((n) => io.observe(n));

    return () => io.disconnect();
  }, [pathname]);
}
