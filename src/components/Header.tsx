import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    setIsMenuOpen(false);
    if (location.pathname !== "/") {
      navigate(`/${href}`);
      return;
    }
    scrollToHash(href);
  };

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;
    const id = location.hash;
    const t = window.setTimeout(() => scrollToHash(id), 80);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);

  const onHero = location.pathname === "/" && !scrolled && !isMenuOpen;

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled || isMenuOpen
          ? "border-b border-border bg-background/95 shadow-[0_8px_30px_-18px_rgba(17,24,39,0.25)] backdrop-blur-xl dark:shadow-[0_8px_30px_-18px_rgba(0,0,0,0.55)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick("#home")}
          className="flex flex-shrink-0 items-center gap-2.5 outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Fixend home"
        >
          <span className="flex h-9 w-9 shrink-0 overflow-hidden rounded-lg shadow-[0_1px_2px_rgba(17,24,39,0.08)] sm:h-10 sm:w-10 sm:rounded-[10px]">
            <img
              src="/logo.png"
              alt=""
              width={40}
              height={40}
              decoding="async"
              loading="eager"
              className="h-full w-full object-cover"
            />
          </span>
          <span
            className={cn(
              "text-[1.15rem] font-semibold tracking-tight sm:text-[1.25rem]",
              onHero ? "text-white" : "text-foreground"
            )}
          >
            Fixend
          </span>
        </button>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.href)}
              className={cn(
                "group relative text-[13px] font-medium tracking-wide transition-colors",
                onHero
                  ? "text-white/70 hover:text-white"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => handleNavClick("#contact")}
            className={cn(
              "hidden text-[13px] font-medium transition-colors md:inline-flex",
              onHero ? "text-white/70 hover:text-[#67E8F9]" : "text-muted-foreground hover:text-primary"
            )}
          >
            Book a call
          </button>
          <Button
            size="sm"
            onClick={() => handleNavClick("#contact")}
            className="hidden btn-primary-fixend h-10 px-4 text-[13px] sm:inline-flex"
          >
            Start a Project
            <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
          </Button>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="h-10 w-10 lg:hidden"
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="space-y-1 px-4 py-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-foreground hover:bg-secondary"
              >
                {item.label}
              </button>
            ))}
            <Button
              onClick={() => handleNavClick("#contact")}
              className="btn-primary-fixend mt-2 w-full"
            >
              Start a Project
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
