import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getLenis } from "@/lib/scroll";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Reveal, RevealLines } from "./Reveal";
import { getProjectBySlug, getProjectCover, isProjectVideo, projects, type Project } from "./projectsdata";

export function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <>
        <Header />
        <main className="flex min-h-[80svh] flex-col items-center justify-center bg-field px-5 text-center text-white">
          <h1 className="title-lg">Project not found</h1>
          <p className="mt-4 text-lg">The case study you&apos;re looking for doesn&apos;t exist.</p>
          <Link to="/#projects" className="btn btn-coral mt-8">
            Back to projects
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return <CaseStudy key={project.slug} project={project} />;
}

function CaseStudy({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  const media = project.images[active];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const textOn = (p: Project) => (p.theme.text === "white" ? "text-white" : "text-ink");

  return (
    <div className="overflow-x-clip">
      <Header tone={project.theme.text} />
      <main>
        <section style={{ backgroundColor: project.theme.bg }} className={textOn(project)}>
          <div className="wrap pb-40 pt-32 md:pb-72 md:pt-40">
            <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-base font-semibold hover:underline">
              <ArrowLeft className="h-5 w-5" />
              All projects
            </Link>
            <RevealLines as="h1" className="title-xl mt-6 max-w-[14ch]" lines={[project.title]} />
            <div className="mt-8 grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
              <p className="max-w-[36ch] text-xl leading-snug md:text-2xl">{project.tagline}</p>
              <div className="flex flex-wrap items-center gap-3 md:justify-end">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-coral">
                    Visit live site
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Screens" className="wrap relative -mt-28 md:-mt-60">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[1.25rem] bg-ink shadow-[0_40px_80px_-40px_hsl(var(--ink)/0.7)] ring-1 ring-border md:rounded-[1.75rem]"
          >
            <motion.div
              key={media.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {isProjectVideo(media.src) ? (
                <video src={media.src} controls autoPlay loop muted playsInline className="mx-auto max-h-[85svh] w-full object-contain" />
              ) : (
                <img src={media.src} alt={`${project.title}: ${media.label ?? "screen"}`} className="block w-full" />
              )}
            </motion.div>
          </motion.div>

          {project.images.length > 1 && (
            <div className="mt-5 flex flex-wrap gap-2.5">
              {project.images.map((m, i) => (
                <button
                  key={m.src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={cn(
                    "min-h-11 rounded-full border px-5 text-base font-semibold transition-colors",
                    i === active
                      ? "border-foreground bg-foreground text-background"
                      : "hover:border-foreground"
                  )}
                >
                  {m.label ?? `Screen ${i + 1}`}
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="wrap band">
          <Reveal>
            <p className="max-w-[32ch] font-display text-[clamp(1.6rem,3.3vw,3rem)] font-medium leading-[1.15] tracking-[-0.025em] sm:max-w-none">
              {project.summary}
            </p>
          </Reveal>
          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-16">
            {[
              { title: "The problem", text: project.problem },
              { title: "The solution", text: project.solution },
            ].map((b, i) => (
              <Reveal key={b.title} delay={i * 0.1}>
                <h2 className="title-md">{b.title}</h2>
                <p className="lede mt-5">{b.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="band bg-mist">
          <div className="wrap">
            <RevealLines className="title-lg" lines={["Key features"]} />
            <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 0.07}>
                  <dt className="font-display text-xl font-semibold tracking-[-0.015em] md:text-2xl">{f.title}</dt>
                  <dd className="mt-2 text-lg leading-relaxed text-muted-foreground">{f.description}</dd>
                </Reveal>
              ))}
            </dl>
            <div className="mt-16 grid gap-10 border-t border-foreground/20 pt-10 md:grid-cols-2">
              {[
                { title: "Built with", items: project.tech },
                { title: "Runs on", items: project.platforms },
              ].map((g) => (
                <div key={g.title}>
                  <h3 className="text-xl font-semibold">{g.title}</h3>
                  <p className="mt-2 text-lg text-muted-foreground">{g.items.join(", ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Link
          to={`/projects/${next.slug}`}
          style={{ backgroundColor: next.theme.bg }}
          className={cn("group block overflow-hidden", textOn(next))}
        >
          <div className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
            <div>
              <p className="text-xl font-semibold">Next project</p>
              <p className="title-lg mt-3">{next.title}</p>
              <span className="mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-coral text-ink transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-7 w-7" />
              </span>
            </div>
            <img
              src={getProjectCover(next.images).src}
              alt=""
              loading="lazy"
              className="w-full rounded-[1.25rem] transition-transform duration-700 ease-out group-hover:-translate-y-2"
            />
          </div>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
