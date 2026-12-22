import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { scrollToTarget } from "@/lib/scroll";
import { Reveal, RevealLines } from "./Reveal";

const faqs = [
  {
    q: "What kind of projects does Fixend take on?",
    a: "We build mobile apps, modern websites, UI/UX for digital products, and practical AI features. If you need something shipped, not just designed, we're a strong fit.",
  },
  {
    q: "How long does a typical project take?",
    a: "Most MVPs land in 4–10 weeks depending on scope. Larger platforms take longer. After a short discovery call we share a clear timeline before any work begins.",
  },
  {
    q: "Do you work with startups and established businesses?",
    a: "Yes. We partner with early-stage founders who need a polished first product, and with growing teams that need reliable delivery without a huge in-house engineering bench.",
  },
  {
    q: "What does the process look like?",
    a: "Discovery → design → build → launch → support. You get regular updates, shared demos, and a single point of contact so decisions stay fast and clear.",
  },
  {
    q: "Can you improve an existing product?",
    a: "Absolutely. We redesign, rebuild, or extend existing apps and websites, fixing UX, performance, and feature gaps that hold growth back.",
  },
  {
    q: "How do we get started?",
    a: "Send a message through the contact form or book a call. Tell us your goals and timeline, and we'll reply with next steps, usually within one business day.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="band">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <RevealLines className="title-lg" lines={["Questions,", "answered"]} />
          <Reveal delay={0.15}>
            <p className="lede mt-6 max-w-[38ch]">
              Everything you need to know before we start. Still curious? Reach out and ask us
              anything.
            </p>
            <button
              type="button"
              onClick={() => scrollToTarget("#contact")}
              className="btn btn-ink mt-8"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>

        <Accordion type="single" collapsible defaultValue="faq-0" className="border-t">
          {faqs.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`}>
              <AccordionTrigger className="gap-6 py-6 text-left font-display text-xl font-semibold leading-snug tracking-[-0.015em] transition-colors hover:text-primary hover:no-underline md:py-7 md:text-2xl [&>svg]:h-6 [&>svg]:w-6 [&>svg]:text-primary">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-[62ch] pb-8 text-lg leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
