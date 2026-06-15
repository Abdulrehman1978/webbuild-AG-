import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import InteractiveChecklist from "@/components/InteractiveChecklist";
import { Calendar, FileText, Download, AlertTriangle } from "lucide-react";

export const metadata = generateMetadata({
  title: "Tax Calendars & GST Filing Resources",
  description: "Access our interactive GST registration document checklist and review the critical tax calendar dates for GST, Income Tax, and TDS filings at Taxzone.",
  path: "/resources",
});

export default function ResourcesPage() {
  const calendarDates = [
    { date: "11th of Every Month", category: "GST", event: "Monthly GSTR-1 Filing", desc: "Statement of outward supplies details must be uploaded on the GST portal." },
    { date: "20th of Every Month", category: "GST", event: "Monthly GSTR-3B Filing", desc: "Summarized return of inward/outward supplies and payment of due taxes." },
    { date: "7th of Every Month", category: "TDS", event: "Challan Deposit for TDS", desc: "Payment of tax deducted at source for the previous month (excluding March)." },
    { date: "31st July 2025", category: "Income Tax", event: "ITR Filing for Individuals", desc: "Deadline to file Income Tax Returns for non-audit cases (salaried, professionals)." },
    { date: "31st October 2025", category: "Income Tax", event: "ITR Filing for Audit Cases", desc: "Deadline to file corporate returns and tax audit reports under Section 44AB." },
    { date: "31st December 2025", category: "GST", event: "Annual GSTR-9 Returns Filing", desc: "Deadline to file GST Annual Return for the financial year 2024-25." },
  ];

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="bg-navy pt-32 pb-16 px-4 md:px-8 w-full relative overflow-hidden border-b border-gold/15 no-print">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,#1E2D45,transparent_60%)] opacity-30 -z-10" />
        
        <div className="max-w-7xl mx-auto flex flex-col gap-5 text-left max-w-3xl">
          <nav className="text-xs text-silver/60 flex items-center gap-1.5 font-semibold">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gold">Resources</span>
          </nav>
          
          <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Resources & Checklists
          </h1>
          <p className="text-silver/90 text-base md:text-lg leading-relaxed">
            Organized information is the starting point of tax savings. Access our active tax calendar schedules and interactive document checklists to prepare files.
          </p>
        </div>
      </section>

      {/* CORE RESOURCES CONTENET */}
      <section className="bg-parchment text-softblack py-16 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Tax Calendar */}
          <div className="lg:col-span-5 flex flex-col gap-8 no-print">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold flex gap-1.5 items-center">
                <Calendar className="w-4 h-4" />
                <span>TAX CALENDAR 2025–26</span>
              </span>
              <h2 className="font-serif-brand text-2xl md:text-3xl font-bold text-navy">
                Critical Compliance Deadlines
              </h2>
              <div className="w-12 h-0.5 bg-gold rounded-full" />
            </div>

            <div className="flex flex-col gap-4">
              {calendarDates.map((item) => (
                <div
                  key={item.event}
                  className="bg-white border border-slate/15 p-5 rounded-xl shadow-sm flex flex-col gap-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-navy font-serif-brand">{item.date}</span>
                    <span className="text-[9px] uppercase font-bold tracking-wider text-gold bg-gold/10 px-2.5 py-0.5 rounded-full border border-gold/15">
                      {item.category}
                    </span>
                  </div>
                  <h4 className="font-sans-brand font-bold text-xs uppercase tracking-wide text-softblack/80">
                    {item.event}
                  </h4>
                  <p className="text-xs text-softblack/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Coming Soon PDF download banner */}
            <div className="bg-navy text-white p-6 rounded-xl border border-gold/25 flex flex-col gap-3">
              <div className="flex gap-2 items-center text-gold">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <h4 className="font-serif-brand text-base font-bold">Tax Guide PDF (Coming Soon)</h4>
              </div>
              <p className="text-xs text-silver/85 leading-relaxed">
                We are currently compiling a comprehensive tax savings guide for SMEs and startup founders. Register your email via our Contact page to receive it first!
              </p>
              <button
                disabled
                className="bg-slate/50 text-silver/50 border border-slate/20 font-bold py-2 rounded text-xs cursor-not-allowed flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Coming Soon</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Document Checklist */}
          <div className="lg:col-span-7 w-full">
            <InteractiveChecklist />
          </div>
        </div>
      </section>
    </div>
  );
}
