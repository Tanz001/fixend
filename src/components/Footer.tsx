import { ArrowUp, Facebook, Linkedin } from "lucide-react";
import { useSectionNav } from "@/lib/scroll";
import { Mark } from "./Mark";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const social = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/q3-innovations/", Icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com/share/15SwLLtA7G/", Icon: Facebook },
];

/** The site opens on the mark, a brace, and closes on its mirror image. */
export function Footer() {
  const goTo = useSectionNav();

  return (
    <footer className="overflow-hidden bg-field text-white">
      <div className="wrap pt-16 md:pt-24">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="max-w-[30ch] font-display text-2xl font-medium leading-snug tracking-[-0.02em] md:text-3xl">
              We design and ship modern web apps, mobile products, and AI-powered systems for
              founders and teams who care about craft.
            </p>
            <a href="mailto:hello@fixend.dev" className="link-line mt-6 inline-block py-1 text-xl font-semibold">
              hello@fixend.dev
            </a>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start text-lg">
            {links.map((l) => (
              <button key={l.label} type="button" onClick={() => goTo(l.href)} className="py-1.5">
                <span className="link-line pb-0.5">{l.label}</span>
              </button>
            ))}
          </nav>
          <div className="flex flex-col items-start text-lg">
            {social.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 py-1.5">
                <Icon className="h-5 w-5" />
                <span className="link-line pb-0.5">{label}</span>
              </a>
            ))}
            <button type="button" onClick={() => goTo("#home")} className="inline-flex items-center gap-2.5 py-1.5">
              <ArrowUp className="h-5 w-5" />
              <span className="link-line pb-0.5">Back to top</span>
            </button>
          </div>
        </div>

        <div aria-hidden="true" className="mt-16 flex items-end justify-between md:mt-24">
          <span className="-mb-[0.06em] -ml-[0.04em] font-display text-[25vw] font-semibold leading-[0.8] tracking-[-0.06em] min-[1400px]:text-[350px]">
            fixend
          </span>
          <Mark draw className="h-[24vw] shrink-0 -scale-x-100 text-coral min-[1400px]:h-[336px]" />
        </div>

        <p className="py-8 text-base">© {new Date().getFullYear()} Fixend. All rights reserved.</p>
      </div>
    </footer>
  );
}
