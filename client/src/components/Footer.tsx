/* Industrial Modernism: Structured footer with hexagonal accents */
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="hexagon w-12 h-12 bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-heading font-bold text-lg">123</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg leading-tight">123 ASBESTOS INC</span>
                <span className="font-mono text-xs text-background/70 tracking-wider">ENVIRONMENTAL CONSULTING</span>
              </div>
            </div>
            <p className="text-background/80 text-sm leading-relaxed mb-6">
              Professional environmental consulting services serving the Midwest region for over 30 years. EPA certified and fully insured.
            </p>
            <div className="flex gap-4">
              <div className="hexagon w-10 h-10 bg-background/10 hover:bg-accent transition-colors flex items-center justify-center cursor-pointer">
                <span className="text-sm">FB</span>
              </div>
              <div className="hexagon w-10 h-10 bg-background/10 hover:bg-accent transition-colors flex items-center justify-center cursor-pointer">
                <span className="text-sm">LI</span>
              </div>
              <div className="hexagon w-10 h-10 bg-background/10 hover:bg-accent transition-colors flex items-center justify-center cursor-pointer">
                <span className="text-sm">TW</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                "Asbestos Testing",
                "Asbestos Removal",
                "Asbestos Abatement",
                "Mold Remediation",
                "Lead Paint Removal",
                "Air Quality Testing",
                "Environmental Assessments",
              ].map((service) => (
                <li key={service}>
                  <Link href="/services">
                    <span className="text-background/80 hover:text-accent transition-colors text-sm cursor-pointer">
                      {service}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Projects", href: "/projects" },
                { label: "Client Reviews", href: "/reviews" },
                { label: "Contact Us", href: "/contact" },
                { label: "Emergency Services", href: "/contact" },
                { label: "Certifications", href: "/about" },
                { label: "Service Areas", href: "/about" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-background/80 hover:text-accent transition-colors text-sm cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-background/80 text-sm mb-1">24/7 Emergency Line</p>
                  <a href="tel:+15312396678" className="font-mono font-bold hover:text-accent transition-colors">
                    531.239.6678
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-background/80 text-sm mb-1">Email Us</p>
                  <a href="mailto:help@go123asbestos.com" className="hover:text-accent transition-colors text-sm">
                    help@go123asbestos.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-background/80 text-sm mb-1">Service Area</p>
                  <p className="text-sm">Serving the Midwest Region</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} 123 Asbestos Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy">
              <span className="text-background/60 hover:text-accent transition-colors cursor-pointer">Privacy Policy</span>
            </Link>
            <Link href="/terms">
              <span className="text-background/60 hover:text-accent transition-colors cursor-pointer">Terms of Service</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
