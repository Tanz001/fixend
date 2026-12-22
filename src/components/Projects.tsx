import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getProjectCover, projects, type Project } from "./projectsdata";
import { Reveal, RevealLines } from "./Reveal";

const featured = projects.slice(0, 4);
const more = projects.slice(4);

function StackCard({
  project,
  index,
  progress,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
}) {
  const reduced = useReducedMotion();
  // Cards underneath shrink slightly as later ones slide over them
  const target = reduced ? 1 : 1 - (featured.length - 1 - index) * 0.035;
  const scale = useTransform(progress, [index / featured.length, 1], [1, target]);
  const cover = getProjectCover(project.images);

  return (
    <div className="stack-item" style={{ paddingTop: index * 12 }}>
      <motion.div style={{ scale, transformOrigin: "50% 0%" }}>
        <Link
          to={`/projects/${project.slug}`}
          style={{ backgroundColor: project.theme.bg }}
          className={cn(
            "stack-card group grid overflow-hidden rounded-[1.75rem] ring-1 ring-border min-[900px]:grid-cols-[0.8fr_1.2fr]",
            project.theme.text === "white" ? "text-white" : "text-ink"
          )}
        >
          <div className="order-2 flex flex-col justify-between gap-8 p-6 sm:p-9 min-[900px]:order-1 lg:p-12">
            <div>
              <h3 className="font-display text-[clamp(2rem,4vw,4rem)] font-semibold leading-none tracking-[-0.035em]">
                {project.title}
              </h3>
              <p className="mt-5 max-w-[34ch] text-lg leading-snug lg:text-xl">{project.tagline}</p>
            </div>
            <div className="flex items-end justify-between gap-6">
              <ul className="space-y-1 text-base">
                {project.platforms.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-coral text-ink transition-transform duration-500 group-hover:rotate-45 lg:h-[4.5rem] lg:w-[4.5rem]">
                <ArrowUpRight className="h-7 w-7" />
              </span>
            </div>
          </div>
          <div className="order-1 aspect-[4/3] min-h-0 overflow-hidden min-[900px]:order-2 min-[900px]:aspect-auto">
            <img
              src={cover.src}
              alt={`${project.title} product screens`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="projects" className="pb-20 md:pb-32">
      <div className="wrap">
        <div className="mb-10 grid items-end gap-6 md:mb-14 md:grid-cols-[1.4fr_1fr]">
          <RevealLines className="title-xl" lines={["Projects", "we’ve shipped"]} />
          <Reveal delay={0.15}>
            <p className="lede md:pb-2">
              A selection of recent product work across web, mobile, and platforms.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="space-y-6">
          {featured.map((p, i) => (
            <StackCard key={p.slug} project={p} index={i} progress={scrollYProgress} />
          ))}
        </div>

        <div className="mt-16 grid items-center gap-10 md:mt-28 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <ul className="border-t">
            {more.map((p, i) => (
              <li key={p.slug} className="border-b">
                <Link
                  to={`/projects/${p.slug}`}
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  className="group flex items-center justify-between gap-6 py-7 md:py-9"
                >
                  <span className="transition-transform duration-500 ease-out group-hover:translate-x-3">
                    <span className="title-md block">{p.title}</span>
                    <span className="mt-2 block text-base text-muted-foreground md:text-lg">
                      {p.tagline}
                    </span>
                  </span>
                  <ArrowUpRight className="h-7 w-7 shrink-0 text-primary transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              </li>
            ))}
          </ul>
          <div
            aria-hidden="true"
            className="relative hidden aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:block"
          >
            {more.map((p, i) => (
              <div
                key={p.slug}
                style={{
                  backgroundColor: p.theme.bg,
                  clipPath: i <= hovered ? "inset(0 0 0% 0)" : "inset(100% 0 0% 0)",
                }}
                className="absolute inset-0 transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <img
                  src={getProjectCover(p.images).src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
