import { useEffect, useState } from "react";
import { ArrowRight, Mouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const rotatingWords = ["websites", "mobile apps", "AI agents", "platforms"];

const trustedClients = [
  {
    name: "Alex M.",
    role: "Founder",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face",
  },
  {
    name: "Sara K.",
    role: "CEO",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face",
  },
  {
    name: "James L.",
    role: "Product Lead",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face",
  },
  {
    name: "Mia R.",
    role: "Operator",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face",
  },
  {
    name: "David C.",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face",
  },
];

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
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-white pt-[72px]">
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpeg"
          alt=""
          className="h-full w-full object-cover object-center"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-72px)] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-xl text-left lg:max-w-2xl">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#111827]/40">
            You do the business, we do the tech
          </p>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#111827] sm:text-5xl md:text-6xl">
            We build better{" "}
            <span
              className={cn(
                "inline-block text-[#0891B2] transition-all duration-300",
                visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              )}
            >
              {rotatingWords[wordIndex]}
            </span>{" "}
            for your business
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#111827]/55 sm:text-lg">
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
              className="h-12 min-w-[160px] rounded-full border-[#111827]/15 bg-white/80 px-7 text-[15px] text-[#111827] backdrop-blur-sm hover:bg-[#CFFAFE]/50"
            >
              Explore Services
            </Button>
          </div>

          <div className="mt-12">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111827]/40">
              Trusted by clients worldwide
            </p>
            <div className="flex items-center">
              <div className="flex -space-x-3">
                {trustedClients.map((client) => (
                  <img
                    key={client.name}
                    src={client.image}
                    alt={client.name}
                    title={`${client.name} · ${client.role}`}
                    className="h-11 w-11 rounded-full border-2 border-white object-cover shadow-md"
                    loading="lazy"
                  />
                ))}
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-[#111827]">40+ clients</p>
                <p className="text-xs text-[#111827]/45">Across US, EU & Middle East</p>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollTo("#trusted")}
          className="mt-14 flex flex-col items-start gap-1.5 text-[#111827]/35 transition hover:text-[#0891B2] sm:mt-16"
        >
          <Mouse className="h-5 w-5" />
          <span className="text-[11px] font-medium uppercase tracking-wider">Scroll down</span>
        </button>
      </div>
    </section>
  );
}
