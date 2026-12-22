import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { scrollToTarget } from "@/lib/scroll";
import { AiScene, AppScene, CloudScene, WebScene } from "./ServiceScenes";
import { Reveal, RevealLines } from "./Reveal";

const services = [
  {
    id: "web",
    title: "Web development",
    summary: "Fast, conversion-focused websites and web apps.",
    description:
      "Custom websites and scalable platforms built for speed, clarity, and growth, from marketing sites to full products.",
    points: ["React and modern stacks", "API and backend builds", "E-commerce ready"],
    cta: "Start a website",
    formValue: "web-development",
    Scene: WebScene,
  },
  {
    id: "app",
    title: "App development",
    summary: "Polished iOS and Android products that feel native.",
    description:
      "Cross-platform mobile apps with realtime features, store-ready delivery, and UX teams actually enjoy using.",
    points: ["React Native", "Store launches", "Push and realtime"],
    cta: "Start an app",
    formValue: "app-development",
    Scene: AppScene,
  },
  {
    id: "ai",
    title: "AI solutions",
    summary: "Practical AI that automates work and unlocks insight.",
    description:
      "Assistants, automation, and model integrations designed around real workflows, not demos that never ship.",
    points: ["AI assistants", "Automation flows", "Model integration"],
    cta: "Add AI to your product",
    formValue: "ai",
    Scene: AiScene,
  },
  {
    id: "cloud",
    title: "Cloud and scale",
    summary: "Reliable infrastructure that stays fast as you grow.",
    description:
      "Auth, payments, monitoring, and cloud architecture so your product stays stable under real usage.",
    points: ["Firebase and AWS", "Auth and payments", "Monitoring"],
    cta: "Talk about scaling",
    formValue: "consultation",
    Scene: CloudScene,
  },
];

type Service = (typeof services)[number];

/** Opens the contact form with this service already chosen. */
function startProject(value: string) {
  const option = document.querySelector<HTMLInputElement>(`#contact input[name="service"][value="${value}"]`);
  if (option) option.checked = true;
  scrollToTarget("#contact");
}

function ServiceBlock({ service, onActive }: { service: Service; onActive: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const centred = useInView(ref, { margin: "-50% 0px -50% 0px" });
  const sceneSeen = useInView(sceneRef, { once: true, margin: "0px 0px -20% 0px" });
  const { Scene } = service;

  useEffect(() => {
    if (centred) onActive();
    // onActive only wraps a state setter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [centred]);

  return (
    <article ref={ref} className="flex flex-col justify-center lg:min-h-[88svh]">
      <div
        ref={sceneRef}
        aria-hidden="true"
        className="relative mb-8 h-[min(105vw,460px)] overflow-hidden rounded-[1.75rem] bg-white/10 lg:hidden"
      >
        {sceneSeen && <Scene />}
      </div>
      <h3 className="title-lg">{service.title}</h3>
      <p className="mt-6 max-w-[34ch] text-xl font-semibold leading-snug md:text-2xl">{service.summary}</p>
      <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-white/80">{service.description}</p>
      <ul className="mt-7 space-y-2.5 text-lg">
        {service.points.map((p) => (
          <li key={p} className="flex items-center gap-3">
            <Check className="h-5 w-5 shrink-0 text-coral" strokeWidth={3} />
            {p}
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => startProject(service.formValue)} className="btn btn-coral mt-9 self-start">
        {service.cta}
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </article>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  const { Scene, id } = services[active];

  return (
    <section id="services" className="bg-ink pt-20 text-white md:pt-32">
      <div className="wrap">
        <div className="mb-14 grid items-end gap-6 md:mb-20 md:grid-cols-[1.4fr_1fr] lg:mb-4">
          <RevealLines className="title-xl" lines={["Customized", "services"]} />
          <Reveal delay={0.15}>
            <p className="lede text-white/80 md:pb-2">
              Designed for your business. Four focused capabilities: clear scope, strong craft, and
              delivery you can trust.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-16 pb-20 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:pb-12">
          <div className="space-y-24 lg:space-y-0">
            {services.map((s, i) => (
              <ServiceBlock key={s.id} service={s} onActive={() => setActive(i)} />
            ))}
          </div>

          <div aria-hidden="true" className="hidden lg:block">
            <div className="sticky top-[max(6svh,40px)] h-[min(88svh,780px)] overflow-hidden rounded-[2rem]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={id}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0.99 }}
                  transition={{ duration: 0.8, ease: [0.65, 0, 0.2, 1] }}
                >
                  <Scene />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
