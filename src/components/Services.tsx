
import { useState } from "react";
import { Smartphone, Globe, Palette, Brain, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function Services() {
  const [openService, setOpenService] = useState<string | null>(null);

  const services = [
    {
      id: "app-development",
      icon: Smartphone,
      title: "App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android platforms.",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      gradient: "from-blue-500 to-blue-600",
      subServices: [
        "iOS Development (Swift)",
        "Android Development (Kotlin)",
        "React Native Apps",
        "Flutter Development",
        "Progressive Web Apps",
        "App Store Optimization"
      ]
    },
    {
      id: "web-development",
      icon: Globe,
      title: "Web Development",
      description: "Modern, responsive websites and web applications built with cutting-edge technologies for optimal performance and user experience.",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      gradient: "from-green-500 to-green-600",
      subServices: [
        "Frontend Development (React, Vue, Angular)",
        "Backend Development (Node.js, Python, PHP)",
        "Full-Stack Solutions",
        "E-commerce Platforms",
        "Content Management Systems",
        "API Development & Integration"
      ]
    },
    {
      id: "ui-ux",
      icon: Palette,
      title: "UI/UX Design",
      description: "User-centered design solutions that create intuitive, engaging, and accessible digital experiences for your target audience.",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      gradient: "from-purple-500 to-purple-600",
      subServices: [
        "User Research & Analysis",
        "Wireframing & Prototyping",
        "Visual Design & Branding",
        "Interaction Design",
        "Usability Testing",
        "Design System Creation"
      ]
    },
    {
      id: "ai",
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Intelligent solutions powered by artificial intelligence and machine learning to automate processes and drive data-driven insights.",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
      gradient: "from-orange-500 to-orange-600",
      subServices: [
        "Machine Learning Models",
        "Natural Language Processing",
        "Computer Vision",
        "Predictive Analytics",
        "Chatbots & Virtual Assistants",
        "AI Integration & Consulting"
      ]
    }
  ];

  const toggleService = (serviceId: string) => {
    setOpenService(openService === serviceId ? null : serviceId);
  };

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Our <span className="tech-gradient bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We offer comprehensive technology solutions designed to accelerate your business growth 
              and keep you ahead in today's competitive digital landscape.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="group relative overflow-hidden border-0 bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  {/* Service Header */}
                  <div className="flex items-start space-x-4 mb-6">
                    <div className={`p-3 rounded-xl ${service.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className={`h-6 w-6 ${service.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Sub-Services Button */}
                  <Button
                    variant="outline"
                    onClick={() => toggleService(service.id)}
                    className="w-full flex items-center justify-between hover:bg-primary/5 transition-colors"
                  >
                    <span>View Sub-Services</span>
                    {openService === service.id ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>

                  {/* Sub-Services Dropdown */}
                  {openService === service.id && (
                    <div className="mt-6 p-4 bg-muted/30 rounded-lg animate-fade-in">
                      <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">Sub-Services</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {service.subServices.map((subService, idx) => (
                          <div key={idx} className="flex items-center space-x-3 p-2 rounded hover:bg-card/50 transition-colors">
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`}></div>
                            <span className="text-sm text-foreground/80">{subService}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-card/50 to-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50">
              <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Let's discuss how our expertise can help you achieve your technology goals and drive innovation in your organization.
              </p>
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-gradient-to-r from-primary to-accent text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg"
              >
                Start Your Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
