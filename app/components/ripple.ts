"use client";

import { useEffect } from "react";

/**
 * Directional hover ripple for `[data-ripple]` buttons.
 *
 * A circle of colour grows from the exact point the pointer crossed the edge
 * until it covers the button, and collapses back to nothing at the point it
 * leaves. It is a hover reveal, not a click ripple — nothing here listens for
 * pointerdown.
 *
 * Two attributes: `data-ripple-color` is what fills, `data-ripple-ink` is what
 * the border and the text become. Three useful combinations:
 *
 *   data-ripple="1" data-ripple-color="#f26722"
 *     Filled. A solid layer expands behind the label, which is left alone.
 *
 *   data-ripple="1" data-ripple-ink="#f79420"
 *     Outline. Nothing fills. The layer draws only the button's border and a
 *     duplicate of its label in the ink colour, so the button stays
 *     transparent and only the ring and the text change colour.
 *
 *   data-ripple="1" data-ripple-color="#fff" data-ripple-ink="#17161a"
 *     Filled, with the label re-drawn in ink on top of the fill. For a solid
 *     button whose label has to change colour to stay legible: a colour
 *     transition cannot do this, because the label is one element and the
 *     reveal is spatial — half of it would wash out into the arriving fill.
 *
 * Written against the DOM rather than as a React effect for the same reason as
 * useReveal: the buttons are plain markup carrying an attribute, spread across
 * server components on five routes, and nothing owns a ref to them.
 */

const TRANSITION = "clip-path 620ms cubic-bezier(.22, 1, .36, 1)";

/** The properties the outline clone copies off the button verbatim. */
const CLONED_TEXT_PROPS = [
  "alignItems",
  "justifyContent",
  "gap",
  "letterSpacing",
  "textTransform",
] as const;

interface RippleState {
  layer: HTMLSpanElement;
  /** Builds a fresh layer — see the repair path in `attach`. */
  build: () => HTMLSpanElement;
  /** Outline only: the button's markup at the time the clone was taken. */
  source: string;
}

type RippleHost = HTMLElement & { __nxRipple?: RippleState };

/**
 * Where to centre the circle, and how big it has to get.
 *
 * Measured against the LAYER, not the button: percentages inside clip-path
 * resolve against the clipped element's own border box, and the outline layer
 * deliberately sits one border-width outside the button's.
 */
function circleAt(layer: HTMLElement, e: PointerEvent) {
  const box = layer.getBoundingClientRect();

  // The farthest corner from the entry point is the one diagonally opposite,
  // so take the longer arm on each axis and join them.
  const dx = Math.max(e.clientX - box.left, box.right - e.clientX);
  const dy = Math.max(e.clientY - box.top, box.bottom - e.clientY);
  // +2 covers sub-pixel geometry, which would otherwise leave a lit rim
  // uncovered at the far corner.
  const r = Math.ceil(Math.hypot(dx, dy)) + 2;

  // pointerleave fires with the pointer already outside the box, so both of
  // these have to be clamped or the circle would collapse off-target.
  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  const x = clamp(((e.clientX - box.left) / (box.width || 1)) * 100);
  const y = clamp(((e.clientY - box.top) / (box.height || 1)) * 100);

  return { at: `${x.toFixed(2)}% ${y.toFixed(2)}%`, r };
}

/**
 * The button's markup with the overlay left out, so the outline clone can be
 * checked for drift without picking up its own reflection.
 */
function sourceOf(el: HTMLElement, layer: Node | null) {
  let html = "";
  el.childNodes.forEach((n) => {
    if (n === layer) return;
    html += n.nodeType === Node.ELEMENT_NODE
      ? (n as Element).outerHTML
      : n.textContent ?? "";
  });
  return html;
}

