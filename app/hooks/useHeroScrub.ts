"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Scroll-scrubbed hero, ported from the DCLogic component of the Nexta Homes
 * design-canvas export.
 *
 * The hero is a tall section with a sticky 100vh viewport inside it. Scroll
 * progress through that section drives video.currentTime — the video is never
 * played — plus the progress rail, the stage captions, the header theme and the
 * featured-section parallax.
 *
 * Everything here is deliberately imperative: per-frame values are written
 * straight to .style / .textContent. Routing them through React state would
 * re-render the whole page on every animation frame.
 */

export interface HeroScrubOptions {
  /** Height of the hero section, in vh. Longer = slower scrub. */
  heroScrollVh?: number;
  /** Per-frame easing toward the target time, calibrated at 60Hz. */
  scrubSmoothing?: number;
  /** Fade the four captions in and out across the scrub. */
  stageCaptions?: boolean;
  /** Show the vertical progress rail (desktop only regardless). */
  showProgressRail?: boolean;
}

export interface HeroScrubRefs {
  heroRef: RefObject<HTMLElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  stagesRef: RefObject<HTMLDivElement | null>;
  railRef: RefObject<HTMLDivElement | null>;
  railFillRef: RefObject<HTMLDivElement | null>;
  railLabelRef: RefObject<HTMLDivElement | null>;
  hintRef: RefObject<HTMLDivElement | null>;
  headerRef: RefObject<HTMLElement | null>;
  logoRef: RefObject<HTMLImageElement | null>;
  parallaxRef: RefObject<HTMLDivElement | null>;
}

/** Scrub fraction each caption is fully visible between. */
const STAGE_WINDOWS: ReadonlyArray<readonly [number, number]> = [
  [0.0, 0.17],
  [0.24, 0.44],
  [0.5, 0.7],
  [0.79, 1.0],
];

const RAIL_LABELS = [
  "Empty land",
  "Site preparation",
  "Foundation",
  "Framing",
  "Exterior",
  "Finishing",
  "Completed home",
];

// Chrome/Safari only; not in the DOM lib yet.
type VideoWithFrameCallback = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: () => void) => number;
};

