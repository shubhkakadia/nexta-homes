"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The export's opening screen: the logo rises out of black, three rules draw
 * themselves in, the caption spaces out, then the whole panel lifts away.
 *
 * Everything visible is CSS animation, exactly as the canvas wrote it — the
 * keyframes are nx-sp-* in globals.css. The only work in JS is what the canvas
 * did too: hold the page at the top and lock scrolling until the panel is gone,
 * then unmount it.
 *
 * Timings are multiplied by `--nx-sp`, so a single speed value re-times the
 * whole sequence.
 */
export function Splash({
  enabled = true,
  speed = 1,
}: {
  enabled?: boolean;
  /** Above 1 is slower, matching the canvas's own splashSpeed control. */
  speed?: number;
}) {
  const [done, setDone] = useState(!enabled);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const factor = 1 / Math.max(0.4, speed);
    ref.current?.style.setProperty("--nx-sp", String(factor));

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const timer = setTimeout(() => {
      document.body.style.overflow = previous;
      setDone(true);
    }, 2900 * factor);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previous;
    };
  }, [enabled, speed]);

  if (done) return null;

  return (
    <div
      ref={ref}
      style={{
        // Re-set here as well as from the effect, so the very first painted
        // frame is already at the right speed.
        ["--nx-sp" as string]: 1,
        position: "fixed",
        inset: 0,
        zIndex: 999,
        background: "#0d0d0f",
        display: "grid",
        placeItems: "center",
        animation: "nx-sp-lift 1000ms cubic-bezier(.76,0,.24,1) forwards",
        animationDelay: "calc(var(--nx-sp) * 1900ms)",
        willChange: "transform",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(120% 90% at 50% 45%, rgba(242,103,34,.09) 0%, rgba(13,13,15,0) 62%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "32px",
          animation: "nx-sp-out 420ms cubic-bezier(.4,0,1,1) forwards",
          animationDelay: "calc(var(--nx-sp) * 1560ms)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-placeholder.svg"
          alt="[Company Name]"
          style={{
            display: "block",
            height: "clamp(38px, 5vw, 54px)",
            width: "auto",
            filter: "brightness(0) invert(1)",
            animation: "nx-sp-logo 900ms cubic-bezier(.16,1,.3,1) both",
            animationDelay: "calc(var(--nx-sp) * 60ms)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "9px",
            width: "clamp(180px, 26vw, 260px)",
          }}
        >
          {[
            { opacity: ".9", delay: 420 },
            { opacity: ".62", delay: 620 },
            { opacity: ".34", delay: 820 },
          ].map((rule) => (
            <span
              key={rule.delay}
              style={{
                height: "1px",
                background: `linear-gradient(to right, rgba(250,200,31,${rule.opacity}), rgba(242,103,34,${rule.opacity}))`,
                transformOrigin: "left center",
                animation: "nx-sp-draw 620ms cubic-bezier(.22,1,.36,1) both",
                animationDelay: `calc(var(--nx-sp) * ${rule.delay}ms)`,
              }}
            />
          ))}
        </div>
        <p
          style={{
            margin: 0,
            fontSize: "10px",
            letterSpacing: ".34em",
            textTransform: "uppercase",
            color: "#fff",
            fontWeight: 600,
            opacity: 0,
            animation: "nx-sp-cap 700ms cubic-bezier(.16,1,.3,1) both",
            animationDelay: "calc(var(--nx-sp) * 980ms)",
          }}
        >
          Adelaide &nbsp;·&nbsp; Custom Homes
        </p>
      </div>
    </div>
  );
}
