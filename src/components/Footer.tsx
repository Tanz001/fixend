import { useLocation, useNavigate } from "react-router-dom";
import { Facebook, Linkedin, Mail, ArrowUp, ArrowUpRight } from "lucide-react";

export function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  const scrollToHash = (href: string) => {
    const element = document.querySelector(href) as HTMLElement | null;
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }
    ).__lenis;
    if (element && lenis) {
      lenis.scrollTo(element, { offset: -72 });
    } else {
      element?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNavClick = (href: string) => {
    if (location.pathname !== "/") {
      navigate(`/${href}`);
      return;
    }
    scrollToHash(href);
  };

  const scrollToTop = () => {
    if (location.pathname !== "/") {
      navigate("/");
      return;
    }
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }
    ).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    "Software Development",
    "UI/UX Design",
    "Mobile Apps",
    "AI Features",
    "Web Platforms",
    "Product Design",
  ];

  return (
    <footer className="relative overflow-hidden bg-[#111827] text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 100% 0%, rgba(8,145,178,0.28), transparent 50%), radial-gradient(ellipse 40% 40% at 0% 100%, rgba(207,250,254,0.08), transparent 45%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top CTA strip */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 py-12 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#67E8F9]">
              Ready to build?
            </p>
            <h2 className="max-w-lg text-2xl font-bold tracking-tight sm:text-3xl">
              Let&apos;s ship your next product with{" "}
              <span className="font-serif italic font-medium text-[#A5F3FC]">Fixend</span>.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => handleNavClick("#contact")}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0891B2] px-6 text-sm font-semibold text-white transition hover:bg-[#0E7490]"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <button
              type="button"
              onClick={() => handleNavClick("#home")}
              className="mb-5 flex items-center gap-3 outline-none transition-opacity hover:opacity-80"
              aria-label="Fixend home"
            >
              <span className="flex h-11 w-11 shrink-0 overflow-hidden rounded-[10px] shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
                <img
                  src="/logo.png"
                  alt=""
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="text-xl font-semibold tracking-tight text-white">
                Fixend
              </span>
            </button>

            <p className="mb-7 max-w-md text-[15px] leading-relaxed text-white/55">
              We design and ship modern web apps, mobile products, and AI-powered systems for
              founders and teams who care about craft.
            </p>

            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/15SwLLtA7G/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-[#0891B2] hover:bg-[#0891B2] hover:text-white"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/q3-innovations/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-[#0891B2] hover:bg-[#0891B2] hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&to=info@q3innovation.co"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-[#0891B2] hover:bg-[#0891B2] hover:text-white"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#67E8F9]">
              Quick links
            </h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="block text-sm text-white/55 transition-colors hover:text-[#A5F3FC]"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#67E8F9]">
              Services
            </h4>
            <nav className="space-y-3">
              {services.map((service) => (
                <button
                  key={service}
                  type="button"
                  onClick={() => handleNavClick("#services")}
                  className="block text-left text-sm text-white/55 transition-colors hover:text-[#A5F3FC]"
                >
                  {service}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-sm text-white/40">
            © {currentYear} Fixend. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <span className="text-sm text-white/40">Privacy</span>
            <span className="text-sm text-white/40">Terms</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/70 transition hover:border-[#0891B2] hover:bg-[#0891B2] hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
