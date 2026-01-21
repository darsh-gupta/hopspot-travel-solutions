import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const partnerCategories = [
  { name: "Airlines", count: "50+" },
  { name: "Hotel Chains", count: "200+" },
  { name: "Corporate Clients", count: "500+" },
  { name: "Travel Partners", count: "100+" },
];

const Trust = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-6">
        <div ref={ref} className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm text-muted-foreground uppercase tracking-wider mb-2"
          >
            Trusted by
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl md:text-2xl font-serif font-semibold text-primary"
          >
            Premium Travelers and Leading Businesses
          </motion.h3>
        </div>

        {/* Partner Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {partnerCategories.map((category, index) => (
            <div key={category.name} className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-accent mb-2">
                {category.count}
              </div>
              <div className="text-sm text-muted-foreground">
                {category.name}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Partner Logo Placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-12"
        >
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="w-28 h-12 rounded-lg bg-muted flex items-center justify-center"
            >
              <span className="text-xs text-muted-foreground">Partner {i}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Trust;