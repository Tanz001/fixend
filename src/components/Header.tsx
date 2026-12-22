import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { getLenis, scrollToTarget, useSectionNav } from "@/lib/scroll";
import { Mark } from "./Mark";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/** `tone` is the text colour while the header sits on the page's opening colour field. */
export function Header({ tone = "white" }: { tone?: "white" | "ink" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const goTo = useSectionNav();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    if (Math.abs(y - prev) > 4) setHidden(y > prev && y > 400);
  });

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;
    const t = window.setTimeout(() => scrollToTarget(location.hash), 80);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      getLenis()?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    // Let the menu release the scroll lock first
    window.setTimeout(() => goTo(href), open ? 60 : 0);
  };

  const solid = scrolled && !open;

  return (
    <>
      <header
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-500 ease-out sm:px-5",
          hidden && !open && "-translate-y-36"
        )}
      >
        <nav
          aria-label="Main"
          className={cn(
            "mx-auto flex h-16 max-w-[1312px] items-center justify-between rounded-full pl-5 pr-2 transition-colors duration-300 sm:pl-7",
            solid
              ? "bg-background text-foreground shadow-[0_10px_40px_-16px_hsl(var(--ink)/0.45)] dark:bg-card"
              : open || tone === "white"
                ? "text-white"
                : "text-ink"
          )}
        >
          <button
            type="button"
            onClick={() => go("#home")}
            aria-label="Fixend home"
            className="flex min-h-11 items-center gap-2.5 rounded-full"
          >
            <Mark className="h-7 w-auto" />
            <span className="font-display text-[1.6rem] font-medium leading-none tracking-[-0.04em]">
              fixend
            </span>
          </button>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => go(item.href)}
                className="link-line py-1.5 text-base font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => go("#contact")}
              className="btn btn-coral hidden sm:inline-flex"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-12 w-12 items-center justify-center rounded-full lg:hidden"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.2, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink px-6 pb-8 pt-28 text-white lg:hidden"
          >
            <div>
              {navItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  type="button"
                  onClick={() => go(item.href)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="block w-full py-2 text-left font-display text-5xl font-semibold tracking-[-0.03em]"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
            <div className="mt-10 space-y-5">
              <button type="button" onClick={() => go("#contact")} className="btn btn-coral w-full">
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a href="mailto:hello@fixend.dev" className="block py-2 text-center text-lg">
                hello@fixend.dev
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
