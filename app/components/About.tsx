import { ARCHIVO } from "./tokens";

const stats = [
  { value: "12+", label: "Years building" },
  { value: "80+", label: "Homes delivered" },
  { value: "100%", label: "Fixed-price contracts" },
];

const body: React.CSSProperties = {
  margin: 0,
  fontSize: "clamp(16px, 1.25vw, 18px)",
  lineHeight: 1.7,
  color: "#55545a",
  textWrap: "pretty",
};

export function About() {
  return (
    <section
      id="about"
      style={{
        position: "relative",
        background: "#f6f4f1",
        padding: "clamp(90px, 12vw, 190px) clamp(24px, 6vw, 90px)",
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "clamp(40px, 6vw, 100px)",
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
              color: "#f26722",
              fontWeight: 600,
            }}
          >
            About [Company Name]
          </p>
          <h2
            style={{
              margin: 0,
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(32px, 4.2vw, 58px)",
              lineHeight: "1.06",
              letterSpacing: "-.032em",
              color: "#17161a",
              textWrap: "balance",
            }}
          >
            A builder for people who care how a home is made.
          </h2>
        </div>

        <div
          data-reveal="1"
          style={{
            opacity: 0,
            display: "flex",
            flexDirection: "column",
            gap: "26px",
            paddingTop: "clamp(0px, 3vw, 44px)",
          }}
        >
          <p style={body}>
            [Company Name] builds custom residential homes across Adelaide. We work
            with a small number of clients at a time so every decision — siting,
            structure, materials, finish — gets the attention it deserves.
          </p>
          <p style={body}>
            Our philosophy is straightforward. Design the home around how you
            actually live, document it properly before anything is poured, then
            build it with trades we know and trust. The result is a home that
            holds its quality long after handover.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "28px",
              marginTop: "14px",
              paddingTop: "34px",
              borderTop: "1px solid rgba(23,22,26,.12)",
            }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p
                  style={{
                    margin: 0,
                    fontFamily: ARCHIVO,
                    fontSize: "40px",
                    fontWeight: 400,
                    letterSpacing: "-.03em",
                    color: "#43464b",
                  }}
                >
                  {stat.value}
                </p>
                <p
                  style={{
                    margin: "8px 0 0",
                    fontSize: "12px",
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "#6f6e75",
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