function attach(el: RippleHost) {
  const existing = el.__nxRipple;
  if (existing) {
    // Two ways an initialised button can still need work: a re-render can drop
    // DOM React did not create, taking the overlay with it, or swap the label
    // out from under an outline clone and leave it showing the old words.
    // Either way the change arrives as a mutation, which brings the observer
    // back here.
    const stale =
      !existing.layer.isConnected ||
      (existing.source !== "" &&
        sourceOf(el, existing.layer) !== existing.source);
    if (!stale) return;
    existing.layer.remove();
    existing.layer = existing.build();
    existing.source = sourceOf(el, existing.layer);
    el.appendChild(existing.layer);
    return;
  }

  const cs = getComputedStyle(el);
  const ink = el.dataset.rippleInk;
  // A fill is painted whenever a colour is named — and, for a bare
  // `data-ripple`, by default. Ink on its own is the transparent outline.
  const fill = el.dataset.rippleColor || (ink ? null : "#f26722");
  const bw = parseFloat(cs.borderTopWidth) || 0;

  // The overlay is absolutely positioned against the button, and a bare fill
  // sits at z-index -1: without a stacking context of its own that would drop
  // it behind the button's background rather than behind just its label.
  if (cs.position === "static") el.style.position = "relative";
  el.style.isolation = "isolate";
  // Only a fill needs clipping. The outline ring is deliberately wider than
  // the button's padding box and would be trimmed by it.
  if (fill) el.style.overflow = "hidden";

  const build = () => {
    const layer = document.createElement("span");
    layer.setAttribute("aria-hidden", "true");

    const s = layer.style;
    s.position = "absolute";
    s.pointerEvents = "none";
    s.overflow = "hidden";
    s.willChange = "clip-path";
    s.borderRadius = cs.borderRadius;
    s.transition = TRANSITION;
    s.clipPath = "circle(0px at 50% 50%)";

    if (fill) {
      s.inset = "0";
      s.background = fill;
    } else {
      // An absolutely positioned child is laid out against its container's
      // PADDING box, so inset 0 would put the ring inside the button's border.
      // Backing it off by one border width lines the layer's border box up
      // with the button's, and the ink ring then paints over the real one.
      s.top = s.right = s.bottom = s.left = `${-bw}px`;
      s.background = "transparent";
      s.border = `${bw}px solid ${ink}`;
    }

    // A layer carrying its own label has to sit ABOVE the button's, so the
    // sweep covers the original and the duplicate reads in its place. A bare
    // fill sits behind, leaving the label alone.
    s.zIndex = ink ? "1" : "-1";
    if (!ink) return layer;

    s.display = "flex";

    // The label, redrawn in ink. The layer's content box is exactly the
    // button's padding box, so copying the button's padding lands the
    // duplicate on top of the original to the pixel.
    const label = document.createElement("span");
    label.innerHTML = sourceOf(el, null);
    const t = label.style;
    t.display = "flex";
    t.flex = "1";
    t.minWidth = "0";
    t.padding = cs.padding;
    t.color = ink;
    // Chrome will not always serialise the `font` shorthand; fall back to the
    // longhands so the duplicate can never be set in a different face.
    if (cs.font) {
      t.font = cs.font;
    } else {
      t.fontStyle = cs.fontStyle;
      t.fontWeight = cs.fontWeight;
      t.fontSize = cs.fontSize;
      t.lineHeight = cs.lineHeight;
      t.fontFamily = cs.fontFamily;
    }
    CLONED_TEXT_PROPS.forEach((p) => {
      t[p] = cs[p];
    });
    // The clone is a hair narrower than the button while the ring is still
    // growing; without this the label could wrap mid-reveal.
    t.whiteSpace = "nowrap";
    // Ink on transparent renders a touch lighter than the white it covers.
    // The stroke puts the weight back so the two read as one word, not two.
    t.webkitTextStroke = `0.4px ${ink}`;
    label
      .querySelectorAll<HTMLElement>("*")
      .forEach((child) => {
        child.style.color = ink;
        child.style.borderColor = ink;
      });

    layer.appendChild(label);
    return layer;
  };

  const layer = build();
  const state: RippleState = {
    layer,
    build,
    source: ink ? sourceOf(el, layer) : "",
  };
  el.__nxRipple = state;
  el.appendChild(layer);

  // pointerenter/leave rather than over/out: the latter pair re-fires as the
  // pointer crosses into a child, which would restart the circle from the
  // middle of the button.
  el.addEventListener("pointerenter", (e: PointerEvent) => {
    const { at, r } = circleAt(state.layer, e);
    // Jump to a zero-radius circle at the entry point with the transition off,
    // flush it, then animate. Without the reflush the browser would coalesce
    // both writes into one frame and the circle would grow from wherever the
    // last exit left it.
    state.layer.style.transition = "none";
    state.layer.style.clipPath = `circle(0px at ${at})`;
    void state.layer.offsetWidth;
    state.layer.style.transition = TRANSITION;
    state.layer.style.clipPath = `circle(${r}px at ${at})`;
  });

  el.addEventListener("pointerleave", (e: PointerEvent) => {
    const { at } = circleAt(state.layer, e);
    state.layer.style.transition = TRANSITION;
    state.layer.style.clipPath = `circle(0px at ${at})`;
  });
}

/** Attaches the effect to every uninitialised `[data-ripple]` under `root`. */
export function initRipple(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-ripple]").forEach(attach);
}

/* ---------------------------------------------------------------------------
   Bootstrap.

   One pass over the document, then a single observer over the whole body to
   catch everything the first pass could not see: a route rendered on a client
   navigation, the contact form's "Send another" button after a submit, a
   filter re-render.

   Deliberately NOT run at module scope. The pages are server-rendered, and an
   overlay appended into a button before React hydrates it is DOM that React
   did not render: hydration fails on the mismatch and the whole tree is thrown
   away and re-rendered on the client. Mounting from an effect puts the first
   pass just after hydration instead, and the observer covers the rest, so
   nothing is missed by waiting.
--------------------------------------------------------------------------- */

let observer: MutationObserver | null = null;
let queued = false;

/** Idempotent: safe to call on every mount, and under StrictMode's double run. */
export function bootstrapRipple() {
  // The retry is belt and braces — an effect cannot fire before the body
  // exists — and keeps the function callable from anywhere.
  if (!document.body) {
    requestAnimationFrame(bootstrapRipple);
    return;
  }

  initRipple(document);
  if (observer) return;

  observer = new MutationObserver(() => {
    // Coalesced to one pass per frame: attaching an overlay is itself a
    // mutation, and a React commit arrives as a burst of them.
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      initRipple(document);
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

/** Installs the effect for the life of the app. Called once, by SiteChrome. */
export function useRipple() {
  useEffect(() => {
    bootstrapRipple();
  }, []);
}
