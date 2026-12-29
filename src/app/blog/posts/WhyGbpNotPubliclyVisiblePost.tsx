import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Calendar,
  MapPin,
  Sparkles,
  BookOpen,
  Radar,
  ShieldCheck,
  AlertTriangle,
  Compass,
  CheckCircle2,
  Building2,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog";

interface PostProps {
  post: BlogPost;
}

const visibilityCausesMatrix = [
  {
    cause: "01 • Unverified or Stuck in 'Processing' Verification",
    testResult: "Fails Test 1 & Test 2 (Banner says 'Not visible to customers')",
    typicalWindow: "Up to 5 business days for video verification review",
    officialFix:
      "Do not restart verification or edit core fields. If stuck past 5 full business days, check Google's Verification Status Checker and open one ticket at support.google.com/business/gethelp (save the Case ID).",
  },
  {
    cause: "02 • Post-Edit Re-Verification or Pending Review",
    testResult: "Fails Test 1 (Orange 'Pending' edits or new 'Verify' prompt)",
    typicalWindow: "10 minutes up to 30 days (or 5 business days if re-verification triggers)",
    officialFix:
      "Pause all further edits while Pending. Ensure your new name, address, or primary category matches your website footer, GST / Trade License, and signage identically before completing re-verification.",
  },
  {
    cause: "03 • Hidden Suspension, Restricted User, or Duplicate Collision",
    testResult: "Fails Test 1 & Test 2 (Red 'Suspended/Disabled' banner or clone conflict)",
    typicalWindow: "Depends on clean guideline cleanup & single appeal review",
    officialFix:
      "Audit myaccount.google.com/restrictions for flagged emails, search Maps for an unclaimed duplicate at your address/phone, fix guideline violations first, and file one clean reinstatement request.",
  },
  {
    cause: "04 • Freshly Verified Maps Propagation & Cache Lag",
    testResult: "Passes Test 1 ('Verified'), fails Test 2 or Test 3 initially",
    typicalWindow: "24–72 hours for brand search; 1–2 weeks for broad category discovery",
    officialFix:
      "Leave core NAP untouched while Google populates local Maps caches. Complete operating hours, services, authentic exterior/interior photos, and link a fast HTTPS website page.",
  },
  {
    cause: "05 • Same-Building / Commercial Plaza Local Filter",
    testResult: "Passes Test 2 (Live by exact brand name), fails Test 3 at normal zoom",
    typicalWindow: "Ongoing until category & prominence signals differentiate the pin",
    officialFix:
      "Use the most specific primary category, include distinct floor/suite details, connect a dedicated website landing page with LocalBusiness schema, and build steady genuine customer reviews.",
  },
  {
    cause: "06 • Weak Category, Misplaced Pin, or Overstretched SAB Zone",
    testResult: "Passes Test 2, buried or absent on Test 3 ('near me' searches)",
    typicalWindow: "Improves progressively over 2–8 weeks after calibration",
    officialFix:
      "Place storefront pins precisely on your building gate/entrance (or hide residential addresses for SABs within a realistic 2-hour drive radius) and align website copy with your #1 revenue category.",
  },
];

