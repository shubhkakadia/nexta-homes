import type { Metadata } from "next";

import { Parallax } from "../components/Parallax";
import { CtaSplit } from "../components/CtaSplit";
import { ImageSlot } from "../components/ImageSlot";
import { ARCHIVO } from "../components/tokens";

export const metadata: Metadata = {
  title: "About — [Company Name]",
  description:
    "[Company Name] takes on a limited number of builds each year across Adelaide, so the person who quotes your home is the person on site.",
};

const PRINCIPLES = [
  {
    n: "01",
    title: "Documentation before dirt",
    copy: "Full working drawings, engineering and a fixed selection schedule are complete before we break ground. Variations cost you money and cost us time.",
  },
  {
    n: "02",
    title: "One point of contact",
    copy: "You deal with the builder, not a sales office. Weekly updates with photos, and a call back the same day.",
  },
  {
    n: "03",
    title: "Finished means finished",
    copy: "We hand over with the defect list closed, not open. Every home carries statutory warranty and a twelve-month maintenance period.",
  },
];

const TEAM = [
  { slot: "ab-team-1", placeholder: "Team member 1", role: "Director / Builder" },
  { slot: "ab-team-2", placeholder: "Team member 2", role: "Site Manager" },
  { slot: "ab-team-3", placeholder: "Team member 3", role: "Client Liaison" },
];

const CREDENTIALS = [
  { label: "Builder licence", value: "[BLD number]" },
  { label: "Memberships", value: "[HIA / MBA]" },
  { label: "Warranty", value: "Statutory + 12 months" },
  { label: "Service area", value: "Greater Adelaide" },
];

const bodyCopy: React.CSSProperties = {
  margin: 0,
  fontSize: "clamp(16px, 1.25vw, 18px)",
  lineHeight: 1.7,
  color: "#55545a",
  textWrap: "pretty",
};

