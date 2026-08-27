import type { RefObject } from "react";

const navLink: React.CSSProperties = {
  fontSize: "12px",
  letterSpacing: ".16em",
  textTransform: "uppercase",
  fontWeight: 500,
  color: "rgba(255,255,255,.72)",
  transition: "color 300ms",
};

/**
 * Fixed over the hero video, transparent with white type. useHeroScrub flips it
 * to the light bar (and recolours these links inline) once the scrub finishes.
 */
export function Header({
  headerRef,
  logoRef,
}: {
  headerRef: RefObject<HTMLElement | null>;
  logoRef: RefObject<HTMLImageElement | null>;
}) {
  return (
    <header
      ref={headerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 90,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "24px",
        padding: "20px clamp(20px, 4vw, 56px)",
        transition:
          "background 480ms cubic-bezier(.16,1,.3,1), backdrop-filter 480ms, box-shadow 480ms, padding 480ms",
      }}
    >
      <a href="#top" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        {/* Plain <img>: the logo is inverted per header theme and never resized,
            so next/image would only add layout machinery around it. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={logoRef}
          src="/logo.png"
          alt="Nexta Homes"
          style={{
            display: "block",
            height: "40px",
            width: "auto",
            filter: "brightness(0) invert(1)",
            transition: "filter 480ms ease",
          }}
        />
      </a>
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(18px, 2.6vw, 38px)",
        }}
      >
        <a data-nav="1" className="nx-navlink" href="#about" style={navLink}>
          About
        </a>
        <a data-nav="1" className="nx-navlink" href="#homes" style={navLink}>
          Our Homes
        </a>
        <a data-nav="1" className="nx-navlink" href="#process" style={navLink}>
          Process
        </a>
        <a
          data-nav="1"
          className="nx-cta"
          href="#build"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "12px 22px",
            border: "1px solid rgba(255,255,255,.32)",
            borderRadius: "2px",
            fontSize: "12px",
            letterSpacing: ".16em",
            textTransform: "uppercase",
            fontWeight: 600,
            color: "#fff",
            transition: "background 300ms, border-color 300ms, color 300ms",
          }}
        >
          Start Your Build
        </a>
      </nav>
    </header>
  );
}
