
import { Target, Eye, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              About <span className="tech-gradient bg-clip-text text-transparent">Fixend</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We are a forward-thinking technology company specializing in cutting-edge software development, 
              research & development, and innovative digital solutions that empower businesses to thrive in 
              the modern digital landscape.
            </p>
          </div>

          {/* Mission, Vision, Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="card-hover border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 tech-gradient rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver innovative technology solutions that solve complex business challenges 
                  and drive sustainable growth for our clients worldwide.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover border-accent/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Eye className="h-8 w-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-accent">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading technology partner that transforms industries through 
                  cutting-edge innovation and exceptional digital experiences.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover border-cyan-500/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="h-8 w-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-cyan-500">Our Values</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Innovation, integrity, excellence, and collaboration drive everything we do. 
                  We believe in creating lasting partnerships built on trust and results.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Company Story */}
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-border/50">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">Our Story</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                 Fixend was founded with a simple yet powerful belief: technology should solve real problems and create meaningful impact. What began as an idea among a few passionate minds has now taken the first steps toward becoming a reliable tech partner for startups, small businesses, and growing enterprises.
                </p>
                 <p className="text-muted-foreground mb-6 leading-relaxed">
Though we're at the beginning of our journey, our focus is clear—providing high-quality digital solutions using modern technologies like AI, cloud computing, and full-stack development. With every project, we aim to build trust, deliver value, and grow alongside the clients we serve.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                At Fixend, we're not just offering services—we're building long-term partnerships based on innovation, collaboration, and a shared drive to succeed.

                </p>
              </div>
              <div className="relative">
                <div className="w-full h-80 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 tech-gradient rounded-3xl flex items-center justify-center mx-auto mb-4 glow-effect">
                      <Lightbulb className="h-12 w-12 text-white" />
                    </div>
                    <p className="text-lg font-semibold">Innovation at Heart</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
