import { X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";

const typical = [
  "Built to look busy, not convert",
  "Slow delivery and unclear ownership",
  "Generic templates with weak UX",
  "No path from idea to launched product",
  "Hard to maintain once handed off",
];

const fixend = [
  "Designed around real user goals",
  "Clear timelines and hands-on founders",
  "Custom product UI that feels modern",
  "End-to-end build: design → ship → support",
  "Clean code and documentation you can grow",
];

export function Problem() {
  return (
    <section
      id="approach"
      className="surface-dark relative overflow-hidden py-24 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(210,235,250,0.12) 1px, transparent 1px)",
          backgroundSize: "72px 100%",
        }}
      />
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#d2ebfa]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            align="center"
            tone="dark"
            eyebrow="The problem"
            title={
              <>
                Most products look fine —{" "}
                <span className="font-serif italic text-[#9fd0f0]">but stall growth</span>
              </>
            }
            description="A pretty screen isn't a strategy. Without clear UX, solid engineering, and a path to launch, it's just another unfinished build."
          />

          <div className="grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm md:p-8">
              <h3 className="mb-6 text-xl font-semibold text-white">The typical build</h3>
              <ul className="space-y-4">
                {typical.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/65">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-400/15 text-red-300">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-center">
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#9fd0f0]">
                vs
              </span>
            </div>

            <div className="rounded-[1.75rem] border border-[#d2ebfa]/25 bg-[#d2ebfa]/10 p-7 backdrop-blur-sm md:p-8">
              <h3 className="mb-6 text-xl font-semibold text-white">The Fixend way</h3>
              <ul className="space-y-4">
                {fixend.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/85">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d2ebfa] text-[#071525]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="rounded-full bg-[#d2ebfa] px-7 font-semibold text-[#071525] hover:bg-white"
            >
              Fix my product
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
