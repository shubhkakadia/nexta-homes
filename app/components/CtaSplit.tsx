import Link from "next/link";

import { ARCHIVO } from "./tokens";

/**
 * The dark closing band shared by About, Our Homes, Process and Journal. Each
 * page sets its own heading and buttons; everything else is identical in the
 * canvas, so it lives here once.
 */
export function CtaSplit({
  title,
  primary,
  secondary,
}: {
  title: string;
  primary: { href: string; label: string };
  /** The canvas omits it on the Journal page. */
  secondary?: { href: string; label: string };
}) {
  const external = (href: string) =>
    href.startsWith("mailto:") || href.startsWith("tel:");

  return (
    <section
      style={{
        background: "#17161a",
        color: "#fff",
        padding: "clamp(70px, 9vw, 140px) clamp(24px, 6vw, 90px)",
      }}
    >
      <div
        data-reveal="1"
        style={{
          opacity: 0,
          maxWidth: "1320px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: "clamp(34px, 5vw, 80px)",
          alignItems: "center",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: ARCHIVO,
            fontWeight: 500,
            fontSize: "clamp(30px, 4vw, 58px)",
            lineHeight: 1.03,
            letterSpacing: "-.034em",
            color: "#fff",
            textWrap: "balance",
          }}
        >
          {title}
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          <Link
            className="nx-primary"
            data-ripple="1"
            data-ripple-color="#fff"
            data-ripple-ink="#17161a"
            href={primary.href}
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "17px 34px",
              background: "#f26722",
              border: "1px solid #f26722",
              borderRadius: "2px",
              color: "#fff",
              fontSize: "12px",
              letterSpacing: ".18em",
              textTransform: "uppercase",
              fontWeight: 600,
              transition: "background 320ms, transform 320ms, color 320ms",
            }}
          >
            {primary.label}
          </Link>
          {secondary ? (
            external(secondary.href) ? (
              <a
                className="nx-ghost"
                data-ripple="1"
                data-ripple-ink="#f79420"
                href={secondary.href}
                style={GHOST}
              >
                {secondary.label}
              </a>
            ) : (
              <Link
                className="nx-ghost"
                data-ripple="1"
                data-ripple-ink="#f79420"
                href={secondary.href}
                style={GHOST}
              >
                {secondary.label}
              </Link>
            )
          ) : null}
        </div>
      </div>
    </section>
  );
}

const GHOST: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "17px 34px",
  border: "1px solid rgba(255,255,255,.28)",
  borderRadius: "2px",
  color: "#fff",
  fontSize: "12px",
  letterSpacing: ".18em",
  textTransform: "uppercase",
  fontWeight: 600,
  transition: "border-color 320ms, color 320ms",
};
