import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { BookOpen, CheckCircle2, ChevronRight, MessageSquare } from "lucide-react";

export const metadata = generateMetadata({
  title: "Accounting & Bookkeeping Services in Vashi, Navi Mumbai",
  description: "Ensure complete clarity in your business ledger books. Offering professional corporate bookkeeping, bank reconciliation, and housing society accounts in Navi Mumbai since 2003.",
  path: "/services/accounting",
});

export default function AccountingServicesPage() {
  const offerings = [
    { title: "Monthly Bookkeeping", desc: "Posting day-to-day receipts, invoices, purchases, payments, and adjusting journal entries into accounting ledgers." },
    { title: "Bank Reconciliation (BRS)", desc: "Monthly reconciliation of company bank accounts against physical statements to identify transaction discrepancies." },
    { title: "Financial Statement Preparation", desc: "Drafting complete Profit & Loss statements, Balance Sheets, and Cash Flow summaries for review." },
    { title: "Payroll Processing", desc: "Calculating employee salaries, deductions (Professional Tax, PF, ESIC), and processing monthly salary disbursements." },
    { title: "Audit File Preparation", desc: "Organizing accounting logs, bills, vouchers, and tax ledgers to ensure smooth, stress-free annual tax audits." },
    { title: "MIS Management Reporting", desc: "Compiling customized periodic management reports (receivables/payables analysis, cash burn rates, product profitability)." },
  ];

  const tools = ["Tally Prime", "QuickBooks Online", "Busy Accounting", "Microsoft Excel Custom MIS"];

  const whatsappUrl = "https://wa.me/919324264948?text=" + encodeURIComponent("Hi Taxzone, I need help with accounting or society bookkeeping.");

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
            <span className="text-gold">Accounting</span>
          </nav>
          
          <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Accounting & Bookkeeping
          </h1>
          <p className="text-silver/90 text-base md:text-lg leading-relaxed">
            Your books tell the true story of your business. We keep them clear, compliant, and up-to-date, so you always know exactly where your numbers stand.
          </p>
        </div>
      </section>

      {/* CORE DETAILS */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">WHAT WE OFFER</span>
              <h2 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
                Accurate, bank-compliant accounting services.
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

          {/* Right Side */}
          <div className="lg:col-span-4 flex flex-col gap-8 bg-white border border-slate/15 p-8 rounded-2xl shadow-sm">
            <div>
              <h3 className="font-serif-brand text-xl font-bold text-navy mb-4 border-b border-slate/10 pb-3">
                Software Competence
              </h3>
              <ul className="flex flex-col gap-3 text-xs md:text-sm text-softblack/80 font-medium">
                {tools.map((tool) => (
                  <li key={tool} className="flex gap-2 items-center">
                    <ChevronRight className="w-4 h-4 text-gold shrink-0" />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-navy text-white p-6 rounded-xl flex flex-col gap-4 border border-gold/25">
              <h4 className="font-serif-brand text-lg font-bold text-gold">Housing Society Expertise</h4>
              <p className="text-xs text-silver/85 leading-relaxed">
                We specialize in Cooperative Housing Society (CHS) account maintenance and audit coordination in Navi Mumbai.
              </p>
              <div className="text-[10px] uppercase font-bold text-gold bg-gold/5 border border-gold/25 p-2 rounded text-center">
                Akashleela CHS: client since 2007
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED SOCIETY FOCUS */}
      <section className="bg-navy text-white py-20 px-4 md:px-8 w-full border-t border-gold/15">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6">
          <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 self-center px-3 py-1 rounded">
            CASE IN POINT
          </span>
          <h2 className="font-serif-brand text-3xl font-bold text-white">
            "Akashleela CHS has trusted us with their society accounts since 2007. That's 17 years of zero accounting errors."
          </h2>
          <p className="text-sm text-silver/80 leading-relaxed">
            Cooperative Housing Societies require precise accounting that balances maintenance receipts, sinking funds, repairs ledgers, and compliance under Maharashtra Co-operative Societies Act. We deliver absolute transparency to managing committees.
          </p>
        </div>
      </section>

      {/* FOOTER CTA SECTION */}
      <section className="bg-parchment text-softblack py-16 px-4 md:px-8 w-full border-t border-slate/15">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6 items-center">
          <h3 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
            Set up clean bookkeeping.
          </h3>
          <p className="text-xs md:text-sm text-softblack/75 leading-relaxed max-w-xl">
            Whether you run a growing logistics firm or manage a housing society in Nerul — get professional bookkeeping support.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer text-sm"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp (Accounting Inquiry)</span>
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
