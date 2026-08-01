import { useState } from "react";
import { ArrowRight, Smartphone, Globe, Brain, Cloud } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    id: "web",
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites and scalable web applications built for speed, clarity, and conversion — from marketing sites to full platforms.",
  },
  {
    id: "app",
    icon: Smartphone,
    title: "App Development",
    description:
      "Cross-platform iOS and Android products with polished UX, realtime features, and store-ready delivery.",
  },
  {
    id: "ai",
    icon: Brain,
    title: "AI Solutions",
    description:
      "Practical AI features — assistants, automation, and model integrations that unlock real value for your users.",
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud & Scale",
    description:
      "Reliable infrastructure, auth, payments, and monitoring so your product stays fast as you grow.",
  },
];

export function Services() {
  const [active, setActive] = useState<string | null>(null);

  const scrollToContact = () => {
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }
    ).__lenis;
    const el = document.querySelector("#contact") as HTMLElement | null;
    if (el && lenis) lenis.scrollTo(el, { offset: -72 });
    else el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#FAFAFA] py-20 dark:bg-background md:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] dark:text-foreground sm:text-4xl md:text-[2.75rem] md:leading-tight">
            Customized Services Designed for Your Business
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#111827]/55 dark:text-muted-foreground sm:text-lg">
            From MVPs to enterprise platforms — we design, build, and ship the product surfaces
            your team needs to grow.
          </p>
        </div>

        {/* Desktop — detail panel slides up from below */}
        <div
          className="hidden items-start gap-4 md:flex lg:gap-5"
          onMouseLeave={() => setActive(null)}
        >
          {services.map((service) => {
            const isActive = active === service.id;
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                type="button"
                onMouseEnter={() => setActive(service.id)}
                onFocus={() => setActive(service.id)}
                className={cn(
                  "relative flex-1 overflow-hidden rounded-[1.5rem] border text-left transition-all duration-500 ease-out",
                  isActive
                    ? "min-h-[440px] border-transparent shadow-[0_28px_60px_-30px_rgba(17,24,39,0.55)]"
                    : "min-h-[320px] border-[#0891B2]/20 bg-white dark:border-border dark:bg-card lg:min-h-[340px]"
                )}
              >
                {/* Collapsed face */}
                <div
                  className={cn(
                    "flex h-full min-h-[320px] flex-col items-center px-5 py-10 transition-opacity duration-300 lg:min-h-[340px]",
                    isActive ? "opacity-0" : "opacity-100"
                  )}
                >
                  <div className="mt-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#0891B2]/25 text-[#0891B2] dark:border-primary/30 dark:text-primary lg:h-24 lg:w-24">
                    <Icon className="h-10 w-10 lg:h-11 lg:w-11" strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-1 items-end pb-2">
                    <h3 className="text-center text-base font-bold tracking-tight text-[#111827] dark:text-foreground lg:text-lg">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Active panel — rises from below */}
                <div
                  className={cn(
                    "absolute inset-0 flex flex-col justify-between bg-[#111827] p-7 text-white transition-transform duration-500 ease-out lg:p-8",
                    isActive ? "translate-y-0" : "translate-y-full"
                  )}
                >
                  <div>
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 text-white lg:h-[4.5rem] lg:w-[4.5rem]">
                      <Icon className="h-8 w-8 lg:h-9 lg:w-9" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold tracking-tight lg:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-white/65 lg:text-[15px]">
                      {service.description}
                    </p>
                  </div>
                  <span
                    role="link"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToContact();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") scrollToContact();
                    }}
                    className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:gap-2.5"
                  >
                    View details
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile */}
        <div className="grid gap-3 sm:grid-cols-2 md:hidden">
          {services.map((service) => {
            const isActive = active === service.id;
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActive(isActive ? null : service.id)}
                className={cn(
                  "relative min-h-[220px] overflow-hidden rounded-[1.35rem] border text-left transition-all",
                  isActive
                    ? "border-transparent bg-[#111827] text-white"
                    : "border-[#0891B2]/20 bg-white dark:border-border dark:bg-card"
                )}
              >
                {!isActive ? (
                  <div className="flex h-full min-h-[220px] flex-col items-center p-6">
                    <div className="mt-2 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#0891B2]/25 text-[#0891B2]">
                      <Icon className="h-8 w-8" strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-1 items-end">
                      <h3 className="text-center text-base font-bold tracking-tight">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                ) : (
                  <div className="animate-in slide-in-from-bottom-4 flex min-h-[260px] flex-col justify-between p-6 duration-300">
                    <div>
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20">
                        <Icon className="h-7 w-7" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-lg font-bold tracking-tight">{service.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/65">
                        {service.description}
                      </p>
                    </div>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToContact();
                      }}
                    >
                      View details
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
