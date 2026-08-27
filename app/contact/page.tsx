import type { Metadata } from "next";

import { EnquiryForm } from "./EnquiryForm";
import { ImageSlot } from "../components/ImageSlot";
import { ARCHIVO } from "../components/tokens";

export const metadata: Metadata = {
  title: "Contact — Nexta Homes",
  description:
    "Send through the block, the brief and roughly where your budget sits. We'll come back within two business days with an honest read.",
};

const DETAIL_VALUE: React.CSSProperties = {
  margin: 0,
  fontFamily: ARCHIVO,
  fontSize: "clamp(19px, 1.7vw, 23px)",
  fontWeight: 400,
  letterSpacing: "-.02em",
};

const DETAIL_LABEL: React.CSSProperties = {
  margin: "0 0 12px",
  fontSize: "11px",
  letterSpacing: ".18em",
  textTransform: "uppercase",
  color: "#6f6e75",
  fontWeight: 600,
};

const TILE: React.CSSProperties = {
  opacity: 0,
  background: "#f6f4f1",
  padding: "clamp(26px, 3vw, 40px) clamp(22px, 2.4vw, 34px)",
};

const STEPS = [
  { n: "01", copy: "We read it and call you back — the builder, not a salesperson." },
  { n: "02", copy: "We walk the site with you and talk through what it will take." },
  { n: "03", copy: "You get a written scope and a realistic range before any fee." },
];

const AREAS = [
  "Eastern suburbs",
  "Inner north",
  "Western suburbs",
  "Adelaide Hills",
  "Southern coast",
];

const FAQS = [
  {
    q: "Do I need plans first?",
    a: "No. We're often involved before a designer is, which is usually the cheapest time to be talking about cost.",
  },
  {
    q: "How many builds do you take on?",
    a: "A limited number each year. If our schedule is full we'll say so up front rather than hold your project.",
  },
  {
    q: "Is the first meeting free?",
    a: "Yes — the site walk and the written scope that follows cost you nothing.",
  },
];

