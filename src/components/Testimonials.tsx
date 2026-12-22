import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const stock = (id: string) => (width: number, height: number) =>
  `https://images.unsplash.com/photo-${id}?w=${width}&h=${height}&fit=crop&crop=faces&q=80&auto=format`;

type Testimonial = {
  name: string;
  place: string;
  content: string;
  /** The client's own photo, e.g. "/clients/steve.webp". Takes over from the stock one. */
  photo?: string;
  /** Stand-in stock photo of a model, not of the client */
  placeholder: (width: number, height: number) => string;
};

const testimonials: Testimonial[] = [
  {
    name: "Antonis Karaztsaz",
    place: "Greece",
    content:
      "Talented, professional, and creative under pressure. He executed assigned tasks diligently and solved problems with real craft. Highly recommend for app development.",
    placeholder: stock("1507003211169-0a1dd7228f2d"),
  },
  {
    name: "Steve Glukh",
    place: "United States",
    content:
      "Pleasure to work with. Professional communication, prompt responses, and great work. Honest and hardworking — we'll keep collaborating on new projects.",
    placeholder: stock("1472099645785-5658abf4ff4e"),
  },
  {
    name: "Connective Mind",
    place: "United States",
    content:
      "Diligent and quick to understand the project. Always attentive to communication and rapidly corrected what was requested. Highly recommended.",
    placeholder: stock("1494790108377-be9c29b29330"),
  },
  {
    name: "Gluedme",
    place: "United States",
    content:
      "Very helpful process and faster than expected delivery. Communication was above expectations. Revisions were quick. Great experience start to finish.",
    placeholder: stock("1438761681033-6461ffad8d80"),
  },
];

const wipe = [0.65, 0, 0.2, 1] as const;
const settle = [0.22, 1, 0.36, 1] as const;
const quoteType =
  "col-start-1 row-start-1 font-display text-[clamp(1.6rem,3.1vw,3.1rem)] font-medium leading-[1.14] tracking-[-0.028em]";

export function Testimonials() {
  const [[active, direction], setState] = useState<[number, 1 | -1]>([0, 1]);
  const item = testimonials[active];

  const show = (i: number) => i !== active && setState([i, i > active ? 1 : -1]);
  const step = (by: 1 | -1) =>
    setState([(active + by + testimonials.length) % testimonials.length, by]);

  return (
    <section id="testimonials" className="band bg-field text-white">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-[1.75rem] bg-ink sm:aspect-[4/3] lg:aspect-auto lg:h-[min(76svh,680px)]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={item.name}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ clipPath: d > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }),
                  shown: { clipPath: "inset(0% 0% 0% 0%)" },
                  // Stays underneath until the new photo has covered it
                  exit: { opacity: 0.99 },
                }}
                initial="enter"
                animate="shown"
                exit="exit"
                transition={{ duration: 0.9, ease: wipe }}
                className="absolute inset-0"
              >
                <motion.img
                  src={item.photo ?? item.placeholder(1000, 1200)}
                  alt={item.photo ? item.name : ""}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.3, ease: settle }}
                  className="h-full w-full object-cover object-[50%_25%]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {!item.photo && <p className="mt-3 text-base text-white/80">Placeholder photo</p>}
        </div>

        <div className="flex flex-col justify-between gap-10">
          <h2 className="title-md">Words of praise from clients</h2>

          <figure>
            {/* Hidden copies share the grid cell, so the layout keeps the height of the longest quote */}
            <div className="grid">
              {testimonials.map((t) => (
                <p key={t.name} aria-hidden="true" className={cn(quoteType, "invisible")}>
                  “{t.content}”
                </p>
              ))}
              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote
                  key={item.name}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.22 }}
                  className={quoteType}
                >
                  {`“${item.content}”`.split(" ").map((w, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 + i * 0.018, ease: settle }}
                      className="inline-block whitespace-pre"
                    >
                      {w}{" "}
                    </motion.span>
                  ))}
                </motion.blockquote>
              </AnimatePresence>
            </div>
            <figcaption className="mt-8" aria-live="polite">
              <span className="block text-2xl font-semibold">{item.name}</span>
              <span className="block text-lg text-white/80">{item.place}</span>
            </figcaption>
          </figure>

          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex gap-3">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => show(i)}
                  aria-pressed={i === active}
                  aria-label={`Quote from ${t.name}`}
                  className={cn(
                    "h-16 w-16 overflow-hidden rounded-2xl transition-[box-shadow,opacity] duration-300 sm:h-20 sm:w-20",
                    i === active
                      ? "shadow-[0_0_0_4px_hsl(var(--field)),0_0_0_7px_hsl(var(--coral))]"
                      : "opacity-60 hover:opacity-100"
                  )}
                >
                  <img
                    src={t.photo ?? t.placeholder(200, 200)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {[
                { by: -1 as const, label: "Previous quote", Icon: ArrowLeft },
                { by: 1 as const, label: "Next quote", Icon: ArrowRight },
              ].map(({ by, label, Icon }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => step(by)}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-coral text-ink transition-colors hover:bg-white"
                >
                  <Icon className="h-6 w-6" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