const sevenStepVisibilityChecklist = [
  {
    num: "01",
    title: "Confirm Backend Status via Verification Checker",
    detail:
      "Before assuming a profile is broken, check Google's official Verification Status Checker while signed into the Primary Owner account to verify whether backend verification already cleared.",
  },
  {
    num: "02",
    title: "Verify Exact Name + City in Incognito Maps",
    detail:
      "Never test visibility while logged into your own Google Account—Google personalizes results to show you your own managed listing even when customers cannot see it. Always test in an Incognito window.",
  },
  {
    num: "03",
    title: "Freeze Core Edits During Verification & Sync",
    detail:
      "Avoid changing your Business Name, Street Address, Primary Category, or Phone Number while a verification video or edit is marked 'Pending'—batch edits reset Google's review clock.",
  },
  {
    num: "04",
    title: "Audit for Unclaimed Duplicates on Google Maps",
    detail:
      "Search your exact phone number and street address on Google Maps. An old unmanaged pin sitting on the same address or number can quietly suppress a newly verified profile.",
  },
  {
    num: "05",
    title: "Calibrate Storefront Rooftop Pin vs. SAB Rules",
    detail:
      "Walk-in storefronts must pin their exact street entrance with permanent exterior signage visible; dispatched Service-Area Businesses must hide residential addresses and list realistic local zones (within ~2 hours' drive).",
  },
  {
    num: "06",
    title: "Complete Every Core Trust Field & Live Website Link",
    detail:
      "Fill weekday hours, festival Special Hours, primary + relevant secondary categories, service catalog items, authentic daytime photos, and a fast HTTP 200 website URL with matching footer NAP.",
  },
  {
    num: "07",
    title: "Build Differentiated Authority to Beat Plaza Filters",
    detail:
      "If you share a commercial plaza or polyclinic building with competitors, reinforce your entity with a distinct primary category, dedicated website service page, and steady policy-safe customer reviews.",
  },
];

