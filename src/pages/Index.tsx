import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhatIsPixxel8 from "@/components/WhatIsPixxel8";
import HowItWorks from "@/components/HowItWorks";
import Packages from "@/components/Packages";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <WhatIsPixxel8 />
      <HowItWorks />
      <Packages />
      <Features />
      <Gallery />
      <Benefits />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
