import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Award, Globe, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Client Portfolio & Case Studies | Spot My Business",
  description:
    "Explore Spot My Business's portfolio across Google Business Profile optimization, custom website development, and Google Search Console monitoring.",
  alternates: {
    canonical: "https://www.spotmybusiness.in/case-studies",
  },
  openGraph: {
    title: "Client Portfolio & Case Studies | Spot My Business",
    description:
      "Explore Spot My Business's portfolio across Google Business Profile optimization, custom website development, and Google Search Console monitoring.",
    url: "https://www.spotmybusiness.in/case-studies",
    siteName: "Spot My Business",
    images: [
      {
        url: "/images/og-default.webp",
        width: 1200,
        height: 630,
        alt: "Client Portfolio & Case Studies — Spot My Business",
      },
    ],
    type: "website",
  },
};

interface PortfolioItem {
  id: string;
  name: string;
  initials: string;
  logo: string;
  sector: string;
  desc: string;
  highlights: string[];
  destination?: string;
  status?: string;
  linkText?: string;
  linkAriaLabel?: string;
  previewImage?: string;
  featured?: boolean;
  badge?: string;
  locationNote?: string;
}

const gbpClients: PortfolioItem[] = [
  {
    id: "gbp-jadavpur-vidyapith",
    name: "Jadavpur Vidyapith",
    initials: "JV",
    logo: "/images/portfolio/logos/jadavpur-vidyapith-logo.webp",
    sector: "Heritage Educational Institution • Estd. 1957",
    featured: true,
    badge: "Flagship Spotlight",
    locationNote: "188, Raja Subodh Chandra Mallick Rd, Jadavpur, Kolkata 700032",
    destination: "https://share.google/cAT8jgf3Sby0I7FGm",
    linkText: "Google Profile",
    linkAriaLabel: "View Jadavpur Vidyapith Google Business Profile",
    desc: "Flagship Google Business Profile governance for one of Kolkata's most respected Govt.-sponsored co-ed higher secondary institutions (estd. 1957, NCE Bengal tradition)—keeping campus map coordinates, institutional identity, office hours, and parent-student discovery accurate across Google Search and Maps.",
    highlights: [
      "Verified Campus Pin & Jadavpur Location Accuracy",
      "Institutional Category & WBBSE / WBCHSE Alignment",
      "Unified Website-to-GBP Entity & Contact Symmetry",
      "Clear Parent, Student & Alumni Discovery Pathways",
    ],
  },
  {
    id: "gbp-smb",
    name: "Spot My Business",
    initials: "SMB",
    logo: "/images/portfolio/logos/smb-logo.webp",
    sector: "Internet Marketing & Local Search",
    destination: "https://share.google/Hi8iARMEQHLFzyEhc",
    linkText: "Google Profile",
    linkAriaLabel: "View Spot My Business Google Business Profile",
    desc: "Comprehensive Google Business Profile management, accurate service cataloging, and verified local presence across targeted Indian business markets.",
    highlights: [
      "Verified Business Details",
      "Service Area Configuration",
      "Customer Inquiry Routing",
    ],
  },
  {
    id: "gbp-science-squad",
    name: "Science Squad",
    initials: "SS",
    logo: "/images/portfolio/logos/science-squad-logo.webp",
    sector: "Academic Coaching",
    destination: "https://share.google/bKTfTl85YtvYxwu62",
    linkText: "Google Profile",
    linkAriaLabel: "View Science Squad Google Business Profile",
    desc: "Google Business Profile optimization for an academic coaching institute, aligning class schedules, location discovery, and student inquiry paths.",
    highlights: [
      "Course Categories",
      "Batch Timings & Hours",
      "Local Student Discovery",
    ],
  },
  {
    id: "gbp-bharat-relocators",
    name: "Bharat Relocators",
    initials: "BR",
    logo: "/images/portfolio/logos/bharat-relocators-logo.webp",
    sector: "Moving & Relocation",
    destination: "https://share.google/OKAn1jzj2MBxpJmx9",
    linkText: "Google Profile",
    linkAriaLabel: "View Bharat Relocators Google Business Profile",
    desc: "Profile management for professional relocation and vehicle transport services, maintaining verified operational coverage and transparent contact details.",
    highlights: [
      "Service Area Coverage",
      "Relocation & Vehicle Transport",
      "Verification & Operating Hours",
    ],
  },
  {
    id: "gbp-nayak-decorators",
    name: "Nayak Decorators and Caterer Behala",
    initials: "NDC",
    logo: "/images/portfolio/logos/nayak-caterer-logo.webp",
    sector: "Catering & Event Decoration",
    destination: "https://share.google/wMfeUTgDLekrqEM5C",
    linkText: "Google Profile",
    linkAriaLabel:
      "View Nayak Decorators and Caterer Behala Google Business Profile",
    desc: "Local Business Profile management for catering and event decoration services across Behala and South Kolkata neighborhoods.",
    highlights: [
      "Local Neighborhood Discovery",
      "Event Service Menus",
      "Direct Contact Pathways",
    ],
  },
  {
    id: "gbp-the-linguist",
    name: "The Linguist",
    initials: "TL",
    logo: "/images/portfolio/logos/the-linguist-logo.webp",
    sector: "Language Training",
    destination: "https://share.google/DCyLKGwVk9vNocm5H",
    linkText: "Google Profile",
    linkAriaLabel: "View The Linguist Google Business Profile",
    desc: "Google Business Profile setup and category optimization for language coaching and communication training programs.",
    highlights: [
      "Training Categories",
      "Contact & Location Setup",
      "Student Discovery Alignment",
    ],
  },
  {
    id: "gbp-royal-home-spa",
    name: "ROYAL HOME SPA & MASSAGE",
    initials: "RHS",
    logo: "/images/portfolio/logos/royal-home-spa-logo.webp",
    sector: "Wellness & Spa Services",
    destination: "https://share.google/v5MEm5e4gtQanOJg0",
    linkText: "Google Profile",
    linkAriaLabel: "View ROYAL HOME SPA & MASSAGE Google Business Profile",
    desc: "Local profile optimization and accurate business information management for wellness and home spa service offerings.",
    highlights: [
      "Wellness Service Structuring",
      "Operating Schedule Accuracy",
      "Local Presence Alignment",
    ],
  },
  {
    id: "gbp-haiwaan-music",
    name: "Haiwaan Music",
    initials: "HM",
    logo: "/images/portfolio/logos/haiwaan-music-logo.webp",
    sector: "Music Studio & Audio Production",
    destination: "https://share.google/CN9Ltfxk1MyobgPxU",
    linkText: "Google Profile",
    linkAriaLabel: "View Haiwaan Music Google Business Profile",
    desc: "Google Business Profile setup and local search optimization for an independent music studio and audio production brand, aligning studio discovery, service visibility, and artist booking pathways.",
    highlights: [
      "Music Studio Category Setup",
      "Brand & Visual Profile Alignment",
      "Direct Artist Inquiry Pathways",
    ],
  },
];

