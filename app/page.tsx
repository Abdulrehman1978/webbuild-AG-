import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileSpreadsheet, Scale, BookOpen, Compass, Ship, Landmark, HelpCircle, ShieldCheck, TrendingUp, CheckCircle, Award } from "lucide-react";
import HeroGlobe from "@/components/HeroGlobe";
import CountUpStats from "@/components/CountUpStats";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import HomepageFAQ from "@/components/HomepageFAQ";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  const clientTypes = [
    {
      title: "Startups & New Businesses",
      icon: Compass,
      copy: "Building from zero? We've helped hundreds of founders navigate registration, first GST filings, and financial planning — so you start right.",
      href: "/services/startup",
      cta: "Explore Startup Advisory",
    },
    {
      title: "Growing Businesses",
      icon: TrendingUp,
      copy: "When turnover grows, complexity grows. We grow with you — handling GST, income tax, accounting, and cash-flow clarity at every stage.",
      href: "/services",
      cta: "Explore Our Services",
    },
    {
      title: "Professionals & Individuals",
      icon: Award,
      copy: "Freelancers, consultants, salaried professionals — your taxes deserve the same expert attention as any business. We deliver it.",
      href: "/services/income-tax",
      cta: "Income Tax Services",
    },
  ];

  const services = [
    {
      name: "GST Services",
      tagline: "Compliance is not a burden. In our hands, it's a strategy.",
      desc: "Comprehensive GST registration, monthly filings, and input tax credit reconciliation for Navi Mumbai vendors.",
      icon: FileSpreadsheet,
      href: "/services/gst",
    },
    {
      name: "Income Tax Services",
      tagline: "Every rupee saved is a rupee invested in your future.",
      desc: "ITR returns preparation, advance tax calculations, legal tax planning, and scrutiny responses for firms and individuals.",
      icon: Scale,
      href: "/services/income-tax",
    },
    {
      name: "Accounting & Bookkeeping",
      tagline: "Your books. Our craft. Your clarity.",
      desc: "Accurate monthly accounting ledger posting, bank reconciliation, financial reporting, and housing society account management.",
      icon: BookOpen,
      href: "/services/accounting",
    },
    {
      name: "Startup Advisory",
      tagline: "We've seen hundreds of ideas become businesses. Let's talk about yours.",
      desc: "LLP / Pvt Ltd company incorporation, regulatory registrations, PAN/TAN allocation, and first-year compliance planning.",
      icon: Compass,
      href: "/services/startup",
    },
    {
      name: "Export Consulting",
      tagline: "India to the world. We make the numbers work.",
      desc: "Import Export Code (IEC) application, GST refund facilitation (LUT / IGST), FEMA forex receipt compliance, and export documentation.",
      icon: Ship,
      href: "/services/export",
    },
    {
      name: "Finance & Loans",
      tagline: "The right capital, at the right time, for the right reason.",
      desc: "MSME working capital loan files preparation, banking project reports compilation, and retirement wealth advisory.",
      icon: Landmark,
      href: "/services/finance",
    },
  ];

  const valuePillars = [
    {
      title: "22 Years of Local Expertise",
      desc: "We've navigated every GST revision, every Finance Bill, and every local market shift alongside Navi Mumbai businesses. We don't just know tax law. We know your local market dynamics.",
    },
    {
      title: "Results You Can Measure",
      desc: "Our clients don't just stay compliant. They grow. Turnover increases. Investments multiply. Businesses transition smoothly to the next generation. These are tangible, documented outcomes.",
    },
    {
      title: "Transparent, Structured Pricing",
      desc: "No hidden fees. No unexpected invoices. Every tax planning and filing engagement is scoped, priced, and documented in detail before we begin our execution.",
    },
    {
      title: "One Call, Complete Clarity",
      desc: "GST query? TDS calculation concern? Business loan filing? One direct call to Taxzone connects you to the precise advisory you need — without standard corporate runarounds.",
    },
  ];

  return (
    <div className="w-full">
      {/* SECTION 1: HERO */}
      <section className="relative w-full min-h-[90vh] md:min-h-screen flex items-center bg-navy pt-24 md:pt-16 pb-12 overflow-hidden px-4 md:px-8 border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#1E2D45,transparent_70%)] opacity-40 -z-10" />
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8">
            <div className="inline-flex self-start px-3 py-1 rounded bg-gold/10 border border-gold/25 text-[10px] font-bold tracking-[0.2em] uppercase text-gold">
              TAXZONE · VASHI · EST. 2003
            </div>
            
            <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              Your Financial Legacy, <br className="hidden sm:inline" />
              <span className="text-gold italic font-serif-brand">Our Lifelong Commitment.</span>
            </h1>

            <p className="text-silver/90 text-base md:text-lg max-w-xl leading-relaxed font-sans-brand font-medium">
              For over 22 years, Taxzone has been the financial backbone of Navi Mumbai's businesses — guiding owners through growth, compliance, and generational prosperity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <Link
                href="/contact"
                className="bg-gold hover:bg-gold-hover text-navy text-center font-bold px-8 py-3.5 rounded-lg border border-gold shadow-[0_4px_14px_rgba(201,168,76,0.25)] transition-all duration-300"
              >
                Book a Free Consultation
              </Link>
              <Link
                href="/client-stories"
                className="border border-gold/30 hover:border-gold hover:bg-gold/5 text-gold text-center font-bold px-8 py-3.5 rounded-lg transition-all duration-300"
              >
                See Client Stories
              </Link>
            </div>
          </div>

          {/* Right 3D Scene Column */}
          <div className="lg:col-span-5 w-full flex justify-center items-center h-[350px] md:h-[450px]">
            <HeroGlobe />
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST STATISTICS */}
      <CountUpStats />

      {/* SECTION 3: WHO WE SERVE */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/20 self-center px-3 py-1 rounded">
              WHO WE SERVE
            </span>
            <h2 className="font-serif-brand text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight">
              Every business has a financial story. We help write the best chapters.
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clientTypes.map((type) => {
              const Icon = type.icon;
              return (
                <div
                  key={type.title}
                  className="bg-white border border-slate/15 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center border border-gold/20 mb-6">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <h3 className="font-serif-brand text-xl font-bold text-navy mb-3">
                      {type.title}
                    </h3>
                    <p className="text-sm text-softblack/70 leading-relaxed mb-6">
                      {type.copy}
                    </p>
                  </div>
                  <Link
                    href={type.href}
                    className="flex items-center gap-1.5 text-xs font-bold text-gold hover:text-gold-hover transition-colors mt-auto tracking-wider uppercase"
                  >
                    <span>{type.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICES */}
      <section className="bg-navy py-20 px-4 md:px-8 w-full border-t border-gold/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 self-center px-3 py-1 rounded">
              EXPERT SERVICES
            </span>
            <h2 className="font-serif-brand text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Complete financial expertise, <br />
              <span className="text-gold font-serif-brand italic font-bold">under one trusted roof.</span>
            </h2>
            <p className="text-sm text-silver/80">
              From day-one startup compliance to generational wealth planning — we do it all.
            </p>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.name}
                  className="bg-slate/30 border border-gold/15 hover:border-gold rounded-2xl p-6 hover:shadow-[0_10px_25px_rgba(201,168,76,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center border border-gold/25 mb-5 group-hover:bg-gold group-hover:text-navy transition-colors duration-300 text-gold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif-brand text-lg font-bold text-white mb-2">
                      {svc.name}
                    </h3>
                    <p className="text-xs text-gold/80 italic mb-3">
                      "{svc.tagline}"
                    </p>
                    <p className="text-xs md:text-sm text-silver/75 leading-relaxed mb-6">
                      {svc.desc}
                    </p>
                  </div>
                  <Link
                    href={svc.href}
                    className="flex items-center gap-1 text-xs font-bold text-white group-hover:text-gold transition-colors tracking-wider uppercase mt-auto"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: FOUNDER STORY */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Photo container */}
          <div className="relative aspect-[4/5] max-w-md mx-auto w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
            <Image
              src="/founder.png"
              alt="Satkut Shamim, Founder & CEO of Taxzone"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 500px"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent p-6 text-white">
              <div className="font-bold text-lg">Satkut Shamim</div>
              <div className="text-gold text-xs uppercase tracking-wider font-semibold">Founder & CEO, Taxzone</div>
            </div>
          </div>

          {/* Text details */}
          <div className="flex flex-col gap-6">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/15 border border-gold/25 self-start px-3 py-1 rounded">
              THE TAXZONE STORY
            </span>
            
            <h2 className="font-serif-brand text-3xl md:text-4xl font-bold text-navy leading-tight">
              Trusted since 2003. <br />
              Relevant today. Essential for tomorrow.
            </h2>

            <p className="text-sm md:text-base text-softblack/80 leading-relaxed">
              Satkut Shamim founded Taxzone in Vashi with a core belief: small and mid-size businesses deserve the same depth of financial guidance and compliance accuracy as large corporations — without the corporate distance or high retainer costs.
            </p>
            <p className="text-sm md:text-base text-softblack/80 leading-relaxed">
              Twenty-two years later, his first client is still a client. Now, their children consult him. That isn't just client retention. That is relationship. That is family.
            </p>

            <div className="bg-navy text-white border-l-4 border-gold p-6 rounded-r-xl shadow-lg mt-2">
              <blockquote className="font-serif-brand text-base md:text-lg italic text-white/90 leading-relaxed mb-3">
                "Our job is not to file your taxes. Our job is to make sure those taxes are the last thing you worry about."
              </blockquote>
              <cite className="text-xs text-gold font-bold uppercase tracking-wider not-italic">
                — Satkut Shamim, Founder & CEO, Taxzone
              </cite>
            </div>

            <Link
              href="/about"
              className="inline-flex self-start items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold hover:text-gold-hover transition-colors mt-2"
            >
              <span>Meet Satkut Shamim & Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: CLIENT TESTIMONIALS */}
      <section className="bg-navy py-20 px-4 md:px-8 w-full border-t border-gold/15 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1E2D45,transparent_65%)] opacity-35 -z-10" />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 self-center px-3 py-1 rounded">
              CLIENT STORIES
            </span>
            <h2 className="font-serif-brand text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Twenty-two years of trust, <br />
              <span className="text-gold font-serif-brand italic font-bold">told in their own words.</span>
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-2" />
          </div>

          <TestimonialCarousel />
          
          <div className="text-center mt-12">
            <Link
              href="/client-stories"
              className="inline-flex items-center gap-2 text-xs font-bold text-gold hover:text-gold-hover hover:underline uppercase tracking-wider transition-all"
            >
              <span>Read All Client Stories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY TAXZONE */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/15 border border-gold/25 self-center px-3 py-1 rounded">
              WHY TAXZONE
            </span>
            <h2 className="font-serif-brand text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight">
              Four things that make Taxzone different.
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {valuePillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="bg-white border-l-4 border-gold border-y border-r border-slate/15 rounded-r-xl p-6 md:p-8 hover:shadow-lg transition-shadow duration-300 flex flex-col gap-3"
              >
                <div className="flex gap-3 items-center">
                  <span className="text-xs font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-full">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif-brand text-lg md:text-xl font-bold text-navy">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs md:text-sm text-softblack/75 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section className="bg-slate/15 text-white py-20 px-4 md:px-8 w-full border-t border-gold/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 self-center px-3 py-1 rounded">
              COMMON QUESTIONS
            </span>
            <h2 className="font-serif-brand text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              If you're thinking it, someone already asked us.
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-2" />
          </div>

          <HomepageFAQ />
        </div>
      </section>

      {/* SECTION 9: FINAL CTA & CONTACT FORM */}
      <section className="bg-navy py-20 px-4 md:px-8 w-full border-t border-gold/15 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#1E2D45,transparent_75%)] opacity-35 -z-10" />
        
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* CTA Copy Column */}
            <div className="lg:col-span-5 flex flex-col gap-6 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 self-start px-3 py-1 rounded">
                GET STARTED
              </span>
              
              <h2 className="font-serif-brand text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.15] tracking-tight">
                Your next financial chapter starts here.
              </h2>
              
              <p className="text-xs md:text-sm text-silver/80 leading-relaxed max-w-md">
                Join 350+ local businesses, partnerships, housing societies, and families who rely on Taxzone to manage filings, handle books, and secure wealth growth.
              </p>

              <div className="flex flex-col gap-4 border-t border-slate/40 pt-6 mt-2">
                <div>
                  <div className="text-xs uppercase text-gold font-bold tracking-wider mb-1">
                    Call Directly
                  </div>
                  <a
                    href="tel:+919324264948"
                    className="text-lg md:text-xl font-bold text-white hover:text-gold transition-colors inline-block"
                  >
                    +91 9324264948
                  </a>
                </div>

                <div>
                  <div className="text-xs uppercase text-gold font-bold tracking-wider mb-1">
                    Email Inquiries
                  </div>
                  <a
                    href="mailto:taxzonenavimumbai@gmail.com"
                    className="text-sm md:text-base text-silver hover:text-gold transition-colors break-all inline-block"
                  >
                    taxzonenavimumbai@gmail.com
                  </a>
                </div>

                <div>
                  <div className="text-xs uppercase text-gold font-bold tracking-wider mb-1">
                    APMC Office Address
                  </div>
                  <p className="text-xs md:text-sm text-silver/95 leading-relaxed">
                    Office No. 908, Grohitam Premises, APMC Sector-19, Vashi, Navi Mumbai, MH - 400705
                  </p>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7 w-full">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
