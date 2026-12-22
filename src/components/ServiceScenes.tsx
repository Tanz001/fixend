import { motion, useReducedMotion } from "framer-motion";
import { Bell, CalendarCheck, CreditCard, Database, KeyRound, LineChart, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number, y = 40) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

/** A real dashboard we shipped, in a browser window, with its phone version beside it. */
export function WebScene() {
  return (
    <div className="absolute inset-0 bg-coral">
      <motion.div
        {...rise(0.15, 90)}
        className="absolute left-[9%] top-[17%] w-[120%] overflow-hidden rounded-2xl bg-white shadow-[0_40px_70px_-30px_hsl(var(--ink)/0.7)]"
      >
        <div className="flex h-9 items-center gap-2 bg-ink px-4 sm:h-11">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-white/40" />
          ))}
        </div>
        {/* The screenshot includes its own browser bar, so it is shifted up behind ours */}
        <div className="aspect-[16/8.4] overflow-hidden">
          <img src="/patient.webp" alt="" loading="lazy" className="-mt-[2.6%] w-full max-w-none" />
        </div>
      </motion.div>
      <motion.div
        {...rise(0.45, 120)}
        className="absolute bottom-[-6%] left-[5%] w-[34%] rounded-[1.6rem] bg-ink p-2 shadow-[0_30px_60px_-20px_hsl(var(--ink)/0.8)]"
      >
        <div className="aspect-[9/15] space-y-2 overflow-hidden rounded-[1.2rem] bg-white p-3">
          {["h-3 w-1/2 bg-ink", "h-16 w-full bg-[#5A3A85]", "h-8 w-full bg-ink/10", "h-8 w-full bg-ink/10", "h-8 w-2/3 bg-coral"].map(
            (c, i) => (
              <motion.span
                key={i}
                className={cn("block origin-left rounded-md", c)}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.8 + i * 0.1, ease }}
              />
            )
          )}
        </div>
      </motion.div>
    </div>
  );
}

const alerts = [
  { Icon: CalendarCheck, title: "Booking confirmed", text: "Tomorrow at 10:30" },
  { Icon: MessageCircle, title: "New message", text: "Your doctor replied" },
  { Icon: CreditCard, title: "Payment received", text: "Your receipt is ready" },
];

export function AppScene() {
  return (
    <div className="absolute inset-0 bg-field">
      <motion.div
        {...rise(0.1, 160)}
        className="absolute inset-x-0 top-[11%] mx-auto h-[105%] w-[62%] max-w-[330px] rounded-[2.75rem] bg-ink p-3 shadow-[0_40px_80px_-30px_hsl(var(--ink)/0.9)]"
      >
        <div className="flex h-full flex-col items-center rounded-[2.1rem] bg-[#DDF0F3] pt-4 text-ink">
          <span className="h-6 w-24 rounded-full bg-ink" />
          <p className="mt-[6%] font-display text-5xl lg:mt-[12%] lg:text-6xl font-semibold tracking-[-0.05em]">10:24</p>
        </div>
      </motion.div>
      <ul className="absolute inset-x-[7%] top-[42%] mx-auto max-w-[430px] space-y-2 lg:top-[45%] lg:space-y-3">
        {alerts.map(({ Icon, title, text }, i) => (
          <motion.li
            key={title}
            {...rise(0.6 + i * 0.28, 60)}
            className="flex items-center gap-4 rounded-2xl bg-white p-2.5 text-ink shadow-[0_20px_40px_-20px_hsl(var(--ink)/0.7)] sm:p-4"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-coral">
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold leading-tight">{title}</span>
              <span className="block text-[0.95rem] text-ink/75">{text}</span>
            </span>
            {i === 0 && <Bell className="h-5 w-5 shrink-0 text-ink/60" />}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

const slots = ["Tue 10:30", "Wed 14:00", "Thu 09:15"];

export function AiScene() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 bg-[#DDF0F3] p-[6%] lg:gap-5 lg:p-[8%] text-ink">
      <motion.p
        {...rise(0.15)}
        className="ml-auto max-w-[82%] rounded-3xl rounded-br-md bg-ink px-5 py-3.5 text-base leading-snug text-white sm:text-xl xl:text-2xl xl:leading-snug"
      >
        Can I move my appointment to later this week?
      </motion.p>
      <motion.div {...rise(0.7)} className="max-w-[88%] rounded-3xl rounded-bl-md bg-white px-5 py-3.5 text-base leading-snug sm:text-xl xl:text-2xl xl:leading-snug">
        <p>Of course. These times are open:</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {slots.map((s, i) => (
            <motion.span
              key={s}
              {...rise(1.05 + i * 0.12, 16)}
              className={cn("rounded-full px-3 py-1.5 text-[0.95rem] font-semibold sm:px-4 sm:py-2 sm:text-base", i === 1 ? "bg-coral" : "bg-[#DDF0F3]")}
            >
              {s}
            </motion.span>
          ))}
        </div>
      </motion.div>
      <motion.div {...rise(1.6)} className="flex max-w-[88%] items-center gap-3 rounded-3xl bg-field px-5 py-4 text-white">
        <CalendarCheck className="h-6 w-6 shrink-0" />
        <span className="text-base font-semibold sm:text-lg">Moved to Wed 14:00, calendar updated</span>
      </motion.div>
    </div>
  );
}

const nodes = [
  { Icon: KeyRound, label: "Auth", y: 70 },
  { Icon: CreditCard, label: "Payments", y: 190 },
  { Icon: Database, label: "Data", y: 310 },
  { Icon: LineChart, label: "Monitoring", y: 430 },
];

/** One ribbon per service, all joining your product. */
export function CloudScene() {
  const reduced = useReducedMotion();
  return (
    <div className="absolute inset-0 bg-[#FFC9B8] text-ink">
      <div className="absolute inset-0 m-auto aspect-square max-h-full w-full">
        <svg viewBox="0 0 500 500" className="h-full w-full" aria-hidden="true">
          {nodes.map((n, i) => {
            const d = `M150 250C240 250 220 ${n.y} 320 ${n.y}`;
            return (
              <g key={n.label} fill="none">
                <motion.path
                  d={d}
                  stroke="hsl(var(--coral))"
                  strokeWidth={22}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: [0.65, 0, 0.2, 1] }}
                />
                {!reduced && (
                  <motion.path
                    d={d}
                    stroke="hsl(var(--ink))"
                    strokeWidth={6}
                    strokeLinecap="round"
                    initial={{ pathLength: 0.1, pathOffset: 0, opacity: 0 }}
                    animate={{ pathOffset: [0, 0.9], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.8, delay: 1.3 + i * 0.35, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
                  />
                )}
              </g>
            );
          })}
        </svg>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.7, ease }}
          className="absolute left-[7%] top-[38%] flex h-[24%] w-[24%] items-center justify-center rounded-[22%] bg-ink text-center font-display text-lg font-semibold leading-tight text-white sm:text-2xl"
        >
          <span className="w-min">Your product</span>
        </motion.div>
        {nodes.map(({ Icon, label, y }, i) => (
          <motion.div
            key={label}
            {...rise(0.7 + i * 0.1, 24)}
            style={{ top: `${y / 5 - 7}%` }}
            className="absolute left-[60%] flex h-[14%] w-[36%] items-center gap-2 rounded-2xl bg-white px-2.5 text-[0.95rem] font-semibold sm:gap-3 sm:px-4 sm:text-lg"
          >
            <Icon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
            {label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
