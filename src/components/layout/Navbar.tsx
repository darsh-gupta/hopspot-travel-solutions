import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, MapPin } from "lucide-react";
import { HeroButton } from "@/components/ui/HeroButton";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "For Business", href: "#b2b" },
    { label: "Luxury Travel", href: "#luxury" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-soft py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className={`p-2 rounded-lg transition-all duration-300 ${
            isScrolled ? "bg-primary" : "bg-primary-foreground/10"
          }`}>
            <MapPin className={`w-5 h-5 ${isScrolled ? "text-accent" : "text-accent"}`} />
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-serif font-bold tracking-tight transition-colors ${
              isScrolled ? "text-primary" : "text-primary-foreground"
            }`}>
              Hopspot
            </span>
            <span className={`text-[10px] tracking-[0.2em] uppercase font-medium -mt-1 ${
              isScrolled ? "text-muted-foreground" : "text-primary-foreground/60"
            }`}>
              Travel Technologies
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                isScrolled
                  ? "text-muted-foreground hover:text-primary hover:bg-muted"
                  : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <HeroButton
            variant={isScrolled ? "primary" : "primary"}
            size="sm"
            className={isScrolled ? "" : "shadow-gold"}
          >
            Plan Your Journey
          </HeroButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            isScrolled ? "text-primary" : "text-primary-foreground"
          }`}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden absolute top-full left-0 right-0 bg-card/98 backdrop-blur-md shadow-elevated border-t border-border"
        >
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 text-foreground hover:bg-muted rounded-lg transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <HeroButton variant="primary" className="mt-4">
              Plan Your Journey
            </HeroButton>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Navbar;