import { useState } from "react";
import { cn } from "@/lib/utils";

const steps = [
  {
    num: "01",
    label: "Planning",
    title: "Strategic Planning & Analysis",
    description:
      "We begin by understanding your business goals, audience, and requirements to create a clear strategy, roadmap, and project scope for success.",
  },
  {
    num: "02",
    label: "Design",
    title: "Product & Interface Design",
    description:
      "We craft flows, wireframes, and polished UI so the product feels clear, premium, and ready for real users before engineering begins.",
  },
  {
    num: "03",
    label: "Development",
    title: "Build & Integrate",
    description:
      "Our team ships modern web and mobile foundations with clean architecture, APIs, auth, payments, and the features your launch depends on.",
  },
  {
    num: "04",
    label: "QA",
    title: "Quality Assurance",
    description:
      "We validate flows across devices and edge cases so launches feel stable — with tight feedback loops for fast, confident fixes.",
  },
  {
    num: "05",
    label: "Deployment",
    title: "Launch & Delivery",
    description:
      "We push production-ready releases, store submissions, and handovers so your team can go live with confidence.",
  },
  {
    num: "06",
    label: "Support",
    title: "Iterate & Support",
    description:
      "After launch we stay close — refining based on feedback, improving performance, and shipping the next milestones with you.",
  },
];

export function Process() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#FAFAFA] py-20 dark:bg-background md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl md:mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] dark:text-foreground sm:text-4xl md:text-[2.75rem] md:leading-tight">
            How We Turn Your Idea into a Digital Reality
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#111827]/55 dark:text-muted-foreground sm:text-lg">
            Our comprehensive design and development process is focused on delivering desired
            results efficiently, strategically, and successfully.
          </p>
        </div>

        {/* Desktop accordion — dark panels with white gaps */}
        <div
          className="hidden h-[480px] md:block lg:h-[520px]"
          onMouseLeave={() => setActive(null)}
        >
          <div className="flex h-full gap-3 lg:gap-4">
            {steps.map((step, index) => {
              const isActive = active === index;
              return (
                <button
                  key={step.num}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-[1.25rem] text-left transition-all duration-500 ease-out",
                    isActive
                      ? "flex-[3.2] bg-[#0E7490] shadow-[0_24px_50px_-28px_rgba(14,116,144,0.55)]"
                      : "flex-1 bg-[#111827] hover:bg-[#1a2336]"
                  )}
                >
                  {isActive ? (
                    <div className="flex h-full gap-5 p-7 lg:gap-8 lg:p-9">
                      <div className="flex shrink-0 flex-col justify-between">
                        <span className="text-5xl font-bold tracking-tight text-white lg:text-6xl">
                          {step.num}
                        </span>
                        <span
                          className="pb-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#CFFAFE]"
                          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                        >
                          {step.label}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-center pr-2">
                        <h3 className="text-2xl font-bold tracking-tight text-white lg:text-[1.85rem]">
                          {step.title}
                        </h3>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 lg:text-[15px]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-between py-8 lg:py-10">
                      <span className="text-3xl font-bold tracking-tight text-white/90 lg:text-4xl">
                        {step.num}
                      </span>
                      <span
                        className="text-sm font-semibold tracking-wide text-white/60"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                      >
                        {step.label}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile */}
        <div className="space-y-3 md:hidden">
          {steps.map((step, index) => {
            const isActive = active === index;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActive(isActive ? null : index)}
                className={cn(
                  "w-full rounded-2xl border p-5 text-left transition-all",
                  isActive
                    ? "border-transparent bg-[#0E7490] text-white"
                    : "border-white/10 bg-[#111827] text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl font-bold text-[#67E8F9]">{step.num}</span>
                  <span className="text-sm font-semibold">{step.label}</span>
                </div>
                {isActive && (
                  <div className="mt-4">
                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                      {step.description}
                    </p>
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
