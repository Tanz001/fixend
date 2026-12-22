import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustedBy } from "@/components/TrustedBy";
import { Stats } from "@/components/Stats";
import { WhyFixend } from "@/components/WhyFixend";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <WhyFixend />
        <Stats />
        <Projects />
        <Services />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
