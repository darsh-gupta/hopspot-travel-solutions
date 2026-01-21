import { motion } from "framer-motion";
import { MessageCircle, Users, Percent, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: "5000+", label: "Happy Travelers" },
  { icon: Percent, value: "30%", label: "Avg. Savings" },
  { icon: Clock, value: "24/7", label: "Support" },
];

const Hero = () => {
  const whatsappLink = "https://wa.me/916291439202?text=Hi%20HopSpot!%20I%27d%20like%20to%20get%20a%20better%20travel%20deal.";

  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(249,115,22,0.03),transparent_50%)]" />
      
      <div className="container mx-auto px-6 relative z-10 pt-28 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Brand Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-primary text-primary-foreground mb-8"
          >
            <span className="font-display font-bold text-lg">HopSpot</span>
            <span className="w-px h-4 bg-primary-foreground/30" />
            <span className="text-sm opacity-90">Save Number: 6291439202</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight mb-6"
          >
            Travel Luxury.{" "}
            <span className="text-gradient-coral">Pay Economy.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Access exclusive unpublished rates on flights and hotels. Save up to 30% on every booking with our insider deals.
          </motion.p>

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-16"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="whatsapp-btn text-lg">
              <MessageCircle className="w-6 h-6" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 md:gap-12"
          >
            {stats.map((stat, index) => (
              <div key={index} className="stat-card min-w-[140px]">
                <div className="text-3xl md:text-4xl font-display font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;