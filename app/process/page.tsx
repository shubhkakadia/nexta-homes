import type { Metadata } from "next";

import { StageRail } from "./StageRail";
import { CtaSplit } from "../components/CtaSplit";
import { ImageSlot } from "../components/ImageSlot";
import { ARCHIVO } from "../components/tokens";
import { STAGES } from "../data/process";

export const metadata: Metadata = {
  title: "Process — [Company Name]",
  description:
    "Five stages, from the first site walk to the day you get the keys. Nothing moves forward until the stage before it is genuinely finished.",
};

const COMMS = [
  {
    title: "A weekly written update",
    copy: "Every Friday: what was done, what's next week, and photographs. Whether or not you asked.",
  },
  {
    title: "One number to call",
    copy: "The builder running your site, not a call centre. Same-day response on weekdays.",
  },
  {
    title: "Variations in writing",
    copy: "Nothing changes on your build without a signed variation showing the cost and the time impact.",
  },
];

const eyebrow: React.CSSProperties = {
  margin: "0 0 16px",
  fontSize: "11px",
  letterSpacing: ".18em",
  textTransform: "uppercase",
  color: "rgba(255,255,255,.44)",
  fontWeight: 600,
};

const bullet: React.CSSProperties = {
  position: "relative",
  paddingLeft: "18px",
  fontSize: "15px",
  lineHeight: 1.6,
  color: "rgba(255,255,255,.72)",
};

