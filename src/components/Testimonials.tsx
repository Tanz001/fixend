import { useEffect, useRef } from "react";
import { Star, Quote, BadgeCheck } from "lucide-react";
import gsap from "gsap";

const testimonials = [
  {
    name: "Antonis Karaztsaz",
    role: "Client · Greece",
    content:
      "Talented, professional, and creative under pressure. He executed assigned tasks diligently and solved problems with real craft. Highly recommend for app development.",
  },
  {
    name: "Steve Glukh",
    role: "Client · United States",
    content:
      "Pleasure to work with. Professional communication, prompt responses, and great work. Honest and hardworking — we'll keep collaborating on new projects.",
  },
  {
    name: "Connective Mind",
    role: "Client · United States",
    content:
      "Diligent and quick to understand the project. Always attentive to communication and rapidly corrected what was requested. Highly recommended.",
  },
  {
    name: "Gluedme",
    role: "Client · United States",
    content:
      "Very helpful process and faster than expected delivery. Communication was above expectations. Revisions were quick. Great experience start to finish.",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

function TestimonialCard({
  item,
}: {
  item: (typeof testimonials)[number];
}) {
  return (
    <article className="w-[320px] shrink-0 rounded-2xl bg-white p-6 text-left shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] sm:w-[360px]">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <Quote className="h-6 w-6 text-[#0891B2]/70" />
      </div>
      <p className="mb-6 text-sm leading-relaxed text-slate-700">&ldquo;{item.content}&rdquo;</p>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#CFFAFE] text-xs font-bold text-[#0E7490]">
          {getInitials(item.name)}
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-semibold text-slate-900">{item.name}</p>
            <BadgeCheck className="h-4 w-4 text-[#0891B2]" />
          </div>
          <p className="text-xs text-slate-500">{item.role}</p>
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;
    if (!row1 || !row2) return;

    const tween1 = gsap.to(row1, {
      xPercent: -50,
      duration: 40,
      ease: "none",
      repeat: -1,
    });

    const tween2 = gsap.fromTo(
      row2,
      { xPercent: -50 },
      {
        xPercent: 0,
        duration: 45,
        ease: "none",
        repeat: -1,
      }
    );

    const pause = () => {
      tween1.pause();
      tween2.pause();
    };
    const play = () => {
      tween1.play();
      tween2.play();
    };

    row1.parentElement?.addEventListener("mouseenter", pause);
    row1.parentElement?.addEventListener("mouseleave", play);

    return () => {
      tween1.kill();
      tween2.kill();
      row1.parentElement?.removeEventListener("mouseenter", pause);
      row1.parentElement?.removeEventListener("mouseleave", play);
    };
  }, []);

  const loop = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="surface-dark relative overflow-hidden py-24 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "72px 100%",
        }}
      />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#0891B2]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[#CFFAFE]/15 blur-3xl" />

      <div className="relative z-10 mx-auto mb-12 max-w-4xl px-4 text-center sm:px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A5F3FC]">
          Rated 5/5 by clients
        </p>
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          Words of praise from clients
        </h2>
        <p className="mt-2 font-serif text-2xl italic text-[#67E8F9] md:text-3xl">
          about working with us
        </p>
      </div>

      <div className="relative z-10 space-y-5 overflow-hidden">
        <div ref={row1Ref} className="flex w-max gap-5 px-4">
          {loop.map((item, i) => (
            <TestimonialCard key={`a-${item.name}-${i}`} item={item} />
          ))}
        </div>
        <div ref={row2Ref} className="flex w-max gap-5 px-4">
          {[...loop].reverse().map((item, i) => (
            <TestimonialCard key={`b-${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
