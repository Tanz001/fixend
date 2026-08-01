import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { getProjectCover, projects } from "./projectsdata";

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  const cover = getProjectCover(project.images);
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group w-[280px] shrink-0 overflow-hidden rounded-[1.35rem] bg-[#111827] shadow-[0_20px_45px_-25px_rgba(17,24,39,0.5)] transition-transform duration-300 hover:-translate-y-1 sm:w-[320px]"
    >
      <div className="aspect-[4/3] overflow-hidden bg-[#0f172a]">
        {cover && (
          <img
            src={cover.src}
            alt={project.title}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
        )}
      </div>
    </Link>
  );
}

export function Projects() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const row1 = projects;
  const row2 = [...projects].reverse();

  useEffect(() => {
    const row1El = row1Ref.current;
    const row2El = row2Ref.current;
    if (!row1El || !row2El) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Row 1: left → right visually means content moves right, so animate from -50% to 0
    // Actually typical marquees:
    // - "moving left to right" for first row = items travel L→R = tween xPercent from -50 to 0 (or from 0 to 50)
    // Looking at testimonials: row1 goes xPercent -50 (moves left), row2 goes from -50 to 0 (moves right)
    // User asked: first row left to right, second right to left
    // Left to right = content moves rightward = x increases = from -50% to 0
    // Right to left = content moves leftward = x decreases = to -50%

    const tween1 = gsap.fromTo(
      row1El,
      { xPercent: -50 },
      {
        xPercent: 0,
        duration: 45,
        ease: "none",
        repeat: -1,
      }
    );

    const tween2 = gsap.to(row2El, {
      xPercent: -50,
      duration: 40,
      ease: "none",
      repeat: -1,
    });

    const pause = () => {
      tween1.pause();
      tween2.pause();
    };
    const play = () => {
      tween1.play();
      tween2.play();
    };

    const section = row1El.closest("section");
    section?.addEventListener("mouseenter", pause);
    section?.addEventListener("mouseleave", play);

    return () => {
      tween1.kill();
      tween2.kill();
      section?.removeEventListener("mouseenter", pause);
      section?.removeEventListener("mouseleave", play);
    };
  }, []);

  const loop1 = [...row1, ...row1];
  const loop2 = [...row2, ...row2];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#FAFAFA] py-20 dark:bg-background md:py-28"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#CFFAFE]/50 blur-3xl dark:bg-primary/10"
        aria-hidden
      />

      <div className="relative mx-auto mb-12 max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#0891B2]">
          Portfolio
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-[#111827] dark:text-foreground sm:text-4xl md:text-5xl">
          Projects we&apos;ve{" "}
          <span className="text-[#0891B2]">shipped</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-[#111827]/55 dark:text-muted-foreground">
          A living strip of real products — hover to pause, click to open a case study.
        </p>
      </div>

      <div className="relative space-y-5">
        <div className="overflow-hidden">
          <div ref={row1Ref} className="flex w-max gap-5 px-4">
            {loop1.map((project, i) => (
              <ProjectCard key={`r1-${project.slug}-${i}`} project={project} />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div ref={row2Ref} className="flex w-max gap-5 px-4">
            {loop2.map((project, i) => (
              <ProjectCard key={`r2-${project.slug}-${i}`} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