export function useHeroScrub(options: HeroScrubOptions = {}): HeroScrubRefs {
  const {
    heroScrollVh = 420,
    scrubSmoothing = 0.12,
    stageCaptions = true,
    showProgressRail = true,
  } = options;

  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stagesRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const railLabelRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLImageElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  // Live option values, read inside the animation loop without re-running it.
  const opts = useRef({
    heroScrollVh,
    scrubSmoothing,
    stageCaptions,
    showProgressRail,
  });
  // Synced after commit, and declared before every effect that reads it so the
  // loop and the didUpdate effects below always see current values.
  useEffect(() => {
    opts.current = {
      heroScrollVh,
      scrubSmoothing,
      stageCaptions,
      showProgressRail,
    };
  }, [heroScrollVh, scrubSmoothing, stageCaptions, showProgressRail]);

  // Per-frame scratch state — the former instance fields.
  const s = useRef({
    target: 0,
    current: 0,
    progress: 0,
    duration: 0,
    dirty: false,
    pendingFrame: false,
    lastTs: 0,
    lastLabel: "",
    lightHeader: null as boolean | null,
    stageEls: [] as HTMLElement[],
    featuredEl: null as HTMLElement | null,
  });

  // Exposed so the option-change effects below can re-run the two methods that
  // componentDidUpdate used to call.
  const api = useRef<{
    applyHeroLength: () => void;
    applyRailVisibility: () => void;
    measure: () => void;
  } | null>(null);

  useEffect(() => {
    const st = s.current;

    const isMobile = () =>
      window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;

    const heroVh = () => {
      const v = opts.current.heroScrollVh;
      return isMobile() ? Math.max(220, v * 0.62) : v;
    };

    const applyRailVisibility = () => {
      const show = opts.current.showProgressRail && !isMobile();
      if (railRef.current) {
        railRef.current.style.display = show ? "flex" : "none";
      }
    };

    const applyHeroLength = () => {
      const hero = heroRef.current;
      if (hero) hero.style.height = heroVh() + "vh";
      applyRailVisibility();
    };

    const cacheNodes = () => {
      st.stageEls = stagesRef.current
        ? Array.from(
            stagesRef.current.querySelectorAll<HTMLElement>("[data-stage]"),
          )
        : [];
      st.featuredEl = document.getElementById("featured");
    };

    const setHeaderTheme = (light: boolean) => {
      if (st.lightHeader === light) return;
      st.lightHeader = light;
      const h = headerRef.current;
      if (!h) return;
      h.style.background = light ? "rgba(246,244,241,.88)" : "transparent";
      h.style.backdropFilter = light ? "saturate(1.4) blur(14px)" : "none";
      h.style.boxShadow = light ? "0 1px 0 rgba(23,22,26,.1)" : "none";
      h.style.paddingTop = light ? "14px" : "20px";
      h.style.paddingBottom = light ? "14px" : "20px";
      if (logoRef.current) {
        logoRef.current.style.filter = light
          ? "none"
          : "brightness(0) invert(1)";
      }
      h.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        const cta = a.getAttribute("href") === "#build";
        if (cta) {
          a.style.borderColor = light
            ? "rgba(23,22,26,.28)"
            : "rgba(255,255,255,.32)";
          a.style.color = light ? "#17161a" : "#fff";
        } else if (a.querySelector("img")) {
          return;
        } else {
          a.style.color = light ? "#55545a" : "rgba(255,255,255,.72)";
        }
      });
    };

    const measure = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / span));
      st.progress = p;

      if (st.duration) {
        const raw = p * (st.duration - 0.05);
        st.target = isMobile()
          ? Math.round(raw / (st.duration / 26)) * (st.duration / 26)
          : raw;
      }

      if (railFillRef.current) {
        railFillRef.current.style.height = (p * 100).toFixed(2) + "%";
      }
      if (railLabelRef.current) {
        const label =
          RAIL_LABELS[
            Math.min(RAIL_LABELS.length - 1, Math.floor(p * RAIL_LABELS.length))
          ];
        if (label !== st.lastLabel) {
          railLabelRef.current.textContent = label;
          st.lastLabel = label;
        }
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = p > 0.04 ? "0" : "1";
      }

      if (opts.current.stageCaptions) {
        st.stageEls.forEach((el, i) => {
          const [a, b] = STAGE_WINDOWS[i] ?? [2, 3];
          const fade = 0.055;
          let o = 0;
          if (p >= a - fade && p <= b + fade) {
            o = Math.min(
              1,
              Math.min((p - (a - fade)) / fade, (b + fade - p) / fade),
            );
          }
          const op = Math.max(0, o).toFixed(3);
          const cached = el as HTMLElement & { __op?: string };
          if (cached.__op !== op) {
            el.style.opacity = op;
            el.style.transform =
              "translateY(" + ((1 - Math.max(0, o)) * 26).toFixed(1) + "px)";
            cached.__op = op;
          }
        });
      }

      const past =
        p > 0.985 || window.scrollY > rect.height - window.innerHeight * 0.7;
      setHeaderTheme(past);

      const feat = st.featuredEl;
      if (feat && parallaxRef.current) {
        const fr = feat.getBoundingClientRect();
        if (fr.top < window.innerHeight && fr.bottom > 0) {
          const q =
            (window.innerHeight - fr.top) / (window.innerHeight + fr.height);
          parallaxRef.current.style.transform =
            "translateY(" + ((q - 0.5) * -9).toFixed(2) + "%)";
        }
      }
    };

    api.current = { applyHeroLength, applyRailVisibility, measure };

    const video = videoRef.current as VideoWithFrameCallback | null;
    const release = () => {
      st.pendingFrame = false;
    };
    const onMeta = () => {
      if (!video) return;
      st.duration =
        video.duration && isFinite(video.duration) ? video.duration : 0;
      try {
        video.currentTime = 0.01;
      } catch {
        /* not seekable yet */
      }
      measure();
    };

    const initVideo = () => {
      if (!video) return;
      video.pause();
      if (video.readyState >= 1) onMeta();
      video.addEventListener("loadedmetadata", onMeta, { once: true });

      // Release the in-flight gate when the frame actually PRESENTS. 'seeked'
      // fires when the decoder is done, which is earlier than the compositor
      // showing it; rVFC is the true signal. Keep 'seeked' as a fallback so a
      // browser without rVFC (or a seek that yields no new frame) can't wedge
      // the loop permanently.
      video.addEventListener("seeked", release);
      if (typeof video.requestVideoFrameCallback === "function") {
        const onPresented = () => {
          release();
          video.requestVideoFrameCallback?.(onPresented);
        };
        video.requestVideoFrameCallback(onPresented);
      }
    };

    let io: IntersectionObserver | null = null;
    const observeReveals = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal]"),
      );
      nodes.forEach((n, i) => {
        n.style.transform = "translateY(30px)";
        n.style.transition =
          "opacity 1000ms cubic-bezier(.16,1,.3,1), transform 1000ms cubic-bezier(.16,1,.3,1)";
        n.style.transitionDelay = (i % 3) * 90 + "ms";
        n.style.willChange = "opacity, transform";
      });
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            io?.unobserve(e.target);
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
      );
      nodes.forEach((n) => io?.observe(n));
    };

    let raf = 0;
    const loop = (ts?: number) => {
      raf = requestAnimationFrame(loop);

      // Scroll events can outpace frames, and measure() interleaves layout
      // reads with style writes. Coalescing to one pass per frame means one
      // reflow per painted frame instead of one per event.
      if (st.dirty) {
        st.dirty = false;
        measure();
      }

      const v = videoRef.current;
      if (!v || !st.duration) return;

      // Frame-rate independent easing. The raw constant is a per-FRAME decay,
      // so on a 120Hz panel it converged twice as fast as on 60Hz and a long
      // frame under-shot. Re-express it as a per-MILLISECOND decay so the felt
      // response is identical on any refresh rate. scrubSmoothing stays
      // calibrated to 60Hz, so existing values mean what they always meant.
      const dt = st.lastTs && ts ? Math.min(64, ts - st.lastTs) : 16.667;
      st.lastTs = ts ?? 0;
      const k60 = isMobile() ? 1 : opts.current.scrubSmoothing;
      const k = k60 >= 1 ? 1 : 1 - Math.pow(1 - k60, dt / 16.667);

      st.current += (st.target - st.current) * k;
      if (Math.abs(st.target - st.current) < 0.004) st.current = st.target;

      // One seek in flight at a time, released on the presented frame above.
      if (st.pendingFrame) return;
      if (Math.abs(v.currentTime - st.current) <= 0.012) return;
      st.pendingFrame = true;
      try {
        v.currentTime = st.current;
      } catch {
        st.pendingFrame = false;
      }
    };

    applyHeroLength();
    observeReveals();
    initVideo();

    const onScroll = () => {
      st.dirty = true;
    };
    const onResize = () => {
      applyHeroLength();
      cacheNodes();
      st.dirty = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    cacheNodes();
    measure();
    loop();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      video?.removeEventListener("loadedmetadata", onMeta);
      video?.removeEventListener("seeked", release);
      cancelAnimationFrame(raf);
      io?.disconnect();
      api.current = null;
      // Effects run twice in React dev; leave nothing behind that would make
      // the second mount start from a stale header theme.
      st.lightHeader = null;
    };
  }, []);

  // Was componentDidUpdate: re-apply when the tuning options change.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    api.current?.applyHeroLength();
    api.current?.measure();
  }, [heroScrollVh]);

  useEffect(() => {
    if (first.current) return;
    api.current?.applyRailVisibility();
  }, [showProgressRail]);

  return {
    heroRef,
    videoRef,
    stagesRef,
    railRef,
    railFillRef,
    railLabelRef,
    hintRef,
    headerRef,
    logoRef,
    parallaxRef,
  };
}
