"use client";

import { useEffect, useRef, useState } from "react";

import { ImageSlot } from "../components/ImageSlot";
import { ARCHIVO } from "../components/tokens";
import { HOMES, HOME_FILTERS, countLabel, type HomeType } from "../data/homes";

type Filter = HomeType | "all";

/**
 * The filter bar and card grid from the Our Homes canvas.
 *
 * Two details are carried over deliberately. The column count is set from the
 * viewport rather than by auto-fit, because the two feature cards span two of
 * whatever that count is and fall back to a portrait crop at one column. And
 * filtered-out cards are hidden rather than unmounted, so useReveal — which
 * observes the grid once, on navigation — never loses track of a node.
 */
export function HomesGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [columns, setColumns] = useState(3);

  useEffect(() => {
    const apply = () => {
      const w = window.innerWidth;
      setColumns(w < 700 ? 1 : w < 1080 ? 2 : 3);
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  const shown = HOMES.filter((h) => filter === "all" || h.type === filter);

  return (
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
          paddingBottom: "26px",
          borderBottom: "1px solid rgba(23,22,26,.12)",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {HOME_FILTERS.map((f) => {
            const on = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                className="nx-chip"
                aria-pressed={on}
                onClick={() => setFilter(f.key)}
                style={{
                  padding: "11px 20px",
                  background: on ? "#17161a" : "transparent",
                  border: `1px solid ${on ? "#17161a" : "rgba(23,22,26,.2)"}`,
                  borderRadius: "2px",
                  color: on ? "#fff" : "#55545a",
                  fontSize: "11px",
                  letterSpacing: ".16em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "background 280ms, color 280ms, border-color 280ms",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <p
          style={{
            margin: 0,
            fontSize: "12px",
            letterSpacing: ".14em",
            textTransform: "uppercase",
            color: "#6f6e75",
            fontWeight: 500,
          }}
        >
          {countLabel(shown.length)}
        </p>
      </div>

      <div
        ref={gridRef}
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap: "clamp(20px, 2.4vw, 40px) clamp(20px, 2.4vw, 34px)",
          marginTop: "clamp(34px, 4vw, 60px)",
        }}
      >
        {HOMES.map((home, i) => {
          const visible = filter === "all" || home.type === filter;
          const wide = home.feature && columns > 1;
          return (
            <a
              key={home.slot}
              data-card="1"
              data-reveal="1"
              href="#homes"
              style={{
                opacity: 0,
                display: visible ? "block" : "none",
                color: "inherit",
                gridColumn: wide ? "span 2" : "span 1",
              }}
            >
              <div
                data-cardimg="1"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  aspectRatio: wide ? "16 / 10" : "4 / 5",
                  background: "#e6e3df",
                  transition: "transform 900ms cubic-bezier(.16,1,.3,1)",
                }}
              >
                <ImageSlot
                  id={home.slot}
                  placeholder={`Home ${String(i + 1).padStart(2, "0")}${
                    home.feature ? " — wide" : ""
                  }`}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: "16px",
                  paddingTop: "20px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: ARCHIVO,
                    fontWeight: 500,
                    fontSize: home.feature ? "clamp(22px, 2.2vw, 28px)" : "21px",
                    letterSpacing: home.feature ? "-.022em" : "-.02em",
                  }}
                >
                  {home.name}
                </h3>
                <span
                  data-arrow="1"
                  style={{
                    fontFamily: ARCHIVO,
                    fontSize: "19px",
                    color: "#f26722",
                    display: "inline-block",
                    transition: "transform 500ms cubic-bezier(.16,1,.3,1)",
                  }}
                >
                  →
                </span>
              </div>
              <p
                style={{
                  margin: "8px 0 0",
                  fontSize: "12px",
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  color: "#6f6e75",
                  fontWeight: 500,
                }}
              >
                {home.suburb} &nbsp;·&nbsp; {home.descriptor} &nbsp;·&nbsp;{" "}
                {home.year}
              </p>
            </a>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <p
          style={{
            margin: "clamp(50px, 6vw, 90px) 0 0",
            textAlign: "center",
            fontSize: "15px",
            color: "#6f6e75",
          }}
        >
          No homes in this category yet.
        </p>
      ) : null}
    </>
  );
}
