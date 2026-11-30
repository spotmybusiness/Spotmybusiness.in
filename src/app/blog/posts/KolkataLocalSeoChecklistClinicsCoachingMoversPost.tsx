import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Clock,
  Calendar,
  MapPin,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Stethoscope,
  GraduationCap,
  Truck,
  Compass,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog";

interface PostProps {
  post: BlogPost;
}

const verticalComparisonMatrix = [
  {
    dimension: "GBP Operational Model",
    clinics: "Physical Storefront (Public Address + Exact Rooftop Pin + Optional Individual Doctor Profiles).",
    coaching: "Physical Storefront (Public Classroom Address + Exact Gate/Lane Pin for Parents & Students).",
    movers: "Service-Area Business (Hide Residential Address) or Hybrid (Staffed Commercial Booking Office Only).",
  },
  {
    dimension: "Primary & Secondary GBP Categories",
    clinics: "Specific specialty primary (e.g., Dental Clinic, Dermatologist, Diagnostic Center) + treatment secondary categories.",
    coaching: "Coaching Center / Tutoring Service / Educational Institution + board/exam secondary categories.",
    movers: "Moving Company / Moving and Storage Service + Vehicle Shipping / Packaging Supply secondary categories.",
  },
  {
    dimension: "High-Intent Kolkata Search Patterns",
    clinics: '"dentist near Santoshpur", "skin clinic in Salt Lake", "blood test home collection Behala".',
    coaching: '"science coaching in Dankuni", "ICSE physics tutor Jadavpur", "JEE coaching near South Kolkata".',
    movers: '"packers and movers Haltu", "Kolkata to Pune car transport", "house shifting Behala to New Town".',
  },
  {
    dimension: "Mandatory On-Page Conversion Path",
    clinics: "Doctor qualifications (MBBS/MDS/MD), OPD consultation slots, clinic photos & tap-to-call appointment bar.",
    coaching: "Board & class matrix (Class 7–12 / JEE / NEET), batch timings, faculty credentials & direct admission WhatsApp.",
    movers: "Route-specific pages, packing process checklist, shipment tracking / instant quote form & direct phone bar.",
  },
  {
    dimension: "Key Indian Citation & Trust Surfaces",
    clinics: "Google Maps, Practo, Lybrate, Justdial & clinic website with 1:1 OPD timing and phone alignment.",
    coaching: "Google Maps, Sulekha, Justdial, UrbanPro & institute website synchronized with real batch schedules.",
    movers: "Google Maps, Sulekha, IndiaMART, Justdial & website showing genuine GST/fleet credibility.",
  },
  {
    dimension: "Biggest Suspension / Ranking Risk",
    clinics: "Keyword-stuffed doctor/clinic names or unverified 'Open 24 Hours' claims for standard OPD clinics.",
    coaching: "Outdated batch timings, vague single-page websites, or poor map pin placement inside narrow lanes.",
    movers: "High-scrutiny suspension category: displaying a home flat address publicly or creating 50 thin doorway city pages.",
  },
];

const kolkataCorridorBlueprint = [
  {
    corridor: "South Kolkata (Santoshpur, Jadavpur, Gariahat, Ballygunge)",
    pinCodes: "700075, 700032, 700019",
    searchBehavior:
      "Dense residential neighborhoods where patients and parents rarely travel past 2–3 km for routine clinics or evening tuition batches.",
    landingPageStrategy:
      "Highlight exact nearby landmarks (e.g., Santoshpur Avenue, 8B Bus Stand, Gariahat Crossing), parking/metro access, and clear OPD or batch hours.",
  },
  {
    corridor: "Behala & Taratala Belt",
    pinCodes: "700034, 700060, 700088",
    searchBehavior:
      'Strong hyperlocal "in Behala" query modifiers driven by Diamond Harbour Road traffic—residents actively prefer neighborhood-verified providers.',
    landingPageStrategy:
      "Build dedicated neighborhood context pages (similar to how Nayak Decorators structured Behala coverage) instead of generic city-wide copy.",
  },
  {
    corridor: "Haltu, Kasba & EM Bypass Corridor",
    pinCodes: "700078, 700042, 700107",
    searchBehavior:
      "High apartment-shifting volume and easy highway/bypass access make this a prime corridor for relocation companies and diagnostic labs.",
    landingPageStrategy:
      "Pair clear service-area boundary disclosures with transparent shifting workflows, society lift/loading checklists, and WhatsApp quote triggers.",
  },
  {
    corridor: "Salt Lake (Bidhannagar) & New Town Rajarhat",
    pinCodes: "700064, 700091, 700156",
    searchBehavior:
      "Mobile-first IT professionals comparing clinic ratings, doctor reviews, and weekend house-shifting quotes directly from smartphones.",
    landingPageStrategy:
      "Prioritize fast mobile loading (LCP ≤ 2.5s), click-to-call sticky actions, and review velocity maintaining ≥4.5★ social proof.",
  },
  {
    corridor: "Howrah & Dankuni Suburban Corridor",
    pinCodes: "711101, 711224, 712311",
    searchBehavior:
      "High student enrollment intent for CBSE/ICSE/WBCHSE science coaching alongside inter-state NH-19 freight and vehicle transport queries.",
    landingPageStrategy:
      "Connect exact storefront pins (as seen with Science Squad in Dankuni) to dedicated course/route pages backed by LocalBusiness JSON-LD.",
  },
];

