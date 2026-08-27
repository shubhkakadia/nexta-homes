import type { Metadata } from "next";

import { HomesGrid } from "./HomesGrid";
import { CtaSplit } from "../components/CtaSplit";
import { ImageSlot } from "../components/ImageSlot";
import { ARCHIVO } from "../components/tokens";

export const metadata: Metadata = {
  title: "Our Homes — Nexta Homes",
  description:
    "Custom homes, knock-down rebuilds and renovations built across Adelaide — the eastern suburbs, the inner north, the Hills and the coast.",
};

export default function HomesPage() {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <section
        style={{
          padding:
            "clamp(56px, 9vw, 130px) clamp(24px, 6vw, 90px) clamp(34px, 4vw, 60px)",
        }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <p
            style={{
              margin: "0 0 26px",
              fontSize: "11px",
              letterSpacing: ".3em",
              textTransform: "uppercase",
              color: "#f26722",
              fontWeight: 600,
            }}
          >
            Our Homes
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
              gap: "clamp(28px, 5vw, 80px)",
              alignItems: "end",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(38px, 6vw, 88px)",
                lineHeight: 0.98,
                letterSpacing: "-.035em",
                textWrap: "balance",
              }}
            >
              Homes built across Adelaide.
            </h1>
            <p
              style={{
                margin: 0,
                maxWidth: "46ch",
                fontSize: "clamp(16px, 1.25vw, 18px)",
                lineHeight: 1.7,
                color: "#55545a",
                textWrap: "pretty",
              }}
            >
              Every home here was designed and built for a specific site and a
              specific family. Browse by type, or ask us about the one closest to
              what you have in mind.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "0 clamp(24px, 6vw, 90px)" }}>
        <div
          style={{
            position: "relative",
            maxWidth: "1320px",
            margin: "0 auto",
            height: "clamp(320px, 62vh, 640px)",
            overflow: "hidden",
            background: "#e6e3df",
          }}
        >
          <ImageSlot
            id="oh-hero"
            placeholder="Wide hero photograph — recent completed home"
          />
        </div>
      </section>

      <section
        id="homes"
        style={{
          padding:
            "clamp(44px, 5vw, 76px) clamp(24px, 6vw, 90px) clamp(90px, 12vw, 170px)",
        }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <HomesGrid />
        </div>
      </section>

      <CtaSplit
        title="Seen one you like? Let's talk about yours."
        primary={{ href: "/contact#enquiry", label: "Start Your Project" }}
        secondary={{
          href: "mailto:hello@nextahomes.com.au",
          label: "Contact Nexta Homes",
        }}
      />
    </div>
  );
}
