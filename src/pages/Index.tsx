import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import WhyHopspot from "@/components/sections/WhyHopspot";
import Perks from "@/components/sections/Perks";
import Partners from "@/components/sections/Partners";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <WhyHopspot />
        <Perks />
        <Partners />
        <HowItWorks />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;