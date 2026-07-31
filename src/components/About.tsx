import { Target, Eye, Lightbulb } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const pillars = [
    {
      icon: Target,
      title: "Our Mission",
      text: "To deliver innovative technology solutions that solve complex business challenges and drive sustainable growth for our clients worldwide.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      text: "To be the leading technology partner that transforms industries through cutting-edge innovation and exceptional digital experiences.",
    },
    {
      icon: Lightbulb,
      title: "Our Values",
      text: "Innovation, integrity, excellence, and collaboration drive everything we do. We believe in creating lasting partnerships built on trust and results.",
    },
  ];

  return (
    <section id="about" className="surface-light py-24 dark:bg-background md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            align="center"
            eyebrow="About"
            title={
              <>
                About <span className="font-serif italic text-primary">Fixend</span>
              </>
            }
            description="We are a forward-thinking technology company specializing in cutting-edge software development, research & development, and innovative digital solutions."
          />

          <div className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {pillars.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.75rem] border border-[#d2ebfa]/80 bg-white p-8 text-center shadow-sm dark:border-border dark:bg-card"
              >
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d2ebfa] text-primary dark:bg-secondary">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-[1.75rem] border border-[#d2ebfa]/80 bg-white shadow-sm dark:border-border dark:bg-card">
            <div className="grid grid-cols-1 items-center lg:grid-cols-2">
              <div className="p-8 md:p-12">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Our story
                </p>
                <h3 className="mb-5 text-3xl font-bold tracking-tight">
                  Built to turn ideas into{" "}
                  <span className="font-serif italic text-primary">reliable products</span>
                </h3>
                <p className="mb-4 leading-relaxed text-muted-foreground">
                  Fixend was founded with a simple belief: technology should solve real problems and
                  create meaningful impact. What began among a few passionate minds is growing into
                  a reliable tech partner for startups and growing enterprises.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  We focus on high-quality digital solutions with modern stacks — AI, cloud, and
                  full-stack development — building long-term partnerships, not one-off handoffs.
                </p>
              </div>

              <div className="relative flex min-h-[280px] items-center justify-center bg-gradient-to-br from-[#d2ebfa] via-[#e8f5fc] to-[#c5e4f5] p-8">
                <div className="text-center">
                  <BrandLogo
                    variant="full"
                    className="mb-4 justify-center"
                    imgClassName="mx-auto h-24 w-auto max-w-[260px] rounded-xl shadow-sm sm:h-28"
                  />
                  <p className="font-semibold text-[#0c3d5c]">Innovation at Heart</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
