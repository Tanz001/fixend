import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { projects } from "./projectsdata";
import { cn } from "@/lib/utils";

const heroSlugs = [
  "eliva",
  "subterraneus",
  "mz-therapeutic-consultants",
  "leanbloom",
] as const;

const productSlides = heroSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project))
  .map((project) => {
    const cover = project.images.find(
      (img) => typeof img.src === "string" && !img.src.includes(".mp4")
    );
    return {
      slug: project.slug,
      title: project.title.replace(/ App$/, ""),
      tech: project.tech.slice(0, 2).join(" · "),
      image: (cover ?? project.images[0]).src,
    };
  });

export function Hero() {
  const [selected, setSelected] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 3800, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const handleGetStarted = () => {
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }
    ).__lenis;
    const el = document.querySelector("#contact") as HTMLElement | null;
    if (el && lenis) lenis.scrollTo(el, { offset: -72 });
    else el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLearnMore = () => {
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }
    ).__lenis;
    const el = document.querySelector("#about") as HTMLElement | null;
    if (el && lenis) lenis.scrollTo(el, { offset: -72 });
    else el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-background pt-[72px] transition-colors duration-300"
    >
      {/* Light atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 85% 20%, rgba(207,250,254,0.9), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(8,145,178,0.08), transparent 50%)",
        }}
        aria-hidden
      />
      {/* Dark atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 85% 15%, rgba(8,145,178,0.22), transparent 55%), radial-gradient(ellipse 45% 40% at 10% 80%, rgba(8,145,178,0.1), transparent 50%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--foreground) / 0.06) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground) / 0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-72px)] max-w-7xl flex-col justify-center px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="animate-fade-in-up max-w-2xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Fixend
              </p>
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Software that feels{" "}
              <span className="font-serif italic font-medium text-primary">
                clear, fast,
              </span>{" "}
              and built to grow.
            </h1>

            <p className="mb-9 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              We design and ship modern web apps, mobile products, and AI-powered systems for
              founders and teams who care about craft.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                onClick={handleGetStarted}
                className="btn-primary-fixend glow-effect h-12 px-7 text-[15px]"
              >
                Start a project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <button
                type="button"
                onClick={handleLearnMore}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-2 text-[15px] font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Explore the studio
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Products carousel */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute -right-8 top-10 h-40 w-40 rounded-full bg-[#CFFAFE] blur-3xl dark:bg-primary/25" />
            <div className="pointer-events-none absolute -bottom-4 left-4 h-28 w-28 rounded-full bg-primary/20 blur-2xl" />

            <div className="relative">
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">
                  {productSlides.map((slide, index) => (
                    <div
                      key={slide.slug}
                      className="min-w-0 shrink-0 grow-0 basis-full px-1"
                    >
                      <div
                        className={cn(
                          "transition-opacity duration-500",
                          selected === index ? "opacity-100" : "opacity-70"
                        )}
                      >
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="aspect-[4/3] w-full rounded-2xl object-cover object-top shadow-[0_32px_64px_-28px_rgba(17,24,39,0.4)] dark:shadow-[0_32px_64px_-28px_rgba(0,0,0,0.65)]"
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                        />

                        <div className="mt-5 text-center">
                          <p className="text-sm font-semibold tracking-tight text-foreground">
                            {slide.title}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">{slide.tech}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2">
                {productSlides.map((slide, index) => (
                  <button
                    key={slide.slug}
                    type="button"
                    aria-label={`Show ${slide.title}`}
                    aria-current={selected === index}
                    onClick={() => emblaApi?.scrollTo(index)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      selected === index
                        ? "w-7 bg-primary"
                        : "w-1.5 bg-foreground/20 hover:bg-foreground/40"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
