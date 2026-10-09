"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { useHeaderRefs } from "./HeaderRefs";

/**
 * The canvas draws the header twice, and the two are genuinely different
 * designs rather than one with a scroll state:
 *
 * - "hero" (the homepage): fixed and transparent over the scrub video, white
 *   type, inverted logo. useHeroScrub flips it to the light bar at the end of
 *   the scrub, writing the inline styles in applyHeaderTheme.
 * - "solid" (every other page): sticky, frosted cream, dark type, upright logo,
 *   and the current page's link underlined in orange. No scroll behaviour.
 *
 * Every property the hero variant's theme writer touches also appears in the
 * solid variant's style props, so a client navigation between the two repaints
 * the bar completely instead of leaving half of the old theme behind.
 */
export type HeaderVariant = "hero" | "solid";

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/homes", label: "Our Homes" },
  { href: "/process", label: "Process" },
  { href: "/journal", label: "Journal" },
];

export const NAV_CTA = { href: "/contact#enquiry", label: "Start Your Build" };

/** Below this width the inline nav is swapped for the burger + drawer. */
const MOBILE_NAV = "(max-width: 767px)";

export function Header({ variant }: { variant: HeaderVariant }) {
  const { headerRef, logoRef } = useHeaderRefs();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hero = variant === "hero";

  // The scroll lock behind the drawer is CSS, not an effect here — see the
  // body:has(...) rule in globals.css. Driving it from JS meant a viewport that
  // grew past the breakpoint while open left the page frozen with no burger
  // left to release it; scoping the rule to the same media query makes that
  // state impossible to reach.

  // Escape closes, and so does growing past the breakpoint, so the button's
  // state never contradicts what is on screen.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia(MOBILE_NAV);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    // Both events: the media query's own `change` does not fire reliably under
    // device emulation, and `resize` alone would miss a breakpoint crossed by
    // a zoom change. Checking once on open covers a state that is already
    // stale by the time this runs.
    const check = () => {
      if (!mq.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", check);
    mq.addEventListener("change", check);
    check();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", check);
      mq.removeEventListener("change", check);
    };
  }, [open]);

  // The drawer closes from the link's own onClick rather than from a pathname
  // effect — the click is the event, and watching the route instead would mean
  // a setState during render for a state change we already know about.
  const isCurrent = (href: string) => pathname === href.split("#")[0];

  return (
    <>
      <header
        ref={headerRef}
        style={{
          position: hero ? "fixed" : "sticky",
          top: 0,
          left: hero ? 0 : undefined,
          right: hero ? 0 : undefined,
          zIndex: 90,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
          padding: hero
            ? "20px clamp(20px, 4vw, 56px)"
            : "16px clamp(20px, 4vw, 56px)",
          background: hero ? "transparent" : "rgba(246,244,241,.9)",
          backdropFilter: hero ? "none" : "saturate(1.4) blur(14px)",
          boxShadow: hero ? "none" : "0 1px 0 rgba(23,22,26,.1)",
          transition:
            "background 480ms cubic-bezier(.16,1,.3,1), backdrop-filter 480ms, box-shadow 480ms, padding 480ms",
        }}
      >
        {/* No data-nav: the theme writer would only try to recolour text this
            link does not have. */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            // Without this the flex nav squeezes the logo to zero width on
            // narrow screens.
            flexShrink: 0,
          }}
        >
          {/* Plain <img>: the logo is inverted per header theme and never resized,
              so next/image would only add layout machinery around it. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={logoRef}
            src="/logo-placeholder.svg"
            alt="[Company Name]"
            style={{
              display: "block",
              height: hero ? "40px" : "38px",
              width: "auto",
              filter: hero ? "brightness(0) invert(1)" : "none",
              transition: "filter 480ms ease",
            }}
          />
        </Link>

        <nav
          className="nx-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(18px, 2.6vw, 38px)",
          }}
        >
          {NAV_LINKS.map((link) => {
            const current = !hero && isCurrent(link.href);
            return (
              <Link
                key={link.href}
                data-nav="1"
                className="nx-navlink"
                href={link.href}
                aria-current={current ? "page" : undefined}
                style={{
                  fontSize: "12px",
                  letterSpacing: ".16em",
                  textTransform: "uppercase",
                  fontWeight: current ? 600 : 500,
                  color: hero
                    ? "rgba(255,255,255,.72)"
                    : current
                      ? "#17161a"
                      : "#55545a",
                  borderBottom: current ? "1px solid #f26722" : undefined,
                  paddingBottom: current ? "3px" : undefined,
                  transition: "color 300ms",
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            data-nav="1"
            data-cta="1"
            data-ripple="1"
            data-ripple-color="#f26722"
            className="nx-cta"
            href={NAV_CTA.href}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "12px 22px",
              border: hero
                ? "1px solid rgba(255,255,255,.32)"
                : "1px solid rgba(23,22,26,.28)",
              borderRadius: "2px",
              fontSize: "12px",
              letterSpacing: ".16em",
              textTransform: "uppercase",
              fontWeight: 600,
              color: hero ? "#fff" : "#17161a",
              whiteSpace: "nowrap",
              transition: "background 300ms, border-color 300ms, color 300ms",
            }}
          >
            {NAV_CTA.label}
          </Link>
        </nav>

        {/* A <button>, so the header's a[data-nav] theme loop skips it; the
            theme writer drives its colour through [data-burger] instead. */}
        <button
          type="button"
          data-burger="1"
          className="nx-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nx-drawer"
          data-open={open ? "1" : undefined}
          onClick={() => setOpen((v) => !v)}
          style={{ color: hero ? "#fff" : "#17161a" }}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* Sibling of <header>, not a child: the theme writer rewrites the colour
          of every a[data-nav] inside the header on each flip, which would
          repaint these links to match the bar rather than their dark panel. */}
      <div
        id="nx-drawer"
        className="nx-drawer"
        data-open={open ? "1" : undefined}
        aria-hidden={!open}
      >
        <nav className="nx-drawer-nav">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              className="nx-drawer-link"
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="nx-drawer-cta"
            href={NAV_CTA.href}
            onClick={() => setOpen(false)}
          >
            {NAV_CTA.label}
          </Link>
          <div className="nx-drawer-meta">
            <a href="mailto:hello@example.com">hello@example.com</a>
            <a href="tel:+61800000000">(08) 0000 0000</a>
            <span>Adelaide, South Australia</span>
          </div>
        </nav>
      </div>
    </>
  );
}
