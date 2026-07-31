import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export function WhyFixend() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;

    const words = text.querySelectorAll(".why-word");

    const ctx = gsap.context(() => {
      gsap.set(words, { opacity: 0.18 });

      gsap.to(words, {
        opacity: 1,
        stagger: 0.04,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          end: "bottom 45%",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const copy =
    "We help founders and growing teams ship modern products with strategic design, solid engineering, and AI where it actually helps. Every build is engineered to feel clear, convert better, and stay maintainable as you scale.";

  return (
    <section
      id="why"
      ref={sectionRef}
      className="surface-white relative overflow-hidden py-24 dark:bg-background md:py-32"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Why Fixend
            </p>
          </div>

          <p
            ref={textRef}
            className="text-3xl font-medium leading-[1.25] tracking-tight text-foreground md:text-5xl md:leading-[1.2]"
          >
            {copy.split(" ").map((word, i) => {
              const accent = ["ship", "modern", "design,", "engineering,", "AI", "scale."].includes(
                word
              );
              return (
                <span
                  key={`${word}-${i}`}
                  className={`why-word inline-block pr-[0.28em] ${
                    accent ? "font-serif italic text-primary" : ""
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button
              size="lg"
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="btn-primary-fixend h-12 px-7"
            >
              Book a call
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <p className="text-sm text-muted-foreground">
              Trusted by founders & teams shipping real products.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
