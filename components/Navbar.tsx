"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
    setServicesDropdown(false);
  }, [pathname]);

  const services = [
    { name: "GST Services", href: "/services/gst", desc: "Registration, monthly filings & ITC reconciliation." },
    { name: "Income Tax", href: "/services/income-tax", desc: "ITR returns, legal tax planning & advisory." },
    { name: "Accounting & Bookkeeping", href: "/services/accounting", desc: "Corporate accounting & housing society books." },
    { name: "Startup Advisory", href: "/services/startup", desc: "Company registration & financial foundation." },
    { name: "Export Consulting", href: "/services/export", desc: "IEC setup, GST refunds & FEMA compliance." },
    { name: "Finance & Loans", href: "/services/finance", desc: "MSME funding, loan presentation & advisory." },
  ];

  return (
    <header className="w-full fixed top-0 left-0 z-40 transition-all duration-300 no-print">
      {/* Top Banner Bar */}
      <div className="w-full bg-softblack/90 py-1.5 px-4 md:px-8 border-b border-gold/10 text-xs text-silver flex flex-col sm:flex-row justify-between items-center gap-1">
        <div>Serving Navi Mumbai & Raigad since 2003</div>
        <div className="flex gap-4 items-center">
          <span>Office: Grohitam Premises, Vashi APMC</span>
          <span className="hidden md:inline">·</span>
          <span className="hidden md:inline">Mon - Sat: 10:00 AM - 7:00 PM</span>
        </div>
      </div>

      {/* Main Nav Bar */}
      <nav
        className={`w-full py-4 px-4 md:px-8 flex justify-between items-center transition-all duration-300 ${
          scrolled
            ? "bg-navy/95 backdrop-blur-md shadow-lg border-b border-gold/20"
            : "bg-transparent"
        }`}
      >
        {/* Logo Wordmark */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="font-serif-brand text-2xl md:text-3xl font-bold tracking-tight text-white group-hover:text-gold transition-colors duration-300">
            TAXZONE<span className="text-gold">.</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <Link
            href="/"
            className={`hover:text-gold transition-colors relative py-1 ${
              pathname === "/" ? "text-gold" : "text-white"
            }`}
          >
            Home
            {pathname === "/" && (
              <motion.span
                layoutId="activeNav"
                className="absolute bottom-0 left-0 w-full h-0.5 bg-gold"
              />
            )}
          </Link>
          <Link
            href="/about"
            className={`hover:text-gold transition-colors relative py-1 ${
              pathname === "/about" ? "text-gold" : "text-white"
            }`}
          >
            About
            {pathname === "/about" && (
              <motion.span
                layoutId="activeNav"
                className="absolute bottom-0 left-0 w-full h-0.5 bg-gold"
              />
            )}
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <button
              className={`hover:text-gold transition-colors flex items-center gap-1 py-1 cursor-pointer ${
                pathname.startsWith("/services") ? "text-gold" : "text-white"
              }`}
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${servicesDropdown ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {servicesDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full w-[460px] bg-slate/95 backdrop-blur-md border border-gold/20 shadow-2xl rounded-xl p-4 grid grid-cols-2 gap-3 mt-1.5"
                >
                  {services.map((svc) => (
                    <Link
                      key={svc.name}
                      href={svc.href}
                      className="group p-2.5 rounded-lg hover:bg-navy/40 transition-colors"
                    >
                      <div className="text-gold font-semibold group-hover:text-white transition-colors text-xs tracking-wider uppercase mb-0.5">
                        {svc.name}
                      </div>
                      <div className="text-silver text-[11px] leading-tight">
                        {svc.desc}
                      </div>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/client-stories"
            className={`hover:text-gold transition-colors relative py-1 ${
              pathname === "/client-stories" ? "text-gold" : "text-white"
            }`}
          >
            Client Stories
            {pathname === "/client-stories" && (
              <motion.span
                layoutId="activeNav"
                className="absolute bottom-0 left-0 w-full h-0.5 bg-gold"
              />
            )}
          </Link>
          
          <Link
            href="/resources"
            className={`hover:text-gold transition-colors relative py-1 ${
              pathname === "/resources" ? "text-gold" : "text-white"
            }`}
          >
            Resources
            {pathname === "/resources" && (
              <motion.span
                layoutId="activeNav"
                className="absolute bottom-0 left-0 w-full h-0.5 bg-gold"
              />
            )}
          </Link>
        </div>

        {/* Desktop CTA Call & Contact button */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href="tel:+919324264948"
            className="flex items-center gap-2 text-silver hover:text-gold transition-colors text-sm"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span>+91 9324264948</span>
          </a>
          <Link
            href="/contact"
            className="bg-gold hover:bg-gold-hover text-navy text-sm font-semibold px-5 py-2.5 rounded-lg border border-gold shadow-[0_4px_14px_rgba(201,168,76,0.25)] hover:shadow-[0_6px_20px_rgba(201,168,76,0.35)] transition-all duration-300"
          >
            Contact
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center gap-4">
          <a
            href="tel:+919324264948"
            className="p-2 text-gold bg-slate/40 rounded-full hover:bg-slate/60 transition-colors"
            aria-label="Call Taxzone"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white bg-slate/40 rounded-full hover:bg-slate/60 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 w-full max-w-sm bg-navy border-l border-gold/15 shadow-2xl z-50 flex flex-col p-6 lg:hidden"
          >
            <div className="flex justify-between items-center border-b border-slate pb-4 mb-6">
              <span className="font-serif-brand text-xl font-bold tracking-tight text-gold">
                TAXZONE<span className="text-white">.</span>
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-silver bg-slate/20 rounded-full hover:bg-slate/40 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-5 text-lg font-medium flex-grow overflow-y-auto pr-2">
              <Link href="/" className="hover:text-gold border-b border-slate/30 pb-2">
                Home
              </Link>
              <Link href="/about" className="hover:text-gold border-b border-slate/30 pb-2">
                About
              </Link>

              {/* Mobile Services List */}
              <div className="flex flex-col gap-2 border-b border-slate/30 pb-4">
                <span className="text-xs uppercase text-gold font-bold tracking-widest">
                  Our Services
                </span>
                <div className="grid grid-cols-1 gap-2 pl-2 mt-1">
                  {services.map((svc) => (
                    <Link
                      key={svc.name}
                      href={svc.href}
                      className="text-sm text-silver hover:text-white transition-colors"
                    >
                      {svc.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/client-stories" className="hover:text-gold border-b border-slate/30 pb-2">
                Client Stories
              </Link>
              <Link href="/resources" className="hover:text-gold border-b border-slate/30 pb-2">
                Resources
              </Link>
            </div>

            <div className="mt-auto border-t border-slate pt-6 flex flex-col gap-4">
              <a
                href="tel:+919324264948"
                className="flex items-center gap-3 text-silver hover:text-gold justify-center p-3 rounded-lg border border-slate/30"
              >
                <Phone className="w-5 h-5 text-gold" />
                <span>+91 9324264948</span>
              </a>
              <Link
                href="/contact"
                className="bg-gold text-navy text-center font-bold p-3.5 rounded-lg shadow-lg hover:bg-gold-hover transition-colors"
              >
                Book a Free Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
