import { ArrowRight, Smartphone, Globe, Brain, Cloud, Check } from "lucide-react";

const services = [
  {
    id: "web",
    icon: Globe,
    title: "Web Development",
    summary: "Fast, conversion-focused websites and web apps.",
    description:
      "Custom websites and scalable platforms built for speed, clarity, and growth — from marketing sites to full products.",
    points: ["React & modern stacks", "API & backend builds", "E-commerce ready"],
  },
  {
    id: "app",
    icon: Smartphone,
    title: "App Development",
    summary: "Polished iOS & Android products that feel native.",
    description:
      "Cross-platform mobile apps with realtime features, store-ready delivery, and UX teams actually enjoy using.",
    points: ["React Native", "Store launches", "Push & realtime"],
  },
  {
    id: "ai",
    icon: Brain,
    title: "AI Solutions",
    summary: "Practical AI that automates work and unlocks insight.",
    description:
      "Assistants, automation, and model integrations designed around real workflows — not demos that never ship.",
    points: ["AI assistants", "Automation flows", "Model integration"],
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud & Scale",
    summary: "Reliable infrastructure that stays fast as you grow.",
    description:
      "Auth, payments, monitoring, and cloud architecture so your product stays stable under real usage.",
    points: ["Firebase & AWS", "Auth & payments", "Monitoring"],
  },
];

export function Services() {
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
            Four focused capabilities — clear scope, strong craft, and delivery you can trust.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="group flex flex-col rounded-[1.5rem] border border-[#0891B2]/15 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(17,24,39,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0891B2]/35 hover:shadow-[0_28px_55px_-30px_rgba(8,145,178,0.35)] dark:border-border dark:bg-card sm:p-7"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#CFFAFE] text-[#0E7490] transition-colors group-hover:bg-[#0891B2] group-hover:text-white dark:bg-primary/15 dark:text-primary">
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </div>

                <h3 className="text-xl font-bold tracking-tight text-[#111827] dark:text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#0891B2]">{service.summary}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#111827]/55 dark:text-muted-foreground">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#111827]/06 pt-5 dark:border-border">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-sm text-[#111827]/70 dark:text-muted-foreground"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#CFFAFE] text-[#0E7490] dark:bg-primary/15 dark:text-primary">
                        <Check className="h-3 w-3" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7490] transition-all hover:gap-2.5 hover:text-[#0891B2] dark:text-primary"
                >
                  View details
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
