"use client";

import {
  createContext,
  useContext,
  useMemo,
  useRef,
  type RefObject,
} from "react";

/**
 * The header lives in the root layout so it survives client navigations, but
 * two hooks need to write to its nodes imperatively: useHeaderTheme on the
 * interior pages and useHeroScrub on the homepage. Passing the refs down as
 * props stopped being possible once the header left the page component, so
 * they are published here instead — typed nodes rather than a querySelector at
 * every call site.
 */
export interface HeaderRefs {
  headerRef: RefObject<HTMLElement | null>;
  logoRef: RefObject<HTMLImageElement | null>;
}

const HeaderRefsContext = createContext<HeaderRefs | null>(null);

export function HeaderRefsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLImageElement | null>(null);
  // Refs are stable for the life of the provider, so this never recomputes and
  // consumers never re-render on account of the context.
  const value = useMemo<HeaderRefs>(() => ({ headerRef, logoRef }), []);
  return (
    <HeaderRefsContext.Provider value={value}>
      {children}
    </HeaderRefsContext.Provider>
  );
}

export function useHeaderRefs(): HeaderRefs {
  const ctx = useContext(HeaderRefsContext);
  if (!ctx) {
    throw new Error("useHeaderRefs must be used inside <HeaderRefsProvider>");
  }
  return ctx;
}
