import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Shield, 
  Cpu, 
  Lock, 
  Headphones, 
  TrendingUp, 
  Network,
  Check
} from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "End-to-end travel control",
    description: "Complete visibility and management across your entire travel program",
  },
  {
    icon: Cpu,
    title: "Technology-backed operations",
    description: "Intelligent systems ensuring accuracy, speed, and reliability",
  },
  {
    icon: Lock,
    title: "Confidential handling for HNIs",
    description: "Discreet coordination respecting privacy at every touchpoint",
  },
  {
    icon: Headphones,
    title: "24×7 real human support",
    description: "Expert assistance available whenever you need it, anywhere",
  },
  {
    icon: TrendingUp,
    title: "Scalable for bulk movements",
    description: "Infrastructure ready for groups of any size, on demand",
  },
  {
    icon: Network,
    title: "Strong supplier ecosystem",
    description: "Premium partnerships delivering best rates and availability",
  },
];

const WhyHopspot = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-cream-gradient">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-3xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-sm font-medium text-accent uppercase tracking-wider mb-4"
          >
            Why Choose Us
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-6"
          >
            The Hopspot Difference
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Built on trust, powered by technology, delivered with precision.
          </motion.p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="flex gap-5 group"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                  <reason.icon className="w-5 h-5 text-accent group-hover:text-primary transition-colors duration-300" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-serif font-semibold text-primary mb-2 flex items-center gap-2">
                  <Check className="w-4 h-4 text-accent" />
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHopspot;