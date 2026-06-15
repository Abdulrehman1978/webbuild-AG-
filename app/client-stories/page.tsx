import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { Quote, Calendar, MapPin, Briefcase, Award } from "lucide-react";
import NetworkWeb from "@/components/NetworkWeb";

export const metadata = generateMetadata({
  title: "Client Stories - 22 Years of Trust & Testimonials",
  description: "Read real stories and testimonials from our clients in Navi Mumbai. Discover how Taxzone has guided business growth, housing society accounts, and retirement planning since 2003.",
  path: "/client-stories",
});

interface CaseStudy {
  quote: string;
  author: string;
  role: string;
  location: string;
  since: string;
  industry: string;
  featured?: boolean;
  situation: string;
  approach: string;
  outcome: string;
}

export default function ClientStoriesPage() {
  const stories: CaseStudy[] = [
    {
      author: "Shri Kasturilal Lamba",
      role: "Retired Retail Merchant",
      location: "Vashi, Navi Mumbai",
      since: "2005",
      industry: "Retail Trade (Retired)",
      featured: true,
      quote: "At 76, I earn a 7-digit income every year without working — because of Shamim Sir. I closed my shop in 2005 and invested wisely with Taxzone's guidance. I am not dependent on my son. That is the greatest gift.",
      situation: "Shri Kasturilal Lamba closed his retail operations in Vashi in 2005, seeking a secure path to generate a stable, independent passive income for retirement without relying on his children.",
      approach: "Taxzone structured a conservative long-term capital deployment model across debt funds, real estate assets, and fixed-yield instruments, reviewing allocations semi-annually.",
      outcome: "A debt-free, high-yield passive income portfolio yielding an independent seven-digit annual return for the last 15 years, ensuring complete financial security.",
    },
    {
      author: "Rajesh Bhardwaj",
      role: "Founder, R.B. Roadways",
      location: "Turbhe, Navi Mumbai",
      since: "2016",
      industry: "Logistics & Transport",
      quote: "Since partnering with Taxzone in 2016, our logistics operation has expanded dramatically. Our turnover has grown four times. Their compliance advisory is proactive, legal, and absolute.",
      situation: "Facing rapid scaling challenges and increasing GST/regulatory filing complexities across multiple states for a expanding logistics transport fleet.",
      approach: "Designed a centralized GST billing framework, streamlined input tax credit (ITC) reconciliation procedures, and automated bookkeeping matching ledgers.",
      outcome: "Four-fold turnover expansion in 8 years with zero tax compliance penalties, late-filing notices, or credit losses.",
    },
    {
      author: "Dharmendra Kohli",
      role: "Founder, Sanjay Motors",
      location: "Vashi, Navi Mumbai",
      since: "2003",
      industry: "Automobile Service & Repair",
      quote: "Taxzone has been managing Sanjay Motors since they founded the firm in 2003. I was their first client. Now, my son has taken over the business, and he trusts Shamim Sir just as much. That is generational trust.",
      situation: "Needed reliable financial and income tax filing advisory starting in 2003 as a new service station. Later, required structural transition assistance to pass the business to the next generation.",
      approach: "Managed baseline tax returns and, in 2018, guided the tax-efficient capital transfer and partnership restructuring to hand operations to Kohli's son.",
      outcome: "An unbroken 22-year relationship extending into the second generation of business ownership, maintaining perfect compliance.",
    },
    {
      author: "Danish Patanwala",
      role: "Partner, Patanwala Timber",
      location: "APMC Vashi, Navi Mumbai",
      since: "2008",
      industry: "Timber Trading",
      quote: "We have worked with Shamim Sir for our timber trading business since 2008. The peace of mind of having your bookkeeping, GST audits, and filings executed correctly is worth everything.",
      situation: "Timber trading requires handling large invoice books, vendor transactions, and input tax credit matching on raw logs imports.",
      approach: "Established regular monthly bookkeeping checks and structured purchase reconciliation algorithms to match vendor GSTR-1 entries.",
      outcome: "16 years of error-free audits, with optimized tax returns and streamlined cash flow forecasting.",
    },
    {
      author: "Faroque Hussain",
      role: "Managing Director, Hussain Pharma",
      location: "Turbhe, Navi Mumbai",
      since: "2003",
      industry: "Pharmaceutical Distribution",
      quote: "Shamim Sir was my close friend and advisor even before Taxzone was formed. His expertise in pharmaceutical business tax regulations helped us set up our operations smoothly.",
      situation: "Starting pharmaceutical distribution in Navi Mumbai with strict regulatory norms, drug license taxation structures, and credit schedules.",
      approach: "Coordinated structural advice on corporate tax returns and registered tax licenses under Maharashtra government requirements.",
      outcome: "Smooth, compliant startup launch and uninterrupted expansion into a prominent local distributor.",
    },
    {
      author: "Managing Committee",
      role: "Akashleela CHS Ltd.",
      location: "Nerul, Navi Mumbai",
      since: "2007",
      industry: "Housing Society Management",
      quote: "Managing a housing society's accounts and audits requires meticulous attention to detail. Akashleela CHS has trusted Taxzone since 2007-08. In 17 years, we have had zero compliance issues.",
      situation: "Cooperative Housing Societies require special ledger audits, maintenance collection logs, and regulatory filing audits.",
      approach: "Deployed specialized society bookkeeping ledger tracking, preparing detailed annual financial audit files for registrar inspections.",
      outcome: "17 consecutive years of clean, error-free society accounts and audit checks with zero compliance issues.",
    },
    {
      author: "Tanveer Khan",
      role: "Proprietor, Khan Enterprises",
      location: "Vashi, Navi Mumbai",
      since: "2013",
      industry: "General Engineering Trading",
      quote: "Thirteen years of relationship is not just business; it is family. Shamim Sir knows our books and our business requirements perfectly. Now my second generation also consults him for startup ideas.",
      situation: "Small industrial engineering trading shop requiring income tax return filings and GST consulting, later needing advisory for new startup ideas launched by the children.",
      approach: "Handled tax filing workflows, and acted as an accessible consultant to evaluate first-year compliance requirements for the children's new startups.",
      outcome: "Stable business compliance and smooth startup mentoring for the second generation.",
    },
  ];

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="bg-navy pt-32 pb-16 px-4 md:px-8 w-full relative overflow-hidden border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,#1E2D45,transparent_60%)] opacity-30 -z-10" />
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="flex flex-col gap-5 text-left max-w-2xl">
            <nav className="text-xs text-silver/60 flex items-center gap-1.5 font-semibold">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span>/</span>
              <span className="text-gold">Client Stories</span>
            </nav>
            
            <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
              Client Stories
            </h1>
            <p className="text-silver/90 text-base md:text-lg leading-relaxed">
              Decades of trust, built one client at a time. Read about the financial milestones and long-term legacies we've helped shape in Navi Mumbai since 2003.
            </p>
          </div>

          <div className="w-full lg:w-96 shrink-0">
            <NetworkWeb />
          </div>
        </div>
      </section>

      {/* DETAILED STORIES */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-5xl mx-auto flex flex-col gap-16">
          {stories.map((story, idx) => (
            <div
              key={story.author}
              className={`bg-white border ${
                story.featured ? "border-gold border-2 shadow-gold/10" : "border-slate/15 shadow-sm"
              } rounded-2xl p-6 md:p-10 hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
            >
              {story.featured && (
                <div className="absolute top-0 right-0 bg-gold text-navy text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-bl-xl">
                  Featured Case Study
                </div>
              )}

              <div className="flex flex-col gap-6">
                {/* Meta details */}
                <div className="flex flex-wrap gap-4 items-center text-xs text-softblack/55 font-bold uppercase tracking-wider">
                  <div className="flex gap-1.5 items-center">
                    <Calendar className="w-4 h-4 text-gold" />
                    <span>Client since {story.since}</span>
                  </div>
                  <div className="flex gap-1.5 items-center">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>{story.location}</span>
                  </div>
                  <div className="flex gap-1.5 items-center">
                    <Briefcase className="w-4 h-4 text-gold" />
                    <span>{story.industry}</span>
                  </div>
                </div>

                {/* Big Quote */}
                <blockquote className="font-serif-brand text-xl md:text-2xl text-navy italic leading-relaxed pl-4 border-l-4 border-gold">
                  "{story.quote}"
                </blockquote>

                {/* Case Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-slate/10 pt-6 mt-2 text-xs md:text-sm">
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-navy uppercase tracking-wider">The Situation</h4>
                    <p className="text-softblack/75 leading-relaxed">{story.situation}</p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-navy uppercase tracking-wider">The Taxzone Approach</h4>
                    <p className="text-softblack/75 leading-relaxed">{story.approach}</p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-navy uppercase tracking-wider">The Outcome</h4>
                    <p className="text-softblack/75 leading-relaxed">{story.outcome}</p>
                  </div>
                </div>

                {/* Author sign off */}
                <div className="flex justify-between items-center border-t border-slate/10 pt-5 mt-2">
                  <div>
                    <span className="font-bold text-navy text-base md:text-lg block">
                      {story.author}
                    </span>
                    <span className="text-xs text-softblack/60 font-semibold">
                      {story.role}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold text-sm">
                    {idx + 1}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL INVITATION SECTION */}
      <section className="bg-navy text-white py-16 px-4 md:px-8 w-full border-t border-gold/15">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6 items-center">
          <h3 className="font-serif-brand text-2xl md:text-3xl font-bold">
            Write your business's financial success story next.
          </h3>
          <p className="text-sm md:text-base text-silver/85 leading-relaxed max-w-xl">
            Join 350+ corporate firms, housing societies, and families who rely on Taxzone to manage filings, handle books, and secure wealth growth.
          </p>
          <Link
            href="/contact"
            className="bg-gold hover:bg-gold-hover text-navy font-bold px-8 py-3.5 rounded-lg border border-gold shadow-[0_4px_14px_rgba(201,168,76,0.25)] transition-all inline-flex items-center gap-2 mt-2"
          >
            <span>Book a Consultation</span>
            <span className="font-sans-brand font-normal">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
