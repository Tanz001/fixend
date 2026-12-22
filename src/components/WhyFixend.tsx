import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const copy =
  "We help founders and growing teams ship modern products with strategic design, solid engineering, and AI where it actually helps. Every build is engineered to feel clear, convert better, and stay maintainable as you scale.";
const words = copy.split(" ");

function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** The statement fills in word by word as it is scrolled through. */
export function WhyFixend() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  return (
    <section id="why" className="pb-16 pt-12 md:pb-24 md:pt-20">
      <div className="wrap">
        <p
          ref={ref}
          className="max-w-[24ch] font-display text-[clamp(2rem,4.9vw,4.75rem)] font-medium leading-[1.08] tracking-[-0.03em] sm:max-w-none"
        >
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
}