const webDesignClients: PortfolioItem[] = [
  {
    id: "web-jadavpur-vidyapith",
    name: "Jadavpur Vidyapith",
    initials: "JV",
    logo: "/images/portfolio/logos/jadavpur-vidyapith-logo.webp",
    sector: "Heritage Institutional Platform & Official Portal",
    featured: true,
    badge: "Flagship Showcase • Estd. 1957",
    locationNote: "Govt.-Sponsored Co-Ed H.S. School • Bengali & English Medium",
    destination: "https://jadavpur-vidyapith-web-smb-1gie.vercel.app/",
    previewImage: "/images/portfolio/jadavpur-vidyapith-preview.webp",
    linkText: "Explore Live Website",
    linkAriaLabel: "Visit Jadavpur Vidyapith live institutional website",
    desc: "A flagship bilingual (English & বাংলা) digital campus and official institutional portal engineered for our alma mater—uniting 1957 heritage storytelling, live circulars and tenders, state merit rankers, Banglar Shiksha online classes, a 51-member faculty directory, and WCAG 2.1 AA accessibility controls in one cohesive web platform.",
    highlights: [
      "Bilingual EN / বাংলা Localization & WCAG 2.1 AA Accessibility Suite",
      "Official Institutional Portal: Live Notices, Class Filters & Tenders",
      "Interactive Campus Tour, 51-Member Faculty Directory & 59-Photo Archive",
      "State Merit Rankers Showcase & Banglar Shiksha Online Classes Hub",
      "WBBSE / WBCHSE Admissions Guide & Downloadable .ics Academic Calendar",
      "Alumni Registration, Membership Records & Embedded Jadavpur Campus Map",
    ],
  },
  {
    id: "web-smb",
    name: "Spot My Business",
    initials: "SMB",
    logo: "/images/portfolio/logos/smb-logo.webp",
    sector: "Digital Presence Platform",
    destination: "https://www.spotmybusiness.in/",
    previewImage: "/images/portfolio/smb-preview.webp",
    linkText: "Live Website",
    linkAriaLabel: "Visit Spot My Business live website",
    desc: "A high-performance digital presence platform built with modern static architecture, multi-market coverage, and dual-theme accessibility.",
    highlights: [
      "Next.js Static Architecture",
      "Multi-Market City Profiles",
      "Dual-Theme Accessibility",
    ],
  },
  {
    id: "web-bharat-relocators",
    name: "Bharat Relocators",
    initials: "BR",
    logo: "/images/portfolio/logos/bharat-relocators-logo.webp",
    sector: "Moving & Logistics",
    destination: "https://bharatrelocators.com/",
    previewImage: "/images/portfolio/bharat-relocators-preview.webp",
    linkText: "Live Website",
    linkAriaLabel: "Visit Bharat Relocators website",
    desc: "A relocation website featuring a dedicated shipment-tracking experience.",
    highlights: [
      "Dedicated Shipment Tracking",
      "Quote Request Experience",
      "Moving Services Catalog",
    ],
  },
  {
    id: "web-science-squad",
    name: "Science Squad",
    initials: "SS",
    logo: "/images/portfolio/logos/science-squad-logo.webp",
    sector: "Education & Science Coaching",
    destination: "https://sciencesquadkolkata.in/",
    previewImage: "/images/portfolio/science-squad-preview.webp",
    linkText: "Live Website",
    linkAriaLabel: "Visit Science Squad website",
    desc: "An interactive, student-friendly website for a science coaching brand.",
    highlights: [
      "Student-Friendly UI",
      "Interactive Course Exploration",
      "Direct Admissions Inquiry",
    ],
  },
  {
    id: "web-the-linguist",
    name: "The Linguist",
    initials: "TL",
    logo: "/images/portfolio/logos/the-linguist-logo.webp",
    sector: "Language Training",
    status: "In Development",
    destination: "https://www.thelinguist.co.in/",
    previewImage: "/images/portfolio/the-linguist-preview.webp",
    linkText: "Preview Site",
    linkAriaLabel: "Visit The Linguist preview website",
    desc: "A modern language training and educational website currently under active development.",
    highlights: [
      "Under Active Development",
      "Modular Course Layout",
      "Modern Learning Experience",
    ],
  },
  {
    id: "web-wanna-math",
    name: "Wanna Math",
    initials: "WM",
    logo: "/images/portfolio/logos/wanna-math-logo.webp",
    sector: "Interactive STEM & EdTech Platform",
    destination: "https://wanna-math.vercel.app/",
    previewImage: "/images/portfolio/wanna-math-preview.webp",
    linkText: "Live Website",
    linkAriaLabel: "Visit Wanna Math interactive engineering mathematics website",
    desc: "A 6-volume interactive engineering mathematics textbook pairing TeX typesetting with synchronized 2D domain plots and 3D spatial simulations across 82 labs.",
    highlights: [
      "Synchronized 2D & 3D Math Visualizers",
      "Live Equation Parser & Sandbox Labs",
      "6-Volume Engineering Curriculum",
    ],
  },
];

