import { useEffect, useRef } from "react";
import { ArrowRight, Check, Smartphone, Globe, Palette, Brain, Cloud, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    num: "01",
    icon: Smartphone,
    title: "App Development",
    description: "Cross-platform mobile products with polished UX across iOS and Android.",
    points: ["React Native & Flutter", "Store-ready launches", "Realtime features"],
  },
  {
    num: "02",
    icon: Globe,
    title: "Web Development",
    description: "Fast, conversion-focused websites and web apps built to perform.",
    points: ["Modern React stacks", "API & backend builds", "E-commerce ready"],
  },
  {
    num: "03",
    icon: Palette,
    title: "UI/UX Design",
    description: "Research-led interfaces that feel clear, premium, and on-brand.",
    points: ["Prototypes & flows", "Design systems", "Usability testing"],
    popular: true,
  },
  {
    num: "04",
    icon: Brain,
    title: "AI Solutions",
    description: "Practical AI features that automate work and unlock better decisions.",
    points: ["Assistants & chat", "Model integration", "Automation flows"],
  },
  {
    num: "05",
    icon: Cloud,
    title: "Cloud & Scale",
    description: "Reliable infrastructure so your product stays fast as you grow.",
    points: ["Firebase & AWS", "Auth & payments", "Monitoring"],
  },
  {
    num: "06",
    icon: Sparkles,
    title: "Product Partnership",
    description: "Ongoing design and engineering support after launch.",
    points: ["Roadmap support", "Iteration sprints", "Priority fixes"],
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const getScroll = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScroll()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden surface-light py-20 dark:bg-background md:flex md:h-screen md:flex-col md:py-0"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-[#d2ebfa] blur-3xl" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* Header stays in normal flow so cards never cover it */}
      <div className="relative z-20 shrink-0 px-4 pt-6 md:px-8 md:pt-28 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              What we do
            </p>
            <h2 className="max-w-xl text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              Everything you need to{" "}
              <span className="font-serif italic text-primary">attract & convert</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground md:text-right">
            From custom development to AI — every service is built to ship real products.
          </p>
        </div>
      </div>

      {/* Cards sit below the heading with clear spacing */}
      <div className="relative z-10 mt-10 flex min-h-0 flex-1 items-center md:mt-12 md:pb-16">
        <div
          ref={trackRef}
          className="flex w-max gap-5 px-4 pb-4 md:gap-6 md:px-12 md:pb-0"
          style={{ willChange: "transform" }}
        >
          {services.map((service) => (
            <article
              key={service.num}
              className="relative flex w-[85vw] max-w-[340px] shrink-0 flex-col rounded-3xl border border-[#d2ebfa]/80 bg-white p-7 shadow-[0_20px_50px_-28px_rgba(15,55,90,0.35)] dark:border-border dark:bg-card sm:w-[320px]"
            >
              <div className="mb-8 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d2ebfa] text-primary">
                  <service.icon className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-2">
                  {service.popular && (
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary">
                      Popular
                    </span>
                  )}
                  <span className="text-sm font-medium text-muted-foreground/70">{service.num}</span>
                </div>
              </div>

              <h3 className="mb-3 text-2xl font-bold tracking-tight">{service.title}</h3>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>

              <ul className="mb-8 space-y-2.5">
                {service.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#d2ebfa] text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all hover:gap-2"
              >
                Learn more <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>

      <p className="relative z-20 mt-4 px-4 text-sm text-muted-foreground md:mt-0 md:shrink-0 md:px-12 md:pb-8">
        ← Scroll to explore all six services →
      </p>
    </section>
  );
}
