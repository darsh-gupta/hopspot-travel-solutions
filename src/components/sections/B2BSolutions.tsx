import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Building, 
  Users, 
  Calendar, 
  Rocket, 
  UserCheck, 
  Handshake,
  CreditCard,
  BarChart3,
  Headphones,
  Zap
} from "lucide-react";
import { HeroButton } from "@/components/ui/HeroButton";
import b2bImage from "@/assets/b2b-corporate-travel.jpg";

const clientTypes = [
  { icon: Building, label: "Corporates" },
  { icon: Handshake, label: "Travel Agents" },
  { icon: Calendar, label: "Event Companies" },
  { icon: Rocket, label: "Startups" },
  { icon: UserCheck, label: "HR & Admin Teams" },
  { icon: Users, label: "High-Volume Partners" },
];

const offerings = [
  { icon: Users, text: "Dedicated account manager" },
  { icon: CreditCard, text: "Centralized billing" },
  { icon: BarChart3, text: "Credit solutions" },
  { icon: Headphones, text: "Custom pricing" },
  { icon: Zap, text: "API-ready travel solutions" },
];

const B2BSolutions = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="b2b" className="py-24 md:py-32 bg-luxury-gradient text-primary-foreground overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div ref={ref}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block text-sm font-medium text-accent uppercase tracking-wider mb-4"
            >
              For Business
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6"
            >
              Travel Infrastructure for Businesses
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-primary-foreground/80 leading-relaxed mb-8"
            >
              Hopspot positions itself as a long-term travel partner, not a vendor. 
              We build scalable solutions that grow with your business needs.
            </motion.p>

            {/* Client Types */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-10"
            >
              <p className="text-sm text-primary-foreground/60 uppercase tracking-wider mb-4">
                We work with
              </p>
              <div className="flex flex-wrap gap-3">
                {clientTypes.map((client, index) => (
                  <div
                    key={client.label}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-sm"
                  >
                    <client.icon className="w-4 h-4 text-accent" />
                    {client.label}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Offerings */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4 mb-10"
            >
              {offerings.map((offering, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <offering.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-primary-foreground/90">{offering.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <HeroButton variant="primary" size="lg">
                Corporate Enquiry
              </HeroButton>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={b2bImage}
                alt="Corporate travel solutions"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            </div>
            
            {/* Stats Card */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-6 shadow-elevated">
              <div className="text-3xl font-serif font-bold text-primary mb-1">
                500+
              </div>
              <div className="text-sm text-muted-foreground">
                Corporate accounts managed
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default B2BSolutions;