const gscClients: PortfolioItem[] = [
  {
    id: "gsc-smb",
    name: "Spot My Business",
    initials: "SMB",
    logo: "/images/portfolio/logos/smb-logo.webp",
    sector: "Search Performance Monitoring",
    destination: "https://www.spotmybusiness.in/",
    linkText: "Website",
    linkAriaLabel: "Visit Spot My Business website",
    desc: "Ongoing search performance tracking, indexation audits, crawl health monitoring, and technical search visibility analysis.",
    highlights: [
      "Crawl & Indexation Audits",
      "Query Visibility Analysis",
      "Core Web Vitals Monitoring",
    ],
  },
  {
    id: "gsc-bharat-relocators",
    name: "Bharat Relocators",
    initials: "BR",
    logo: "/images/portfolio/logos/bharat-relocators-logo.webp",
    sector: "Search Visibility Analysis",
    destination: "https://bharatrelocators.com/",
    linkText: "Website",
    linkAriaLabel: "Visit Bharat Relocators website",
    desc: "Organic search visibility analysis, sitemap submission review, index coverage tracking, and query performance evaluation.",
    highlights: [
      "Index Coverage Verification",
      "Search Query Trend Tracking",
      "Technical Health Review",
    ],
  },
];

function FlagshipPortfolioCard({ item }: { item: PortfolioItem }) {
  const hasPreview = Boolean(item.previewImage);
  const destinationHost = item.destination
    ? new URL(item.destination).hostname.replace(/^www\./, "")
    : "";

  return (
    <article className="@container group relative md:col-span-2 lg:col-span-3 overflow-hidden rounded-3xl border border-bronze/60 bg-gradient-to-br from-secondary-bg via-secondary-bg/95 to-primary-bg p-6 md:p-8 lg:p-10 shadow-xl shadow-bronze/10 transition-all duration-300 has-[a.card-link:hover]:border-light-bronze has-[a.card-link:hover]:shadow-2xl has-[a.card-link:hover]:shadow-bronze/15 has-[a.card-link:focus-visible]:ring-2 has-[a.card-link:focus-visible]:ring-light-bronze">
      {/* Subtle Top Luxury Accent Sheen & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-light-bronze to-transparent opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-bronze/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-light-bronze/10 blur-3xl"
      />

      {hasPreview ? (
        /* Flagship Website Layout: 2-Column Editorial Spotlight */
        <div className="grid grid-cols-1 gap-8 @4xl:grid-cols-12 @4xl:items-center">
          {/* Left: Museum-Grade Browser Frame Preview */}
          <div className="@4xl:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-bronze/40 bg-primary-bg shadow-2xl shadow-black/25 transition-all duration-300 group-hover:border-light-bronze/70">
              {/* Browser Header Bar */}
              <div className="flex items-center justify-between border-b border-border-color/70 bg-secondary-bg px-4 py-2.5">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56] ring-1 ring-[#E0443E]/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E] ring-1 ring-[#DEA123]/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F] ring-1 ring-[#1AAB29]/60" />
                </div>
                <div className="flex items-center gap-2 rounded-full border border-border-color/70 bg-primary-bg px-3 py-1 text-[11px] font-mono text-gray-text">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span className="truncate max-w-[200px] sm:max-w-[300px]">
                    {destinationHost}
                  </span>
                </div>
                <Globe className="h-3.5 w-3.5 text-light-bronze/70" aria-hidden="true" />
              </div>

              {/* High-Priority Hero Viewport */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-bg">
                <Image
                  src={item.previewImage!}
                  alt={`${item.name} official institutional website preview`}
                  width={1280}
                  height={800}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Right: Institutional Identity, Overview & 6 Deliverables */}
          <div className="flex flex-col justify-between @4xl:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-light-bronze/60 bg-white p-0.5 shadow-md">
                  <Image
                    src={item.logo}
                    alt={`${item.name} official emblem`}
                    width={56}
                    height={56}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-light-bronze/50 bg-bronze/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-light-bronze">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.badge || "Flagship Spotlight"}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-light-bronze">
                  {item.sector}
                </span>
                <h3 className="mt-1.5 font-heading text-2xl font-bold text-heading md:text-3xl">
                  {item.destination ? (
                    <a
                      href={item.destination}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.linkAriaLabel || `Visit ${item.name}`} (opens in new tab)`}
                      className="card-link after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {item.name}
                    </a>
                  ) : (
                    item.name
                  )}
                </h3>
                {item.locationNote && (
                  <p className="mt-1.5 text-xs font-medium text-gray-text/90">
                    {item.locationNote}
                  </p>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-gray-text">
                {item.desc}
              </p>

              <div className="mt-5 border-t border-border-color/70 pt-4">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-light-bronze">
                  Key Focus &amp; Engineering Deliverables
                </span>
                <ul className="mt-3 space-y-2">
                  {item.highlights.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-gray-text"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-light-bronze"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {item.destination && (
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-border-color/60 pt-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-bronze to-light-bronze px-5 py-2.5 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white shadow-md shadow-bronze/20 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-bronze/30">
                  <span>{item.linkText || "Explore Live Website"}</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="hidden sm:inline-block font-mono text-[11px] text-gray-text/80">
                  {destinationHost}
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Flagship GBP Layout: Full-Width Prestige Banner */
        <div className="grid grid-cols-1 gap-8 @4xl:grid-cols-12 @4xl:items-center">
          <div className="@4xl:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-light-bronze/70 bg-white p-0.5 shadow-md transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={item.logo}
                  alt={`${item.name} official emblem`}
                  width={64}
                  height={64}
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-light-bronze/50 bg-bronze/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-light-bronze">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.badge || "Flagship Spotlight"}
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-light-bronze">
                  {item.sector}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-heading text-2xl font-bold text-heading md:text-3xl">
                {item.destination ? (
                  <a
                    href={item.destination}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.linkAriaLabel || `Visit ${item.name}`} (opens in new tab)`}
                    className="card-link after:absolute after:inset-0 focus-visible:outline-none"
                  >
                    {item.name}
                  </a>
                ) : (
                  item.name
                )}
              </h3>
              {item.locationNote && (
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-gray-text/90">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-light-bronze" aria-hidden="true" />
                  <span>{item.locationNote}</span>
                </p>
              )}
            </div>

            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              {item.desc}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border-color/80 bg-primary-bg/75 p-5 md:p-6 @4xl:col-span-5">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-light-bronze">
                Key Focus &amp; Deliverables
              </span>
              <ul className="mt-3 space-y-2.5">
                {item.highlights.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs md:text-sm text-gray-text"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-light-bronze"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {item.destination && (
              <div className="border-t border-border-color/60 pt-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-bronze to-light-bronze px-5 py-2.5 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white shadow-md shadow-bronze/20 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-bronze/30">
                  <span>{item.linkText || "Google Profile"}</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

function PortfolioCard({ item }: { item: PortfolioItem }) {
  if (item.featured) {
    return <FlagshipPortfolioCard item={item} />;
  }

  const content = (
    <div className="relative z-10 flex h-full flex-col justify-between">
      <div>
        {/* Top Bar: Client Logo + Status/External Link Indicator */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-color bg-white shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-bronze/50">
            <Image
              src={item.logo}
              alt={`${item.name} logo`}
              width={48}
              height={48}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            {item.status && (
              <span className="inline-flex items-center rounded-full border border-champagne/40 bg-champagne/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-champagne">
                {item.status}
              </span>
            )}

            {item.destination && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-color bg-secondary-bg px-3 py-1.5 text-xs text-gray-text transition-colors group-hover:border-bronze/50 group-hover:text-heading">
                <span className="text-[11px] font-medium">
                  {item.linkText || "View"}
                </span>
                <ArrowUpRight
                  size={13}
                  className="text-light-bronze transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            )}
          </div>
        </div>

        {/* Website Front Page Deliverable Mockup Window */}
        {item.previewImage && (
          <div className="mt-5 overflow-hidden rounded-xl border border-border-color bg-primary-bg/90 shadow-md transition-all duration-300 group-hover:border-bronze/40 group-hover:shadow-lg group-hover:shadow-bronze/10">
            {/* Browser Header Bar */}
            <div className="flex items-center justify-between border-b border-border-color/60 bg-secondary-bg/90 px-3 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56] ring-1 ring-[#E0443E]/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E] ring-1 ring-[#DEA123]/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F] ring-1 ring-[#1AAB29]/60" />
              </div>
              <div className="flex items-center gap-1.5 rounded-md bg-primary-bg/80 px-2 py-0.5 text-[10px] font-mono text-gray-text/75">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
                <span className="truncate max-w-[130px] sm:max-w-[170px]">
                  {item.destination ? new URL(item.destination).hostname.replace(/^www\./, "") : ""}
                </span>
              </div>
              <div className="w-5" />
            </div>

            {/* Front Page Viewport */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-bg">
              <Image
                src={item.previewImage}
                alt={`${item.name} website front page preview`}
                width={640}
                height={400}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary-bg/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          </div>
        )}

        {/* Category & Title */}
        <div className="mt-5">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-light-bronze">
            {item.sector}
          </span>
          <h3 className="mt-1 text-xl font-heading font-bold text-heading transition-colors group-hover:text-white">
            {item.name}
          </h3>
        </div>

        {/* Description */}
        <p className="mt-3 text-xs md:text-sm leading-relaxed text-gray-text">
          {item.desc}
        </p>
      </div>

      {/* Focus & Deliverables */}
      {item.highlights && item.highlights.length > 0 && (
        <div className="mt-6 border-t border-border-color/60 pt-4">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-light-bronze/90">
            Key Focus &amp; Deliverables
          </span>
          <ul className="mt-2.5 space-y-1.5">
            {item.highlights.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-gray-text"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const cardClasses =
    "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-color bg-secondary-bg/70 p-6 md:p-8 transition-all duration-300 hover:border-bronze/50 hover:shadow-lg hover:shadow-bronze/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-bronze";

  return item.destination ? (
    <a
      href={item.destination}
      target="_blank"
      rel="noopener noreferrer"
      className={cardClasses}
      aria-label={`${item.linkAriaLabel || `Visit ${item.name}`} (opens in new tab)`}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-bronze/5 blur-3xl transition-all duration-300 group-hover:bg-bronze/15" />
      {content}
    </a>
  ) : (
    <div className={cardClasses}>
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-bronze/5 blur-3xl transition-all duration-300 group-hover:bg-bronze/15" />
      {content}
    </div>
  );
}

export default function CaseStudiesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.spotmybusiness.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolio",
        item: "https://www.spotmybusiness.in/case-studies",
      },
    ],
  };

  return (
    <main className="bg-primary-bg text-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-12 md:px-12 md:pt-32 md:pb-16">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-sm text-gray-text">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-gray-text/70">
            <li>
              <Link
                href="/"
                className="hover:text-light-bronze transition-colors"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-gray-text/40">
              →
            </li>
            <li aria-current="page" className="text-light-bronze font-medium">
              Portfolio
            </li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-3xl py-12 md:py-16">
          <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-light-bronze">
            OUR PORTFOLIO
          </span>
          <h1 className="mt-4 text-4xl font-heading font-bold leading-tight md:text-6xl text-heading">
            Our Work. Your Next Growth Story.
          </h1>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-gray-text">
            Explore how Spot My Business brings together local search
            optimization, website experiences, and search visibility to help
            businesses strengthen their digital presence.
          </p>
        </section>

        {/* Section One: Google Business Profile */}
        <section id="gbp-portfolio" className="border-t border-border-color py-14 md:py-18 scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-light-bronze">
                Local Presence
              </span>
              <h2 className="mt-2 text-2xl font-heading font-bold text-heading md:text-3xl">
                Google Business Profile Optimization
              </h2>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-text">
                Discover the businesses whose Google Business Profiles we
                manage or optimize to help strengthen their local search
                presence and business information.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-2.5 text-xs font-heading font-bold uppercase tracking-[0.2em] text-heading transition-all duration-300 hover:shadow-lg hover:shadow-bronze/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-bronze"
              >
                Build Now
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gbpClients.map((client) => (
              <PortfolioCard key={client.id} item={client} />
            ))}
          </div>
        </section>

        {/* Section Two: Website Design */}
        <section id="web-design-portfolio" className="border-t border-border-color py-14 md:py-18 scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-light-bronze">
                Web Engineering
              </span>
              <h2 className="mt-2 text-2xl font-heading font-bold text-heading md:text-3xl">
                Website Design &amp; Development
              </h2>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-text">
                Explore websites built to give businesses a distinctive online
                presence, with an emphasis on usability, relevant functionality,
                and a better experience for visitors.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-2.5 text-xs font-heading font-bold uppercase tracking-[0.2em] text-heading transition-all duration-300 hover:shadow-lg hover:shadow-bronze/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-bronze"
              >
                Audit Now
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {webDesignClients.map((client) => (
              <PortfolioCard key={client.id} item={client} />
            ))}
          </div>
        </section>

        {/* Section Three: Google Search Console */}
        <section id="gsc-portfolio" className="border-t border-border-color py-14 md:py-18 scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-light-bronze">
                Search Performance &amp; Monitoring
              </span>
              <h2 className="mt-2 text-2xl font-heading font-bold text-heading md:text-3xl">
                Google Search Console Optimization
              </h2>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-text">
                Explore our search performance and website monitoring projects,
                with an emphasis on understanding search visibility, identifying
                opportunities, and improving the technical foundations of
                organic search.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-2.5 text-xs font-heading font-bold uppercase tracking-[0.2em] text-heading transition-all duration-300 hover:shadow-lg hover:shadow-bronze/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-bronze"
              >
                Optimize Now
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gscClients.map((client) => (
              <PortfolioCard key={client.id} item={client} />
            ))}
          </div>
        </section>

        {/* Closing Consultation CTA */}
        <section className="border-t border-border-color pt-14 md:pt-18">
          <div className="relative overflow-hidden rounded-2xl border border-border-color bg-secondary-bg/80 p-8 md:p-12">
            <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-bronze/10 blur-[90px]" />
            <div className="relative z-10 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-light-bronze">
                Start Your Engagement
              </span>
              <h2 className="mt-3 text-2xl font-heading font-bold text-heading md:text-4xl">
                Ready to Discuss Your Business Goals?
              </h2>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-gray-text">
                Tell us about your business, current digital footprint, and
                local market goals. We will review your Google Business Profile,
                website usability, or organic search foundations with honest
                recommendations and without unrealistic guarantees.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-bronze to-light-bronze px-8 py-3.5 text-xs font-heading font-bold uppercase tracking-[0.2em] text-heading transition-all duration-300 hover:shadow-lg hover:shadow-bronze/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-bronze"
                >
                  Contact Spot My Business
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
