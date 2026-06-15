import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { Compass, CheckCircle2, ChevronRight, MessageSquare } from "lucide-react";

export const metadata = generateMetadata({
  title: "Startup Advisory & Business Registration Navi Mumbai",
  description: "Incorporate your Private Limited, LLP, or Partnership firm in Vashi. Taxzone provides company registration, GSTIN, PAN/TAN, and compliance planning.",
  path: "/services/startup",
});

export default function StartupAdvisoryServicesPage() {
  const offerings = [
    { title: "Business Structure Advisory", desc: "Analyzing your capital structure to choose between Sole Proprietorship, Partnership, LLP, or Private Limited." },
    { title: "Company & LLP Incorporation", desc: "Handling MCA portal name reservation, drafting MoA/AoA, and securing Certificate of Incorporation." },
    { title: "Tax Registrations Setup", desc: "Fast allotment of company PAN, TAN, GSTIN, and Professional Tax (PT) licenses." },
    { title: "Corporate Bank Accounts", desc: "Assisting with bank resolution documentation, board resolutions, and banking KYC introductions." },
    { title: "First-Year Accounting Systems", desc: "Setting up your initial chart of accounts, invoicing layouts, and expense logging procedures." },
    { title: "MCA Annual Filing & Compliance", desc: "Handling DIN KYC, annual corporate returns (AOC-4, MGT-7), and director details updates." },
  ];

  const timeline = [
    { month: "Month 1", title: "Structure Decision & Registration", desc: "Choose entity type, reserve name with MCA, complete digital signature setups, and receive Certificate of Incorporation + PAN/TAN." },
    { month: "Month 2", title: "Banking & Tax Allocations", desc: "Open corporate bank accounts, set up GST registration, register for Professional Tax (PT), and deploy cloud bookkeeping structures." },
    { month: "Month 3+", title: "First Compliance Runs", desc: "Commence monthly GST filing, execute TDS deductions, process payroll, and review monthly profit/loss reports." },
    { month: "Year 1 End", title: "Annual Closures & Tax Planning", desc: "Run comprehensive tax-saving planning, file annual Income Tax Returns, complete MCA corporate returns, and schedule audits." },
  ];

  const structures = ["Private Limited Company", "Limited Liability Partnership (LLP)", "One Person Company (OPC)", "Partnership Firm", "Sole Proprietorship"];

  const whatsappUrl = "https://wa.me/919324264948?text=" + encodeURIComponent("Hi Taxzone, I'm starting a new business and need guidance.");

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
            <span className="text-gold">Startup Advisory</span>
          </nav>
          
          <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Startup Advisory
          </h1>
          <p className="text-silver/90 text-base md:text-lg leading-relaxed">
            We've seen hundreds of ideas become businesses. Let's talk about yours. Get your financial and legal foundation right from day one so scale never hits a compliance wall.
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
                Incorporate, register, and launch your business correctly.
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
                Entities We Incorporate
              </h3>
              <ul className="flex flex-col gap-3 text-xs md:text-sm text-softblack/80 font-medium">
                {structures.map((type) => (
                  <li key={type} className="flex gap-2 items-center">
                    <ChevronRight className="w-4 h-4 text-gold shrink-0" />
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-navy text-white p-6 rounded-xl flex flex-col gap-4 border border-gold/25">
              <h4 className="font-serif-brand text-lg font-bold text-gold">"Starting right costs less than fixing wrong."</h4>
              <p className="text-xs text-silver/85 leading-relaxed">
                Many businesses fail in their second year due to structural tax mistakes made in the first month. Our advisors ensure you deploy the optimal corporate vehicle immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STARTUP TIMELINE */}
      <section className="bg-navy text-white py-20 px-4 md:px-8 w-full border-t border-gold/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 self-center px-3 py-1 rounded">
              ROADMAP
            </span>
            <h2 className="font-serif-brand text-3xl font-bold">
              The Startup Journey at Taxzone
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {timeline.map((step) => (
              <div
                key={step.month}
                className="bg-slate/30 border border-gold/10 rounded-xl p-6 relative flex flex-col gap-3"
              >
                <div className="text-xs uppercase font-bold text-gold bg-gold/10 px-3 py-1 rounded-full self-start mb-2">
                  {step.month}
                </div>
                <h3 className="font-serif-brand text-base font-bold text-white">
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
            Register your business correctly.
          </h3>
          <p className="text-xs md:text-sm text-softblack/75 leading-relaxed max-w-xl">
            Meet with Satkut Shamim and team to review name availability, select structure, and kick off incorporation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer text-sm"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp (Startup Inquiry)</span>
            </a>
            <Link
              href="/contact"
              className="bg-navy hover:bg-slate text-white text-center font-bold px-6 py-3.5 rounded-lg transition-all text-sm"
            >
              Incorporate Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
