import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Saved Rs. 45,000 on my Maldives trip. The service was impeccable from booking to checkout.",
    name: "Priya Sharma",
    initials: "PS",
    location: "Mumbai",
  },
  {
    quote: "Got business class tickets to London at economy prices. Still can't believe the deal I got!",
    name: "Rahul Mehta",
    initials: "RM",
    location: "Delhi",
  },
  {
    quote: "The complimentary airport pickup and hotel upgrade made our anniversary truly special.",
    name: "Anita & Vikram",
    initials: "AV",
    location: "Bangalore",
  },
  {
    quote: "Best travel agency I've ever used. Their WhatsApp support is incredibly responsive.",
    name: "Sanjay Patel",
    initials: "SP",
    location: "Ahmedabad",
  },
  {
    quote: "From Dubai to Singapore, every trip has been perfectly planned with amazing savings.",
    name: "Meera Krishnan",
    initials: "MK",
    location: "Chennai",
  },
  {
    quote: "The first-class upgrade they arranged was the highlight of my 50th birthday celebration.",
    name: "Arjun Reddy",
    initials: "AR",
    location: "Hyderabad",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Duplicate testimonials for seamless infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-20 md:py-28 bg-muted/50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4"
          >
            What Our Travelers Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Join thousands of happy travelers who saved big with HopSpot
          </motion.p>
        </div>
      </div>

      {/* Scrolling Testimonials */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative"
      >
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-muted/50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-muted/50 to-transparent z-10" />
        
        <div className="flex animate-marquee">
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.name}-${index}`}
              className="testimonial-card mx-3"
            >
              <Quote className="w-8 h-8 text-accent/30 mb-4" />
              <p className="text-foreground leading-relaxed mb-6 min-h-[80px]">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;