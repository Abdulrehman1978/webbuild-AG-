import Image from "next/image";
import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { Award, Compass, Shield, Users, ArrowRight, BookOpen, Star } from "lucide-react";

export const metadata = generateMetadata({
  title: "About Us - Our Story & Founder Satkut Shamim",
  description: "Learn about Taxzone's 22-year history serving Vashi, Navi Mumbai. Read the story of our founder Satkut Shamim, our values, and credentials.",
  path: "/about",
});

export default function AboutPage() {
  const values = [
    {
      title: "INTEGRITY",
      desc: "Every tax recommendation, filing adjustment, and investment advisory is made solely in your long-term interest. We prioritize absolute transparency.",
      icon: Shield,
    },
    {
      title: "CONTINUITY",
      desc: "We commit to multi-decade client relationships. We are here to guide you, your business, and your children through every financial milestone.",
      icon: Users,
    },
    {
      title: "PRECISION",
      desc: "Tax calculations require complete accuracy. Every bookkeeping entry, GST credit claim, and ITR filing is executed with meticulous care.",
      icon: Award,
    },
    {
      title: "ACCESSIBILITY",
      desc: "Complex financial tax regulations should never feel out of reach. We translate legal taxation jargon into actionable clarity you can understand.",
      icon: Compass,
    },
    {
      title: "GROWTH",
      desc: "Your compliance is a legal necessity; your prosperity is our true target. We measure our success by your growth and financial security.",
      icon: Star,
    },
  ];

  const credentials = [
    { title: "Licensed GST Practitioner", issuer: "GST Council, Government of India" },
    { title: "Registered Tax Practitioner (TRP)", issuer: "Income Tax Department, India" },
    { title: "22+ Years of Financial Practice", issuer: "Established in Vashi, Navi Mumbai (2003)" },
    { title: "Advisory to 350+ Active SMEs", issuer: "Across Pharma, Logistics, Timber, CHS, & Construction" },
  ];

  return (
    <div className="w-full">
      {/* SECTION 1: HERO */}
      <section className="bg-navy pt-32 pb-20 px-4 md:px-8 w-full relative overflow-hidden border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,#1E2D45,transparent_60%)] opacity-30 -z-10" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            <nav className="text-xs text-silver/60 flex items-center gap-1.5 font-semibold">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span>/</span>
              <span className="text-gold">About</span>
            </nav>
            
            <h1 className="font-serif-brand text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
              About Taxzone
            </h1>
            <p className="text-silver/90 text-base md:text-lg max-w-xl leading-relaxed">
              The story of a financial consulting firm built in Vashi on personal trust, not transactional filings.
            </p>
          </div>

          <div className="lg:col-span-5 relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-2xl border border-gold/20">
            <Image
              src="/founder.png"
              alt="Taxzone office background"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 400px"
              priority
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: THE ORIGIN STORY */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col gap-6">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 self-start px-3 py-1 rounded">
              OUR HERITAGE
            </span>
            <h2 className="font-serif-brand text-3xl md:text-4xl font-bold text-navy leading-tight">
              It started in 2003, with one client, in Vashi.
            </h2>
            <div className="w-16 h-1 bg-gold rounded-full my-1" />

            <div className="flex flex-col gap-6 text-sm md:text-base text-softblack/80 leading-relaxed font-sans-brand">
              <p>
                In 2003, amidst the rapid commercial expansion of Vashi, Navi Mumbai, a young consultant named Satkut Shamim recognized a gap. Local small-and-medium businesses (SMEs) were caught between high-priced corporate accounting advisory services and low-trust, transactional tax-filing brokers.
              </p>
              <p>
                He established Taxzone with a promise: to become a trusted, accessible financial co-founder for these business owners. His first client, Dharmendra Kohli of Sanjay Motors, remains a client today, 22 years later. So does his son.
              </p>
              <p>
                Over the next two decades, Taxzone expanded entirely through client referrals. We did not run billboard advertisements or print newspaper columns; instead, we delivered consistent tax savings and reliable audit handling for Turbhe warehouses, APMC timber yards, pharmaceutical distributors, and housing societies.
              </p>
              <p>
                Today, Taxzone manages over 350 active clients in the Navi Mumbai and Raigad districts, proving that accessibility and expert consultancy can coexist beautifully.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: MISSION & VISION */}
      <section className="bg-navy text-white py-20 px-4 md:px-8 w-full border-t border-gold/15 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="bg-slate/40 border border-gold/15 rounded-2xl p-8 flex flex-col gap-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/25 text-gold">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-serif-brand text-2xl font-bold text-white">Our Mission</h3>
            <p className="text-sm md:text-base text-silver/80 leading-relaxed">
              To provide Navi Mumbai's businesses with the financial clarity, compliance precision, and strategic tax planning that empowers them to grow sustainably — for decades, not just quarters.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-slate/40 border border-silver/15 rounded-2xl p-8 flex flex-col gap-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-silver/10 flex items-center justify-center border border-silver/25 text-silver">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-serif-brand text-2xl font-bold text-white">Our Vision</h3>
            <p className="text-sm md:text-base text-silver/80 leading-relaxed">
              To be the financial advisory institution that local families pass down — where the next generation of business founders trusts Taxzone as naturally as their parents did.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: FOUNDER PROFILE */}
      <section id="founder" className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait Column */}
          <div className="lg:col-span-5 relative aspect-[4/5] w-full max-w-sm mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
            <Image
              src="/founder.png"
              alt="Satkut Shamim, Founder & CEO"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 450px"
            />
          </div>

          {/* Bio Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/15 border border-gold/25 self-start px-3 py-1 rounded">
              FOUNDER PROFILE
            </span>
            <h2 className="font-serif-brand text-3xl md:text-4xl font-bold text-navy">
              Meet Satkut Shamim
            </h2>
            <div className="text-sm text-gold font-bold uppercase tracking-wider -mt-3">
              Founder & CEO, Taxzone
            </div>
            <div className="w-16 h-0.5 bg-gold rounded-full" />

            <div className="flex flex-col gap-5 text-sm md:text-base text-softblack/85 leading-relaxed font-sans-brand">
              <p>
                <strong>The Background:</strong> Satkut Shamim is a veteran tax consultant and financial architect. He established Taxzone in 2003 with the philosophy of providing personalized, accessible, and high-fidelity taxation services. Over his 22+ years of practice, he has supervised complex GST migrations, corporate conversions, and tax audits.
              </p>
              <p>
                <strong>The Approach:</strong> Shamim Sir believes in understanding a client's business from the ground up — their cash flow constraints, supply chains, and family plans. His relationship-driven methodology makes him a long-term partner, rather than a monthly vendor.
              </p>
              <p>
                <strong>The Lamba Legend:</strong> "Shri Kasturilal Lamba's story represents why we do this. When he closed his retail shop in 2005, we structured a conservative investment growth plan. Today, at 76, he earns an independent 7-digit passive income. That is true wealth management."
              </p>
            </div>

            <div className="border-t border-slate/20 pt-6 mt-2 italic font-serif-brand text-navy text-lg text-left pl-4 border-l-2 border-gold/60">
              "I don't think of clients as accounts. I think of them as families and business legacies we are responsible for preserving. That is the core of Taxzone."
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: VALUES */}
      <section className="bg-navy text-white py-20 px-4 md:px-8 w-full border-t border-gold/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 self-center px-3 py-1 rounded">
              OUR VALUES
            </span>
            <h2 className="font-serif-brand text-3xl md:text-4xl font-bold text-white">
              What We Stand For
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-slate/30 border border-gold/10 rounded-2xl p-6 hover:border-gold hover:shadow-lg transition-all duration-300 flex flex-col gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-brand text-sm font-bold tracking-wider text-white">
                    {val.title}
                  </h3>
                  <p className="text-xs text-silver/85 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: CREDENTIALS */}
      <section className="bg-parchment text-softblack py-20 px-4 md:px-8 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/20 self-center px-3 py-1 rounded">
              VALIDATED PRACTICE
            </span>
            <h2 className="font-serif-brand text-3xl md:text-4xl font-bold text-navy">
              Our Credentials
            </h2>
            <p className="text-sm text-softblack/70">
              Trusted because we are qualified. Chosen because we deliver.
            </p>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-2" />
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {credentials.map((cred) => (
              <div
                key={cred.title}
                className="bg-white border border-slate/15 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
              >
                <div className="w-6 h-6 rounded-full bg-gold/15 flex items-center justify-center text-gold text-xs font-bold shrink-0 mt-0.5">
                  ✓
                </div>
                <div>
                  <h4 className="font-serif-brand font-bold text-navy text-lg leading-tight mb-1">
                    {cred.title}
                  </h4>
                  <p className="text-xs text-softblack/60 font-semibold tracking-wide">
                    {cred.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact"
              className="bg-gold hover:bg-gold-hover text-navy font-bold px-8 py-3.5 rounded-lg border border-gold shadow-[0_4px_14px_rgba(201,168,76,0.25)] transition-all inline-flex items-center gap-2"
            >
              <span>Consult with Satkut Shamim</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
