import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";

const stats = [
  { value: 60, decimals: 0, suffix: "+", label: "Projects shipped", detail: "Web, mobile and AI builds" },
  { value: 40, decimals: 0, suffix: "+", label: "Happy customers", detail: "Across US, EU and Middle East" },
  { value: 5, decimals: 1, suffix: "", label: "Client rating", detail: "Across delivered projects" },
];

function Count({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || reduced || !ref.current) return;
    const el = ref.current;
    const run = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = v.toFixed(decimals) + suffix),
    });
    return () => run.complete();
  }, [inView, reduced, value, decimals, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toFixed(decimals) + suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section id="stats" className="pb-20 md:pb-32">
      <div className="wrap grid gap-10 sm:grid-cols-3 sm:gap-6">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <p className="font-display text-[clamp(4.5rem,11vw,10.5rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-primary">
              <Count {...s} />
            </p>
            <p className="mt-4 text-xl font-semibold">{s.label}</p>
            <p className="mt-1 text-base text-muted-foreground">{s.detail}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
