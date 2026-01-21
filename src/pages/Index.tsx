import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import B2BSolutions from "@/components/sections/B2BSolutions";
import WhyHopspot from "@/components/sections/WhyHopspot";
import LuxuryTravelers from "@/components/sections/LuxuryTravelers";
import Trust from "@/components/sections/Trust";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <B2BSolutions />
        <WhyHopspot />
        <LuxuryTravelers />
        <Trust />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;