import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    q: "What kind of projects does Fixend take on?",
    a: "We build mobile apps, modern websites, UI/UX for digital products, and practical AI features. If you need something shipped — not just designed — we're a strong fit.",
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
    a: "Absolutely. We redesign, rebuild, or extend existing apps and websites — fixing UX, performance, and feature gaps that hold growth back.",
  },
  {
    q: "How do we get started?",
    a: "Send a message through the contact form or book a call. Tell us your goals and timeline — we'll reply with next steps, usually within one business day.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="surface-light py-24 dark:bg-background md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="FAQ"
                title={
                  <>
                    Questions,{" "}
                    <span className="font-serif italic text-primary">answered</span>
                  </>
                }
                description="Everything you need to know before we start. Still curious? Reach out and ask us anything."
                className="mb-8"
              />
              <Button
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="btn-primary-fixend"
              >
                Start a project
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </div>

            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((item, index) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${index}`}
                  className="rounded-2xl border border-[#d2ebfa]/80 bg-white px-5 shadow-sm dark:border-border dark:bg-card data-[state=open]:border-primary/30"
                >
                  <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
