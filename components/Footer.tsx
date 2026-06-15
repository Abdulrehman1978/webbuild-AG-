import Link from "next/link";
import { Mail, Phone, MapPin, Landmark, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "GST Services", href: "/services/gst" },
    { name: "Income Tax", href: "/services/income-tax" },
    { name: "Accounting & Bookkeeping", href: "/services/accounting" },
    { name: "Startup Advisory", href: "/services/startup" },
    { name: "Export Consulting", href: "/services/export" },
    { name: "Finance & Loans", href: "/services/finance" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Client Stories", href: "/client-stories" },
    { name: "Resources", href: "/resources" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="bg-softblack text-silver pt-16 pb-8 border-t border-gold/15 no-print w-full mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* About column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="font-serif-brand text-2xl font-bold text-white tracking-tight">
            TAXZONE<span className="text-gold">.</span>
          </Link>
          <p className="text-sm text-silver/80 leading-relaxed">
            Taxzone is a Financial Life Partner for the businesses and families of Navi Mumbai. Since 2003, we have been building legacies and guiding clients through wealth generation and tax compliance.
          </p>
          <p className="text-xs text-gold/80 italic font-serif-brand">
            "Your Financial Legacy, Our Lifelong Commitment."
          </p>
        </div>

        {/* Services column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-gold pl-2">
            Services
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {services.map((svc) => (
              <li key={svc.name}>
                <Link
                  href={svc.href}
                  className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-300"
                >
                  {svc.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-gold pl-2">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <span className="text-silver/50 cursor-not-allowed">
                Careers (Coming Soon)
              </span>
            </li>
          </ul>
        </div>

        {/* Contact info column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-gold pl-2">
            Contact Us
          </h3>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <span className="leading-tight text-silver/90">
                Office No. 908, Grohitam Premises, APMC Sector-19, Vashi, Navi Mumbai, Maharashtra 400705
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <a href="tel:+919324264948" className="hover:text-gold transition-colors">
                  +91 9324264948
                </a>
                <a href="tel:+918356060119" className="hover:text-gold transition-colors">
                  +91 8356060119
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <a
                href="mailto:taxzonenavimumbai@gmail.com"
                className="hover:text-gold transition-colors break-all"
              >
                taxzonenavimumbai@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Social and Maps row */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 border-t border-slate py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
        <div className="flex gap-6 items-center">
          <a
            href="https://maps.app.goo.gl/rY2N2Z7K6vM2bTQLA"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-gold transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-gold" />
            <span>Find us on Google Maps</span>
            <ExternalLink className="w-3 h-3 text-silver/60" />
          </a>
        </div>
        
        <div className="flex gap-4">
          <a
            href="https://wa.me/919324264948"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold transition-colors"
          >
            WhatsApp
          </a>
          <span>·</span>
          <a
            href="https://tax-zone.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold transition-colors"
          >
            Official Website
          </a>
        </div>
      </div>

      {/* Copyright bottom bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center text-[11px] text-silver/50 border-t border-slate/30 pt-6">
        <p>© {currentYear} Taxzone. All rights reserved. | Est. 2003 · Vashi, Navi Mumbai | Designed & Maintained by Taxzone Team.</p>
      </div>
    </footer>
  );
}
