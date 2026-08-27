import { ARCHIVO } from "./tokens";

const stages = [
  { n: "01", title: "Consultation", copy: "Understand the client's vision and requirements." },
  { n: "02", title: "Design", copy: "Develop the home design, layout and material selections." },
  { n: "03", title: "Planning", copy: "Approvals, documentation and construction preparation." },
  { n: "04", title: "Build", copy: "Construction with clear communication and quality control." },
  { n: "05", title: "Handover", copy: "Final inspection and delivery of the completed home." },
];

export function Process() {
  return (
    <section
      id="process"
      style={{
        position: "relative",
        background: "#17161a",
        color: "#fff",
        padding: "clamp(90px, 12vw, 180px) clamp(24px, 6vw, 90px)",
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "clamp(40px, 6vw, 90px)",
          alignItems: "start",
        }}
      >
        {/* Unpinned below 768px — see .nx-process-intro. */}
        <div className="nx-process-intro" style={{ position: "sticky", top: "120px" }}>
          <p
            style={{
              margin: "0 0 24px",
              fontSize: "11px",
              letterSpacing: ".3em",
              textTransform: "uppercase",
              color: "#f79420",
              fontWeight: 600,
            }}
          >
            Our Process
          </p>
          <h2
            style={{
              margin: 0,
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(30px, 3.8vw, 54px)",
              lineHeight: "1.06",
              letterSpacing: "-.032em",
              color: "#fff",
            }}
          >
            Five stages, clearly defined.
          </h2>
          <p
            style={{
              margin: "26px 0 0",
              maxWidth: "40ch",
              fontSize: "16px",
              lineHeight: 1.7,
              color: "rgba(255,255,255,.6)",
            }}
          >
            You always know where your build is up to, what happens next and
            what it costs.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {stages.map((stage, i) => (
            <div
              key={stage.n}
              data-reveal="1"
              style={{
                opacity: 0,
                display: "grid",
                // The stage number gives up most of its gutter on narrow
                // screens so the copy keeps a readable measure.
                gridTemplateColumns: "clamp(38px, 8vw, 76px) 1fr",
                gap: "clamp(16px, 2vw, 30px)",
                padding: "34px 0",
                borderTop: "1px solid rgba(255,255,255,.14)",
                // Only the last row closes the stack.
                ...(i === stages.length - 1
                  ? { borderBottom: "1px solid rgba(255,255,255,.14)" }
                  : null),
              }}
            >
              <span
                style={{
                  fontFamily: ARCHIVO,
                  fontSize: "15px",
                  fontWeight: 500,
                  letterSpacing: ".06em",
                  color: "#f26722",
                }}
              >
                {stage.n}
              </span>
              <div>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: ARCHIVO,
                    fontWeight: 500,
                    fontSize: "clamp(20px, 2vw, 26px)",
                    letterSpacing: "-.02em",
                    color: "#fff",
                  }}
                >
                  {stage.title}
                </h3>
                <p
                  style={{
                    margin: "12px 0 0",
                    fontSize: "16px",
                    lineHeight: 1.65,
                    color: "rgba(255,255,255,.58)",
                  }}
                >
                  {stage.copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
