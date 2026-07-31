import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const handleGetStarted = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLearnMore = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="brand-surface relative flex min-h-[100svh] items-center overflow-hidden pt-24 md:pt-28"
    >
      <div
        className="pointer-events-none absolute -left-24 top-28 h-72 w-72 rounded-full bg-secondary blur-3xl animate-soft-pulse"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-16 h-96 w-96 rounded-full bg-primary/15 blur-3xl animate-soft-pulse"
        style={{ animationDelay: "2s" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(hsl(var(--primary) / 0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl animate-fade-in-up text-center">
          <h1 className="mb-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Build products that feel{" "}
            <span className="font-serif italic text-primary">effortless</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Fixend designs and develops modern web apps, mobile experiences, and AI-powered
            systems for startups and growing teams.
          </p>

          <div className="mb-14 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button
              size="lg"
              onClick={handleGetStarted}
              className="btn-primary-fixend glow-effect h-12 px-8 text-base"
            >
              Start a project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleLearnMore}
              className="h-12 rounded-full border-[#c5e4f5] bg-white/70 px-8 text-base font-semibold backdrop-blur-sm hover:bg-[#d2ebfa]/50"
            >
              Explore Fixend
            </Button>
          </div>

          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-3 sm:gap-4">
            {[
              { value: "50+", label: "Projects delivered" },
              { value: "4.9★", label: "Client rating" },
              { value: "24/7", label: "Support mindset" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border/60 bg-card/55 px-3 py-4 shadow-sm backdrop-blur-md sm:px-5 sm:py-5"
              >
                <div className="text-xl font-semibold tracking-tight text-primary sm:text-2xl md:text-3xl">
                  {item.value}
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground sm:text-sm">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
