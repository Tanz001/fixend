import { useForm, ValidationError } from "@formspree/react";
import { useEffect, useRef } from "react";
import toast, { Toaster } from "react-hot-toast";
import { CheckCircle, ArrowRight, Linkedin, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import sikander from "../assets/sikander.jpeg";

export function Contact() {
  const [state, handleSubmit] = useForm("mvgqgjnb");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.succeeded) {
      toast.success(
        <div className="flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-green-500" />
          <span>Your message has been sent successfully!</span>
        </div>,
        {
          style: {
            borderRadius: "12px",
            background: "#f0fdf4",
            color: "#065f46",
            padding: "12px 16px",
            fontWeight: "500",
          },
          icon: null,
        }
      );
      formRef.current?.reset();
    }
  }, [state.succeeded]);

  return (
    <section id="contact" className="surface-light py-24 dark:bg-background md:py-28">
      <Toaster position="top-center" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          {/* Left — conversation + CEO only */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Start the conversation
              </p>
            </div>

            <h2 className="mb-2 text-3xl font-bold tracking-tight text-foreground md:text-5xl md:leading-[1.15]">
              Have a project idea in mind?
            </h2>
            <p className="mb-6 font-serif text-3xl italic text-primary md:text-4xl">
              Let&apos;s get started
            </p>

            <p className="mb-10 max-w-md text-base leading-relaxed text-muted-foreground">
              We&apos;ll schedule a call to understand your goals. After discovery, we&apos;ll send
              a clear proposal, timeline and next steps.
            </p>

            <div className="mb-10 flex items-center gap-4">
              <img
                src={sikander}
                alt="Sikander Qaiser"
                className="h-16 w-16 rounded-2xl object-cover shadow-sm ring-1 ring-[#d2ebfa]"
              />
              <div>
                <p className="text-lg font-semibold tracking-tight">Sikander Qaiser</p>
                <p className="text-sm text-muted-foreground">Founder & CEO</p>
                <a
                  href="https://www.linkedin.com/in/hafiz-sikander-442525155/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  <Linkedin className="h-4 w-4" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            <ul className="space-y-3">
              {["Free strategy call", "Clear proposal and timeline"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm md:text-base">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d2ebfa] text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — inquiry form card */}
          <div className="rounded-[1.75rem] border border-white/80 bg-white p-6 shadow-[0_24px_60px_-32px_rgba(15,55,90,0.35)] dark:border-border dark:bg-card sm:p-8">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                  Full name
                </label>
                <Input
                  id="name"
                  type="text"
                  name="name"
                  required
                  placeholder="Jane Cooper"
                  className="h-12 rounded-xl border-[#d7e8f2] bg-[#f8fbfd]"
                />
                <ValidationError prefix="Name" field="name" errors={state.errors} />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="company" className="mb-2 block text-sm font-semibold">
                    Company name
                  </label>
                  <Input
                    id="company"
                    type="text"
                    name="company"
                    placeholder="Your company"
                    className="h-12 rounded-xl border-[#d7e8f2] bg-[#f8fbfd]"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                    Email *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    required
                    placeholder="jane@company.com"
                    className="h-12 rounded-xl border-[#d7e8f2] bg-[#f8fbfd]"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="service" className="mb-2 block text-sm font-semibold">
                    Service required *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    className="flex h-12 w-full rounded-xl border border-[#d7e8f2] bg-[#f8fbfd] px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Select your service</option>
                    <option value="app-development">App Development</option>
                    <option value="web-development">Web Development</option>
                    <option value="ui-ux">UI/UX Design</option>
                    <option value="ai">AI & Machine Learning</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="mb-2 block text-sm font-semibold">
                    Project budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    className="flex h-12 w-full rounded-xl border border-[#d7e8f2] bg-[#f8fbfd] px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Select your range</option>
                    <option value="under-2k">Under $2,000</option>
                    <option value="2k-5k">$2,000 – $5,000</option>
                    <option value="5k-10k">$5,000 – $10,000</option>
                    <option value="10k-plus">$10,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                  Project details *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your goals, timeline, and anything we should know..."
                  className="resize-none rounded-xl border-[#d7e8f2] bg-[#f8fbfd]"
                />
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={state.submitting}
                className="btn-primary-fixend h-12 w-full"
              >
                {state.submitting ? "Sending..." : "Send inquiry"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Prefer email?{" "}
                <a
                  href="https://mail.google.com/mail/?view=cm&to=sikander.qaiser@outlook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  Reach the CEO directly
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
