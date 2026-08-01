import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import {
  getProjectBySlug,
  getProjectCover,
  isProjectVideo,
  projects,
  type ProjectImage,
} from "./projectsdata";
import { cn } from "@/lib/utils";

export function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [mainMedia, setMainMedia] = useState<ProjectImage | undefined>(undefined);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMainMedia(project?.images?.[0]);
  }, [project]);

  const related = useMemo(() => {
    if (!project) return [];
    return projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-svh bg-white text-[#111827]">
        <Header />
        <div className="mx-auto max-w-3xl px-4 pb-24 pt-28 text-center">
          <h1 className="text-2xl font-bold">Project not found</h1>
          <p className="mt-3 text-[#111827]/55">
            The case study you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            to="/#projects"
            className="btn-primary-fixend mt-8 inline-flex h-11 items-center px-5 text-sm"
          >
            Back to projects
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const active = mainMedia ?? project.images[0];

  return (
    <div className="min-h-svh bg-white text-[#111827]">
      <Header />

      <main className="pt-[72px]">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Link
            to="/#projects"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#111827]/50 transition-colors hover:text-[#0891B2]"
          >
            <ArrowLeft className="h-4 w-4" />
            All projects
          </Link>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0891B2]">
            {project.category}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#111827]/55">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {project.platforms.map((platform) => (
              <span
                key={platform}
                className="rounded-full border border-[#111827]/10 bg-[#FAFAFA] px-3 py-1.5 text-xs font-medium text-[#111827]/70"
              >
                {platform}
              </span>
            ))}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0891B2] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0E7490]"
              >
                Visit live site
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* Gallery */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#111827]/08 bg-[#FAFAFA]">
            <div className="aspect-[16/10] w-full">
              {active && isProjectVideo(active.src) ? (
                <video
                  key={active.src}
                  src={active.src}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : active ? (
                <img
                  src={active.src}
                  alt={active.label ?? `${project.title} screenshot`}
                  className="h-full w-full object-contain object-top"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#111827]/40">
                  Screenshots coming soon
                </div>
              )}
            </div>
            {active?.label && (
              <div className="border-t border-[#111827]/06 px-5 py-3">
                <p className="text-sm font-medium text-[#0E7490]">{active.label}</p>
              </div>
            )}
          </div>

          {project.images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {project.images.map((media, i) => {
                const selected = media.src === active.src;
                return (
                  <button
                    key={`${project.slug}-thumb-${i}`}
                    type="button"
                    onClick={() => setMainMedia(media)}
                    className={cn(
                      "h-20 w-32 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                      selected
                        ? "border-[#0891B2]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    )}
                    aria-label={media.label ?? `View screenshot ${i + 1}`}
                  >
                    {isProjectVideo(media.src) ? (
                      <video src={media.src} muted className="h-full w-full object-cover" />
                    ) : (
                      <img src={media.src} alt="" className="h-full w-full object-cover" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Overview */}
          <section className="mt-14 border-t border-[#111827]/08 pt-12">
            <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#111827]/60 sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-[#111827]">
                  The problem
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#111827]/60">
                  {project.problem}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-[#111827]">
                  The solution
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#111827]/60">
                  {project.solution}
                </p>
              </div>
            </div>
          </section>

          {/* Features — bullets */}
          <section className="mt-14 border-t border-[#111827]/08 pt-12">
            <h2 className="text-2xl font-bold tracking-tight">Key features</h2>
            <ul className="mt-6 space-y-4">
              {project.features.map((feature) => (
                <li key={feature.title} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0891B2]" />
                  <div>
                    <p className="font-semibold tracking-tight text-[#111827]">
                      {feature.title}
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#111827]/55">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech */}
          <section className="mt-14 border-t border-[#111827]/08 pt-12">
            <h2 className="text-2xl font-bold tracking-tight">Tech stack</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#111827]/10 bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#111827]/75"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Related */}
          <section className="mt-14 border-t border-[#111827]/08 pt-12 pb-8">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight">More work</h2>
              <Link
                to="/#projects"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0E7490] hover:text-[#0891B2]"
              >
                View all
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {related.map((item) => {
                const cover = getProjectCover(item.images);
                return (
                  <Link
                    key={item.slug}
                    to={`/projects/${item.slug}`}
                    className="group overflow-hidden rounded-2xl border border-[#111827]/08 bg-white transition-shadow hover:shadow-md"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#FAFAFA]">
                      {cover && (
                        <img
                          src={cover.src}
                          alt={item.title}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0891B2]">
                        {item.category}
                      </p>
                      <h3 className="mt-1 text-base font-semibold tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
