import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type Lenis from "lenis";

const HEADER_OFFSET = -72;

export function getLenis() {
  return (window as unknown as { __lenis?: Lenis }).__lenis;
}

export function scrollToTarget(target: string | number) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el === null) return;
  const lenis = getLenis();
  if (lenis) {
    // Its cached page height is stale right after a route change
    lenis.resize();
    lenis.scrollTo(el, { offset: typeof el === "number" ? 0 : HEADER_OFFSET });
  } else if (typeof el === "number") {
    window.scrollTo(0, el);
  } else {
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET);
  }
}

/** Scrolls to a home-page section, navigating home first when needed. */
export function useSectionNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (hash: string) => {
      if (pathname !== "/") navigate(`/${hash}`);
      else scrollToTarget(hash);
    },
    [navigate, pathname]
  );
}