export default function ProcessPage() {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <section
        style={{
          padding:
            "clamp(56px, 9vw, 130px) clamp(24px, 6vw, 90px) clamp(40px, 5vw, 64px)",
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
            Our Process
          </p>
          <h1
            style={{
              margin: 0,
              maxWidth: "19ch",
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(38px, 6vw, 88px)",
              lineHeight: 0.98,
              letterSpacing: "-.035em",
              textWrap: "balance",
            }}
          >
            From the first site walk to the day you get the keys.
          </h1>
          <p
            style={{
              margin: "clamp(26px, 3vw, 40px) 0 0",
              maxWidth: "58ch",
              fontSize: "clamp(16px, 1.3vw, 19px)",
              lineHeight: 1.7,
              color: "#55545a",
              textWrap: "pretty",
            }}
          >
            Five stages. At the end of each one you have something in your hands
            — a scope, a drawing set, an approval, a completed home. Nothing
            moves forward until the stage before it is genuinely finished.
          </p>
        </div>
      </section>

      <section
        style={{ padding: "0 clamp(24px, 6vw, 90px) clamp(70px, 9vw, 130px)" }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 190px), 1fr))",
            gap: "1px",
            background: "rgba(23,22,26,.12)",
          }}
        >
          {STAGES.map((stage) => (
            <a
              key={stage.id}
              href={`#${stage.id}`}
              data-reveal="1"
              className="nx-tile"
              style={{
                opacity: 0,
                background: "#f6f4f1",
                padding: "clamp(24px, 2.8vw, 36px) clamp(20px, 2.2vw, 30px)",
                color: "#17161a",
                transition: "background 300ms",
              }}
            >
              <span
                style={{
                  fontFamily: ARCHIVO,
                  fontSize: "13px",
                  fontWeight: 500,
                  letterSpacing: ".1em",
                  color: "#f26722",
                }}
              >
                {stage.n}
              </span>
              <h3
                style={{
                  margin: "16px 0 8px",
                  fontFamily: ARCHIVO,
                  fontWeight: 500,
                  fontSize: "20px",
                  letterSpacing: "-.02em",
                }}
              >
                {stage.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "12px",
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  color: "#6f6e75",
                  fontWeight: 500,
                }}
              >
                {stage.duration}
              </p>
            </a>
          ))}
        </div>
      </section>

      <section
        id="stages"
        style={{
          background: "#17161a",
          color: "#fff",
          padding: "clamp(70px, 9vw, 130px) clamp(24px, 6vw, 90px)",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "clamp(40px, 6vw, 96px)",
            alignItems: "start",
          }}
        >
          <StageRail />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(64px, 8vw, 120px)",
            }}
          >
            {STAGES.map((stage) => (
              <div
                key={stage.id}
                id={stage.id}
                style={{ scrollMarginTop: "100px" }}
              >
                <div data-reveal="1" style={{ opacity: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "18px",
                      paddingBottom: "22px",
                      borderBottom: "1px solid rgba(255,255,255,.18)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: ARCHIVO,
                        fontSize: "14px",
                        fontWeight: 500,
                        letterSpacing: ".1em",
                        color: "#f26722",
                      }}
                    >
                      {stage.n}
                    </span>
                    <h2
                      style={{
                        margin: 0,
                        fontFamily: ARCHIVO,
                        fontWeight: 500,
                        fontSize: "clamp(26px, 3.2vw, 44px)",
                        lineHeight: 1.05,
                        letterSpacing: "-.03em",
                        color: "#fff",
                      }}
                    >
                      {stage.title}
                    </h2>
                    <span
                      style={{
                        marginLeft: "auto",
                        fontSize: "12px",
                        letterSpacing: ".14em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,.5)",
                        fontWeight: 500,
                      }}
                    >
                      {stage.duration}
                    </span>
                  </div>
                  <p
                    style={{
                      margin: "26px 0 0",
                      maxWidth: "52ch",
                      fontFamily: ARCHIVO,
                      fontWeight: 300,
                      fontSize: "clamp(19px, 1.8vw, 25px)",
                      lineHeight: 1.42,
                      letterSpacing: "-.018em",
                      color: "#fff",
                      textWrap: "pretty",
                    }}
                  >
                    {stage.lede}
                  </p>
                  <p
                    style={{
                      margin: "20px 0 0",
                      maxWidth: "56ch",
                      fontSize: "16px",
                      lineHeight: 1.7,
                      color: "rgba(255,255,255,.6)",
                      textWrap: "pretty",
                    }}
                  >
                    {stage.body}
                  </p>
                </div>

                {stage.image ? (
                  <div
                    data-reveal="1"
                    data-card="1"
                    style={{ opacity: 0, marginTop: "clamp(32px, 4vw, 52px)" }}
                  >
                    <div
                      data-cardimg="1"
                      style={{
                        position: "relative",
                        overflow: "hidden",
                        aspectRatio: "16 / 9",
                        background: "#232228",
                        transition: "transform 900ms cubic-bezier(.16,1,.3,1)",
                      }}
                    >
                      <ImageSlot
                        id={stage.image.id}
                        placeholder={stage.image.placeholder}
                      />
                    </div>
                  </div>
                ) : null}

                <div
                  data-reveal="1"
                  style={{
                    opacity: 0,
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                    gap: "clamp(24px, 3vw, 48px)",
                    marginTop: "clamp(32px, 4vw, 52px)",
                  }}
                >
                  {[
                    { label: "What happens", items: stage.happens },
                    { label: "What you receive", items: stage.receive },
                  ].map((column) => (
                    <div key={column.label}>
                      <p style={eyebrow}>{column.label}</p>
                      <ul
                        style={{
                          margin: 0,
                          padding: 0,
                          listStyle: "none",
                          display: "grid",
                          gap: "11px",
                        }}
                      >
                        {column.items.map((item) => (
                          <li key={item} style={bullet}>
                            <span
                              style={{
                                position: "absolute",
                                left: 0,
                                color: "#f26722",
                              }}
                            >
                              ·
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{ padding: "clamp(80px, 10vw, 150px) clamp(24px, 6vw, 90px)" }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <div data-reveal="1" style={{ opacity: 0, maxWidth: "620px" }}>
            <p
              style={{
                margin: "0 0 22px",
                fontSize: "11px",
                letterSpacing: ".3em",
                textTransform: "uppercase",
                color: "#f26722",
                fontWeight: 600,
              }}
            >
              While you&apos;re building
            </p>
            <h2
              style={{
                margin: 0,
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(28px, 3.6vw, 52px)",
                lineHeight: 1.06,
                letterSpacing: "-.032em",
                textWrap: "balance",
              }}
            >
              How you&apos;ll know what&apos;s going on.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "1px",
              marginTop: "clamp(44px, 5vw, 76px)",
              background: "rgba(23,22,26,.12)",
            }}
          >
            {COMMS.map((item) => (
              <div
                key={item.title}
                data-reveal="1"
                style={{
                  opacity: 0,
                  background: "#f6f4f1",
                  padding: "clamp(28px, 3vw, 44px) clamp(24px, 2.6vw, 38px)",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 12px",
                    fontFamily: ARCHIVO,
                    fontWeight: 500,
                    fontSize: "21px",
                    letterSpacing: "-.018em",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "15px",
                    lineHeight: 1.7,
                    color: "#55545a",
                    textWrap: "pretty",
                  }}
                >
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSplit
        title="Stage one costs you nothing but an afternoon."
        primary={{ href: "/contact#enquiry", label: "Book a site walk" }}
        secondary={{ href: "/homes", label: "See our homes" }}
      />
    </div>
  );
}
