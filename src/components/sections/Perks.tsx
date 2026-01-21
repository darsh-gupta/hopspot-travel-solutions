import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Car, UserCheck, Crown, Sparkles } from "lucide-react";

const perks = [
  {
    icon: Car,
    title: "Luxury Airport Cabs",
    description: "Travel in style with premium vehicles",
    badges: ["Audi", "BMW", "Mercedes"],
  },
  {
    icon: UserCheck,
    title: "Meet & Greet Service",
    description: "Personal assistance at the airport",
    badges: ["Porter"],
  },
  {
    icon: Crown,
    title: "Complimentary Upgrades",
    description: "Experience first-class comfort",
    badges: ["First Class"],
  },
  {
    icon: Sparkles,
    title: "...and much more",
    description: "Exclusive perks on every booking",
    badges: [],
  },
];

const Perks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4"
          >
            Exclusive Perks. <span className="text-gradient-coral">On the House.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Every booking comes with complimentary luxury benefits
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {perks.map((perk, index) => (
            <motion.div
              key={perk.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="modern-card"
            >
              <div className="w-12 h-12 mb-4 rounded-xl bg-accent/10 flex items-center justify-center">
                <perk.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {perk.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {perk.description}
              </p>
              {perk.badges.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {perk.badges.map((badge) => (
                    <span key={badge} className="perk-badge">
                      {badge}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Perks;