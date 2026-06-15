import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { FileSpreadsheet, CheckCircle2, ChevronRight, MessageSquare, Phone } from "lucide-react";

export const metadata = generateMetadata({
  title: "GST Registration & Filing Services in Navi Mumbai",
  description: "Get professional GST filing, registration, audits, and input tax credit (ITC) reconciliation from Taxzone, Navi Mumbai. Serving APMC Vashi since 2003.",
  path: "/services/gst",
});

export default function GSTServicesPage() {
  const offerings = [
    { title: "New GST Registration", desc: "Complete documentation handling, application filing, and GSTIN allocation within 3–5 working days." },
    { title: "Monthly & Quarterly Filing", desc: "Timely and error-free submissions of GSTR-1, GSTR-3B, GSTR-4, and GSTR-8 returns." },
    { title: "Input Tax Credit (ITC) Reconciliation", desc: "Maximize your tax savings through meticulous legal adjustments matching GSTR-2B details." },
    { title: "Annual GST Returns (GSTR-9)", desc: "Comprehensive reconciliation of transactional data, purchases, and sales ledgers for year-end compliance." },
    { title: "GST Audit & Appeal Representation", desc: "Expert advisory and legal documentation support during governmental audits and department queries." },
    { title: "GST Strategic Advisory", desc: "Structuring business transactions, inter-state supply tax models, and logistics operations to optimize liabilities." },
  ];

  const steps = [
    { num: "01", title: "Document Collection", desc: "Upload your business identity proofs, address proof, PAN, and bank details using our checklist." },
    { num: "02", title: "Review & Computation", desc: "Our experienced taxation experts compute your tax liabilities and reconcile purchase inputs." },
    { num: "03", title: "Draft Verification", desc: "We present a draft computation summarizing details before submitting reports on the governmental portal." },
    { num: "04", title: "Filing Confirmation", desc: "We file returns and deliver ARN numbers and payment receipt copies instantly for your records." },
  ];

  const sectors = ["Pharmaceutical Distributors", "Logistics & Transport Operators", "Timber & Construction Merchants", "Retail Showrooms", "Housing Societies (CHS)"];

  // Custom pre-filled message
  const whatsappUrl = "https://wa.me/919324264948?text=" + encodeURIComponent("Hi Taxzone, I need help with GST registration/filing.");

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
            <span className="text-gold">GST</span>
          </nav>
          
          <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            GST Services
          </h1>
          <p className="text-silver/90 text-base md:text-lg leading-relaxed">
            Compliance is not a burden. In our hands, it's a strategy. We handle the paperwork, monthly filings, and audit matching so you can focus on scale.
          </p>
        </div>
      </section>

      {/* CORE OFFERINGS */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: List of Offerings */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">WHAT WE DO</span>
              <h2 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
                GST Compliance Without Complexity.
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

          {/* Right Column: Process & Sector summary */}
          <div className="lg:col-span-4 flex flex-col gap-8 bg-white border border-slate/15 p-8 rounded-2xl shadow-sm">
            <div>
              <h3 className="font-serif-brand text-xl font-bold text-navy mb-4 border-b border-slate/10 pb-3">
                Sector Competency
              </h3>
              <ul className="flex flex-col gap-3 text-xs md:text-sm text-softblack/80 font-medium">
                {sectors.map((sector) => (
                  <li key={sector} className="flex gap-2 items-center">
                    <ChevronRight className="w-4 h-4 text-gold shrink-0" />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-navy text-white p-6 rounded-xl flex flex-col gap-4 border border-gold/25 mt-2">
              <h4 className="font-serif-brand text-lg font-bold text-gold">Need urgent GST filing?</h4>
              <p className="text-xs text-silver/85 leading-relaxed">
                If you have pending filings or need to secure a new GSTIN to start shipping products in Maharashtra, contact Shamim Sir immediately.
              </p>
              <a
                href="tel:+919324264948"
                className="bg-gold hover:bg-gold-hover text-navy text-center font-bold py-2.5 rounded text-xs transition-colors"
              >
                Call +91 9324264948
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS TIMELINE */}
      <section className="bg-navy text-white py-20 px-4 md:px-8 w-full border-t border-gold/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 self-center px-3 py-1 rounded">
              OUR WORKFLOW
            </span>
            <h2 className="font-serif-brand text-3xl font-bold">
              Our GST Filing Process
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-slate/30 border border-gold/10 rounded-xl p-6 relative flex flex-col gap-3"
              >
                <div className="text-3xl font-serif-brand font-bold text-gold/30 absolute right-4 top-4">
                  {step.num}
                </div>
                <h3 className="font-serif-brand text-base font-bold text-white pr-8">
                  {step.title}
                </h3>
                <p className="text-xs text-silver/80 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER CTA SECTION */}
      <section className="bg-parchment text-softblack py-16 px-4 md:px-8 w-full border-t border-slate/15">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6 items-center">
          <h3 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
            Start filing your GST correctly today.
          </h3>
          <p className="text-xs md:text-sm text-softblack/75 leading-relaxed max-w-xl">
            We help you reconcile accounts, verify ITC ledger credits, and file zero-error reports. Set up a consultation directly on WhatsApp or phone.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer text-sm"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp (GST Inquiry)</span>
            </a>
            <Link
              href="/contact"
              className="bg-navy hover:bg-slate text-white text-center font-bold px-6 py-3.5 rounded-lg transition-all text-sm"
            >
              Request Call Back
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
