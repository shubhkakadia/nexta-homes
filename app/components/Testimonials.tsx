import { ARCHIVO } from "./tokens";

const quotes = [
  { suburb: "Unley" },
  { suburb: "Stirling" },
  { suburb: "Glenelg" },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{
        background: "#f6f4f1",
        padding: "clamp(90px, 12vw, 180px) clamp(24px, 6vw, 90px)",
      }}
    >
      <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
        <p
          data-reveal="1"
          style={{
            opacity: 0,
            margin: "0 0 clamp(44px, 5vw, 70px)",
            fontSize: "11px",
            letterSpacing: ".3em",
            textTransform: "uppercase",
            color: "#f26722",
            fontWeight: 600,
          }}
        >
          Homeowners
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 330px), 1fr))",
            gap: "clamp(28px, 3.4vw, 56px)",
          }}
        >
          {quotes.map((quote) => (
            <blockquote
              key={quote.suburb}
              data-reveal="1"
              style={{
                opacity: 0,
                margin: 0,
                paddingTop: "30px",
                borderTop: "2px solid #f26722",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily: ARCHIVO,
                  fontWeight: 300,
                  fontSize: "clamp(19px, 1.7vw, 24px)",
                  lineHeight: 1.42,
                  letterSpacing: "-.018em",
                  color: "#17161a",
                  textWrap: "pretty",
                }}
              >
                &quot;[Homeowner testimonial — replace with a real quote about
                the build experience.]&quot;
              </p>
              <footer
                style={{
                  marginTop: "24px",
                  fontSize: "12px",
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  color: "#6f6e75",
                  fontWeight: 500,
                }}
              >
                [Client name] &nbsp;·&nbsp; {quote.suburb}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
