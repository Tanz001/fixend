
import { Linkedin, Mail, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import sikander from "../assets/sikander.jpeg"
import tanzeel from "../assets/tanzeel.jpeg"

export function Team() {
  const teamMembers = [
    {
      name: "Sikander Qaiser",
      role: "Founder & CEO",
      image: sikander,
      bio: "With over 5 years in mobile technology, Sikander Qaiser has built high-performance cross-platform applications and played a key role in delivering robust solutions for diverse business needs",
      credentials: ["Software Engineer", "Senior FreeLancer at Fiverr", "React Native Specialist"],
      linkedin: "https://www.linkedin.com/in/hafiz-sikander-442525155/",
      email: "sikander.qaiser@outlook.com"
    },
    {
      name: "Tanzeel Qaiser",
      role: "Co-Founder & CTO",
      image: tanzeel,
      bio: "Tanzeel Qaiser is a skilled MERN Stack and React Native developer with 2+ years of experience building scalable web and mobile applications.",
      credentials: ["Software Engineer", "Mern Stack Developer", "React Native Specialist"],
      linkedin: "https://www.linkedin.com/in/tanzeel-qaiser-572134332/", 
      email: "tanzeelqaiser66@gmail.com"
    }
  ];

  return (
    <section id="team" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Meet Our <span className="tech-gradient bg-clip-text text-transparent">Leadership Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our experienced team of technology leaders and innovators drives Fixend forward 
              with expertise, vision, and unwavering commitment to excellence.
            </p>
          </div>

          {/* Team Grid - Better Desktop Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={member.name} className="card-hover bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex flex-col items-center text-center lg:text-left lg:items-start">
                    {/* Profile Image */}
                    <div className="relative mb-6">
                      <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-2xl overflow-hidden">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -top-2 -right-2 w-10 h-10 tech-gradient rounded-full flex items-center justify-center">
                        <Award className="h-5 w-5 text-white" />
                      </div>
                    </div>

                    {/* Member Info */}
                    <div className="flex-1 w-full">
                      <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                      <p className="text-primary font-semibold text-lg mb-4">{member.role}</p>
                      <p className="text-muted-foreground leading-relaxed mb-6 text-sm lg:text-base">
                        {member.bio}
                      </p>

                      {/* Credentials */}
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">Credentials</h4>
                        <div className="space-y-2">
                          {member.credentials.map((credential, idx) => (
                            <div key={idx} className="flex items-center justify-center lg:justify-start text-sm text-muted-foreground">
                              <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></div>
                              {credential}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Contact Links */}
                   <div className="flex space-x-3 justify-center lg:justify-start">
  {/* LinkedIn */}
  <a
    href={member.linkedin}
    target="_blank"
    rel="noopener noreferrer"
  >
    <Button size="sm" variant="outline" className="p-2">
      <Linkedin className="h-4 w-4" />
    </Button>
  </a>

  {/* Email */}
  <a
   href={`https://mail.google.com/mail/?view=cm&to=${member.email}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    <Button size="sm" variant="outline" className="p-2">
      <Mail className="h-4 w-4" />
    </Button>
  </a>
</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
