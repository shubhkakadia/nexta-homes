"use client";

import Link from "next/link";
import { useState } from "react";

import { ImageSlot } from "../components/ImageSlot";
import { ARCHIVO } from "../components/tokens";
import { CATEGORIES, POSTS } from "../data/journal";

/**
 * The category filter and card grid from the Journal canvas.
 *
 * The first card runs full width at a 21/9 crop, but only in the unfiltered
 * view — the canvas drops the feature treatment as soon as a category is
 * chosen, so a filtered list reads as a plain grid.
 */
export function JournalIndex() {
  const [filter, setFilter] = useState("All");

  const visible = POSTS.filter(
    (p) => filter === "All" || p.category === filter,
  );

  return (
    <>
      <section
        style={{
          padding: "0 clamp(24px, 6vw, 90px) clamp(34px, 4vw, 48px)",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            paddingBottom: "clamp(28px, 3vw, 42px)",
            borderBottom: "1px solid rgba(23,22,26,.12)",
          }}
        >
          {CATEGORIES.map((category) => {
            const on = filter === category;
            return (
              <button
                key={category}
                type="button"
                className="nx-chip"
                aria-pressed={on}
                onClick={() => setFilter(category)}
                style={{
                  padding: "11px 20px",
                  background: on ? "#17161a" : "transparent",
                  border: `1px solid ${on ? "#17161a" : "rgba(23,22,26,.18)"}`,
                  borderRadius: "2px",
                  fontSize: "12px",
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  color: on ? "#fff" : "#55545a",
                  cursor: "pointer",
                  transition: "background 280ms, border-color 280ms, color 280ms",
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section
        style={{ padding: "0 clamp(24px, 6vw, 90px) clamp(80px, 10vw, 150px)" }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap: "clamp(30px, 3.4vw, 56px)",
          }}
        >
          {visible.map((post, i) => {
            const big = i === 0 && filter === "All";
            return (
              <article
                key={post.slug}
                data-card="1"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gridColumn: big ? "1 / -1" : "auto",
                }}
              >
                <Link
                  href={`/journal/${post.slug}`}
                  style={{ display: "block", color: "#17161a" }}
                >
                  <div
                    data-cardimg="1"
                    style={{
                      position: "relative",
                      overflow: "hidden",
                      aspectRatio: big ? "21 / 9" : "3 / 2",
                      background: "#e6e3df",
                      transition: "transform 900ms cubic-bezier(.16,1,.3,1)",
                    }}
                  >
                    <ImageSlot
                      id={`jr-card-${post.slug}`}
                      placeholder={post.slotHint}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: "14px",
                      margin: "22px 0 14px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        letterSpacing: ".18em",
                        textTransform: "uppercase",
                        color: "#f26722",
                        fontWeight: 600,
                      }}
                    >
                      {post.category}
                    </span>
                    <span style={META}>{post.date}</span>
                    <span style={META}>{post.readTime}</span>
                  </div>
                  <h2
                    style={{
                      margin: "0 0 12px",
                      maxWidth: "24ch",
                      fontFamily: ARCHIVO,
                      fontWeight: 500,
                      fontSize: big
                        ? "clamp(26px, 3.2vw, 42px)"
                        : "clamp(21px, 1.9vw, 26px)",
                      lineHeight: 1.12,
                      letterSpacing: "-.026em",
                      textWrap: "pretty",
                    }}
                  >
                    {post.title}
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      maxWidth: "52ch",
                      fontSize: "15px",
                      lineHeight: 1.7,
                      color: "#55545a",
                      textWrap: "pretty",
                    }}
                  >
                    {post.excerpt}
                  </p>
                  <span
                    data-arrow="1"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      marginTop: "20px",
                      fontSize: "12px",
                      letterSpacing: ".16em",
                      textTransform: "uppercase",
                      fontWeight: 600,
                      color: "#17161a",
                      transition: "transform 500ms cubic-bezier(.16,1,.3,1)",
                    }}
                  >
                    Read <span style={{ color: "#f26722" }}>→</span>
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

const META: React.CSSProperties = {
  fontSize: "11px",
  letterSpacing: ".14em",
  textTransform: "uppercase",
  color: "#8a8890",
  fontWeight: 500,
};
