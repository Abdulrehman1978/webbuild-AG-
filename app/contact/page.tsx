import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

export const metadata = generateMetadata({
  title: "Contact Us - Address & Consultation Booking",
  description: "Schedule a consultation with Satkut Shamim at our Vashi APMC office. Get contact numbers, email addresses, and directions to Taxzone.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="bg-navy pt-32 pb-16 px-4 md:px-8 w-full relative overflow-hidden border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,#1E2D45,transparent_60%)] opacity-30 -z-10" />
        
        <div className="max-w-7xl mx-auto flex flex-col gap-5 text-left max-w-3xl">
          <nav className="text-xs text-silver/60 flex items-center gap-1.5 font-semibold">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gold">Contact</span>
          </nav>
          
          <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Contact Taxzone
          </h1>
          <p className="text-silver/90 text-base md:text-lg leading-relaxed">
            Let's talk about your financial future. Reach out to Shamim Sir and the team directly via phone, WhatsApp, or the form below.
          </p>
        </div>
      </section>

      {/* CORE CONTACT DETAILS */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Details & Map */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">REACH US</span>
              <h2 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
                Office Information
              </h2>
              <div className="w-12 h-0.5 bg-gold rounded-full" />
            </div>

            {/* Panels */}
            <div className="flex flex-col gap-4">
              {/* Address */}
              <div className="bg-white border border-slate/15 p-5 rounded-xl shadow-sm flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-bold text-navy tracking-wider mb-1">Office Location</h4>
                  <p className="text-sm text-softblack/75 leading-relaxed">
                    Office No. 908, Grohitam Premises, APMC, Sector-19, Vashi, Navi Mumbai, Maharashtra 400705
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-white border border-slate/15 p-5 rounded-xl shadow-sm flex gap-4 items-start">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-bold text-navy tracking-wider mb-1">Direct Calling Lines</h4>
                  <div className="flex flex-col gap-1 text-sm text-softblack/75">
                    <a href="tel:+919324264948" className="hover:text-gold transition-colors font-bold">+91 9324264948</a>
                    <a href="tel:+918356060119" className="hover:text-gold transition-colors">+91 8356060119</a>
                    <a href="tel:02241274948" className="hover:text-gold transition-colors">022-41274948</a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white border border-slate/15 p-5 rounded-xl shadow-sm flex gap-4 items-start">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-bold text-navy tracking-wider mb-1">Email Correspondence</h4>
                  <a href="mailto:taxzonenavimumbai@gmail.com" className="text-sm text-softblack/75 hover:text-gold transition-colors font-bold break-all">
                    taxzonenavimumbai@gmail.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white border border-slate/15 p-5 rounded-xl shadow-sm flex gap-4 items-start">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-bold text-navy tracking-wider mb-1">Consultation Hours</h4>
                  <p className="text-sm text-softblack/75 leading-relaxed">
                    Monday to Saturday: 10:00 AM - 7:00 PM <br />
                    <span className="text-gold/80 italic font-semibold text-xs">Sunday: Closed</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full flex flex-col gap-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-navy uppercase tracking-wider">APMC Office Map</span>
                <a
                  href="https://maps.app.goo.gl/rY2N2Z7K6vM2bTQLA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:underline flex items-center gap-1 font-bold"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="w-full h-[250px] border border-slate/15 rounded-xl overflow-hidden shadow-sm relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.835489069695!2d73.0062133!3d19.074747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c13038a8e3d9%3A0xe5cdcd9d6f30fb5e!2sGrohitam%20Premises%20Co-op%20Society%20Ltd!5e0!3m2!1sen!2sin!4v1718445000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Taxzone Office Map Location"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 w-full lg:sticky lg:top-32">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
