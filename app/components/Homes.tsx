import Link from "next/link";

import { ImageSlot } from "./ImageSlot";
import { ARCHIVO } from "./tokens";

const projects = [
  { slot: "nx-home-1", placeholder: "Project 1 — exterior", meta: "Unley, SA  ·  Two-storey custom" },
  { slot: "nx-home-2", placeholder: "Project 2 — exterior", meta: "Stirling, SA  ·  Hills residence" },
  { slot: "nx-home-3", placeholder: "Project 3 — exterior", meta: "Glenelg, SA  ·  Coastal build" },
  { slot: "nx-home-4", placeholder: "Project 4 — exterior", meta: "Norwood, SA  ·  Knock-down rebuild" },
];

export function Homes() {
  return (
    <section
      id="homes"
      style={{
        position: "relative",
        background: "#f6f4f1",
        padding: "0 clamp(24px, 6vw, 90px) clamp(90px, 12vw, 170px)",
      }}
    >
      <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
        <div
          data-reveal="1"
          style={{
            opacity: 0,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px",
            paddingBottom: "44px",
            borderBottom: "1px solid rgba(23,22,26,.12)",
          }}
        >
          <div>
            <p
              style={{
                margin: "0 0 20px",
                fontSize: "11px",
                letterSpacing: ".3em",
                textTransform: "uppercase",
                color: "#f26722",
                fontWeight: 600,
              }}
            >
              Our Homes
            </p>
            <h2
              style={{
                margin: 0,
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(30px, 3.6vw, 50px)",
                lineHeight: "1.06",
                letterSpacing: "-.032em",
              }}
            >
              Recently completed
            </h2>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              maxWidth: "340px",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "15px",
                lineHeight: 1.65,
                color: "#6f6e75",
              }}
            >
              A selection of homes built across the eastern suburbs, the Hills
              and the coast.
            </p>
            <Link
              className="nx-viewall"
              href="/homes"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "12px",
                letterSpacing: ".16em",
                textTransform: "uppercase",
                fontWeight: 600,
                color: "#17161a",
              }}
            >
              View all homes <span style={{ color: "#f26722" }}>→</span>
            </Link>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
            gap: "clamp(20px, 2.4vw, 34px)",
            marginTop: "clamp(34px, 4vw, 56px)",
          }}
        >
          {projects.map((project) => (
            <a
              key={project.slot}
              data-reveal="1"
              data-card="1"
              href="#homes"
              style={{ opacity: 0, display: "block", color: "inherit" }}
            >
              <div
                data-cardimg="1"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  aspectRatio: "4 / 5",
                  background: "#e6e3df",
                  transition: "transform 900ms cubic-bezier(.16,1,.3,1)",
                }}
              >
                <ImageSlot id={project.slot} placeholder={project.placeholder} />
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: "18px",
                  paddingTop: "22px",
                }}
              >
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: ARCHIVO,
                      fontWeight: 500,
                      fontSize: "22px",
                      letterSpacing: "-.02em",
                    }}
                  >
                    [Project name]
                  </h3>
                  <p
                    style={{
                      margin: "8px 0 0",
                      fontSize: "13px",
                      letterSpacing: ".1em",
                      textTransform: "uppercase",
                      color: "#6f6e75",
                      fontWeight: 500,
                    }}
                  >
                    {project.meta}
                  </p>
                </div>
                <span
                  data-arrow="1"
                  style={{
                    fontFamily: ARCHIVO,
                    fontSize: "20px",
                    color: "#f26722",
                    transition: "transform 500ms cubic-bezier(.16,1,.3,1)",
                    display: "inline-block",
                  }}
                >
                  →
                </span>
              </div>
              <p
                style={{
                  margin: "14px 0 0",
                  fontSize: "15px",
                  lineHeight: 1.6,
                  color: "#6f6e75",
                  maxWidth: "44ch",
                }}
              >
                [Short project description — replace with real copy.]
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
