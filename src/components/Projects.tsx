import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "./projectsdata";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  [
    { title: "Discovery", text: "Clear problem framing" },
    { title: "Build", text: "Ship-ready features" },
    { title: "Launch", text: "Polished release" },
  ],
  [
    { title: "Bookings", text: "Smooth appointment flow" },
    { title: "Payments", text: "Secure checkout" },
    { title: "Trust", text: "Reviews that convert" },
  ],
  [
    { title: "Care", text: "Patient-first UX" },
    { title: "Realtime", text: "Chat & video ready" },
    { title: "Scale", text: "Cloud-backed stack" },
  ],
];

export function Projects() {
  const navigate = useNavigate();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const cards = gsap.utils.toArray<HTMLElement>(".case-card", stage);
    if (cards.length < 2) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // First card visible; each later card starts fully below and slides up over it
      gsap.set(cards[0], { yPercent: 0 });
      gsap.set(cards.slice(1), { yPercent: 100 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: () => `+=${(cards.length - 1) * window.innerHeight}`,
          scrub: true,
          pin: stage,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Sequential: card 2 covers card 1, then card 3 covers card 2
      cards.slice(1).forEach((card) => {
        tl.to(card, { yPercent: 0, ease: "none", duration: 1 }, ">");
      });

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);
      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => window.removeEventListener("resize", onResize);
    }, track);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="surface-light pb-8 pt-24 dark:bg-background md:pt-28">
      <div className="container mx-auto mb-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Case Studies
          </p>
          <h2 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
            Real businesses.{" "}
            <span className="font-serif italic text-primary">Real products shipped.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Scroll to reveal each case over the last — scroll back to bring the one underneath
            forward again.
          </p>
        </div>
      </div>

      <div
        ref={trackRef}
        style={{ height: `${projects.length * 100}vh` }}
        className="relative"
      >
        <div ref={stageRef} className="relative h-screen overflow-hidden">
          <div className="relative mx-auto h-full max-w-6xl px-4 sm:px-6 lg:px-8">
            {projects.map((project, index) => (
              <div
                key={project.slug}
                className="case-card absolute inset-x-4 top-6 bottom-6 sm:inset-x-6 lg:inset-x-8"
                style={{ zIndex: index + 1 }}
              >
                <article className="h-full overflow-hidden rounded-[1.75rem] border border-[#c5e4f5] bg-[#071525] shadow-[0_28px_70px_-30px_rgba(7,21,37,0.55)] will-change-transform dark:border-border">
                  <div className="grid h-full lg:grid-cols-2">
                    <div className="flex flex-col justify-between overflow-y-auto p-7 text-white md:p-10">
                      <div>
                        <div className="mb-5 flex flex-wrap items-center gap-3 text-sm text-[#9ec9e8]">
                          <span className="font-semibold tracking-wide">
                            CASE {String(index + 1).padStart(2, "0")} of{" "}
                            {String(projects.length).padStart(2, "0")}
                          </span>
                          <span className="text-white/25">•</span>
                          <span>{project.tech.slice(0, 2).join(" • ")}</span>
                        </div>

                        <h3 className="mb-4 text-2xl font-bold leading-tight tracking-tight md:text-4xl">
                          A modern experience for{" "}
                          <span className="font-serif italic text-[#9fd0f0]">
                            {project.title.toLowerCase()}
                          </span>
                        </h3>

                        <p className="max-w-md text-sm leading-relaxed text-white/70 md:text-base">
                          {project.summary}
                        </p>

                        <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                          {(highlights[index] || highlights[0]).map((item) => (
                            <div key={item.title}>
                              <p className="text-sm font-semibold text-[#9fd0f0]">{item.title}</p>
                              <p className="mt-1 text-xs text-white/55">{item.text}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
                        <div>
                          <p className="text-xs uppercase tracking-wider text-white/45">
                            The outcome
                          </p>
                          <p className="mt-1 text-sm text-white/80">
                            A polished product experience ready for real users.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate(`/projects/${project.slug}`)}
                          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#d2ebfa] px-5 text-sm font-semibold text-[#071525] transition hover:bg-white"
                        >
                          View case
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#d2ebfa] via-[#e8f5fc] to-[#b8daf0] p-6 md:min-h-0 md:p-10">
                      <div
                        className="absolute inset-0 opacity-30"
                        style={{
                          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
                          backgroundSize: "18px 18px",
                        }}
                      />
                      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-3 shadow-2xl backdrop-blur-sm">
                        <img
                          src={project.images[0]}
                          alt={project.title}
                          className="aspect-[4/3] w-full rounded-xl object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
