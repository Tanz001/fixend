import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getProjectCover, projects } from "./projectsdata";

export function Projects() {
  const featured = projects.slice(0, 6);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#FAFAFA] py-20 dark:bg-background md:py-28"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#CFFAFE]/45 blur-3xl dark:bg-primary/10"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#0891B2]">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] dark:text-foreground sm:text-4xl md:text-5xl">
            Projects we&apos;ve{" "}
            <span className="text-[#0891B2]">shipped</span>
          </h2>
          <p className="mt-4 text-base text-[#111827]/55 dark:text-muted-foreground">
            A selection of recent product work across web, mobile, and platforms.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => {
            const cover = getProjectCover(project.images);
            return (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group overflow-hidden rounded-[1.5rem] bg-[#111827] text-white shadow-[0_24px_50px_-28px_rgba(17,24,39,0.5)] transition-transform duration-300 hover:-translate-y-1"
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
                <div className="flex items-start justify-between gap-3 p-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67E8F9]">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-white/55">
                      {project.tagline}
                    </p>
                  </div>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-[#0891B2]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
