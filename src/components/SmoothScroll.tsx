import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.11, autoRaf: true });
    const w = window as unknown as { __lenis?: Lenis };
    w.__lenis = lenis;

    return () => {
      delete w.__lenis;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
