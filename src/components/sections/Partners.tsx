import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const airlines = ["Emirates", "Qatar Airways", "Singapore Airlines", "Lufthansa"];
const hotels = ["Marriott", "Hilton", "Hyatt", "Taj Hotels"];

const Partners = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-24 bg-background border-y border-border/50">
      <div className="container mx-auto px-6">
        <div ref={ref} className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-muted-foreground mb-2"
          >
            Trusted partnerships with world-class airlines and hotels
          </motion.p>
        </div>

        {/* Partners Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-hidden"
        >
          <div className="flex animate-marquee whitespace-nowrap">
            {[...airlines, ...hotels, ...airlines, ...hotels].map((partner, index) => (
              <div
                key={`${partner}-${index}`}
                className="mx-8 px-8 py-4 bg-muted rounded-xl flex items-center justify-center min-w-[160px]"
              >
                <span className="font-display font-semibold text-foreground/70">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;