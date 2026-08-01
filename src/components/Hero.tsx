import { useEffect, useState } from "react";
import { ArrowRight, Mouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const rotatingWords = ["websites", "mobile apps", "AI agents", "platforms"];

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setWordIndex((i) => (i + 1) % rotatingWords.length);
        setVisible(true);
      }, 280);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  const scrollTo = (href: string) => {
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }
    ).__lenis;
    const el = document.querySelector(href) as HTMLElement | null;
    if (el && lenis) lenis.scrollTo(el, { offset: -72 });
    else el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden pt-[72px]">
      {/* Full-bleed abstract digital ecosystem background */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpeg"
          alt=""
          className="h-full w-full object-cover object-[70%_center] md:object-center"
          loading="eager"
          decoding="async"
        />
        {/* Soft left veil so text stays readable over open space */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,15,35,0.82) 0%, rgba(8,15,35,0.45) 42%, rgba(8,15,35,0.15) 70%, rgba(8,15,35,0.35) 100%)",
          }}
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-72px)] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-xl text-left lg:max-w-2xl">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/55">
            You do the business, we do the tech
          </p>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl">
            We build better{" "}
            <span
              className={cn(
                "inline-block text-[#67E8F9] transition-all duration-300",
                visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              )}
            >
              {rotatingWords[wordIndex]}
            </span>{" "}
            for your business
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
            Modern web apps, mobile products, and AI-powered systems — designed and shipped with
            craft.
          </p>

          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              onClick={() => scrollTo("#contact")}
              className="btn-primary-fixend h-12 min-w-[160px] px-7 text-[15px]"
            >
              Get a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("#services")}
              className="h-12 min-w-[160px] rounded-full border-white/25 bg-white/10 px-7 text-[15px] text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
            >
              Explore Services
            </Button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollTo("#trusted")}
          className="mt-16 flex flex-col items-start gap-1.5 text-white/40 transition hover:text-[#67E8F9] sm:mt-20"
        >
          <Mouse className="h-5 w-5" />
          <span className="text-[11px] font-medium uppercase tracking-wider">Scroll down</span>
        </button>
      </div>
    </section>
  );
}
