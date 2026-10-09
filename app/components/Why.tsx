import { ARCHIVO } from "./tokens";

const reasons = [
  { n: "01", title: "Quality craftsmanship", copy: "Every stage is built to a standard we're happy to put our name on." },
  { n: "02", title: "Transparent communication", copy: "Regular updates, clear costs and no surprises mid-build." },
  { n: "03", title: "Thoughtful design", copy: "Orientation, light and flow considered before a line is drawn." },
  { n: "04", title: "Attention to detail", copy: "Junctions, shadow lines and finishes checked before sign-off." },
  { n: "05", title: "Trusted trades", copy: "The same suppliers and tradespeople on every site, build after build." },
  { n: "06", title: "Personalised experience", copy: "A small number of builds a year, so you deal with us directly." },
];

export function Why() {
  return (
    <section
      id="why"
      style={{
        background: "#f6f4f1",
        padding: "clamp(90px, 12vw, 180px) clamp(24px, 6vw, 90px)",
      }}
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
            Why [Company Name]
          </p>
          <h2
            style={{
              margin: 0,
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(30px, 3.8vw, 54px)",
              lineHeight: "1.06",
              letterSpacing: "-.032em",
            }}
          >
            The difference is in the detail.
          </h2>
        </div>

        {/* 1px grid gap over a dark background draws the hairline rules. */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))",
            gap: "1px",
            marginTop: "clamp(44px, 5vw, 76px)",
            background: "rgba(23,22,26,.12)",
          }}
        >
          {reasons.map((reason) => (
            <div
              key={reason.n}
              data-reveal="1"
              style={{
                opacity: 0,
                background: "#f6f4f1",
                padding: "clamp(28px, 3vw, 44px) clamp(24px, 2.6vw, 38px)",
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
                {reason.n}
              </span>
              <h3
                style={{
                  margin: "18px 0 12px",
                  fontFamily: ARCHIVO,
                  fontWeight: 500,
                  fontSize: "21px",
                  letterSpacing: "-.018em",
                }}
              >
                {reason.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "15px",
                  lineHeight: 1.65,
                  color: "#6f6e75",
                }}
              >
                {reason.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
