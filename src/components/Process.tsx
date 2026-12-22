import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Reveal, RevealLines } from "./Reveal";

const steps = [
  {
    label: "Planning",
    title: "Strategic planning and analysis",
    description:
      "We begin by understanding your business goals, audience, and requirements to create a clear strategy, roadmap, and project scope for success.",
  },
  {
    label: "Design",
    title: "Product and interface design",
    description:
      "We craft flows, wireframes, and polished UI so the product feels clear, premium, and ready for real users before engineering begins.",
  },
  {
    label: "Development",
    title: "Build and integrate",
    description:
      "Our team ships modern web and mobile foundations with clean architecture, APIs, auth, payments, and the features your launch depends on.",
  },
  {
    label: "QA",
    title: "Quality assurance",
    description:
      "We validate flows across devices and edge cases so launches feel stable, with tight feedback loops for fast, confident fixes.",
  },
  {
    label: "Deployment",
    title: "Launch and delivery",
    description:
      "We push production-ready releases, store submissions, and handovers so your team can go live with confidence.",
  },
  {
    label: "Support",
    title: "Iterate and support",
    description:
      "After launch we stay close, refining based on feedback, improving performance, and shipping the next milestones with you.",
  },
];

const COL = 430;
const TRACK = COL * steps.length;
const WAVE = 190;
/** One ribbon that rises and falls between steps, using the curve of the mark. */
const ribbon = steps.reduce((d, _, i) => {
  const from = i % 2 ? 40 : WAVE - 40;
  const to = i % 2 ? WAVE - 40 : 40;
  const x = i * COL;
  const flat = x + COL - 170;
  if (i === steps.length - 1) return `${d}H${TRACK}`;
  return `${d}H${flat}C${flat + 85} ${from} ${flat + 85} ${to} ${flat + 170} ${to}`;
}, `M0 ${WAVE - 40}`);

function Step({ step, index, progress }: { step: (typeof steps)[number]; index: number; progress: MotionValue<number> }) {
  const at = index / steps.length;
  const opacity = useTransform(progress, [at - 0.08, at + 0.04], [0.35, 1]);
  return (
    <motion.li style={{ width: COL, opacity }} className="shrink-0 pr-12">
      <StepText step={step} />
    </motion.li>
  );
}

function StepText({ step }: { step: (typeof steps)[number] }) {
  return (
    <>
      <h3 className="text-[2.5rem] font-semibold leading-none tracking-[-0.035em]">{step.label}</h3>
      <p className="mt-4 text-xl font-semibold leading-snug">{step.title}</p>
      <p className="mt-2 text-base leading-relaxed text-muted-foreground lg:text-[1.0625rem]">
        {step.description}
      </p>
    </>
  );
}

const heading = (
  <RevealLines className="title-lg" lines={["How we turn your idea", "into a digital reality"]} />
);

function HorizontalProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  // The ribbon runs ahead of the scroll so its tip stays on screen
  const drawn = useTransform(scrollYProgress, [0, 1], [0.24, 1]);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setTravel(Math.max(0, TRACK - el.clientWidth)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ height: `calc(100svh + ${travel}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-10 overflow-hidden">
        <div className="wrap">{heading}</div>
        <div className="wrap">
          <div ref={viewport}>
            <motion.div style={{ x, width: TRACK }}>
              <svg width={TRACK} height={WAVE} viewBox={`0 0 ${TRACK} ${WAVE}`} className="block" aria-hidden="true">
                <path d={ribbon} fill="none" className="stroke-background" strokeWidth={44} />
                <motion.path
                  d={ribbon}
                  fill="none"
                  className="stroke-primary"
                  strokeWidth={44}
                  style={{ pathLength: drawn }}
                />
              </svg>
              <ol className="mt-9 flex">
                {steps.map((s, i) => (
                  <Step key={s.label} step={s} index={i} progress={drawn} />
                ))}
              </ol>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerticalProcess() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  return (
    <div className="wrap band">
      {heading}
      <ol ref={ref} className="relative mt-12 space-y-14 pl-14 md:pl-24">
        <li aria-hidden="true" className="absolute inset-y-0 left-0 !m-0 w-6 bg-background md:w-9">
          <motion.div style={{ scaleY: scrollYProgress }} className="h-full origin-top bg-primary" />
        </li>
        {steps.map((s) => (
          <li key={s.label} className="max-w-xl">
            <Reveal>
              <StepText step={s} />
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

const WIDE = "(min-width: 1024px) and (min-height: 700px)";

export function Process() {
  const reduced = useReducedMotion();
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);

  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <section id="process" className="bg-mist">
      {wide && !reduced ? <HorizontalProcess /> : <VerticalProcess />}
    </section>
  );
}
