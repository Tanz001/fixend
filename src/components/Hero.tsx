import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { scrollToTarget } from "@/lib/scroll";
import { HeroSculpture } from "./HeroSculpture";

const rotatingWords = ["websites", "mobile apps", "AI agents", "platforms"];
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [word, setWord] = useState(0);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 180]);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setWord((i) => (i + 1) % rotatingWords.length), 4200);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative overflow-hidden bg-field text-white"
    >
      <div className="wrap grid min-h-[100svh] items-center gap-6 pt-28 lg:grid-cols-[1.12fr_1fr] lg:pt-20">
        <div className="relative z-30 lg:py-16">
          <h1 className="font-display text-[clamp(2.7rem,5.7vw,5.75rem)] font-semibold leading-[1] tracking-[-0.04em]">
            <span className="sr-only">
              We build better websites, mobile apps, AI agents and platforms for your business
            </span>
            <span aria-hidden="true">
              {["We build better", null, "for your business"].map((line, i) => (
                <span key={i} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
                  <motion.span
                    className="block whitespace-nowrap"
                    initial={{ y: "115%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.1 + i * 0.1, ease }}
                  >
                    {line ?? (
                      <span className="relative block h-[1em]">
                        <AnimatePresence initial={false}>
                          <motion.span
                            key={word}
                            className="absolute inset-x-0 top-0 block"
                            initial={{ y: "115%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "-115%" }}
                            transition={{ duration: 0.7, ease }}
                          >
                            {rotatingWords[word]}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                    )}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
          >
            <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-white/90 md:text-xl">
              You do the business, we do the tech. Modern web apps, mobile products, and AI-powered
              systems, designed and shipped with craft.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button type="button" onClick={() => scrollToTarget("#contact")} className="btn btn-coral">
                Get a quote
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => scrollToTarget("#projects")} className="btn btn-line">
                See our work
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          style={{ y: drift }}
          className="relative h-[min(100vw,480px)] pb-6 lg:h-[100svh] lg:pb-0"
        >
          {/* Runs a little past its column so the shapes have room to fly */}
          <HeroSculpture
            index={word}
            className="absolute inset-y-0 -left-5 h-full w-[calc(100%+2.5rem)] lg:-left-[8%] lg:w-[116%]"
          />
        </motion.div>
      </div>
    </section>
  );
}
