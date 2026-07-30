import { Facebook, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold tech-gradient bg-clip-text text-transparent mb-4">
                Fixend
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                Driving digital transformation through innovative technology solutions. 
                We partner with businesses to create cutting-edge software that delivers 
                measurable results and sustainable growth.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://www.facebook.com/share/15SwLLtA7G/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="icon" className="hover:bg-primary hover:text-white">
                    <Facebook className="h-4 w-4" />
                  </Button>
                </a>

                <a
                  href="https://www.linkedin.com/company/q3-innovations/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="icon" className="hover:bg-primary hover:text-white">
                    <Linkedin className="h-4 w-4" />
                  </Button>
                </a>

                <a href="https://mail.google.com/mail/?view=cm&to=info@q3innovation.co"
                 target="_blank"
                  rel="noopener noreferrer">
                  <Button variant="outline" size="icon" className="hover:bg-primary hover:text-white">
                    <Mail className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <nav className="space-y-3">
                {[
                  { label: "Home", href: "#home" },
                  { label: "About", href: "#about" },
                  { label: "Services", href: "#services" },
                  { label: "Team", href: "#team" },
                  { label: "Contact", href: "#contact" }
                ].map((link) => (
                  <button
                    key={link.label}
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
                    className="block text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <nav className="space-y-3">
                {[
                  "Software Development",
                  "AI & Machine Learning", 
                  "Cloud Solutions",
                  "Mobile Development",
                  "Cybersecurity",
                  "Digital Transformation"
                ].map((service) => (
                  <div key={service} className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                    {service}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row justify-between items-center">
          <div className="text-muted-foreground text-sm mb-4 md:mb-0">
            © {currentYear} Fixend. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6">
            <button className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Privacy Policy
            </button>
            <button className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Terms of Service
            </button>
            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="hover:bg-primary hover:text-white"
            >
              <ArrowUp className="h-4 w-4 mr-2" />
              Back to Top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
