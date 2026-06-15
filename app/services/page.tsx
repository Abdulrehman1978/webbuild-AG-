import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { ArrowRight, FileSpreadsheet, Scale, BookOpen, Compass, Ship, Landmark } from "lucide-react";
import DocumentStack from "@/components/DocumentStack";

export const metadata = generateMetadata({
  title: "Our Services - GST, Tax, Accounting & Advisory",
  description: "Explore the complete scope of financial services at Taxzone Navi Mumbai, including GST filing, ITR returns, accounting, startup incorporation, export consultancy, and loans assistance.",
  path: "/services",
});

export default function ServicesHubPage() {
  const services = [
    {
      name: "GST Services",
      tagline: "Compliance is not a burden. In our hands, it's a strategy.",
      desc: "Comprehensive GST registration, monthly filings, and input tax credit reconciliation for Navi Mumbai vendors.",
      icon: FileSpreadsheet,
      href: "/services/gst",
      details: ["New GST Registration", "Monthly / Quarterly GSTR-1 & 3B Filings", "Input Tax Credit (ITC) Reconciliation", "Annual GSTR-9 Return Audits"],
    },
    {
      name: "Income Tax Services",
      tagline: "Every rupee saved is a rupee invested in your future.",
      desc: "ITR returns preparation, advance tax calculations, legal tax planning, and scrutiny responses for firms and individuals.",
      icon: Scale,
      href: "/services/income-tax",
      details: ["Individual ITR (Salaried & Professional)", "Corporate Tax Return Filings", "Advance Tax Computation", "Capital Gains Planning & Notices"],
    },
    {
      name: "Accounting & Bookkeeping",
      tagline: "Your books. Our craft. Your clarity.",
      desc: "Accurate monthly accounting ledger posting, bank reconciliation, financial reporting, and housing society account management.",
      icon: BookOpen,
      href: "/services/accounting",
      details: ["Monthly Bookkeeping & Ledgers", "Bank Reconciliation Statements", "P&L & Balance Sheet Reporting", "Housing Society Accounts & Audit Support"],
    },
    {
      name: "Startup Advisory",
      tagline: "We've seen hundreds of ideas become businesses. Let's talk about yours.",
      desc: "LLP / Pvt Ltd company incorporation, regulatory registrations, PAN/TAN allocation, and first-year compliance planning.",
      icon: Compass,
      href: "/services/startup",
      details: ["Company & LLP Registration", "GSTIN & PAN/TAN Registrations", "Filing of First-Year Returns", "Company Secretarial Support"],
    },
    {
      name: "Export Consulting",
      tagline: "India to the world. We make the numbers work.",
      desc: "Import Export Code (IEC) application, GST refund facilitation (LUT / IGST), FEMA forex receipt compliance, and export documentation.",
      icon: Ship,
      href: "/services/export",
      details: ["Import Export Code (IEC)", "GST Refund on Exports (LUT)", "Forex Transaction Bookkeeping", "RBI FEMA Regulatory Compliance"],
    },
    {
      name: "Finance & Loans Assistance",
      tagline: "The right capital, at the right time, for the right reason.",
      desc: "MSME working capital loan files preparation, banking project reports compilation, and retirement wealth advisory.",
      icon: Landmark,
      href: "/services/finance",
      details: ["MSME Loan File Preparations", "Projected Cash Flow Reports", "CMA Data Computations", "Conservative Investment Advisories"],
    },
  ];

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="bg-navy pt-32 pb-16 px-4 md:px-8 w-full relative overflow-hidden border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,#1E2D45,transparent_60%)] opacity-30 -z-10" />
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col gap-5 text-left max-w-2xl">
            <nav className="text-xs text-silver/60 flex items-center gap-1.5 font-semibold">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span>/</span>
              <span className="text-gold">Services</span>
            </nav>
            
            <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
              Our Services
            </h1>
            <p className="text-silver/90 text-base md:text-lg leading-relaxed">
              Complete financial lifecycle consultancy and taxation compliance under one roof. We help Navi Mumbai businesses organize paperwork and maximize margins.
            </p>
          </div>

          <div className="w-full md:w-96 flex items-center justify-center">
            <DocumentStack />
          </div>
        </div>
      </section>

      {/* SERVICES LISTING SECTION */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.name}
                  className="bg-white border border-slate/15 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-4 items-center mb-6">
                      <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center border border-gold/20 text-gold">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="font-serif-brand text-2xl font-bold text-navy">
                          {svc.name}
                        </h2>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-gold">
                          Expert Solutions
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-gold/90 font-semibold italic mb-3">
                      "{svc.tagline}"
                    </p>
                    <p className="text-sm text-softblack/75 leading-relaxed mb-6">
                      {svc.desc}
                    </p>

                    <div className="border-t border-slate/10 pt-5 mb-8">
                      <h4 className="text-xs uppercase font-bold text-navy tracking-wider mb-3">
                        Key Areas of Competency
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-softblack/70">
                        {svc.details.map((detail) => (
                          <li key={detail} className="flex gap-2 items-center">
                            <span className="text-gold font-bold">✓</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href={svc.href}
                    className="inline-flex self-start items-center gap-2 bg-navy hover:bg-slate text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-all"
                  >
                    <span>Explore {svc.name} Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL SUMMARY CTA */}
      <section className="bg-navy text-white py-16 px-4 md:px-8 w-full border-t border-gold/15">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6 items-center">
          <h3 className="font-serif-brand text-2xl md:text-3xl font-bold">
            Need guidance on multiple services?
          </h3>
          <p className="text-sm md:text-base text-silver/85 leading-relaxed max-w-xl">
            We offer bundled, comprehensive monthly consulting packages for growing corporate firms and private limited companies in Navi Mumbai, handling all taxation and accounting work under a single point of contact.
          </p>
          <Link
            href="/contact"
            className="bg-gold hover:bg-gold-hover text-navy font-bold px-8 py-3.5 rounded-lg border border-gold shadow-[0_4px_14px_rgba(201,168,76,0.25)] transition-all inline-flex items-center gap-2 mt-2"
          >
            <span>Consult With Our Experts</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
