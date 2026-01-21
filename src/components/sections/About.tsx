import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, Users, Globe, HeadphonesIcon } from "lucide-react";

const pillars = [
  {
    icon: Cpu,
    title: "Technology",
    description: "Intelligent systems for seamless coordination",
  },
  {
    icon: Globe,
    title: "Supplier Networks",
    description: "Global partnerships with premium providers",
  },
  {
    icon: Users,
    title: "Relationship Managers",
    description: "Dedicated experts for every account",
  },
  {
    icon: HeadphonesIcon,
    title: "Real-time Support",
    description: "Round-the-clock concierge assistance",
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-cream-gradient">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-4xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-sm font-medium text-accent uppercase tracking-wider mb-4"
          >
            About Hopspot
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-8"
          >
            Built to Solve Modern Travel Complexity
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="luxury-divider mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            Hopspot Travel Technologies LLP is built to solve modern travel complexity. 
            Whether it's a single luxury trip or large-scale corporate movement, we deliver 
            seamless coordination backed by intelligent systems and human expertise. Every 
            journey we manage reflects our commitment to precision, reliability, and trust.
          </motion.p>
        </div>

        {/* Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="premium-card text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-primary/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors duration-300">
                <pillar.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-primary mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;