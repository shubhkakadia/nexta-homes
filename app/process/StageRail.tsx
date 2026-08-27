"use client";

import { useEffect, useState } from "react";

import { ARCHIVO } from "../components/tokens";
import { STAGES } from "../data/process";

/**
 * The sticky index beside the stages, with the canvas's scroll spy: the active
 * entry is whichever stage heading has last crossed a line a third of the way
 * down the viewport.
 */
export function StageRail() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const stages = STAGES.map((s) => document.getElementById(s.id));

    let raf = 0;
    let dirty = true;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!dirty) return;
      dirty = false;
      const line = window.innerHeight * 0.34;
      let next = 0;
      stages.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) next = i;
      });
      setActive((current) => (current === next ? current : next));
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
    <div style={{ position: "sticky", top: "110px" }}>
      <p
        style={{
          margin: "0 0 30px",
          fontSize: "11px",
          letterSpacing: ".3em",
          textTransform: "uppercase",
          color: "#f79420",
          fontWeight: 600,
        }}
      >
        Stage by stage
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        {STAGES.map((stage, i) => {
          const on = i === active;
          return (
            <a
              key={stage.id}
              href={`#${stage.id}`}
              style={{
                display: "grid",
                gridTemplateColumns: "40px 1fr",
                gap: "16px",
                alignItems: "baseline",
                padding: "13px 0",
                borderTop: `1px solid ${
                  on ? "rgba(242,103,34,.85)" : "rgba(255,255,255,.14)"
                }`,
                borderBottom:
                  i === STAGES.length - 1
                    ? "1px solid rgba(255,255,255,.14)"
                    : undefined,
                color: on ? "#fff" : "rgba(255,255,255,.42)",
                transition: "color 420ms, border-top-color 420ms",
              }}
            >
              <span
                style={{
                  fontFamily: ARCHIVO,
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: ".1em",
                  color: on ? "#f26722" : "inherit",
                }}
              >
                {stage.n}
              </span>
              <span
                style={{
                  fontFamily: ARCHIVO,
                  fontSize: "clamp(17px, 1.5vw, 20px)",
                  fontWeight: 500,
                  letterSpacing: "-.018em",
                }}
              >
                {stage.title}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
