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
      <div className="min-h-svh bg-[#FAFAFA] text-[#111827] dark:bg-background dark:text-foreground">
        <Header />
        <div className="mx-auto max-w-3xl px-4 pb-24 pt-28 text-center">
          <h1 className="text-2xl font-bold">Project not found</h1>
          <p className="mt-3 text-[#111827]/55 dark:text-muted-foreground">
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
    <div className="min-h-svh bg-[#FAFAFA] text-[#111827] dark:bg-background dark:text-foreground">
      <Header />

      <main className="pt-[72px]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#111827] text-white">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 90% 10%, rgba(8,145,178,0.45), transparent 50%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(207,250,254,0.12), transparent 45%)",
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "linear-gradient(to bottom, black, transparent)",
            }}
            aria-hidden
          />

          <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <Link
              to="/#projects"
              className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-white/55 transition-colors hover:text-[#A5F3FC]"
            >
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>

            <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#0891B2] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    Case study
                  </span>
                  <span className="text-sm text-[#A5F3FC]">{project.category}</span>
                </div>

                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                  {project.title}
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">
                  {project.tagline}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {project.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#CFFAFE] backdrop-blur-sm"
                    >
                      {platform}
                    </span>
                  ))}
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#0891B2] px-6 text-sm font-semibold text-white transition hover:bg-[#0E7490]"
                  >
                    Visit {project.title}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                {project.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="bg-[#111827]/80 px-4 py-5 backdrop-blur-sm sm:px-5"
                  >
                    <p className="text-sm font-semibold text-[#67E8F9]">{item.title}</p>
                    <p className="mt-1.5 text-xs leading-snug text-white/55">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#CFFAFE]/70 via-[#FAFAFA] to-[#FAFAFA] dark:from-primary/10 dark:via-background dark:to-background">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
            <div className="overflow-hidden rounded-[1.75rem] border border-[#0891B2]/15 bg-white shadow-[0_40px_80px_-36px_rgba(14,116,144,0.45)] dark:border-border dark:bg-card dark:shadow-[0_40px_80px_-36px_rgba(0,0,0,0.6)]">
              <div className="aspect-[16/10] w-full bg-[#111827]/[0.03] dark:bg-muted">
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
                  <div className="flex h-full items-center justify-center text-sm text-[#111827]/45">
                    Screenshots coming soon
                  </div>
                )}
              </div>
              {active?.label && (
                <div className="border-t border-[#0891B2]/10 px-5 py-3 dark:border-border">
                  <p className="text-sm font-medium text-[#0E7490] dark:text-primary">
                    {active.label}
                  </p>
                </div>
              )}
            </div>

            {project.images.length > 1 && (
              <div className="mt-5 flex gap-3 overflow-x-auto pb-1">
                {project.images.map((media, i) => {
                  const selected = media.src === active.src;
                  return (
                    <button
                      key={`${project.slug}-thumb-${i}`}
                      type="button"
                      onClick={() => setMainMedia(media)}
                      className={cn(
                        "relative shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                        selected
                          ? "border-[#0891B2] shadow-[0_8px_20px_-8px_rgba(8,145,178,0.7)]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      )}
                      aria-label={media.label ?? `View screenshot ${i + 1}`}
                    >
                      <div className="h-20 w-32 overflow-hidden">
                        {isProjectVideo(media.src) ? (
                          <video
                            src={media.src}
                            muted
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <img
                            src={media.src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      {media.label && (
                        <p
                          className={cn(
                            "px-2 py-1.5 text-center text-[10px] font-semibold uppercase tracking-wide",
                            selected
                              ? "bg-[#0891B2] text-white"
                              : "bg-[#111827]/5 text-[#111827]/60 dark:bg-muted dark:text-muted-foreground"
                          )}
                        >
                          {media.label.replace(/ dashboard$/i, "")}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Overview */}
        <section className="bg-[#FAFAFA] dark:bg-background">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mb-12 max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#0891B2]">
                Overview
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                What we{" "}
                <span className="font-serif italic font-medium text-[#0891B2]">built</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-[#111827]/60 dark:text-muted-foreground">
                {project.summary}
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <article className="relative overflow-hidden rounded-[1.75rem] bg-[#111827] p-8 text-white sm:p-10">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#0891B2]/30 blur-3xl"
                  aria-hidden
                />
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#67E8F9]">
                  The problem
                </p>
                <h3 className="mb-5 text-2xl font-semibold tracking-tight">
                  What was broken
                </h3>
                <p className="relative text-[15px] leading-relaxed text-white/70">
                  {project.problem}
                </p>
              </article>

              <article className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#CFFAFE] via-[#E0F7FA] to-[#A5F3FC] p-8 text-[#111827] sm:p-10 dark:from-primary/25 dark:via-primary/15 dark:to-primary/10 dark:text-foreground">
                <div
                  className="pointer-events-none absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-[#0891B2]/25 blur-3xl"
                  aria-hidden
                />
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0E7490] dark:text-primary">
                  The solution
                </p>
                <h3 className="mb-5 text-2xl font-semibold tracking-tight">
                  How Fixend solved it
                </h3>
                <p className="relative text-[15px] leading-relaxed text-[#111827]/70 dark:text-muted-foreground">
                  {project.solution}
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="relative overflow-hidden bg-[#111827] text-white">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 10% 0%, rgba(8,145,178,0.35), transparent 50%), radial-gradient(ellipse 40% 40% at 100% 100%, rgba(207,250,254,0.08), transparent 40%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#67E8F9]">
                Capabilities
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Key{" "}
                <span className="font-serif italic font-medium text-[#A5F3FC]">features</span>
              </h2>
              <p className="mt-4 text-white/55">
                The product surface that makes the workflow clear for every role.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((feature, index) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-[#0891B2]/50 hover:bg-[#0891B2]/10"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0891B2] text-xs font-bold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[15px] font-semibold tracking-tight text-white">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-white/55">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Tech */}
        <section className="border-y border-[#0891B2]/15 bg-gradient-to-r from-[#CFFAFE] via-[#E0F7FA] to-[#CFFAFE] dark:border-border dark:from-primary/15 dark:via-background dark:to-primary/15">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#0E7490] dark:text-primary">
              Stack
            </p>
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-[#111827] dark:text-foreground">
              Tech stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#111827] px-4 py-2.5 text-sm font-medium text-[#CFFAFE] shadow-sm dark:bg-card dark:text-primary dark:ring-1 dark:ring-primary/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Related */}
        <section className="bg-[#FAFAFA] dark:bg-background">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#0891B2]">
                  Continue exploring
                </p>
                <h2 className="text-3xl font-bold tracking-tight">More work</h2>
              </div>
              <Link
                to="/#projects"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0E7490] transition-colors hover:text-[#0891B2] dark:text-primary"
              >
                View all
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => {
                const cover = getProjectCover(item.images);
                return (
                  <Link
                    key={item.slug}
                    to={`/projects/${item.slug}`}
                    className="group overflow-hidden rounded-[1.5rem] bg-[#111827] text-white shadow-[0_24px_50px_-28px_rgba(17,24,39,0.55)] transition-transform hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#0f172a]">
                      {cover && (
                        <img
                          src={cover.src}
                          alt={item.title}
                          className="h-full w-full object-cover object-top opacity-95 transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67E8F9]">
                        {item.category}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-white/55">
                        {item.tagline}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-[#0E7490]">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 80% 20%, rgba(207,250,254,0.35), transparent 40%), radial-gradient(circle at 10% 80%, rgba(17,24,39,0.25), transparent 45%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Want something like {project.title}?
              </h2>
              <p className="mt-2 max-w-lg text-white/75">
                Tell us about your product — we&apos;ll help you design, build, and ship it.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-white/40 bg-transparent px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Visit live site
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <Link
                to="/#contact"
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#0E7490] shadow-lg transition hover:bg-[#CFFAFE]"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
