import { Facebook, Linkedin, Mail, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div className="lg:col-span-2">
              <BrandLogo
                variant="mark"
                className="mb-5"
                imgClassName="h-12 w-auto max-w-[200px] sm:h-14 sm:max-w-[240px]"
              />
              <p className="mb-6 max-w-md leading-relaxed text-muted-foreground">
                Driving digital transformation through innovative technology solutions.
                We partner with businesses to create cutting-edge software that delivers
                measurable results and sustainable growth.
              </p>
              <div className="flex space-x-3">
                <a
                  href="https://www.facebook.com/share/15SwLLtA7G/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Facebook className="h-4 w-4" />
                  </Button>
                </a>

                <a
                  href="https://www.linkedin.com/company/q3-innovations/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Linkedin className="h-4 w-4" />
                  </Button>
                </a>

                <a
                  href="https://mail.google.com/mail/?view=cm&to=info@q3innovation.co"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Mail className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Quick Links</h4>
              <nav className="space-y-3">
                {[
                  { label: "Home", href: "#home" },
                  { label: "About", href: "#about" },
                  { label: "Services", href: "#services" },
                  { label: "Projects", href: "#projects" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Contact", href: "#contact" },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() =>
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className="smooth-nav block text-muted-foreground hover:text-primary"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Services</h4>
              <nav className="space-y-3">
                {[
                  "Software Development",
                  "AI & Machine Learning",
                  "Cloud Solutions",
                  "Mobile Development",
                  "Cybersecurity",
                  "Digital Transformation",
                ].map((service) => (
                  <div
                    key={service}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {service}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/60 py-6 md:flex-row">
          <div className="text-sm text-muted-foreground">
            © {currentYear} Fixend. All rights reserved.
          </div>

          <div className="flex items-center space-x-6">
            <button
              type="button"
              className="smooth-nav text-sm text-muted-foreground hover:text-primary"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="smooth-nav text-sm text-muted-foreground hover:text-primary"
            >
              Terms of Service
            </button>
            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="rounded-full transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ArrowUp className="mr-2 h-4 w-4" />
              Back to Top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
