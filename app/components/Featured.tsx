import type { RefObject } from "react";
import { ImageSlot } from "./ImageSlot";
import { ARCHIVO } from "./tokens";

/**
 * Full-bleed photograph with a slow parallax. The inner div is oversized by 12%
 * top and bottom so useHeroScrub can slide it without exposing an edge.
 */
export function Featured({
  parallaxRef,
}: {
  parallaxRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <section
      id="featured"
      // svh, not dvh: this section sits in normal flow, so tying it to the
      // live viewport would shuffle everything below it each time the mobile
      // URL bar slides away. Height comes from the class for the vh fallback.
      className="nx-featured"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#17161a",
      }}
    >
      <div
        ref={parallaxRef}
        style={{ position: "absolute", inset: "-12% 0", willChange: "transform" }}
      >
        <ImageSlot
          id="nx-featured"
          placeholder="Featured build — full-width architectural photograph"
        />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(13,13,15,.8) 0%, rgba(13,13,15,.1) 55%, rgba(13,13,15,.35) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: "auto 0 0 0",
          padding: "clamp(34px, 6vw, 80px) clamp(24px, 6vw, 90px)",
          pointerEvents: "none",
        }}
      >
        <div
          data-reveal="1"
          style={{ opacity: 0, maxWidth: "1320px", margin: "0 auto" }}
        >
          <p
            style={{
              margin: "0 0 20px",
              fontSize: "11px",
              letterSpacing: ".3em",
              textTransform: "uppercase",
              color: "#f79420",
              fontWeight: 600,
            }}
          >
            Featured Build
          </p>
          <h2
            style={{
              margin: 0,
              maxWidth: "18ch",
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(32px, 5vw, 72px)",
              lineHeight: "1.02",
              letterSpacing: "-.034em",
              color: "#fff",
            }}
          >
            [Featured home name]
          </h2>
          <p
            style={{
              margin: "22px 0 0",
              fontSize: "14px",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.66)",
              fontWeight: 500,
            }}
          >
            Burnside, SA &nbsp;·&nbsp; Four bedroom &nbsp;·&nbsp; Completed 2026
          </p>
        </div>
      </div>
    </section>
  );
}
