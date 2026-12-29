export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  targetPillar: string;
  targetServiceUrl: string;
  publishDate: string;
  modifiedDate: string;
  readTime: string;
  status?: "published" | "draft";
  keywords?: string[];
  relatedSlugs?: string[];
  author: {
    name: string;
    role: string;
    qualification: string;
    linkedin: string;
  };
  excerpt: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImages: string[];
  featured: boolean;
  keyHighlights: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-google-business-profile-not-publicly-visible",
    title:
      "Why Is My Google Business Profile Not Publicly Visible? 6 Causes & Exact Fixes (2026 Guide)",
    metaTitle: "Why Is My Business Not Publicly Visible on Google? [2026]",
    metaDescription:
      "Seeing 'Your business is not visible to customers' or missing on Google Maps? Diagnose all 6 causes—from stuck 5-day verification to local plaza filters.",
    category: "Google Maps & Local SEO",
    targetPillar: "Google Maps Visibility & Verification Diagnostics",
    targetServiceUrl: "/services/google-maps-seo",
    publishDate: "2026-12-29",
    modifiedDate: "2026-12-29",
    readTime: "12 min read",
    status: "published",
    keywords: [
      "why is my business not publicly visible on google",
      "your business is not visible to customers google business profile",
      "google business profile stuck processing verification 5 days",
      "verified google business profile not showing up on google maps",
      "google maps same building commercial plaza local filter india",
    ],
    relatedSlugs: [
      "google-maps-seo-service-area-businesses",
      "recover-removed-lost-permanently-closed-gbp",
      "fix-suspended-google-business-profile-india",
    ],
    author: {
      name: "Srijan Seal",
      role: "Co-Founder & Search Architecture Lead",
      qualification: "Jadavpur University",
      linkedin: "https://www.linkedin.com/in/srijan-seal-2055b43a5",
    },
    excerpt:
      "Seeing 'Your business is not visible to customers'—or verified on your dashboard yet invisible on Google Maps? Run our 60-second 3-test Incognito check to diagnose all 6 root causes, unstick verification processing past 5 business days, and break out of Indian commercial plaza Maps filters without triggering re-verification loops.",
    heroImage: "/images/blog/gbp-not-publicly-visible-6-causes-radar-2026.webp",
    heroImageAlt:
      "6-Cause Google Business Profile Public Visibility Diagnostic Radar Separating Hidden Verification States From Live Maps Filters in 2026",
    secondaryImages: ["/images/blog/gbp-visibility-recovery-pipeline-sync-filter-2026.webp"],
    featured: true,
    keyHighlights: [
      "60-second 3-test Incognito diagnostic separating hidden profiles from live-but-filtered listings",
      "Exact 4-step escalation playbook when video verification stalls past 5 business days",
      "How Indian clinics, offices & storefronts beat same-building commercial plaza pin-folding",
    ],
  },
  {
    slug: "on-page-website-seo-semantic-html-schema",
    title:
      "On-Page & Technical Website SEO in 2026: Semantic HTML, Internal Linking & Unified Schema Architecture",
    metaTitle: "On-Page Website SEO: Semantic HTML & Schema Guide [2026]",
    metaDescription:
      "Master 2026 on-page & technical Website SEO: semantic HTML5, SSR vs. CSR, hub-and-spoke internal links, canonicals & unified @graph JSON-LD schema.",
    category: "Website Engineering & Pricing",
    targetPillar: "Technical & On-Page Website SEO",
    targetServiceUrl: "/services/website-seo",
    publishDate: "2026-12-26",
    modifiedDate: "2026-12-26",
    readTime: "12 min read",
    status: "published",
    keywords: [
      "on-page website seo guide 2026",
      "semantic html5 seo ssr vs csr",
      "unified @graph json-ld schema architecture",
      "hub and spoke internal linking stop cannibalization",
      "technical website seo checklist india",
    ],
    relatedSlugs: [
      "google-search-console-audit-ctr-indexation",
      "core-web-vitals-lcp-inp-cls-business-guide",
      "ai-search-optimization-geo-vs-aeo-vs-seo",
    ],
    author: {
      name: "Sagnik Bhaskar",
      role: "Co-Founder & Web Engineering Lead",
      qualification: "Kalyani Government Engineering College",
      linkedin: "https://www.linkedin.com/in/sagnik-bhaskar-2b42b93a6",
    },
    excerpt:
      "Forget green SEO plugin dots and outdated meta keyword myths. Learn how server-rendered semantic HTML5, one-intent-per-URL canonical discipline, 3-click hub-and-spoke internal linking, and unified @graph JSON-LD schema get commercial pages indexed and understood cleanly in 2026.",
    heroImage: "/images/blog/on-page-seo-semantic-html-schema-blueprint-2026.webp",
    heroImageAlt:
      "Architectural Blueprint Showing Server-Rendered Semantic HTML5 Landmarks Paired With a Unified @graph JSON-LD Schema Entity Graph in 2026",
    secondaryImages: ["/images/blog/internal-linking-hub-spoke-vs-cannibalization-2026.webp"],
    featured: true,
    keyHighlights: [
      "6-element semantic HTML5 & SSR reference table covering titles, canonicals, H1–H3 & crawlable anchors",
      "Unified @graph JSON-LD entity pattern + honest 2026 guidance on Google's May 2026 FAQ rich result retirement",
      "3-click hub-and-spoke internal linking model + 10-point pre-publish technical SEO launch checklist",
    ],
  },
  {
    slug: "recover-removed-lost-permanently-closed-gbp",
    title:
      "Why Was My Google Business Profile Removed, Lost, or Marked 'Permanently Closed'? (2026 Fix Guide)",
    metaTitle: "GBP Removed, Lost, or 'Permanently Closed'? 2026 Fix Guide",
    metaDescription:
      "Google Business Profile removed, lost from your dashboard, or wrongly marked 'Permanently Closed'? Follow 2026 triage, Profile ID recovery & reopen fixes.",
    category: "Google Business Profile",
    targetPillar: "Google Business Profile Recovery & Edit Defence",
    targetServiceUrl: "/services/google-business-profile-optimization",
    publishDate: "2026-12-22",
    modifiedDate: "2026-12-22",
    readTime: "12 min read",
    status: "published",
    keywords: [
      "why was my google business profile removed",
      "why did google permanently close my business",
      "how to recover a lost google business profile",
      "reopen permanently closed google business profile reverts",
      "find vanished google business profile id from email",
    ],
    relatedSlugs: [
      "recover-suspended-google-account-gbp-access",
      "fix-suspended-google-business-profile-india",
      "google-business-profile-optimization-checklist",
    ],
    author: {
      name: "Swapnonil Nath",
      role: "Co-Founder & Local Growth Lead",
      qualification: "Indian Institute of Technology Kharagpur",
      linkedin: "https://www.linkedin.com/in/swapnonil-nath-gmb-expert/",
    },
    excerpt:
      "Did your Google Business Profile vanish from your dashboard, disappear off Maps, or suddenly show 'Permanently Closed' while you are open? Run our 30-second 2×2 diagnostic check, extract a hidden Business Profile ID from past Google emails, stop automated closed reverts, and reclaim ownership without creating a risky duplicate listing.",
    heroImage: "/images/blog/gbp-removed-lost-permanently-closed-triage-2026.webp",
    heroImageAlt:
      "2x2 Diagnostic Quadrant Matrix Separating Removed, Lost, Suspended, and Wrongly Permanently Closed Google Business Profiles in 2026",
    secondaryImages: ["/images/blog/gbp-reopen-closed-profile-and-id-recovery-2026.webp"],
    featured: true,
    keyHighlights: [
      "2×2 Dashboard vs. Incognito Maps check to diagnose Q1–Q4 disappearances before editing",
      "4-step anti-revert reopen workflow for wrongly 'Permanently Closed' Indian listings + relocation rule",
      "Forensic Gmail trick to pull your vanished Business Profile ID + 5-minute weekly edit-defence checklist",
    ],
  },
  {
    slug: "recover-suspended-google-account-gbp-access",
    title:
      "How to Recover a Suspended Google Account & Protect Your Google Business Profile Ownership (2026 Guide)",
    metaTitle: "Recover a Suspended Google Account & GBP Access [2026]",
    metaDescription:
      "Disabled Gmail or Google Account locking your Business Profile or Search Console? Follow official 2026 recovery steps, 3/7-day ownership rules & prevention.",
    category: "Google Business Profile",
    targetPillar: "Google Business Profile Optimization & Account Governance",
    targetServiceUrl: "/services/google-business-profile-optimization",
    publishDate: "2026-12-18",
    modifiedDate: "2026-12-18",
    readTime: "13 min read",
    status: "published",
    keywords: [
      "recover suspended google account business profile",
      "disabled gmail account appeal google support",
      "google business profile cascade suspension restricted user",
      "how to prevent google account suspension india",
      "gbp request ownership 3 day 7 day rule",
    ],
    relatedSlugs: [
      "fix-suspended-google-business-profile-india",
      "google-review-management-response-workflow",
      "google-search-console-audit-ctr-indexation",
    ],
    author: {
      name: "Sagnik Bhaskar",
      role: "Co-Founder & Web Engineering Lead",
      qualification: "Kalyani Government Engineering College",
      linkedin: "https://www.linkedin.com/in/sagnik-bhaskar-2b42b93a6",
    },
    excerpt:
      "When a business owner's Gmail or Workspace account gets disabled or restricted, Google Business Profile, Search Console, and Maps access can lock up overnight. Follow all three official recovery tracks (max 2 consumer appeals, 7-day cascade detachment, and 3-day ownership claims) plus our 6-layer prevention shield.",
    heroImage: "/images/blog/recover-suspended-google-account-gbp-2026.webp",
    heroImageAlt:
      "Three Official 2026 Recovery Tracks for a Suspended Google Account and Linked Google Business Profile",
    secondaryImages: ["/images/blog/prevent-google-account-gbp-suspension-fortress.webp"],
    featured: true,
    keyHighlights: [
      "Official disabled Gmail (max 2 appeals) vs. Workspace Admin Console recovery steps",
      "Untangling cascade GBP suspensions via myaccount.google.com/restrictions & 7-day rule",
      "6-layer prevention fortress: dual owners, role separation, 2SV & 90-day access audits",
    ],
  },
  {
    slug: "google-search-console-audit-ctr-indexation",
    title:
      "Google Search Console Audit Guide: Fixing Indexing Gaps & Turning High Impressions Into Calls",
    metaTitle: "Google Search Console Audit Guide: Indexing & CTR [2026]",
    metaDescription:
      "Fix Google Search Console indexing gaps (Discovered vs. Crawled not indexed), avoid Validate Fix traps & turn Positions 4–15 impressions into local calls.",
    category: "Website Engineering & Pricing",
    targetPillar: "Google Search Console Management & Technical SEO",
    targetServiceUrl: "/services/google-search-console-management",
    publishDate: "2026-12-15",
    modifiedDate: "2026-12-15",
    readTime: "13 min read",
    status: "published",
    keywords: [
      "google search console audit guide india",
      "discovered currently not indexed vs crawled currently not indexed",
      "high impressions low ctr google search console fix",
      "google search console page indexing report explained",
      "image sitemap canonical ownership google images",
    ],
    relatedSlugs: [
      "core-web-vitals-lcp-inp-cls-business-guide",
      "local-seo-strategy-kolkata-indian-businesses",
      "ai-search-optimization-geo-vs-aeo-vs-seo",
    ],
    author: {
      name: "Srijan Seal",
      role: "Co-Founder & Search Architecture Lead",
      qualification: "Jadavpur University",
      linkedin: "https://www.linkedin.com/in/srijan-seal-2055b43a5",
    },
    excerpt:
      "Stop panicking over normal redirect and noindex exclusions in Google Search Console. Learn how to triage all 8 Page Indexing statuses, resolve 'Discovered' vs. 'Crawled – currently not indexed' bottlenecks, map canonical image ownership, and convert Positions 4–15 impressions into real phone and WhatsApp enquiries.",
    heroImage: "/images/blog/gsc-page-indexing-diagnostic-matrix-2026.webp",
    heroImageAlt:
      "Google Search Console Page Indexing Diagnostic Matrix Separating Healthy Exclusions From Actionable Bottlenecks in 2026",
    secondaryImages: ["/images/blog/gsc-high-impressions-low-ctr-funnel-2026.webp"],
    featured: true,
    keyHighlights: [
      "8-status GSC Page Indexing matrix: healthy redirects/noindex vs. real blockers",
      "Positions 4–15 striking-distance CTR playbook with 4 Indian local SERP rewrites",
      "Sitemap hygiene, image ownership routing & a 30-minute monthly GSC routine",
    ],
  },
  {
    slug: "google-review-management-response-workflow",
    title:
      "How to Get & Respond to Google Reviews Ethically in India: Workflows for Maps & Gemini AI",
    metaTitle: "Ethical Google Review Workflow in India: Maps & AI [2026]",
    metaDescription:
      "Learn how to get and reply to Google reviews ethically in India. Avoid fake-engagement bans, build Maps Place Topics & use copy-ready owner reply templates.",
    category: "Google Business Profile",
    targetPillar: "Reputation Management & Google Reviews",
    targetServiceUrl: "/services/reputation-management",
    publishDate: "2026-12-07",
    modifiedDate: "2026-12-07",
    readTime: "12 min read",
    status: "published",
    keywords: [
      "how to get google reviews ethically india",
      "google business profile review policy fake engagement",
      "how to respond to negative google reviews templates",
      "google reviews maps ranking gemini ai",
      "reputation management workflow kolkata india",
    ],
    relatedSlugs: [
      "google-business-profile-optimization-checklist",
      "fix-suspended-google-business-profile-india",
      "ai-search-optimization-geo-vs-aeo-vs-seo",
    ],
    author: {
      name: "Swapnonil Nath",
      role: "Co-Founder & Local Growth Lead",
      qualification: "Indian Institute of Technology Kharagpur",
      linkedin: "https://www.linkedin.com/in/swapnonil-nath-gmb-expert/",
    },
    excerpt:
      "Discounts for 5-star ratings, review gating, and reception Wi-Fi bursts now trigger review sweeps, 30+ day locks, and public warning banners in India. Follow this policy-safe 4-step WhatsApp/QR workflow, 24–48h owner reply playbook, and copy-ready templates built for Google Maps and Gemini AI.",
    heroImage: "/images/blog/google-review-policy-safe-workflow-india.webp",
    heroImageAlt:
      "Policy-Safe Google Review and Response Workflow Diagram for Indian Local Businesses in 2026",
    secondaryImages: ["/images/blog/review-signals-maps-gemini-ai-2026.webp"],
    featured: true,
    keyHighlights: [
      "Avoid Google's 6 fake-engagement traps that trigger sweeps, locks & public warning banners",
      "4-step WhatsApp & QR post-service workflow tailored for clinics, coaching, movers & storefronts",
      "24–48h owner response playbook with 4 adaptable templates + official spam reporting workflow",
    ],
  },
  {
    slug: "core-web-vitals-lcp-inp-cls-business-guide",
    title:
      "Core Web Vitals in Plain English: What LCP, INP, and CLS Measure—and What Actually Fixes Slow Mobile Pages",
    metaTitle: "Core Web Vitals Explained: LCP, INP & CLS [2026 Guide]",
    metaDescription:
      "Understand LCP (≤2.5s), INP (≤200ms), and CLS (≤0.1). Learn why PageSpeed lab scores differ from CrUX field data and how to fix slow mobile pages.",
    category: "Website Engineering & Pricing",
    targetPillar: "Website Performance & Core Web Vitals",
    targetServiceUrl: "/services/website-performance",
    publishDate: "2026-12-04",
    modifiedDate: "2026-12-04",
    readTime: "11 min read",
    status: "published",
    keywords: [
      "core web vitals lcp inp cls explained",
      "how to fix poor inp and lcp on mobile",
      "75th percentile rule core web vitals",
      "lab data vs field data pagespeed insights",
      "website performance optimization india",
    ],
    relatedSlugs: [
      "website-development-price-comparison-india",
      "ai-search-optimization-geo-vs-aeo-vs-seo",
      "kolkata-local-seo-checklist-clinics-coaching-movers",
    ],
    author: {
      name: "Sagnik Bhaskar",
      role: "Co-Founder & Web Engineering Lead",
      qualification: "Kalyani Government Engineering College",
      linkedin: "https://www.linkedin.com/in/sagnik-bhaskar-2b42b93a6",
    },
    excerpt:
      "Stop chasing synthetic desktop 99+ PageSpeed screenshots while real mobile visitors bounce. Learn what LCP (≤2.5s), INP (≤200ms), and CLS (≤0.1) measure at the 75th percentile, why lab data differs from Search Console CrUX field data, and the 4 engineering fixes that actually speed up mobile sites.",
    heroImage: "/images/blog/core-web-vitals-thresholds-2026.webp",
    heroImageAlt:
      "2026 Core Web Vitals Thresholds Diagram for LCP, INP, and CLS at the 75th Percentile",
    secondaryImages: ["/images/blog/lab-vs-crux-75th-percentile-diagnostic.webp"],
    featured: true,
    keyHighlights: [
      "Official web.dev thresholds: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 & TTFB ≤0.8s",
      "Why 67.5% Good LCP fails overall Search Console CrUX even with 95%+ INP & CLS",
      "4 durable engineering fixes for Indian 4G/5G mobile networks without vanity gimmicks",
    ],
  },
  {
    slug: "kolkata-local-seo-checklist-clinics-coaching-movers",
    title:
      "Google Maps & Local SEO Checklist for Clinics, Coaching Centers & Movers in Kolkata",
    metaTitle: "Kolkata Local SEO Checklist: Clinics, Coaching & Movers",
    metaDescription:
      "Actionable Google Maps & Local SEO checklist for Kolkata clinics, coaching institutes, and packers & movers. Align categories, NAP, reviews & locality pages.",
    category: "Google Maps & Local SEO",
    targetPillar: "Local SEO & Google Maps SEO",
    targetServiceUrl: "/services/local-seo",
    publishDate: "2026-11-30",
    modifiedDate: "2026-11-30",
    readTime: "13 min read",
    status: "published",
    keywords: [
      "local seo checklist kolkata",
      "google maps seo for clinics kolkata",
      "coaching center local seo kolkata",
      "packers and movers seo kolkata",
      "kolkata near me search optimization",
    ],
    relatedSlugs: [
      "fix-suspended-google-business-profile-india",
      "local-seo-strategy-kolkata-indian-businesses",
      "google-maps-seo-service-area-businesses",
    ],
    author: {
      name: "Swapnonil Nath",
      role: "Co-Founder & Local Visibility Lead",
      qualification: "IIT Kharagpur",
      linkedin: "https://www.linkedin.com/in/swapnonil-nath-gmb-expert/",
    },
    excerpt:
      "Why generic city-wide SEO fails in Kolkata's dense neighborhoods—and how clinics, academic coaching centers, and packers & movers configure GBP categories, Storefront vs. SAB rules, anti-doorway corridor pages, and ≥3.5★ reviews to win local calls.",
    heroImage: "/images/blog/kolkata-local-seo-3-verticals-2026.webp",
    heroImageAlt:
      "Google Maps and Local SEO Checklist comparing Clinics, Coaching Centers, and Packers and Movers in Kolkata",
    secondaryImages: ["/images/blog/kolkata-micro-market-nap-playbook.webp"],
    featured: true,
    keyHighlights: [
      "6-point universal Kolkata Local SEO foundation & Indian directory NAP rules",
      "3-vertical matrix for Kolkata Clinics, Coaching Centers & Packers & Movers",
      "5 high-intent Kolkata corridor playbooks + Science Squad & Bharat Relocators proof",
    ],
  },
  {
    slug: "fix-suspended-google-business-profile-india",
    title:
      "How to Fix a Suspended Google Business Profile in India: Video Verification & Reinstatement Checklist",
    metaTitle: "Fix a Suspended Google Business Profile in India [2026]",
    metaDescription:
      "Suspended Google Business Profile in India? Follow our 2026 reinstatement checklist covering GST/Udyam proof, the 60-minute appeal window & video verification.",
    category: "Google Business Profile",
    targetPillar: "Google Business Profile Optimization",
    targetServiceUrl: "/services/google-business-profile-optimization",
    publishDate: "2026-11-25",
    modifiedDate: "2026-11-25",
    readTime: "13 min read",
    status: "published",
    keywords: [
      "suspended google business profile india",
      "gbp video verification checklist",
      "google business profile reinstatement india",
      "gbp 60 minute appeal window",
      "gst certificate gbp appeal",
    ],
    relatedSlugs: [
      "google-business-profile-optimization-checklist",
      "google-maps-seo-service-area-businesses",
      "why-your-google-business-profile-isnt-getting-calls-in-kolkata",
    ],
    author: {
      name: "Swapnonil Nath",
      role: "Co-Founder & Local Visibility Lead",
      qualification: "IIT Kharagpur",
      linkedin: "https://www.linkedin.com/in/swapnonil-nath-gmb-expert/",
    },
    excerpt:
      "Suspended Google Business Profile stopping local phone inquiries? Follow our policy-aligned 2026 Indian reinstatement playbook covering common suspension triggers, exact GST/Trade License/utility proofs, Google's 60-minute appeal window, and a 3-pillar live video verification shot list.",
    heroImage: "/images/blog/gbp-suspension-reinstatement-roadmap-india-2026.webp",
    heroImageAlt:
      "5-Step Suspended Google Business Profile Reinstatement Roadmap for Indian Businesses in 2026",
    secondaryImages: ["/images/blog/gbp-video-verification-3-pillars-india.webp"],
    featured: true,
    keyHighlights: [
      "7 top GBP suspension triggers in India & pre-appeal guideline fixes",
      "Indian evidence matrix: GST, Trade License, Udyam & utility bill 1:1 NAP rules",
      "Storefront vs. Service-Area Business (SAB) 1-take live video verification script",
    ],
  },
  {
    slug: "website-development-price-comparison-india",
    title:
      "Website Development Price Comparison in India: Freelancer vs Agency vs DIY Website Builders (2026 Guide)",
    metaTitle: "Website Development Cost in India [2026 Price Comparison]",
    metaDescription:
      "Compare 2026 website development prices in India across DIY builders, freelancers, and agencies. Includes INR ranges, 18% GST, Shopify fees, and Kolkata rates.",
    category: "Website Engineering & Pricing",
    targetPillar: "Website Development & Management",
    targetServiceUrl: "/services/website-development",
    publishDate: "2026-11-22",
    modifiedDate: "2026-11-22",
    readTime: "14 min read",
    status: "published",
    keywords: [
      "website development cost in india",
      "freelancer vs agency website india",
      "diy website builder cost india",
      "website design cost in kolkata",
      "shopify pricing india",
      "website maintenance cost india",
    ],
    relatedSlugs: [
      "ai-search-optimization-geo-vs-aeo-vs-seo",
      "local-seo-strategy-kolkata-indian-businesses",
      "google-business-profile-optimization-checklist",
    ],
    author: {
      name: "Sagnik Bhaskar",
      role: "Co-Founder & Web Engineering Lead",
      qualification: "Kalyani Government Engineering College",
      linkedin: "https://www.linkedin.com/in/sagnik-bhaskar-2b42b93a6",
    },
    excerpt:
      "Why do two quotes for the same business website in India differ by 10x—from ₹12,000 to ₹1,20,000+? Compare verified 2026 INR pricing across DIY builders (Shopify, Webflow, Wix, WordPress.com), freelancers, and boutique agencies, plus 18% GST, hidden recurring fees, and Kolkata vs. metro rates.",
    heroImage: "/images/blog/website-development-cost-india-2026.webp",
    heroImageAlt:
      "2026 Website Development Price Comparison in India across DIY Builders, Freelancers, Boutique Agencies, and Mid-Sized Agencies",
    secondaryImages: ["/images/blog/shopify-gst-hidden-costs-india-2026.webp"],
    featured: true,
    keyHighlights: [
      "Verified 2026 INR tiers across 49 vendor rate cards, SaaS checkouts & agency audits",
      "Hidden cost math: 18% GST (SAC 998314), Shopify 4.36% fee stacking & Year-1 TCO",
      "Kolkata & West Bengal vs. Bengaluru, Mumbai & Delhi-NCR rate benchmarks",
    ],
  },
  {
    slug: "ai-search-optimization-geo-vs-aeo-vs-seo",
    title:
      "AI Search Optimization Explained: How GEO, AEO, and Traditional SEO Work Together in 2026",
    metaTitle: "GEO vs. AEO vs. SEO: AI Search Guide [2026 Data Study]",
    metaDescription:
      "What is the difference between GEO, AEO, and traditional SEO? See 2026 ranking weights for ChatGPT, Gemini, and Claude—and how to structure brand entities.",
    category: "AI Search (GEO & AEO)",
    targetPillar: "AI Search Optimization (GEO & AEO)",
    targetServiceUrl: "/services/ai-search-optimization",
    publishDate: "2026-11-14",
    modifiedDate: "2026-11-18",
    readTime: "13 min read",
    status: "published",
    keywords: [
      "generative engine optimization",
      "geo vs aeo vs seo",
      "ai search optimization",
      "chatgpt gemini local business ranking",
    ],
    relatedSlugs: [
      "website-development-price-comparison-india",
      "local-seo-strategy-kolkata-indian-businesses",
      "google-business-profile-optimization-checklist",
    ],
    author: {
      name: "Srijan Seal",
      role: "Co-Founder & Search Architecture Lead",
      qualification: "Jadavpur University",
      linkedin: "https://www.linkedin.com/in/srijan-seal-2055b43a5",
    },
    excerpt:
      "Decision-makers increasingly ask ChatGPT, Google Gemini, Perplexity, and Claude for vendor recommendations—yet generative engines do not guess in a vacuum. Explore 2026 empirical retrieval weights across 13,604 queries, Gemini's 3.5-star exclusion filter, and our 4-pillar GEO/AEO architecture.",
    heroImage: "/images/blog/geo-vs-aeo-vs-seo-architecture-2026.webp",
    heroImageAlt:
      "Diagram comparing Traditional SEO, Answer Engine Optimization AEO, and Generative Engine Optimization GEO",
    secondaryImages: ["/images/blog/generative-ai-local-ranking-weights-2026.webp"],
    featured: true,
    keyHighlights: [
      "First Page Sage Oct 2026 RAG study (ChatGPT 52.1%, Gemini 26.9%, Claude 10.6%)",
      "Gemini Local's 38% review weighting & strict 3.5-star minimum rating cutoff",
      "3-column GEO vs. AEO vs. SEO matrix & 4-pillar entity schema playbook",
    ],
  },
  {
    slug: "local-seo-strategy-kolkata-indian-businesses",
    title:
      'Local & Hyperlocal SEO Strategy in Kolkata and India: Connecting Your Website to "Near Me" Searches',
    metaTitle: "Local SEO Strategy for Indian Businesses [5-Step Guide]",
    metaDescription:
      "Build durable local search visibility without doorway spam. Follow our 5-step Local SEO framework for Kolkata and Indian local markets in 2026.",
    category: "Google Maps & Local SEO",
    targetPillar: "Local SEO",
    targetServiceUrl: "/services/local-seo",
    publishDate: "2026-11-11",
    modifiedDate: "2026-11-18",
    readTime: "12 min read",
    status: "published",
    keywords: [
      "local seo kolkata",
      "hyperlocal seo india",
      "near me searches",
      "anti doorway location pages",
    ],
    relatedSlugs: [
      "google-maps-seo-service-area-businesses",
      "google-business-profile-optimization-checklist",
      "ai-search-optimization-geo-vs-aeo-vs-seo",
    ],
    author: {
      name: "Swapnonil Nath",
      role: "Co-Founder & Local Visibility Lead",
      qualification: "IIT Kharagpur",
      linkedin: "https://www.linkedin.com/in/swapnonil-nath-gmb-expert/",
    },
    excerpt:
      "City-wide keywords in India are saturated, while hyperlocal neighborhood and 'near me' searches carry immediate buyer intent. Learn our 5-step Local SEO system for connecting your website, service-area pages, and local citations across Kolkata and Indian markets—without thin doorway spam.",
    heroImage: "/images/blog/local-seo-5-step-strategy-india.webp",
    heroImageAlt:
      "5-Step Local SEO Strategy Diagram connecting Website, Google Business Profile, and Maps",
    secondaryImages: [
      "/images/blog/authentic-location-page-vs-doorway.webp",
      "/images/portfolio/bharat-relocators-preview.webp",
    ],
    featured: true,
    keyHighlights: [
      "Hyperlocal neighborhood intent vs. city-wide keywords across Kolkata & Indian metros",
      "Anti-doorway landing page architecture (Nayak Decorators Behala & Republic Packers)",
      "5-step website-centered Local SEO process + NAP & Indian citation verification",
    ],
  },
  {
    slug: "google-maps-seo-service-area-businesses",
    title:
      "Google Maps SEO for Storefront and Service-Area Businesses: Pin Accuracy, Boundaries, and Local Pack Signals",
    metaTitle: "Google Maps SEO: Storefront vs Service-Area [2026 Guide]",
    metaDescription:
      "Learn how Google Maps SEO works for storefronts vs. service-area businesses. Align map pins, service boundaries, and local pack ranking signals.",
    category: "Google Maps & Local SEO",
    targetPillar: "Google Maps SEO",
    targetServiceUrl: "/services/google-maps-seo",
    publishDate: "2026-11-08",
    modifiedDate: "2026-11-18",
    readTime: "11 min read",
    status: "published",
    keywords: [
      "google maps seo",
      "service area business gbp",
      "storefront vs sab",
      "local pack ranking",
    ],
    relatedSlugs: [
      "local-seo-strategy-kolkata-indian-businesses",
      "google-business-profile-optimization-checklist",
      "why-your-google-business-profile-isnt-getting-calls-in-kolkata",
    ],
    author: {
      name: "Swapnonil Nath",
      role: "Co-Founder & Local Visibility Lead",
      qualification: "IIT Kharagpur",
      linkedin: "https://www.linkedin.com/in/swapnonil-nath-gmb-expert/",
    },
    excerpt:
      "Why do some local businesses rank at the top of the Google Maps 3-Pack while others disappear outside a 1 km radius? Discover the technical differences between Storefront map pins and Service-Area Business (SAB) boundaries, proximity centroid rules, and how to align your website location signals.",
    heroImage: "/images/blog/google-maps-seo-storefront-vs-sab.webp",
    heroImageAlt:
      "Google Maps SEO comparison between storefront pin and service-area boundary",
    secondaryImages: [
      "/images/blog/storefront-vs-sab-conversion-flow.webp",
      "/images/portfolio/science-squad-preview.webp",
    ],
    featured: true,
    keyHighlights: [
      "Storefront rooftop pin calibration vs. Service-Area Business (SAB) boundary rules",
      "6-parameter technical configuration matrix & Google 2-hour drive-radius compliance",
      "Documented conversion flows: Science Squad (Dankuni), Bharat Relocators & Nayak Decorators",
    ],
  },
  {
    slug: "google-business-profile-optimization-checklist",
    title:
      "Google Business Profile Optimization Checklist: 9 Practical Steps for Accurate Local Discovery",
    metaTitle: "Google Business Profile Optimization [2026 Checklist]",
    metaDescription:
      "Audit and optimize your Google Business Profile with our 9-step checklist. Align categories, service menus, NAP accuracy, and reviews in 2026.",
    category: "Google Business Profile",
    targetPillar: "Google Business Profile Optimization",
    targetServiceUrl: "/services/google-business-profile-optimization",
    publishDate: "2026-11-06",
    modifiedDate: "2026-11-18",
    readTime: "12 min read",
    status: "published",
    keywords: [
      "google business profile optimization",
      "gbp checklist 2026",
      "gbp primary secondary categories",
      "local pack nap accuracy",
    ],
    relatedSlugs: [
      "google-maps-seo-service-area-businesses",
      "why-your-google-business-profile-isnt-getting-calls-in-kolkata",
      "local-seo-strategy-kolkata-indian-businesses",
    ],
    author: {
      name: "Swapnonil Nath",
      role: "Co-Founder & Local Visibility Lead",
      qualification: "IIT Kharagpur",
      linkedin: "https://www.linkedin.com/in/swapnonil-nath-gmb-expert/",
    },
    excerpt:
      "A complete 9-step practitioner checklist for auditing and optimizing your Google Business Profile in 2026. Learn how primary and secondary category calibration, structured service menus, Diversity Update URL selection, and ≥3.5★ review velocity govern Google Maps and Gemini AI discovery.",
    heroImage: "/images/blog/gbp-optimization-9-step-checklist.webp",
    heroImageAlt:
      "Google Business Profile Optimization 9-Step Checklist Diagram by Spot My Business",
    secondaryImages: ["/images/blog/science-squad-gbp-comparison.webp"],
    featured: true,
    keyHighlights: [
      "Sterling Sky primary category field data & Google Diversity Update URL rules",
      "First Page Sage Oct 2026 Gemini Local AI weights (38% local reviews & ≥3.5★ gate)",
      "Includes 9-point completeness verification matrix & Science Squad Dankuni snapshot",
    ],
  },
  {
    slug: "why-your-google-business-profile-isnt-getting-calls-in-kolkata",
    title:
      "Why Your Google Business Profile Isn't Getting Calls in Kolkata [2026 Audit Checklist]",
    metaTitle: "Why Your GBP Gets No Calls in Kolkata [2026 Audit]",
    metaDescription:
      "Ranking on Google Maps in Kolkata takes more than verifying a pin. See our 7-step GBP & website alignment checklist with real local Search Console snapshots.",
    category: "Google Business Profile",
    targetPillar: "Google Business Profile Optimization & Google Maps SEO",
    targetServiceUrl: "/services/google-business-profile-optimization",
    publishDate: "2026-10-28",
    modifiedDate: "2026-11-18",
    readTime: "9 min read",
    status: "published",
    keywords: [
      "google business profile calls kolkata",
      "gbp website alignment",
      "kolkata local seo audit",
    ],
    relatedSlugs: [
      "google-business-profile-optimization-checklist",
      "google-maps-seo-service-area-businesses",
      "local-seo-strategy-kolkata-indian-businesses",
    ],
    author: {
      name: "Sagnik Bhaskar",
      role: "Co-Founder & Web Engineering Lead",
      qualification: "Kalyani Government Engineering College",
      linkedin: "https://www.linkedin.com/in/sagnik-bhaskar-2b42b93a6",
    },
    excerpt:
      "Ranking on Google Maps in Kolkata takes far more than a verified pin. Discover why linked websites that contradict your profile destroy conversion rates, how 2026 on-page signals govern Local Pack inclusion, and the 7-step alignment checklist that turns Maps impressions into direct phone calls.",
    heroImage: "/images/blog/gbp-website-alignment-kolkata.webp",
    heroImageAlt:
      "Google Business Profile and website NAP alignment example for a local business in Santoshpur Kolkata",
    secondaryImages: ["/images/blog/google-maps-call-growth-kolkata.webp"],
    featured: false,
    keyHighlights: [
      "Whitespark 2026 local ranking factor data breakdown (15% Pack / 33% Organic)",
      "Kolkata micro-markets: Santoshpur, Behala, Haltu & Salt Lake",
      "Includes 7-step self-audit scorecard and client snapshot proof",
    ],
  },
];

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.status !== "draft");
}