export default function AboutPage() {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <section
        style={{
          padding:
            "clamp(56px, 9vw, 130px) clamp(24px, 6vw, 90px) clamp(40px, 5vw, 70px)",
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
            About [Company Name]
          </p>
          <h1
            style={{
              margin: 0,
              maxWidth: "22ch",
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(38px, 6vw, 88px)",
              lineHeight: 0.98,
              letterSpacing: "-.035em",
              textWrap: "balance",
            }}
          >
            A small builder, by choice.
          </h1>
        </div>
      </section>

      <section
        id="story"
        style={{
          padding: "0 clamp(24px, 6vw, 90px) clamp(80px, 10vw, 150px)",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "clamp(34px, 5vw, 80px)",
            alignItems: "start",
          }}
        >
          <div data-reveal="1" data-card="1" style={{ opacity: 0 }}>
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
              <ImageSlot
                id="ab-portrait"
                placeholder="Portrait — director on site"
              />
            </div>
            <p
              style={{
                margin: "16px 0 0",
                fontSize: "12px",
                letterSpacing: ".12em",
                textTransform: "uppercase",
                color: "#6f6e75",
                fontWeight: 500,
              }}
            >
              [Name], Director &nbsp;·&nbsp; Licence [number]
            </p>
          </div>

          <div
            data-reveal="1"
            style={{
              opacity: 0,
              display: "flex",
              flexDirection: "column",
              gap: "26px",
              paddingTop: "clamp(0px, 2vw, 30px)",
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: ARCHIVO,
                fontWeight: 300,
                fontSize: "clamp(21px, 2.1vw, 29px)",
                lineHeight: 1.38,
                letterSpacing: "-.018em",
                color: "#17161a",
                textWrap: "pretty",
              }}
            >
              [Company Name] was started to build residential homes the way they
              should be built — properly documented, properly supervised, and
              handed over finished.
            </p>
            <p style={bodyCopy}>
              We take on a limited number of builds each year across Adelaide.
              That&apos;s a deliberate constraint. It means the person who
              quotes your home is the person on site, and decisions get made in
              hours rather than weeks.
            </p>
            <p style={bodyCopy}>
              Most of our work is custom homes, knock-down rebuilds and
              substantial renovations on established suburban blocks — sites
              with neighbours, trees, slopes and heritage overlays. Those
              constraints usually make the best homes, provided they&apos;re
              resolved on paper before construction starts.
            </p>
            <p style={bodyCopy}>
              The same carpenters, concreters, electricians and cabinetmakers
              work on every [Company Name] build. They know our standard, we know their
              work, and the quality shows in the parts of a home you don&apos;t
              see.
            </p>
          </div>
        </div>
      </section>

      <section
        style={{
          background: "#17161a",
          color: "#fff",
          padding: "clamp(80px, 10vw, 150px) clamp(24px, 6vw, 90px)",
        }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <h2
            data-reveal="1"
            style={{
              opacity: 0,
              margin: "0 0 clamp(44px, 5vw, 76px)",
              maxWidth: "24ch",
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(28px, 3.6vw, 52px)",
              lineHeight: 1.06,
              letterSpacing: "-.032em",
              color: "#fff",
            }}
          >
            Three things we don&apos;t compromise on.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "clamp(30px, 4vw, 70px)",
            }}
          >
            {PRINCIPLES.map((item) => (
              <div
                key={item.n}
                data-reveal="1"
                style={{
                  opacity: 0,
                  paddingTop: "28px",
                  borderTop: "1px solid rgba(255,255,255,.18)",
                }}
              >
                <span
                  style={{
                    fontFamily: ARCHIVO,
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: ".1em",
                    color: "#f79420",
                  }}
                >
                  {item.n}
                </span>
                <h3
                  style={{
                    margin: "16px 0 12px",
                    fontFamily: ARCHIVO,
                    fontWeight: 500,
                    fontSize: "clamp(20px, 2vw, 26px)",
                    letterSpacing: "-.02em",
                    color: "#fff",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "16px",
                    lineHeight: 1.65,
                    color: "rgba(255,255,255,.6)",
                  }}
                >
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          position: "relative",
          height: "clamp(340px, 70vh, 720px)",
          overflow: "hidden",
          background: "#0d0d0f",
        }}
      >
        <Parallax>
          <ImageSlot id="ab-wide" placeholder="Wide site or workshop photograph" />
        </Parallax>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(13,13,15,.72), rgba(13,13,15,.08) 60%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "auto 0 0 0",
            padding: "clamp(30px, 5vw, 70px) clamp(24px, 6vw, 90px)",
            pointerEvents: "none",
          }}
        >
          <blockquote
            data-reveal="1"
            style={{ opacity: 0, margin: "0 auto", maxWidth: "1320px" }}
          >
            <p
              style={{
                margin: 0,
                maxWidth: "26ch",
                fontFamily: ARCHIVO,
                fontWeight: 300,
                fontSize: "clamp(22px, 3vw, 42px)",
                lineHeight: 1.2,
                letterSpacing: "-.025em",
                color: "#fff",
                textWrap: "pretty",
              }}
            >
              &quot;[Short quote from the director about how you build.]&quot;
            </p>
            <footer
              style={{
                marginTop: "20px",
                fontSize: "12px",
                letterSpacing: ".14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.66)",
                fontWeight: 500,
              }}
            >
              [Name] &nbsp;·&nbsp; Director
            </footer>
          </blockquote>
        </div>
      </section>

      <section
        id="team"
        style={{ padding: "clamp(80px, 10vw, 150px) clamp(24px, 6vw, 90px)" }}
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
              paddingBottom: "34px",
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
                The Team
              </p>
              <h2
                style={{
                  margin: 0,
                  fontFamily: ARCHIVO,
                  fontWeight: 500,
                  fontSize: "clamp(28px, 3.4vw, 48px)",
                  lineHeight: 1.06,
                  letterSpacing: "-.032em",
                }}
              >
                Who you&apos;ll be working with.
              </h2>
            </div>
            <p
              style={{
                margin: 0,
                maxWidth: "320px",
                fontSize: "15px",
                lineHeight: 1.65,
                color: "#6f6e75",
              }}
            >
              A permanent team, supported by the same trades on every site.
            </p>
          </div>

          {/* The canvas drops to two columns under 900px and one under 620. */}
          <div
            className="nx-team"
            style={{
              display: "grid",
              gap: "clamp(22px, 2.6vw, 40px)",
              marginTop: "clamp(34px, 4vw, 56px)",
            }}
          >
            {TEAM.map((person) => (
              <div key={person.slot} data-reveal="1" data-card="1">
                <div
                  data-cardimg="1"
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    aspectRatio: "1 / 1",
                    background: "#e6e3df",
                    transition: "transform 900ms cubic-bezier(.16,1,.3,1)",
                  }}
                >
                  <ImageSlot id={person.slot} placeholder={person.placeholder} />
                </div>
                <h3
                  style={{
                    margin: "20px 0 6px",
                    fontFamily: ARCHIVO,
                    fontWeight: 500,
                    fontSize: "20px",
                    letterSpacing: "-.02em",
                  }}
                >
                  [Name]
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
                  {person.role}
                </p>
              </div>
            ))}
          </div>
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
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "1px",
            background: "rgba(23,22,26,.12)",
          }}
        >
          {CREDENTIALS.map((item) => (
            <div
              key={item.label}
              data-reveal="1"
              style={{
                opacity: 0,
                background: "#f6f4f1",
                padding: "clamp(26px, 3vw, 40px) clamp(22px, 2.4vw, 34px)",
              }}
            >
              <p
                style={{
                  margin: "0 0 10px",
                  fontSize: "11px",
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  color: "#6f6e75",
                  fontWeight: 600,
                }}
              >
                {item.label}
              </p>
              <p
                style={{
                  margin: 0,
                  fontFamily: ARCHIVO,
                  fontSize: "22px",
                  fontWeight: 400,
                  letterSpacing: "-.02em",
                }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CtaSplit
        title="Come and see a build in progress."
        primary={{ href: "/contact#enquiry", label: "Start Your Project" }}
        secondary={{ href: "/homes", label: "See our homes" }}
      />
    </div>
  );
}
