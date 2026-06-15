import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { Ship, CheckCircle2, ChevronRight, MessageSquare } from "lucide-react";

export const metadata = generateMetadata({
  title: "Export Business Consulting Services in Navi Mumbai",
  description: "Navigate international trade compliance. Taxzone provides Import Export Code (IEC) setup, GST export refunds (LUT), and RBI FEMA compliance services in Vashi.",
  path: "/services/export",
});

export default function ExportConsultingServicesPage() {
  const offerings = [
    { title: "IEC Code Registration", desc: "Fast application and allotment of your Import Export Code (IEC) from the DGFT portal." },
    { title: "GST Export Refunds (LUT)", desc: "Filing Letter of Undertaking (LUT) for zero-rated supplies and representing refund claims under IGST/Accumulated ITC." },
    { title: "FEMA & RBI Regulatory Audits", desc: "Advising on compliance requirements for realization of export proceeds within statutory timelines." },
    { title: "Forex Bookkeeping & Ledgers", desc: "Specialized accounting for foreign exchange rate fluctuations, bank realization certificates (FIRC/eBRC)." },
    { title: "Customs Valuation Advisory", desc: "Consultancy on transaction values and classification under custom codes to optimize duty implications." },
    { title: "Annual Trade Filings", desc: "Compiling export data and filing declarations with relevant Export Promotion Councils (EPCs) and government departments." },
  ];

  const highlights = [
    "Expertise in Vashi APMC & Turbhe export corridors",
    "Fast processing of LUT and IGST tax refunds",
    "Detailed advisory on foreign exchange transaction ledgers",
    "Comprehensive RBI / FEMA guidelines matching",
  ];

  const whatsappUrl = "https://wa.me/919324264948?text=" + encodeURIComponent("Hi Taxzone, I'd like to consult on export compliance.");

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="bg-navy pt-32 pb-16 px-4 md:px-8 w-full relative overflow-hidden border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,#1E2D45,transparent_60%)] opacity-30 -z-10" />
        
        <div className="max-w-7xl mx-auto flex flex-col gap-5 text-left max-w-3xl">
          <nav className="text-xs text-silver/60 flex items-center gap-1.5 font-semibold">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-gold transition-colors">Services</Link>
            <span>/</span>
            <span className="text-gold">Export Consulting</span>
          </nav>
          
          <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Export Consulting
          </h1>
          <p className="text-silver/90 text-base md:text-lg leading-relaxed">
            India to the world — we make the numbers work. Export compliance is complex. Focus on your international customers while we manage your documentation, filings, and refunds.
          </p>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">SERVICES DETAILS</span>
              <h2 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
                Handle international trade compliance with confidence.
              </h2>
              <div className="w-12 h-0.5 bg-gold rounded-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {offerings.map((offering) => (
                <div
                  key={offering.title}
                  className="bg-white border border-slate/15 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col gap-2"
                >
                  <h3 className="font-serif-brand font-bold text-navy text-lg flex gap-2 items-center">
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                    <span>{offering.title}</span>
                  </h3>
                  <p className="text-xs md:text-sm text-softblack/75 leading-relaxed">
                    {offering.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col gap-8 bg-white border border-slate/15 p-8 rounded-2xl shadow-sm">
            <div>
              <h3 className="font-serif-brand text-xl font-bold text-navy mb-4 border-b border-slate/10 pb-3">
                Key Advantages
              </h3>
              <ul className="flex flex-col gap-3 text-xs md:text-sm text-softblack/80 font-medium">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-2 items-start">
                    <span className="text-gold font-bold shrink-0 mt-0.5">✓</span>
                    <span className="leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-navy text-white p-6 rounded-xl flex flex-col gap-4 border border-gold/25 mt-2">
              <h4 className="font-serif-brand text-lg font-bold text-gold">Forex Realization Checks</h4>
              <p className="text-xs text-silver/85 leading-relaxed">
                Failure to realize export invoices within 9 months can lead to RBI scrutiny. We track your eBRCs and banking logs to ensure complete compliance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA SECTION */}
      <section className="bg-parchment text-softblack py-16 px-4 md:px-8 w-full border-t border-slate/15">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6 items-center">
          <h3 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
            Scale your export business safely.
          </h3>
          <p className="text-xs md:text-sm text-softblack/75 leading-relaxed max-w-xl">
            We handle registrations, compile banking reports, and secure tax refunds for exporters across Navi Mumbai and Raigad.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer text-sm"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp (Export Inquiry)</span>
            </a>
            <Link
              href="/contact"
              className="bg-navy hover:bg-slate text-white text-center font-bold px-6 py-3.5 rounded-lg transition-all text-sm"
            >
              Consult Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