export default function WhyGbpNotPubliclyVisiblePost({ post }: PostProps) {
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
            Why Is My Google Business Profile Not Publicly Visible?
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
            <time dateTime={post.publishDate}>Updated {post.modifiedDate}</time>
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-heading font-bold leading-tight text-heading md:text-5xl">
          {post.title}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-gray-text md:text-lg">
          {post.excerpt}
        </p>

        {/* Author Byline & Credentials */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border-color py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-bronze/40 bg-secondary-bg font-heading text-sm font-bold text-light-bronze">
              SS
            </div>
            <div>
              <p className="text-sm font-semibold text-heading">
                <a
                  href={post.author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-light-bronze transition-colors"
                >
                  {post.author.name}
                </a>
              </p>
              <p className="text-xs text-gray-text">
                {post.author.role} • {post.author.qualification}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-text">
            <MapPin className="w-3.5 h-3.5 text-light-bronze" aria-hidden="true" />
            <span>Santoshpur, Kolkata • Supporting Local Businesses Across India</span>
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar Layout */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Primary Article Body */}
        <div className="lg:col-span-8 space-y-12">
          {/* Executive Summary / GEO Quick Answer Box */}
          <section
            aria-label="Executive Summary"
            className="rounded-2xl border border-bronze/40 bg-secondary-bg p-6 md:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Quick Answer — Why Your Business Profile Isn&apos;t Publicly Visible</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-heading md:text-base">
              When Google Business Profile displays <strong>&ldquo;Your business is not visible to customers&rdquo;</strong>—or your listing refuses to show up on Google Maps—run a <strong>60-second 3-test check</strong> before touching any setting: (1) check your dashboard banner for <em>Unverified</em>, <em>Processing</em> (video reviews take <strong>up to 5 business days</strong>), <em>Pending edits</em>, or <em>Suspended</em>; (2) search your <strong>exact business name + city in an Incognito window</strong> (if missing here, it is a true verification, sync-lag, duplicate, or suspension blocker—never create a second listing); and (3) if your business <em>does</em> appear by exact name yet disappears on <strong>&ldquo;near me&rdquo; or category searches</strong>, your profile is live and publicly visible—you are hitting a <strong>local Maps ranking or same-building plaza filter</strong> rather than a verification lock.
            </p>
            <ul className="mt-4 grid gap-2.5 text-xs text-gray-text sm:grid-cols-3">
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">3-Test Incognito Split</strong>
                Separate hidden vs. filtered listings
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">5-Day Video Rule</strong>
                How to escalate stalled Processing
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">Beat Plaza Filters</strong>
                Pin, category &amp; prominence fixes
              </li>
            </ul>
          </section>

          {/* Hero Diagram */}
          <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
            <Image
              src={post.heroImage}
              alt={post.heroImageAlt}
              width={1600}
              height={900}
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 800px"
              className="h-auto w-full object-cover"
            />
            <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
              Figure 1: The 3-test visibility check mapping directly into all 6 reasons a Google Business Profile fails to appear publicly on Search and Google Maps.
            </figcaption>
          </figure>

          {/* SECTION 1: The 60-Second 3-Test Check & 6-Cause Diagnostic Matrix */}
          <section id="three-test-visibility-check" className="space-y-5 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <Radar className="w-4 h-4" aria-hidden="true" />
              <span>Section 01 • Diagnose Hidden vs. Filtered First</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              The 60-Second 3-Test Visibility Check: Truly Hidden vs. Live-But-Filtered on Maps
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              One of the most common mistakes Indian business owners make is assuming every missing map pin has the exact same cause. A brand-new clinic stuck in Google&apos;s 5-day video review needs patience and zero edits; an established coaching center buried inside a multi-tenant Salt Lake or South Kolkata commercial complex needs category differentiation and local authority.
            </p>

            {/* 3-Test Strip */}
            <div className="grid gap-4 sm:grid-cols-3 pt-1">
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Test 01 • Dashboard
                </span>
                <h3 className="font-heading text-base font-bold text-heading">
                  Inspect Status Banner
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Sign into <code className="text-light-bronze">business.google.com</code> and check for <em>Get verified</em>, <em>Processing</em>, <em>Pending edits</em>, or a red <em>Suspended</em> notice.
                </p>
              </div>
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Test 02 • Brand Search
                </span>
                <h3 className="font-heading text-base font-bold text-heading">
                  Incognito Exact Name + City
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Open an Incognito browser and search your exact business name + locality on Google Maps. Missing here = true visibility, sync, or policy block.
                </p>
              </div>
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Test 03 • Discovery Search
                </span>
                <h3 className="font-heading text-base font-bold text-heading">
                  Incognito Service / &ldquo;Near Me&rdquo;
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Visible in Test 2 but missing on generic category searches? Your profile is publicly live—you are hitting a Maps proximity, relevance, or plaza filter.
                </p>
              </div>
            </div>

            {/* Accessible Keyboard-Scrollable 6-Cause Matrix */}
            <div className="pt-2">
              <h3
                id="gbp-visibility-causes-table-heading"
                className="text-lg font-heading font-bold text-heading"
              >
                All 6 Causes of Non-Visible Google Business Profiles: Symptoms, Timelines &amp; Official Fixes
              </h3>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="gbp-visibility-causes-table-heading"
                className="mt-4 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze/50"
              >
                <table className="w-full min-w-[740px] border-collapse text-left text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border-color bg-primary-bg/70 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      <th scope="col" className="px-4 py-3.5">Visibility Blocker</th>
                      <th scope="col" className="px-4 py-3.5">What the 3-Test Check Shows</th>
                      <th scope="col" className="px-4 py-3.5">Official Window</th>
                      <th scope="col" className="px-4 py-3.5">Exact 2026 Fix</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color/60 text-gray-text">
                    {visibilityCausesMatrix.map((row) => (
                      <tr key={row.cause} className="align-top">
                        <th scope="row" className="px-4 py-3.5 font-semibold text-heading">
                          {row.cause}
                        </th>
                        <td className="px-4 py-3.5 leading-relaxed">{row.testResult}</td>
                        <td className="px-4 py-3.5 leading-relaxed">{row.typicalWindow}</td>
                        <td className="px-4 py-3.5 leading-relaxed text-heading/90">
                          {row.officialFix}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-text">
                Tip: On smaller screens, scroll horizontally (or focus the table region and use left/right arrow keys) to read all four columns cleanly.
              </p>
            </div>

            <div className="rounded-2xl border border-border-color bg-secondary-bg p-5 text-xs leading-relaxed text-gray-text md:text-sm">
              <strong className="text-heading">Did Test 1 show a red &ldquo;Suspended&rdquo;, &ldquo;Permanently Closed&rdquo;, or disabled Gmail screen?</strong>{" "}
              Jump straight to our dedicated deep-dive guides:{" "}
              <Link
                href="/blog/fix-suspended-google-business-profile-india"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                Suspended GBP Video Verification &amp; Reinstatement Checklist
              </Link>
              ,{" "}
              <Link
                href="/blog/recover-removed-lost-permanently-closed-gbp"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                Removed, Lost, or Permanently Closed GBP Recovery Guide
              </Link>
              , or{" "}
              <Link
                href="/blog/recover-suspended-google-account-gbp-access"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                Recover a Suspended Google Account &amp; GBP Ownership
              </Link>
              .
            </div>
          </section>

          {/* SECTION 2: Stuck Processing Past 5 Business Days & Re-Verification Loops */}
          <section id="stuck-verification-and-reverification" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Section 02 • Breaking Stuck Verification &amp; Edit Loops</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Stuck on &ldquo;Google Is Processing Your Verification&rdquo; Past 5 Business Days?
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              After uploading a continuous verification video, Google Business Profile states that verification processing takes <strong>up to 5 business days</strong> (excluding weekends and public holidays). During those five days, your dashboard displays <strong>&ldquo;Your business is not visible to customers&rdquo;</strong>—that is completely normal.
            </p>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              What trips up business owners is what happens next: either they edit their business name, category, or address mid-review (which invalidates the active verification and resets the queue), <em>or</em> a known Google front-end display lag keeps showing &ldquo;Processing&rdquo; even after Day 6 or Day 10 when the backend has actually approved the profile.
            </p>

            {/* Inline Diagram 2 */}
            <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
              <Image
                src="/images/blog/gbp-visibility-recovery-pipeline-sync-filter-2026.webp"
                alt="Four-stage Google Business Profile visibility recovery pipeline from video verification processing and Maps cache sync to pin calibration, plus mistakes to avoid and official escalation steps"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 800px"
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
                Figure 2: End-to-end progression from &ldquo;Not visible to customers&rdquo; to active Maps discovery, paired with the 4 mistakes that reset review queues and the official escalation sequence past Day 5.
              </figcaption>
            </figure>

            {/* 4-Step Escalation Box */}
            <div className="rounded-2xl border border-bronze/40 bg-secondary-bg p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-border-color bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Official Stalled-Verification Playbook
                </span>
                <span className="text-xs text-gray-text">After 5 Full Business Days</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-heading">
                4 Clean Steps to Unstick a Verification Banner Without Resetting Your Queue
              </h3>
              <ol className="list-decimal space-y-2.5 pl-5 text-xs leading-relaxed text-gray-text md:text-sm">
                <li>
                  <strong className="text-heading">Run Google&apos;s Independent Verification Status Checker:</strong> Signed into your owner Gmail, open Google Business Profile Help&apos;s <em>Check your verification status</em> tool. In many stalled-banner cases, the backend status checker already reads <em>Verified</em>—confirming a front-end publishing lag rather than a failed video.
                </li>
                <li>
                  <strong className="text-heading">Check Notifications for Quiet Proof Requests—Never Restart Verification:</strong> Inspect your GBP notifications tab for any quiet prompt asking for extra video angles or business documentation. Never hit &ldquo;Verify again&rdquo; randomly or create a brand-new duplicate profile—both push your visibility back weeks.
                </li>
                <li>
                  <strong className="text-heading">Submit One Clean Support Ticket &amp; Save Your Case ID:</strong> Visit <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">support.google.com/business/gethelp</code>, select verification stalled past 5 business days, include your numeric <strong>Business Profile ID</strong> (from <em>Business Profile settings → Advanced settings</em>), and attach clean Indian entity proof matching your profile 1:1 (GST / Trade License + permanent exterior signage photo + live website URL). Save the <strong>Case ID</strong> from Google&apos;s reply email.
                </li>
                <li>
                  <strong className="text-heading">Escalate Automated Loops via the GBP Help Community:</strong> If Support returns only automated help articles after several business days, create one concise thread in the official <strong>Google Business Profile Help Community</strong> citing your <strong>Business Profile ID</strong> and <strong>Support Case ID</strong> (without sharing private passwords or Aadhaar numbers). Volunteer Product Experts can flag genuinely stuck verification tickets to Google&apos;s internal team.
                </li>
              </ol>
            </div>

            {/* Safe Edit Cadence Warning */}
            <div className="rounded-2xl border border-amber-500/40 bg-secondary-bg p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-light-bronze">
                <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                <span>Why Normal Verified Profiles Suddenly Flip Back to &ldquo;Not Visible&rdquo;</span>
              </div>
              <p className="text-xs leading-relaxed text-heading md:text-sm">
                Even long-verified profiles can lose visibility overnight when an owner or agency edits <strong>Business Name + Street Address + Primary Category + Website URL</strong> all inside the same five-minute sitting. Google&apos;s anti-hijack model treats simultaneous core edits as a potential listing takeover or ownership transfer, pushing the profile into <em>Pending</em> (up to 30 days) or demanding a fresh verification video. Update your live website and external citations <strong>first</strong>, then space major GBP core edits at least 48–72 hours apart.
              </p>
            </div>
          </section>

          {/* SECTION 3: Passing the Same-Building Plaza Filter, Pin Precision & SAB Rules */}
          <section id="beating-maps-plaza-and-proximity-filters" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Section 03 • Live By Name, Invisible on &ldquo;Near Me&rdquo;</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Beating Google Maps&apos; Same-Building Plaza Filter, Pin Drift &amp; SAB Radius Traps
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Suppose your profile passed Test 2—it shows up cleanly in Incognito Maps when you type your exact brand name—yet disappears completely when nearby customers search your service (for example, <em>&ldquo;dental clinic near me&rdquo;</em> or <em>&ldquo;recording studio in Kolkata&rdquo;</em>). That means your profile <strong>is publicly visible</strong>, and one of three Google Maps visibility filters is suppressing it:
            </p>

            <div className="space-y-4">
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <h3 className="font-heading text-lg font-bold text-heading">
                  1. The Same-Building / Commercial Plaza Filter (Huge in Indian Metro Markets)
                </h3>
                <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                  Across Indian multi-story plazas, diagnostic towers, and commercial hubs—think Salt Lake Sector V, Park Street, Indiranagar, Bandra, or Gurugram office complexes—it is routine for 4 to 8 doctors, CA firms, coaching centers, or spas to share the exact same building street address and the exact same primary category. To prevent one building from monopolizing the Local 3-Pack, Google Maps frequently <strong>folds overlapping pins</strong> and displays only the strongest profile at standard zoom—only revealing the filtered neighbors when a user zooms directly onto the building rooftop.
                </p>
                <p className="text-xs leading-relaxed text-heading/95 md:text-sm border-t border-border-color/60 pt-2.5">
                  <strong className="text-light-bronze">Policy-safe breakout steps:</strong> Choose the most specific primary category that separates your true specialty from your upstairs neighbor (e.g., <em>Orthodontist</em> or <em>Pediatric Dentist</em> instead of generic <em>Dental Clinic</em> when accurate), list clear floor/suite formatting matching your real unit signage, link a dedicated service page on your own domain with accurate <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">LocalBusiness</code> schema, and build steady, authentic customer reviews.
                </p>
              </div>

              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <h3 className="font-heading text-lg font-bold text-heading">
                  2. Storefront Rooftop Pin Drift vs. Service-Area Business (SAB) Boundary Mistakes
                </h3>
                <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                  If your storefront pin dropped two lanes away on a side road, nearby walkers and mobile proximity checks misfire. Conversely, if you operate a dispatched Service-Area Business (movers, home spa therapists, AC repair, home tutors) and accidentally left a residential flat visible without signage—or listed 18 distant cities across India as your service area—Google suppresses visibility or triggers re-verification. Follow our full pin and boundary rules in{" "}
                  <Link
                    href="/blog/google-maps-seo-service-area-businesses"
                    className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                  >
                    Google Maps SEO for Storefront vs. Service-Area Businesses
                  </Link>
                  .
                </p>
              </div>

              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <h3 className="font-heading text-lg font-bold text-heading">
                  3. Weak Prominence &amp; Website-to-Maps Disconnect
                </h3>
                <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                  A verified shell with zero reviews, generic primary category, empty services menu, and a missing or slow website rarely cracks the top 3 in dense neighborhoods—even right next door to the searcher. Pair complete GBP hygiene (our{" "}
                  <Link
                    href="/blog/google-business-profile-optimization-checklist"
                    className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                  >
                    9-Step GBP Optimization Checklist
                  </Link>
                  ) with clean{" "}
                  <Link
                    href="/blog/on-page-website-seo-semantic-html-schema"
                    className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                  >
                    On-Page Website SEO &amp; Unified Schema
                  </Link>{" "}
                  and steady customer review velocity (our{" "}
                  <Link
                    href="/blog/google-review-management-response-workflow"
                    className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                  >
                    Ethical Google Review Workflow
                  </Link>
                  ) so Google sees unmistakable local prominence.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 4: 7-Step Public Visibility Launch & Audit Checklist */}
          <section id="seven-step-visibility-checklist" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Section 04 • Actionable Audit Routine</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              The 7-Step Public Visibility Launch &amp; Troubleshooting Checklist
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Run through these seven steps in order whenever a new profile refuses to show up or an existing listing stops appearing on local Google Maps searches:
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {sevenStepVisibilityChecklist.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-light-bronze" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      Step {item.num}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-heading">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 5: Native Accessible FAQ (Zero FAQPage JSON-LD) */}
          <section id="faq" className="space-y-4 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Google Business Profile Public Visibility FAQs
            </h2>

            <div className="mt-4 space-y-4">
              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Why does my GBP say &ldquo;Your business is not visible to customers&rdquo; right after verification?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    After submitting a verification video, Google&apos;s systems typically take <strong>up to 5 business days</strong> to finish reviewing the recording and another <strong>24–72 hours</strong> to propagate the newly verified profile across Search and Maps. Do not edit your name, address, or category during this window; if the banner stays stuck well beyond 5 full business days, check Google&apos;s Verification Status Checker and open one ticket via <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">support.google.com/business/gethelp</code>.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Why can I see my business on Google, while my customers say they cannot find it?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    When you search while logged into your managing Google Account, Google always renders your private management card at the top of Search—even when the profile is still unverified, processing, or suspended publicly. Always test public visibility in an <strong>Incognito / Private browser window</strong> (or from an unrelated phone) using both your exact brand name + city and non-branded service queries.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>How long does it take for a brand-new verified business to show up for &ldquo;near me&rdquo; searches?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    Exact brand-name searches usually appear within 24–72 hours of verification approval. Non-branded local discovery (like &ldquo;best coaching center near me&rdquo;) depends on relevance, proximity, and prominence—typically taking <strong>1–2 weeks</strong> for initial category indexing and longer in competitive metro neighborhoods until your profile earns consistent reviews, real photos, and matching website authority.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Why does my clinic or office pin only appear on Google Maps when I zoom all the way in?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    That is the classic <strong>same-building / commercial plaza local filter</strong>. When multiple businesses in the same building or lane share an identical primary category, Google Maps hides lower-prominence peers at broader zoom levels to keep the map uncluttered. Refining your primary category to your true specialty, linking a strong matching website page, and growing steady authentic reviews helps your pin surface earlier.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Should I delete my stuck profile and start a fresh one so it gets visible faster?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    No. Deleting a profile from your dashboard only removes your management access—it rarely erases the underlying Maps record cleanly—and creating a second listing for the same business routinely triggers duplicate-listing filtering or immediate hard suspension. Always diagnose and clear the original listing cleanly via Google&apos;s official Status Checker and Support workflow.
                  </p>
                </div>
              </details>
            </div>
          </section>

          {/* Bottom Conversion CTA */}
          <section className="rounded-2xl border border-bronze/40 bg-secondary-bg p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              Google Maps Visibility &amp; Pin Calibration
            </p>
            <h2 className="mt-2 text-2xl font-heading font-bold text-heading md:text-3xl">
              Want Us to Diagnose Why Your Business Profile Isn&apos;t Appearing on Google Maps?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-text md:text-base">
              Operating from Santoshpur, Kolkata and supporting local businesses remotely across India, Spot My Business inspects stuck verifications, duplicate pin collisions, storefront vs. SAB compliance, plaza filtering, and website-to-Maps entity alignment—with candid findings and zero fake ranking promises.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-bronze/20"
              >
                Request a Maps Visibility Audit
              </Link>
              <Link
                href="/services/google-maps-seo"
                className="rounded-full border border-border-color px-6 py-3 text-sm font-semibold text-gray-text transition-colors hover:text-heading"
              >
                Explore Google Maps SEO →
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
                GBP Public Visibility Guide
              </h3>

              <ol className="mt-4 space-y-2.5 text-xs text-gray-text">
                <li>
                  <a
                    href="#three-test-visibility-check"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    1. 3-Test Incognito Check &amp; 6 Causes
                  </a>
                </li>
                <li>
                  <a
                    href="#stuck-verification-and-reverification"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    2. Unsticking 5-Day &ldquo;Processing&rdquo; Loops
                  </a>
                </li>
                <li>
                  <a
                    href="#beating-maps-plaza-and-proximity-filters"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    3. Plaza Filters, Pins &amp; SAB Boundaries
                  </a>
                </li>
                <li>
                  <a
                    href="#seven-step-visibility-checklist"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    4. 7-Step Public Visibility Checklist
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-light-bronze transition-colors block font-semibold text-heading"
                  >
                    • Frequently Asked Questions
                  </a>
                </li>
              </ol>

              <div className="mt-6 border-t border-border-color pt-4">
                <Link
                  href={ctaHref}
                  className="w-full inline-block text-center rounded-xl bg-primary-bg border border-border-color py-2.5 text-xs font-semibold text-light-bronze hover:border-bronze transition-colors"
                >
                  Check Your Maps Visibility →
                </Link>
              </div>
            </nav>

            {/* Related Service Pillars */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Related Service Pillars
              </p>
              <h3 className="mt-2 text-base font-heading font-bold text-heading">
                Maps &amp; Local Visibility Stack
              </h3>

              <div className="mt-4 space-y-3 text-xs">
                <Link
                  href="/services/google-maps-seo"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Google Maps SEO</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Rooftop pin calibration, SAB rules, category alignment &amp; plaza visibility.
                  </p>
                </Link>

                <Link
                  href="/services/google-business-profile-optimization"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">
                    Google Business Profile Optimization
                  </p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Complete trust fields, service menus, UTM tracking &amp; ongoing edit defence.
                  </p>
                </Link>

                <Link
                  href="/services/local-seo"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Local SEO</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Website entity alignment &amp; LocalBusiness schema corroborating your pin.
                  </p>
                </Link>

                <Link
                  href="/services/reputation-management"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Reputation Management</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Authentic review velocity &amp; owner replies that strengthen Maps prominence.
                  </p>
                </Link>
              </div>
            </div>

            {/* Companion Visibility & Recovery Guides */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Companion Guides</span>
              </div>
              <h3 className="text-base font-heading font-bold text-heading">
                Need Suspension or Closure Help?
              </h3>
              <p className="text-xs leading-relaxed text-gray-text">
                Use our targeted companion checklists if your profile is suspended, unlinked, or marked Permanently Closed:
              </p>
              <div className="space-y-2 pt-1">
                <Link
                  href="/blog/recover-removed-lost-permanently-closed-gbp"
                  className="flex items-center gap-1.5 text-xs font-semibold text-light-bronze hover:underline"
                >
                  <span>Removed, Lost &amp; Permanently Closed GBP</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/blog/google-maps-seo-service-area-businesses"
                  className="flex items-center gap-1.5 text-xs font-semibold text-light-bronze hover:underline"
                >
                  <span>Storefront vs. SAB Maps SEO Rules</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
