import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { Scale, CheckCircle2, ChevronRight, MessageSquare } from "lucide-react";

export const metadata = generateMetadata({
  title: "Income Tax Filing & Planning Services in Navi Mumbai",
  description: "Get expert tax planning, filing, ITR returns submission, and TDS compliance services at Taxzone Navi Mumbai, serving Vashi APMC since 2003.",
  path: "/services/income-tax",
});

export default function IncomeTaxServicesPage() {
  const offerings = [
    { title: "Individual ITR Filing", desc: "Expert return filing for salaried professionals, freelancers, stock traders, and individuals with property/rental income." },
    { title: "Corporate & Firm Filings", desc: "Tax audits and ITR returns computation for proprietary firms, partnerships, and Private Limited companies." },
    { title: "Legal Tax Planning & Minimization", desc: "Strategic advice on maximizing deductions under Section 80C, 80D, 24, and capital gains exemptions legally." },
    { title: "TDS Compliance & Returns", desc: "Quarterly TDS calculations, Form 24Q, 26Q returns filing, and TDS certificate allocations." },
    { title: "Capital Gains Tax Advisory", desc: "Structuring property sales, equity profits, and mutual fund liquidations to minimize capital gains exposure." },
    { title: "Notice Response & Scrutiny Support", desc: "Drafting formal technical replies and representing clients in front of the Income Tax department for scrutiny notices." },
  ];

  const clientTypes = [
    "Salaried Professionals & Executives",
    "Self-employed Consultants & Freelancers",
    "Proprietorships & Partnership Firms",
    "Private Limited & OPC Corporations",
    "HUF & Family Trust Estates",
  ];

  const whatsappUrl = "https://wa.me/919324264948?text=" + encodeURIComponent("Hi Taxzone, I need help with my income tax return.");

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
            <span className="text-gold">Income Tax</span>
          </nav>
          
          <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Income Tax Services
          </h1>
          <p className="text-silver/90 text-base md:text-lg leading-relaxed">
            Every rupee saved is a rupee invested in your future. We don't just file your returns; we plan your taxes ahead of time to optimize your capital legacy.
          </p>
        </div>
      </section>

      {/* DETAILED OFFERINGS */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left List */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">SERVICES DETAILS</span>
              <h2 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
                Tax planning, filing, and notice handling under one roof.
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
                Who We Service
              </h3>
              <ul className="flex flex-col gap-3 text-xs md:text-sm text-softblack/80 font-medium">
                {clientTypes.map((type) => (
                  <li key={type} className="flex gap-2 items-center">
                    <ChevronRight className="w-4 h-4 text-gold shrink-0" />
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-navy text-white p-6 rounded-xl flex flex-col gap-4 border border-gold/25">
              <h4 className="font-serif-brand text-lg font-bold text-gold">Tax Planning Season</h4>
              <p className="text-xs text-silver/85 leading-relaxed">
                Don't wait for March. Effective tax minimization begins in April. Let us analyze your capital flows and suggest deductions before the calendar year closes.
              </p>
              <Link
                href="/contact"
                className="bg-gold hover:bg-gold-hover text-navy text-center font-bold py-2.5 rounded text-xs transition-colors"
              >
                Schedule Planning
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC TIMELINE */}
      <section className="bg-navy text-white py-20 px-4 md:px-8 w-full border-t border-gold/15">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6">
          <h2 className="font-serif-brand text-3xl font-bold text-white">
            "We don't just file. We plan. Before the financial year ends, not after."
          </h2>
          <p className="text-sm text-silver/80 leading-relaxed">
            Many taxpayers pay extra fees and taxes because of last-minute investment decisions. At Taxzone, we review your taxable income, salary structures, and corporate capital returns throughout the year to ensure complete, legally optimization.
          </p>
        </div>
      </section>

      {/* FOOTER CTA SECTION */}
      <section className="bg-parchment text-softblack py-16 px-4 md:px-8 w-full border-t border-slate/15">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6 items-center">
          <h3 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
            Optimize your income tax returns.
          </h3>
          <p className="text-xs md:text-sm text-softblack/75 leading-relaxed max-w-xl">
            From single salaried income returns to complex multi-state corporate tax filings — get professional assistance from Satkut Shamim and team.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer text-sm"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp (Tax Inquiry)</span>
            </a>
            <Link
              href="/contact"
              className="bg-navy hover:bg-slate text-white text-center font-bold px-6 py-3.5 rounded-lg transition-all text-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
