import type { RefObject } from "react";
import { ARCHIVO } from "./tokens";

const captionBase: React.CSSProperties = {
  position: "absolute",
  textAlign: "center",
  willChange: "transform, opacity",
};

const captionCopy: React.CSSProperties = {
  margin: "20px 0 0",
  fontSize: "clamp(15px, 1.3vw, 18px)",
  color: "rgba(255,255,255,.72)",
  fontWeight: 300,
};

/**
 * Tall section whose height useHeroScrub sets from heroScrollVh. The sticky
 * child holds the video, the captions, the progress rail and the scroll hint;
 * all of them are driven from scroll progress.
 */
export function Hero({
  heroRef,
  videoRef,
  stagesRef,
  railRef,
  railFillRef,
  railLabelRef,
  hintRef,
}: {
  heroRef: RefObject<HTMLElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  stagesRef: RefObject<HTMLDivElement | null>;
  railRef: RefObject<HTMLDivElement | null>;
  railFillRef: RefObject<HTMLDivElement | null>;
  railLabelRef: RefObject<HTMLDivElement | null>;
  hintRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <section
      id="top"
      // Tells useHeaderTheme to stand down: on this route the scrub decides
      // when the bar stops being transparent.
      data-hero="1"
      ref={heroRef}
      style={{ position: "relative", width: "100%", background: "#0d0d0f" }}
    >
      <div
        // Height comes from .nx-hero-sticky so it can fall back from dvh to vh.
        className="nx-hero-sticky"
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          overflow: "hidden",
        }}
      >
        {/* No autoPlay/controls — the hook seeks currentTime from scroll. */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          src="/timelapse-scrub.mp4"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            willChange: "transform",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(13,13,15,.62) 0%, rgba(13,13,15,.18) 32%, rgba(13,13,15,.28) 62%, rgba(13,13,15,.78) 100%)",
            pointerEvents: "none",
          }}
        />

        <div
          ref={stagesRef}
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            padding: "0 clamp(24px, 6vw, 90px)",
            pointerEvents: "none",
          }}
        >
          <div data-stage="0" style={{ ...captionBase, maxWidth: "900px" }}>
            <p
              style={{
                margin: "0 0 22px",
                fontSize: "12px",
                letterSpacing: ".34em",
                textTransform: "uppercase",
                color: "#f79420",
                fontWeight: 600,
              }}
            >
              [Company Name] &nbsp;·&nbsp; Adelaide
            </p>
            <h1
              style={{
                margin: 0,
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(40px, 7.4vw, 104px)",
                lineHeight: ".96",
                letterSpacing: "-.035em",
                color: "#fff",
                textWrap: "balance",
              }}
            >
              Building More Than Homes
            </h1>
            <p
              style={{
                margin: "26px 0 0",
                fontSize: "clamp(15px, 1.4vw, 19px)",
                color: "rgba(255,255,255,.74)",
                fontWeight: 300,
                letterSpacing: ".01em",
              }}
            >
              Thoughtfully designed. Precisely built.
            </p>
          </div>

          <div
            data-stage="1"
            style={{ ...captionBase, maxWidth: "760px", opacity: 0 }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(34px, 5.6vw, 76px)",
                lineHeight: 1,
                letterSpacing: "-.03em",
                color: "#fff",
              }}
            >
              From Vision
            </h2>
            <p style={captionCopy}>Every great home starts with an idea.</p>
          </div>

          <div
            data-stage="2"
            style={{ ...captionBase, maxWidth: "760px", opacity: 0 }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(34px, 5.6vw, 76px)",
                lineHeight: 1,
                letterSpacing: "-.03em",
                color: "#fff",
              }}
            >
              To Reality
            </h2>
            <p style={captionCopy}>
              Built with craftsmanship, detail and care.
            </p>
          </div>

          <div
            data-stage="3"
            style={{ ...captionBase, maxWidth: "860px", opacity: 0 }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(32px, 5vw, 68px)",
                lineHeight: "1.02",
                letterSpacing: "-.03em",
                color: "#fff",
              }}
            >
              Welcome to [Company Name]
            </h2>
            <p style={{ ...captionCopy, color: "rgba(255,255,255,.74)" }}>
              Homes designed around the way you live.
            </p>
          </div>
        </div>

        <div
          ref={railRef}
          style={{
            position: "absolute",
            right: "clamp(20px, 3vw, 46px)",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            alignItems: "center",
            gap: "16px",
            pointerEvents: "none",
          }}
        >
          <div
            ref={railLabelRef}
            style={{
              fontSize: "10px",
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.6)",
              fontWeight: 600,
              writingMode: "vertical-rl",
              height: "130px",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            Empty land
          </div>
          <div
            style={{
              position: "relative",
              width: "1px",
              height: "200px",
              background: "rgba(255,255,255,.22)",
            }}
          >
            <div
              ref={railFillRef}
              style={{
                position: "absolute",
                top: 0,
                left: "-1px",
                width: "3px",
                height: "0%",
                background: "linear-gradient(to bottom, #fac81f, #f26722)",
              }}
            />
          </div>
        </div>

        <div
          ref={hintRef}
          className="nx-hero-hint"
          style={{
            position: "absolute",
            bottom: "34px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
            pointerEvents: "none",
            transition: "opacity 400ms",
          }}
        >
          <span
            style={{
              fontSize: "10px",
              letterSpacing: ".28em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.6)",
              fontWeight: 600,
            }}
          >
            Scroll to build
          </span>
          <span
            style={{
              width: "1px",
              height: "40px",
              background:
                "linear-gradient(to bottom, rgba(255,255,255,.7), transparent)",
              animation: "nx-scrub 2.4s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
