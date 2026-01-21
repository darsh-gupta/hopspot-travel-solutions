import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Plane, 
  Building2, 
  Car, 
  PlaneLanding, 
  Briefcase, 
  ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Flights",
    description: "Domestic and international bookings across all classes",
    features: [
      "Economy to First Class",
      "Group & corporate fares",
      "Last-minute inventory support",
    ],
  },
  {
    icon: Building2,
    title: "Hotels",
    description: "Curated stays at luxury and business properties",
    features: [
      "Luxury & business hotels",
      "Contracted corporate rates",
      "Global inventory access",
    ],
  },
  {
    icon: Car,
    title: "Transfers & Cabs",
    description: "Premium ground transportation worldwide",
    features: [
      "Premium sedans",
      "Chauffeur-driven services",
      "Airport transfers",
    ],
  },
  {
    icon: PlaneLanding,
    title: "Airport Services",
    description: "Elevated airport experiences for discerning travelers",
    features: [
      "Lounge access",
      "Meet & Greet",
      "Fast-track immigration",
    ],
  },
  {
    icon: Briefcase,
    title: "Add-On Services",
    description: "Comprehensive travel support and assistance",
    features: [
      "Visa assistance",
      "Travel insurance",
      "Special requirements",
    ],
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-3xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-sm font-medium text-accent uppercase tracking-wider mb-4"
          >
            Our Services
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-6"
          >
            Complete Travel Solutions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            From booking to arrival, we manage every aspect of your journey with 
            precision and care.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="premium-card group cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="p-3 rounded-xl bg-primary text-accent flex-shrink-0">
                  <service.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold text-primary mb-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-foreground/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2 text-accent font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;