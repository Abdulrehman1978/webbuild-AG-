"use client";

import { usePathname } from "next/navigation";
import { MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const pathname = usePathname();
  const phoneNumber = "+919324264948";

  // Match the page path to its custom pre-fill message
  const getPreFilledMessage = (path: string): string => {
    if (path.includes("/services/gst")) {
      return "Hi Taxzone, I need help with GST registration/filing.";
    }
    if (path.includes("/services/income-tax")) {
      return "Hi Taxzone, I need help with my income tax return.";
    }
    if (path.includes("/services/startup")) {
      return "Hi Taxzone, I'm starting a new business and need guidance.";
    }
    if (path.includes("/services/finance")) {
      return "Hi Taxzone, I'd like to explore loan/investment options.";
    }
    if (path.includes("/services/accounting")) {
      return "Hi Taxzone, I need help with accounting or society bookkeeping.";
    }
    if (path.includes("/services/export")) {
      return "Hi Taxzone, I'd like to consult on export compliance.";
    }
    return "Hi Taxzone, I'd like to discuss my financial requirements.";
  };

  const message = getPreFilledMessage(pathname);
  const encodedText = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 no-print"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: "spring" }}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Taxzone on WhatsApp"
        className="group flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:bg-[#20ba56] transition-colors relative duration-300"
      >
        {/* Pulsing Outer Glow Ring */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping -z-10 group-hover:animate-none"></span>
        
        {/* Icon */}
        <MessageSquare className="w-7 h-7 fill-white group-hover:scale-110 transition-transform duration-300" />
        
        {/* Hover Text Label */}
        <span className="absolute right-16 scale-0 group-hover:scale-100 transition-all duration-300 origin-right bg-slate text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg border border-slate/50">
          Chat on WhatsApp
        </span>
      </a>
    </motion.div>
  );
}
