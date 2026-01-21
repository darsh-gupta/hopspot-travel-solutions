import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Crown, Clock, Shield, User, Sparkles } from "lucide-react";
import { HeroButton } from "@/components/ui/HeroButton";
import luxuryImage from "@/assets/luxury-travel-experience.jpg";

const luxuryFeatures = [
  { icon: Sparkles, text: "Personalized itineraries" },
  { icon: Crown, text: "Priority handling" },
  { icon: Shield, text: "Discreet coordination" },
  { icon: Clock, text: "White-glove assistance" },
  { icon: User, text: "Dedicated relationship manager" },
];

const LuxuryTravelers = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="luxury" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={luxuryImage}
                alt="Luxury travel experience"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            
            {/* Floating accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-accent/10 backdrop-blur-sm border border-accent/20 flex items-center justify-center animate-float">
              <Crown className="w-10 h-10 text-accent" />
            </div>
          </motion.div>

          {/* Content */}
          <div ref={ref} className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6"
            >
              <Crown className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">
                HNI & Luxury Travel
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-6"
            >
              For Those Who Value Time, Comfort and Certainty
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed mb-10"
            >
              Our HNI and luxury travel services are designed for discerning individuals 
              who expect nothing less than exceptional. Every detail is curated with 
              precision, every interaction handled with the utmost discretion.
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid sm:grid-cols-2 gap-4 mb-10"
            >
              {luxuryFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="p-2 rounded-lg bg-accent/10">
                    <feature.icon className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-foreground font-medium text-sm">
                    {feature.text}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <HeroButton variant="primary" size="lg">
                Experience Luxury Travel
              </HeroButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LuxuryTravelers;