export default function KolkataLocalSeoChecklistClinicsCoachingMoversPost({
  post,
}: PostProps) {
  const ctaHref = `/contact?source=blog&article=${post.slug}`;

  return (
    <article className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="text-sm text-gray-text pt-20 pb-6">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-light-bronze transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">→</li>
          <li>
            <Link href="/blog" className="hover:text-light-bronze transition-colors">
              Blog
            </Link>
          </li>
          <li aria-hidden="true">→</li>
          <li aria-current="page" className="text-heading font-medium line-clamp-1">
            Kolkata Local SEO Checklist: Clinics, Coaching &amp; Movers
          </li>
        </ol>
      </nav>

      {/* Article Header */}
      <header className="max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-light-bronze">
          <span>{post.category}</span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {post.readTime}
          </span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            Last Updated: <time dateTime={post.modifiedDate}>November 30, 2026</time>
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-heading font-bold leading-tight text-heading sm:text-4xl md:text-5xl">
          Google Maps &amp; Local SEO Checklist for Clinics, Coaching Centers &amp; Movers in Kolkata
        </h1>

        <p className="mt-5 text-base md:text-lg leading-relaxed text-gray-text">
          In a city as densely layered as Kolkata, generic advice like &ldquo;add Kolkata keywords to your homepage&rdquo; fails almost immediately. A patient searching for a dental clinic in Santoshpur, a parent comparing Class 11–12 science coaching in Dankuni, and a family booking packers and movers from Haltu to Bengaluru behave completely differently on Google Maps. Here is our complete, field-tested Kolkata Local SEO checklist—tailored specifically to clinics, coaching institutes, and relocation businesses.
        </p>

        {/* Credibility Byline & Revision Log */}
        <div className="mt-6 flex flex-col gap-4 border-y border-border-color py-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-text">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary-bg border border-border-color font-heading font-bold text-light-bronze">
                SN
              </div>
              <div>
                <p className="font-semibold text-heading">
                  Authored by: {post.author.name}
                </p>
                <p className="text-[11px] text-gray-text">
                  {post.author.role} • {post.author.qualification} • Santoshpur, Kolkata 700075
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-gray-text">
              <MapPin className="w-3.5 h-3.5 text-light-bronze" aria-hidden="true" />
              <span>Kolkata Metropolitan Micro-Market Field Guide</span>
            </div>
          </div>

          <details className="group rounded-xl border border-border-color bg-secondary-bg/60 px-4 py-2.5 text-xs text-gray-text">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-heading">
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-light-bronze" aria-hidden="true" />
                Methodology &amp; Kolkata Portfolio Proof Log (November 2026)
              </span>
              <span
                aria-hidden="true"
                className="text-light-bronze transition-transform duration-200 group-open:rotate-180"
              >
                ▼
              </span>
            </summary>
            <ol className="mt-3 space-y-1.5 border-t border-border-color/60 pt-3 text-[11px] leading-relaxed">
              <li>
                <strong className="text-heading">Nov 30, 2026:</strong> Published vertical-specific Kolkata Local SEO &amp; Google Maps playbook covering Clinics, Academic Coaching Centers, and Packers &amp; Movers across South Kolkata, Behala, Haltu, Salt Lake, New Town, and Dankuni.
              </li>
              <li>
                <strong className="text-heading">Verified Client Benchmarks:</strong> Incorporates recorded portfolio snapshots for Science Squad (Dankuni, 5.0★ / 30+ reviews), Bharat Relocators (Haltu, 4.9★ / 300+ reviews), and Republic Packers &amp; Movers (4.7★ / 600+ reviews).
              </li>
            </ol>
          </details>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-10">
          {/* Above-the-Fold Quick Answer Box */}
          <aside
            aria-label="Quick Answer Summary"
            className="rounded-2xl border-2 border-bronze/50 bg-secondary-bg p-6 md:p-8 shadow-sm"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Quick Answer: What Drives Google Maps &amp; Local SEO in Kolkata?</span>
            </div>
            <p className="mt-3 text-sm md:text-base leading-relaxed text-heading font-medium">
              Winning local discovery in Kolkata requires aligning six fundamentals—<strong>exact GBP categories</strong>, <strong>correct Storefront vs. SAB address rules</strong>, <strong>neighborhood-specific keyword pages</strong> (e.g., Santoshpur, Behala, Salt Lake, Dankuni), <strong>1:1 NAP consistency</strong> across Indian directories, <strong>steady customer reviews (&ge;3.5★)</strong>, and <strong>fast mobile call/WhatsApp pathways</strong>.
            </p>
            <div className="mt-5 border-t border-border-color pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-light-bronze mb-3">
                Jump to Any Section of the Kolkata Checklist:
              </p>
              <ul className="grid gap-2 sm:grid-cols-2 text-xs text-gray-text">
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#universal-kolkata-checklist" className="hover:text-light-bronze underline underline-offset-2">
                    1. The 6-Point Universal Kolkata Local SEO Checklist
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#three-vertical-matrix" className="hover:text-light-bronze underline underline-offset-2">
                    2. Clinics vs. Coaching vs. Movers Comparison Matrix
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#playbook-clinics-kolkata" className="hover:text-light-bronze underline underline-offset-2">
                    3. Deep-Dive: Clinics &amp; Diagnostic Centers
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#playbook-coaching-kolkata" className="hover:text-light-bronze underline underline-offset-2">
                    4. Deep-Dive: Academic Coaching Centers
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#playbook-movers-kolkata" className="hover:text-light-bronze underline underline-offset-2">
                    5. Deep-Dive: Packers &amp; Movers (SAB Compliance)
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#kolkata-corridor-blueprint" className="hover:text-light-bronze underline underline-offset-2">
                    6. Kolkata Corridor Blueprint &amp; FAQ
                  </a>
                </li>
              </ul>
            </div>
          </aside>

          {/* Hero Infographic */}
          <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
            <Image
              src={post.heroImage}
              alt={post.heroImageAlt}
              width={1200}
              height={675}
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 800px"
              className="w-full h-auto object-cover"
            />
            <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
              Figure 1: Side-by-side Google Maps and Local SEO configuration requirements for Kolkata clinics, academic coaching institutes, and packers &amp; movers.
            </figcaption>
          </figure>

          {/* Section 1: Universal 6-Point Kolkata Local SEO Checklist */}
          <section id="universal-kolkata-checklist" className="space-y-5 pt-2">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">
              1. The 6-Point Universal Google Maps &amp; Local SEO Checklist for Kolkata
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-text">
              Before customizing tactics for healthcare, education, or relocation, every Kolkata business must lock down six foundational signals. Missing even one creates friction between what Google crawls on your website and what customers see on Google Maps:
            </p>

            <ol className="grid gap-4 sm:grid-cols-2">
              <li className="rounded-xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-light-bronze">CHECK 01</span>
                <h3 className="text-base font-heading font-bold text-heading">
                  Exact GBP Categories &amp; Service Catalog
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Select the most specific primary category available (never a generic catch-all) and populate every core service inside the GBP Services tab. Follow our{" "}
                  <Link
                    href="/blog/google-business-profile-optimization-checklist"
                    className="text-light-bronze underline underline-offset-2 hover:text-champagne"
                  >
                    9-step GBP audit checklist
                  </Link>{" "}
                  to calibrate categories safely.
                </p>
              </li>

              <li className="rounded-xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-light-bronze">CHECK 02</span>
                <h3 className="text-base font-heading font-bold text-heading">
                  Kolkata Neighborhood Keyword Mapping
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Map how real Kolkata residents search: pairing service nouns with micro-localities and PIN corridors (e.g., <em>&ldquo;dental clinic Santoshpur&rdquo;</em>, <em>&ldquo;CBSE physics coaching Dankuni&rdquo;</em>, <em>&ldquo;packers movers Haltu&rdquo;</em>) rather than competing blindly for broad city-only terms.
                </p>
              </li>

              <li className="rounded-xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-light-bronze">CHECK 03</span>
                <h3 className="text-base font-heading font-bold text-heading">
                  1:1 NAP Consistency Across Web &amp; Directories
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Your Name, Address, and Phone number must match character-for-character across your website footer, Google Business Profile, LocalBusiness JSON-LD schema, and high-trust Indian directories (Sulekha, Justdial, Practo, IndiaMART).
                </p>
              </li>

              <li className="rounded-xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-light-bronze">CHECK 04</span>
                <h3 className="text-base font-heading font-bold text-heading">
                  Authentic Anti-Doorway Local Landing Pages
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Build dedicated, genuinely useful landing pages for your real service corridors—featuring actual Kolkata landmarks, transit access, and local process notes. Never mass-generate 50 swapped-locality doorway pages.
                </p>
              </li>

              <li className="rounded-xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-light-bronze">CHECK 05</span>
                <h3 className="text-base font-heading font-bold text-heading">
                  Ethical Review Velocity &amp; 48-Hour Replies
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Consistent, genuine Google reviews drive both human conversion and AI recommendations (Google Gemini Local weights reviews at 38% and filters out listings under 3.5★). Share a direct review link via WhatsApp after service delivery and reply calmly to every review.
                </p>
              </li>

              <li className="rounded-xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-light-bronze">CHECK 06</span>
                <h3 className="text-base font-heading font-bold text-heading">
                  Mobile-First Call, Directions &amp; WhatsApp Paths
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Overwhelmingly, Kolkata local searches happen on 4G/5G smartphones. Ensure your linked landing page loads fast, matches GBP hours, and displays immediate tap-to-call, directions, or WhatsApp inquiry buttons above the fold.
                </p>
              </li>
            </ol>
          </section>

          {/* Section 2: 3-Vertical Comparison Matrix */}
          <section id="three-vertical-matrix" className="space-y-5 border-t border-border-color pt-10">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">
              2. Clinics vs. Coaching Centers vs. Packers &amp; Movers: Kolkata Configuration Matrix
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-text">
              Applying a storefront clinic&rsquo;s GBP setup to a home-based packers and movers business is one of the fastest ways to trigger an automated{" "}
              <Link
                href="/blog/fix-suspended-google-business-profile-india"
                className="text-light-bronze underline underline-offset-2 hover:text-champagne"
              >
                Google Business Profile suspension in India
              </Link>
              . Use this side-by-side matrix to align your exact business model:
            </p>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="vertical-matrix-caption"
              className="mt-6 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze"
            >
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <caption
                  id="vertical-matrix-caption"
                  className="border-b border-border-color bg-primary-bg/60 px-5 py-3 text-left font-heading text-xs font-bold uppercase tracking-wider text-light-bronze"
                >
                  Table 1: Industry-Specific Google Maps &amp; Local SEO Matrix for Kolkata Businesses (2026)
                </caption>
                <thead>
                  <tr className="border-b border-border-color bg-primary-bg/40 text-heading font-heading">
                    <th scope="col" className="p-4 font-bold">SEO / Maps Parameter</th>
                    <th scope="col" className="p-4 font-bold">Clinics &amp; Diagnostics</th>
                    <th scope="col" className="p-4 font-bold text-light-bronze">Coaching Centers</th>
                    <th scope="col" className="p-4 font-bold">Packers &amp; Movers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color text-gray-text">
                  {verticalComparisonMatrix.map((row, idx) => (
                    <tr
                      key={row.dimension}
                      className={idx % 2 === 1 ? "bg-primary-bg/25" : "bg-secondary-bg"}
                    >
                      <th scope="row" className="p-4 font-semibold text-heading align-top">
                        {row.dimension}
                      </th>
                      <td className="p-4 align-top text-xs">{row.clinics}</td>
                      <td className="p-4 align-top text-xs font-medium text-heading">
                        {row.coaching}
                      </td>
                      <td className="p-4 align-top text-xs">{row.movers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: Industry Deep-Dives */}
          <section className="space-y-8 border-t border-border-color pt-10">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">
              3. Industry-Specific Local SEO Recommendations for Kolkata
            </h2>

            {/* Vertical A: Clinics */}
            <div
              id="playbook-clinics-kolkata"
              className="rounded-2xl border border-border-color bg-secondary-bg p-6 md:p-8 space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bronze/20 text-light-bronze">
                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-light-bronze">
                    Vertical 01 • Healthcare &amp; Diagnostics
                  </p>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-heading">
                    Clinics, Dental Practices &amp; Diagnostic Labs in Kolkata
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-gray-text">
                Healthcare falls under Google&rsquo;s strictest <strong>Your Money or Your Life (YMYL)</strong> trust standards. Patients searching in South Kolkata, Salt Lake, or Behala verify three things in under 20 seconds: exact doctor credentials, accurate OPD consultation hours, and recent patient reviews.
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-gray-text">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blog-growth, #7B8E77)" }} aria-hidden="true" />
                  <span>
                    <strong className="text-heading">Separate Facility vs. Practitioner Profiles Cleanly:</strong> For multi-doctor polyclinics, maintain one primary clinic GBP plus eligible individual specialist profiles using distinct primary categories so they do not cannibalize each other in the Local 3-Pack.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blog-growth, #7B8E77)" }} aria-hidden="true" />
                  <span>
                    <strong className="text-heading">Publish Real OPD Hours &amp; Treatment Pages:</strong> Create individual website pages for high-intent treatments (e.g., root canal, physiotherapy, NABL pathology tests) listing doctor degrees, chamber timings, and clear appointment phone/WhatsApp links.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blog-growth, #7B8E77)" }} aria-hidden="true" />
                  <span>
                    <strong className="text-heading">Audit Practo &amp; Lybrate NAP Symmetry:</strong> Old chamber phone numbers left on Practo or Justdial confuse both patients and Google&rsquo;s entity graph. Synchronize every directory with your current clinic reception number.
                  </span>
                </li>
              </ul>
            </div>

            {/* Vertical B: Academic Coaching Centers */}
            <div
              id="playbook-coaching-kolkata"
              className="rounded-2xl border border-bronze/50 bg-secondary-bg p-6 md:p-8 space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bronze/20 text-light-bronze">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-light-bronze">
                    Vertical 02 • Education &amp; Academic Coaching
                  </p>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-heading">
                    Academic Coaching Institutes &amp; Tuition Centers (CBSE / ICSE / JEE / NEET)
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-gray-text">
                Parents in Kolkata and surrounding hubs like Dankuni, Howrah, and Bidhannagar rarely enroll students solely from an ad—they check Google Maps distance from home, read parent/student reviews, and inspect the website for board-specific syllabi and batch schedules.
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-gray-text">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blog-growth, #7B8E77)" }} aria-hidden="true" />
                  <span>
                    <strong className="text-heading">Calibrate Exact Classroom Pin &amp; Real Photos:</strong> Place the map pin directly on your classroom entrance (crucial inside inner Kolkata lanes) and upload authentic photos of classrooms, labs, and faculty—never stock graduation photos.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blog-growth, #7B8E77)" }} aria-hidden="true" />
                  <span>
                    <strong className="text-heading">Structure Course &amp; Board Intent Pages:</strong> Instead of one vague &ldquo;Courses&rdquo; paragraph, break out dedicated sections or pages for Class 7–10 Foundation, Class 11–12 Physics/Chemistry/Math/Biology, and JEE/NEET preparation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blog-growth, #7B8E77)" }} aria-hidden="true" />
                  <span>
                    <strong className="text-heading">Recorded Kolkata Field Proof:</strong> For <strong>Science Squad</strong> in Dankuni (`sciencesquadkolkata.in`), aligning classroom GBP categories, batch schedules, and a student-friendly course explorer supported a recorded <strong>5.0★ rating (30+ reviews)</strong> and <strong>#1 Google Maps visibility</strong> for local science coaching searches.
                  </span>
                </li>
              </ul>
            </div>

            {/* Vertical C: Packers & Movers */}
            <div
              id="playbook-movers-kolkata"
              className="rounded-2xl border border-border-color bg-secondary-bg p-6 md:p-8 space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bronze/20 text-light-bronze">
                  <Truck className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-light-bronze">
                    Vertical 03 • Relocation &amp; Vehicle Transport
                  </p>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-heading">
                    Packers, Movers &amp; Inter-City Relocation Companies in Kolkata
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-gray-text">
                Moving and relocation is one of the highest-competition—and highest-suspension-scrutiny—categories on Google Maps in India. Customers are trusting you with their household goods or cars, so transparency, review volume, and zero-spam architecture decide who wins the phone call.
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-gray-text">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blog-growth, #7B8E77)" }} aria-hidden="true" />
                  <span>
                    <strong className="text-heading">Follow Strict Storefront vs. SAB Address Rules:</strong> Display a public pin only if you staff a permanent commercial booking office with fixed outdoor signage. Otherwise, hide your residential address and define realistic Kolkata / West Bengal service boundaries (see our{" "}
                    <Link
                      href="/blog/google-maps-seo-service-area-businesses"
                      className="text-light-bronze underline underline-offset-2 hover:text-champagne"
                    >
                      Storefront vs. SAB Maps guide
                    </Link>
                    ).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blog-growth, #7B8E77)" }} aria-hidden="true" />
                  <span>
                    <strong className="text-heading">Build Route &amp; Corridor Pages With Real Logistics Value:</strong> Publish dedicated pages for real corridors (household shifting, bike/car transport, Kolkata to West Bengal/metro routes) detailing packing layers, transit insurance, and quote pathways—without mass-duplicating thin city-swap spam.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blog-growth, #7B8E77)" }} aria-hidden="true" />
                  <span>
                    <strong className="text-heading">Recorded Kolkata Field Proof:</strong> Across our relocation portfolio, <strong>Bharat Relocators</strong> (Haltu, `bharatrelocators.com`) maintains a recorded <strong>4.9★ rating (300+ reviews)</strong> with a dedicated shipment-tracking website, while <strong>Republic Packers and Movers</strong> maintains a recorded <strong>4.7★ rating (600+ reviews)</strong> backed by structured West Bengal corridor pages.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Mid-Post Consultation CTA */}
          <aside
            aria-label="Kolkata Local Search Audit"
            className="rounded-2xl border border-bronze/40 bg-gradient-to-br from-secondary-bg to-primary-bg p-6 md:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                  Kolkata Local Visibility Review
                </p>
                <h3 className="text-xl font-heading font-bold text-heading">
                  Want a Candid Gap Audit of Your Kolkata Maps &amp; Website Presence?
                </h3>
                <p className="text-xs md:text-sm text-gray-text leading-relaxed">
                  Based in Santoshpur, Kolkata, our team reviews your Google Business Profile categories, map pin/SAB compliance, local landing pages, and citation gaps—with practical next steps and zero artificial ranking guarantees.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-3 text-xs md:text-sm font-semibold text-white hover:shadow-lg hover:shadow-bronze/20 transition-all"
                >
                  <span>Request a Kolkata Local Audit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Section 4: Kolkata Micro-Market Corridor Blueprint */}
          <section id="kolkata-corridor-blueprint" className="space-y-5 border-t border-border-color pt-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Micro-Market Execution Map</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">
              4. Mapping Kolkata Micro-Market Corridors Without Doorway Spam
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-text">
              Kolkata buyers search by neighborhood name and commute corridor far more often than by broad &ldquo;Kolkata&rdquo; terms alone. Here is how to structure authentic neighborhood relevance across five major Kolkata belts (paired with our{" "}
              <Link
                href="/locations/kolkata"
                className="text-light-bronze underline underline-offset-2 hover:text-champagne"
              >
                Kolkata Local SEO market overview
              </Link>
              ):
            </p>

            {/* Visual 1: Kolkata Micro-Market Playbook */}
            <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
              <Image
                src="/images/blog/kolkata-micro-market-nap-playbook.webp"
                alt="Kolkata micro-market corridors and 4-surface local trust stack connecting GBP, website landing pages, Indian citations, and customer reviews"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 800px"
                className="w-full h-auto object-cover"
              />
              <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
                Figure 2: Five high-intent Kolkata search corridors paired with the 4-surface local trust stack (GBP, Website, Clean Indian Citations, and Continuous Review Velocity).
              </figcaption>
            </figure>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="kolkata-corridor-caption"
              className="mt-6 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze"
            >
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <caption
                  id="kolkata-corridor-caption"
                  className="border-b border-border-color bg-primary-bg/60 px-5 py-3 text-left font-heading text-xs font-bold uppercase tracking-wider text-light-bronze"
                >
                  Table 2: Kolkata Micro-Market Corridor &amp; Anti-Doorway Landing Page Blueprint
                </caption>
                <thead>
                  <tr className="border-b border-border-color bg-primary-bg/40 text-heading font-heading">
                    <th scope="col" className="p-4 font-bold">Kolkata Corridor</th>
                    <th scope="col" className="p-4 font-bold">Key PIN Codes</th>
                    <th scope="col" className="p-4 font-bold">Local Search Behavior</th>
                    <th scope="col" className="p-4 font-bold text-light-bronze">Landing Page Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color text-gray-text">
                  {kolkataCorridorBlueprint.map((row, idx) => (
                    <tr
                      key={row.corridor}
                      className={idx % 2 === 1 ? "bg-primary-bg/25" : "bg-secondary-bg"}
                    >
                      <th scope="row" className="p-4 font-semibold text-heading align-top">
                        {row.corridor}
                      </th>
                      <td className="p-4 align-top font-mono text-xs text-light-bronze">
                        {row.pinCodes}
                      </td>
                      <td className="p-4 align-top text-xs">{row.searchBehavior}</td>
                      <td className="p-4 align-top text-xs font-medium text-heading">
                        {row.landingPageStrategy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 5: Native HTML FAQs */}
          <section
            id="faq"
            aria-labelledby="faq-heading"
            className="space-y-4 border-t border-border-color pt-10"
          >
            <h2 id="faq-heading" className="text-2xl md:text-3xl font-heading font-bold text-heading">
              Frequently Asked Questions About Local SEO in Kolkata
            </h2>
            <p className="text-sm text-gray-text">
              Straight answers to the questions Kolkata clinic founders, coaching directors, and relocation owners ask most often:
            </p>

            <div className="space-y-4 mt-6">
              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>How long does Local SEO take to show measurable results in Kolkata?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-text border-t border-border-color/50 pt-4">
                  <p>
                    Fixing broken GBP categories, inaccurate hours, and website NAP mismatches often improves call and direction conversion within the first 3 to 6 weeks. Stronger organic Local Pack and neighborhood landing page movement typically builds over 3 to 6 months as Google re-crawls your service pages, verifies citation consistency, and observes steady customer review velocity.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>Should a Kolkata clinic or coaching center create separate pages for every Kolkata neighborhood?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-text border-t border-border-color/50 pt-4">
                  <p>
                    No. For a single-branch physical clinic or coaching center, focus on one strong location/contact page plus dedicated pages for each core treatment or academic course (CBSE/ICSE/JEE/NEET). Creating dozens of near-identical pages for neighborhoods where you have no branch violates Google&rsquo;s doorway page policy and dilutes crawl budget.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>Why do packers and movers in Kolkata get suspended on Google Maps more often than other businesses?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-text border-t border-border-color/50 pt-4">
                  <p>
                    Relocation is a high-spam vertical where bad actors frequently publish fake branch pins and keyword-stuffed titles across Kolkata. As a result, Google&rsquo;s automated filters scrutinize movers heavily. Keeping your exact legal trade name, hiding residential addresses if you operate as an SAB, and keeping GST/Trade License and fleet proofs ready prevents unnecessary downtime.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>Which Indian local directories actually matter for Kolkata businesses in 2026?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-text border-t border-border-color/50 pt-4">
                  <p>
                    Focus on quality and 1:1 NAP accuracy over raw quantity: <strong>Google Business Profile</strong>, <strong>Sulekha</strong>, and <strong>Justdial</strong> across all verticals; <strong>Practo</strong> and <strong>Lybrate</strong> for clinics; <strong>UrbanPro</strong> for coaching centers; and <strong>IndiaMART</strong> for commercial logistics/movers. Avoid automated 500-directory blast packages that create inconsistent phone numbers.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>Do I need a website if my Kolkata Google Business Profile is already verified?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-text border-t border-border-color/50 pt-4">
                  <p>
                    Yes. Your website anchors Google&rsquo;s understanding of your specific treatments, academic courses, or relocation routes—accounting for a major share of local organic discovery and reinforcing Local Pack relevance. Just as importantly, parents, patients, and families click your website from Google Maps to verify legitimacy before dialing.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>How many Google reviews does a Kolkata business need to compete in the Local 3-Pack?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-text border-t border-border-color/50 pt-4">
                  <p>
                    There is no universal magic number—it depends on your immediate neighborhood competitors. However, recency and steady monthly velocity matter more than one sudden spike: aim to maintain at least a <strong>4.5★+ rating</strong> (strictly above Gemini&rsquo;s 3.5★ cutoff) with fresh, genuine customer reviews arriving every month and calm owner replies within 48 hours.
                  </p>
                </div>
              </details>
            </div>
          </section>

          {/* Bottom Conversion Block */}
          <section className="rounded-2xl bg-secondary-bg p-8 md:p-10 border border-border-color mt-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              <ShieldCheck
                className="w-4 h-4"
                style={{ color: "var(--blog-growth, #7B8E77)" }}
                aria-hidden="true"
              />
              <span>Santoshpur, Kolkata HQ • Serving All Kolkata &amp; 20 Indian Markets</span>
            </div>
            <h2 className="mt-2 text-2xl font-heading font-bold text-heading">
              Strengthen Your Kolkata Google Maps &amp; Website Foundation
            </h2>
            <p className="mt-3 text-sm text-gray-text leading-relaxed">
              Whether you run a specialty clinic in South Kolkata, an academic coaching institute in Dankuni or Salt Lake, or a relocation fleet serving West Bengal and pan-India routes, Spot My Business aligns your Google Business Profile, website architecture, and review workflows around real buyer intent.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-bronze/20"
              >
                Book a Kolkata Local SEO Review
              </Link>
              <Link
                href="/services/local-seo"
                className="rounded-full border border-border-color px-6 py-3 text-sm font-semibold text-gray-text transition-colors hover:text-heading"
              >
                Explore Local SEO Services →
              </Link>
            </div>
          </section>
        </div>

        {/* Sticky Sidebar Area */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="sticky top-28 space-y-6">
            {/* Jump-Link Table of Contents */}
            <nav
              aria-label="Article Section Navigation"
              className="rounded-2xl border border-border-color bg-secondary-bg p-6"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                On This Page
              </p>
              <h3 className="mt-2 text-base font-heading font-bold text-heading">
                Kolkata Local SEO Playbook
              </h3>

              <ol className="mt-4 space-y-2.5 text-xs text-gray-text">
                <li>
                  <a href="#universal-kolkata-checklist" className="hover:text-light-bronze transition-colors block">
                    1. 6-Point Universal Kolkata Checklist
                  </a>
                </li>
                <li>
                  <a href="#three-vertical-matrix" className="hover:text-light-bronze transition-colors block">
                    2. Clinics vs. Coaching vs. Movers Matrix
                  </a>
                </li>
                <li>
                  <a href="#playbook-clinics-kolkata" className="hover:text-light-bronze transition-colors block">
                    3. Playbook: Clinics &amp; Diagnostics
                  </a>
                </li>
                <li>
                  <a href="#playbook-coaching-kolkata" className="hover:text-light-bronze transition-colors block">
                    4. Playbook: Coaching Centers
                  </a>
                </li>
                <li>
                  <a href="#playbook-movers-kolkata" className="hover:text-light-bronze transition-colors block">
                    5. Playbook: Packers &amp; Movers
                  </a>
                </li>
                <li>
                  <a href="#kolkata-corridor-blueprint" className="hover:text-light-bronze transition-colors block">
                    6. Kolkata Micro-Market Corridors
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-light-bronze transition-colors block font-semibold text-heading">
                    • Frequently Asked Questions
                  </a>
                </li>
              </ol>

              <div className="mt-6 border-t border-border-color pt-4">
                <Link
                  href={ctaHref}
                  className="w-full inline-block text-center rounded-xl bg-primary-bg border border-border-color py-2.5 text-xs font-semibold text-light-bronze hover:border-bronze transition-colors"
                >
                  Request a Kolkata Local Audit →
                </Link>
              </div>
            </nav>

            {/* Related Service Pillars */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Related Service Pillars
              </p>
              <h3 className="mt-2 text-base font-heading font-bold text-heading">
                Kolkata Growth Services
              </h3>

              <div className="mt-4 space-y-3 text-xs">
                <Link
                  href="/services/local-seo"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Local SEO Architecture</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Anti-doorway service &amp; corridor pages plus LocalBusiness schema.
                  </p>
                </Link>

                <Link
                  href="/services/google-maps-seo"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Google Maps SEO</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Storefront pin calibration and SAB boundary optimization.
                  </p>
                </Link>

                <Link
                  href="/locations/kolkata"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Kolkata Market Coverage</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    How our Santoshpur HQ serves businesses across Kolkata &amp; Howrah.
                  </p>
                </Link>

                <Link
                  href="/industries"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Industries &amp; Business Models</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    How we tailor digital visibility for storefronts vs. mobile trades.
                  </p>
                </Link>
              </div>
            </div>

            {/* Verified Client Proof */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Recorded Kolkata Proof
              </p>
              <h3 className="text-base font-heading font-bold text-heading">
                Live Portfolio Snapshots
              </h3>
              <p className="text-xs leading-relaxed text-gray-text">
                Inspect live websites and Google Business Profiles for Science Squad (5.0★), Bharat Relocators (4.9★), Nayak Decorators (4.8★), and Republic Packers (4.7★).
              </p>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-bronze hover:underline"
              >
                <span>View Client Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
