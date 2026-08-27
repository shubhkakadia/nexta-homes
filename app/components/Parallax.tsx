"use client";

import { useEffect, useRef } from "react";

/**
 * The slow drift the canvas gives its full-bleed photographs: the image is
 * inset past the top and bottom of its frame and shifted by up to ±4% of its
 * own height as the frame crosses the viewport.
 *
 * Written straight to .style, like the homepage's featured parallax — routing a
 * per-frame value through React state would re-render the page on every scroll.
 */
export function Parallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    const frame = el?.parentElement;
    if (!el || !frame) return;

    let raf = 0;
    let dirty = true;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!dirty) return;
      dirty = false;
      const r = frame.getBoundingClientRect();
      if (r.top > window.innerHeight || r.bottom < 0) return;
      const q = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      el.style.transform = "translateY(" + ((q - 0.5) * -8).toFixed(2) + "%)";
    };
    const mark = () => {
      dirty = true;
    };

    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    loop();

    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ position: "absolute", inset: "-10% 0", willChange: "transform" }}
    >
      {children}
    </div>
  );
}
