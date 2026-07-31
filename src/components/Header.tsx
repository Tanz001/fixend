import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { BrandLogo } from "./BrandLogo";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const element = document.querySelector(href) as HTMLElement | null;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
    if (element && lenis) {
      lenis.scrollTo(element, { offset: -80 });
    } else {
      element?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-2xl">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4 md:h-24">
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex-shrink-0 rounded-xl outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Fixend home"
          >
            <BrandLogo
              variant="mark"
              priority
              imgClassName="h-12 w-auto max-w-[200px] sm:h-14 sm:max-w-[240px] md:h-16 md:max-w-[280px]"
            />
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="smooth-nav rounded-full px-3.5 py-2 text-sm font-medium text-foreground/75 hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={() => handleNavClick("#contact")}
              className="hidden tech-gradient rounded-full px-5 text-white shadow-sm hover:opacity-95 sm:inline-flex"
            >
              Start Project
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
            <ThemeToggle />
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="h-10 w-10"
                aria-expanded={isMenuOpen}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="fixed left-0 top-20 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-xl md:top-24 lg:hidden">
            <div className="space-y-1 px-4 py-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="smooth-nav block w-full rounded-xl px-4 py-3 text-left text-base font-medium hover:bg-secondary hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
              <Button
                onClick={() => handleNavClick("#contact")}
                className="mt-2 w-full tech-gradient rounded-full text-white"
              >
                Start Project
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