export default function ContactPage() {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <section
        style={{
          padding:
            "clamp(56px, 9vw, 130px) clamp(24px, 6vw, 90px) clamp(30px, 4vw, 56px)",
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
            Contact
          </p>
          <h1
            style={{
              margin: 0,
              maxWidth: "20ch",
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(38px, 6vw, 88px)",
              lineHeight: 0.98,
              letterSpacing: "-.035em",
              textWrap: "balance",
            }}
          >
            Tell us about the home you want built.
          </h1>
          <p
            style={{
              margin: "clamp(26px, 3vw, 40px) 0 0",
              maxWidth: "56ch",
              fontSize: "clamp(16px, 1.3vw, 19px)",
              lineHeight: 1.7,
              color: "#55545a",
              textWrap: "pretty",
            }}
          >
            Send through the block, the brief and roughly where your budget sits.
            We&apos;ll come back to you within two business days with an honest
            read on whether we&apos;re the right builder for it.
          </p>
        </div>
      </section>

      <section
        style={{ padding: "0 clamp(24px, 6vw, 90px) clamp(60px, 7vw, 100px)" }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
            gap: "1px",
            background: "rgba(23,22,26,.12)",
          }}
        >
          <a
            href="tel:+61800000000"
            data-reveal="1"
            className="nx-tile"
            style={{ ...TILE, color: "#17161a", transition: "background 300ms" }}
          >
            <p style={DETAIL_LABEL}>Phone</p>
            <p style={DETAIL_VALUE}>[08 0000 0000]</p>
          </a>
          <a
            href="mailto:hello@nextahomes.com.au"
            data-reveal="1"
            className="nx-tile"
            style={{ ...TILE, color: "#17161a", transition: "background 300ms" }}
          >
            <p style={DETAIL_LABEL}>Email</p>
            <p style={DETAIL_VALUE}>[hello@nextahomes.com.au]</p>
          </a>
          <div data-reveal="1" style={TILE}>
            <p style={DETAIL_LABEL}>Office</p>
            <p style={{ ...DETAIL_VALUE, lineHeight: 1.3 }}>
              [Street address]
              <br />
              [Suburb] SA [0000]
            </p>
          </div>
          <div data-reveal="1" style={TILE}>
            <p style={DETAIL_LABEL}>Hours</p>
            <p style={{ ...DETAIL_VALUE, lineHeight: 1.3 }}>
              Mon–Fri 7am–5pm
              <br />
              Site visits by appointment
            </p>
          </div>
        </div>
      </section>

      <section
        id="enquiry"
        style={{
          background: "#17161a",
          color: "#fff",
          padding: "clamp(80px, 10vw, 150px) clamp(24px, 6vw, 90px)",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "clamp(44px, 6vw, 100px)",
            alignItems: "start",
          }}
        >
          <div data-reveal="1" style={{ opacity: 0 }}>
            <p
              style={{
                margin: "0 0 26px",
                fontSize: "11px",
                letterSpacing: ".3em",
                textTransform: "uppercase",
                color: "#f79420",
                fontWeight: 600,
              }}
            >
              Enquiry
            </p>
            <h2
              style={{
                margin: "0 0 26px",
                maxWidth: "20ch",
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(28px, 3.6vw, 52px)",
                lineHeight: 1.06,
                letterSpacing: "-.032em",
                color: "#fff",
                textWrap: "balance",
              }}
            >
              Start with the block and the brief.
            </h2>
            <p
              style={{
                margin: "0 0 34px",
                maxWidth: "44ch",
                fontSize: "16px",
                lineHeight: 1.7,
                color: "rgba(255,255,255,.62)",
                textWrap: "pretty",
              }}
            >
              Nothing here needs to be final. Plans, a sketch, a Pinterest board
              or a paragraph are all a fine place to start.
            </p>
            <div
              style={{
                display: "grid",
                gap: "20px",
                paddingTop: "30px",
                borderTop: "1px solid rgba(255,255,255,.18)",
              }}
            >
              {STEPS.map((step) => (
                <div
                  key={step.n}
                  style={{ display: "flex", gap: "18px", alignItems: "baseline" }}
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
                    {step.n}
                  </span>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "15px",
                      lineHeight: 1.6,
                      color: "rgba(255,255,255,.72)",
                    }}
                  >
                    {step.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal="1" style={{ opacity: 0 }}>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section
        style={{ padding: "clamp(80px, 10vw, 150px) clamp(24px, 6vw, 90px)" }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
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
                aspectRatio: "4 / 3",
                background: "#e6e3df",
                transition: "transform 900ms cubic-bezier(.16,1,.3,1)",
              }}
            >
              <ImageSlot
                id="ct-office"
                placeholder="Office, workshop or site meeting photograph"
              />
            </div>
          </div>
          <div
            data-reveal="1"
            style={{ opacity: 0, paddingTop: "clamp(0px, 2vw, 20px)" }}
          >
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
              Where we build
            </p>
            <h2
              style={{
                margin: "0 0 24px",
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(28px, 3.4vw, 48px)",
                lineHeight: 1.06,
                letterSpacing: "-.032em",
                textWrap: "balance",
              }}
            >
              Greater Adelaide, within an hour of the office.
            </h2>
            <p
              style={{
                margin: "0 0 34px",
                maxWidth: "46ch",
                fontSize: "clamp(16px, 1.25vw, 18px)",
                lineHeight: 1.7,
                color: "#55545a",
                textWrap: "pretty",
              }}
            >
              Keeping our sites close is how we stay on them daily. If your block
              sits outside this, ask anyway — we&apos;ll tell you honestly
              whether we can service it well.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {AREAS.map((area) => (
                <span
                  key={area}
                  style={{
                    padding: "10px 18px",
                    border: "1px solid rgba(23,22,26,.18)",
                    borderRadius: "2px",
                    fontSize: "12px",
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    color: "#43464b",
                  }}
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        style={{ padding: "0 clamp(24px, 6vw, 90px) clamp(80px, 10vw, 150px)" }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <h2
            data-reveal="1"
            style={{
              opacity: 0,
              margin: "0 0 clamp(34px, 4vw, 56px)",
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(24px, 2.6vw, 36px)",
              letterSpacing: "-.028em",
            }}
          >
            Before you write to us
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "clamp(28px, 3.4vw, 60px)",
            }}
          >
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                data-reveal="1"
                style={{
                  opacity: 0,
                  paddingTop: "26px",
                  borderTop: "1px solid rgba(23,22,26,.14)",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 12px",
                    fontFamily: ARCHIVO,
                    fontWeight: 500,
                    fontSize: "19px",
                    letterSpacing: "-.018em",
                  }}
                >
                  {faq.q}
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
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