export function getAllBlogPostSlugs(): string[] {
  return getAllBlogPosts().map((post) => post.slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((post) => post.slug === slug);
}

export function getAllBlogCategories(): string[] {
  const categories = new Set<string>();
  for (const post of getAllBlogPosts()) {
    categories.add(post.category);
  }
  return Array.from(categories);
}

export function getRelatedBlogPosts(currentSlug: string, limit = 3): BlogPost[] {
  const published = getAllBlogPosts();
  const current = published.find((p) => p.slug === currentSlug);
  const candidates = published.filter((p) => p.slug !== currentSlug);

  if (!current) {
    return candidates.slice(0, limit);
  }

  const ordered: BlogPost[] = [];
  const seen = new Set<string>();

  if (current.relatedSlugs) {
    for (const slug of current.relatedSlugs) {
      const match = candidates.find((p) => p.slug === slug);
      if (match && !seen.has(match.slug)) {
        ordered.push(match);
        seen.add(match.slug);
      }
    }
  }

  for (const post of candidates) {
    if (ordered.length >= limit) break;
    if (!seen.has(post.slug) && post.category === current.category) {
      ordered.push(post);
      seen.add(post.slug);
    }
  }

  for (const post of candidates) {
    if (ordered.length >= limit) break;
    if (!seen.has(post.slug)) {
      ordered.push(post);
      seen.add(post.slug);
    }
  }

  return ordered.slice(0, limit);
}
