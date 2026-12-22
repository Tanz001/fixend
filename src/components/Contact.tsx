import { useForm, ValidationError } from "@formspree/react";
import { useEffect, useRef } from "react";
import toast, { Toaster } from "react-hot-toast";
import { ArrowUpRight, Linkedin } from "lucide-react";
import sikander from "../assets/sikander.webp";
import { Reveal, RevealLines } from "./Reveal";

const serviceOptions = [
  ["app-development", "App development"],
  ["web-development", "Web development"],
  ["ui-ux", "UI/UX design"],
  ["ai", "AI and machine learning"],
  ["consultation", "General consultation"],
];

const budgetOptions = [
  ["under-2k", "Under $2,000"],
  ["2k-5k", "$2,000 – $5,000"],
  ["5k-10k", "$5,000 – $10,000"],
  ["10k-plus", "$10,000+"],
];

function Chips({
  legend,
  name,
  options,
  required,
}: {
  legend: string;
  name: string;
  options: string[][];
  required?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-4 text-lg font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map(([value, label]) => (
          <label key={value} className="relative">
            <input type="radio" name={name} value={value} required={required} className="peer sr-only" />
            <span className="chip">{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Contact() {
  const [state, handleSubmit] = useForm("mvgqgjnb");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state.succeeded) return;
    toast.success("Your message has been sent successfully!");
    formRef.current?.reset();
  }, [state.succeeded]);

  const error = "mt-2 text-base text-coral";

  return (
    <section id="contact" className="band bg-ink text-white">
      <Toaster position="top-center" toastOptions={{ style: { fontSize: 16, padding: "14px 18px" } }} />
      <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <div>
          <RevealLines className="title-lg" lines={["Have a project", "idea in mind?", "Let’s get started"]} />
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-[44ch] text-lg leading-relaxed text-white/80">
              We&apos;ll start with a free strategy call to understand your goals. After discovery,
              we&apos;ll send a clear proposal, timeline and next steps.
            </p>
            <a
              href="mailto:hello@fixend.dev"
              className="link-line mt-7 inline-block py-1 font-display text-2xl font-semibold md:text-3xl"
            >
              hello@fixend.dev
            </a>

            <div className="mt-12 flex items-center gap-5">
              <img
                src={sikander}
                alt="Sikander Qaiser"
                loading="lazy"
                className="h-36 w-28 rounded-2xl object-cover object-[50%_35%]"
              />
              <div>
                <p className="text-xl font-semibold">Sikander Qaiser</p>
                <p className="text-base text-white/80">Founder and CEO</p>
                <a
                  href="https://www.linkedin.com/in/hafiz-sikander-442525155/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-coral hover:underline"
                >
                  <Linkedin className="h-5 w-5" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-10">
          <Chips legend="What do you need?" name="service" options={serviceOptions} required />
          <Chips legend="Project budget (optional)" name="budget" options={budgetOptions} />

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="font-semibold">Full name</label>
              <input id="name" name="name" type="text" required autoComplete="name" placeholder="Jane Cooper" className="field-line" />
              <ValidationError prefix="Name" field="name" errors={state.errors} className={error} />
            </div>
            <div>
              <label htmlFor="email" className="font-semibold">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className="field-line" />
              <ValidationError prefix="Email" field="email" errors={state.errors} className={error} />
            </div>
          </div>
          <div>
            <label htmlFor="company" className="font-semibold">Company name (optional)</label>
            <input id="company" name="company" type="text" autoComplete="organization" placeholder="Your company" className="field-line" />
          </div>
          <div>
            <label htmlFor="message" className="font-semibold">Project details</label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Your goals, timeline, and anything we should know"
              className="field-line resize-none"
            />
            <ValidationError prefix="Message" field="message" errors={state.errors} className={error} />
          </div>

          <div>
            <button type="submit" disabled={state.submitting} className="btn btn-coral min-h-14 w-full px-9 text-lg disabled:opacity-60 sm:w-auto">
              {state.submitting ? "Sending…" : "Send inquiry"}
              <ArrowUpRight className="h-5 w-5" />
            </button>
            <ValidationError errors={state.errors} className={error} />
          </div>
        </form>
      </div>
    </section>
  );
}
