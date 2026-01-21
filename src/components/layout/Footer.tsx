import { Phone, Mail, MessageCircle } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const whatsappLink = "https://wa.me/916291439202?text=Hi%20HopSpot!%20I%27d%20like%20to%20get%20a%20better%20travel%20deal.";

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-display font-bold mb-4">HopSpot</h3>
            <p className="text-primary-foreground/70 mb-6 max-w-sm leading-relaxed">
              Travel Luxury. Pay Economy. Access exclusive unpublished rates on flights and hotels with our insider deals.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] rounded-full text-white font-semibold text-sm hover:bg-[#128C7E] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-5">Bookings & Support</h4>
            <div className="space-y-4">
              <a href="tel:+916291439202" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Phone className="w-5 h-5" />
                <span>6291439202</span>
              </a>
              <a href="mailto:Darsh.gupta@hopspot.in" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Mail className="w-5 h-5" />
                <span>Darsh.gupta@hopspot.in</span>
              </a>
              <a href="mailto:hopspot.in@gmail.com" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Mail className="w-5 h-5" />
                <span>hopspot.in@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Founders */}
          <div>
            <h4 className="font-display font-semibold mb-5">Founded By</h4>
            <div className="space-y-3">
              <p className="text-primary-foreground/70">Chetan Kothari</p>
              <p className="text-primary-foreground/70">Darsh Gupta</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            © {currentYear} Hopspot Travel Technologies. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/50">
            <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;