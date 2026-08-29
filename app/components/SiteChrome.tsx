"use client";

import { usePathname } from "next/navigation";

import { Header } from "./Header";
import { HeaderRefsProvider } from "./HeaderRefs";
import { SiteFooter } from "./SiteFooter";
import { useReveal } from "../hooks/useReveal";
import { useRipple } from "./ripple";

/**
 * Header, footer and the page-wide reveal, hoisted out of the homepage and into
 * the root layout so they survive a client navigation instead of remounting
 * under every route.
 *
 * This is the app's only client boundary above the pages themselves, which is
 * what lets the interior pages stay plain server components.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <HeaderRefsProvider>
      <Chrome>{children}</Chrome>
    </HeaderRefsProvider>
  );
}

function Chrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Only the homepage has the scrub hero for the transparent bar to sit over.
  const variant = pathname === "/" ? "hero" : "solid";

  // Reads the page's DOM, so it depends on the children having committed.
  // Effects run child-first, so by the time this fires the route is mounted.
  useReveal();

  // Mounts once and then keeps itself current from a MutationObserver, so
  // unlike useReveal it does not need re-running per route.
  useRipple();

  return (
    <>
      <Header variant={variant} />
      {children}
      <SiteFooter />
    </>
  );
}
