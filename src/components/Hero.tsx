
import { Button } from "@/components/ui/button";

export function Hero() {
  const handleGetStarted = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLearnMore = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Innovating Tomorrow's{" "}
            <span className="tech-gradient bg-clip-text text-transparent">
              Technology
            </span>
            <br />
            Today.
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
            Empowering businesses with cutting-edge solutions in AI, web development, 
            mobile apps, and digital transformation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg" 
              onClick={handleGetStarted}
              className="tech-gradient text-white px-8 py-4 text-lg font-semibold hover:opacity-90 transition-opacity glow-effect"
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={handleLearnMore}
              className="px-8 py-4 text-lg font-semibold card-hover"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
