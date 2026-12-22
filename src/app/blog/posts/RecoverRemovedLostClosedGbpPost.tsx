import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Calendar,
  MapPin,
  Sparkles,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  SearchCheck,
  RefreshCcw,
  FileSearch,
  CheckCircle2,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog";

interface PostProps {
  post: BlogPost;
}

const disappearanceQuadrants = [
  {
    quadrant: "Q1 • Wrongly Marked 'Permanently Closed'",
    dashboardState: "Visible in GBP dashboard (shows red Permanently Closed badge)",
    incognitoMapsState: "Still live on Google Maps with 'Permanently closed' warning",
    likelyCause:
      "Competitor or crowdsourced 'Suggest an edit', conflicting third-party directory/website hours, broken website link, or automated Street View / inactivity signal.",
    officialFix:
      "Edit profile → Business information → Hours → Business status → Open with main hours. Sync external directories; if it reverts, escalate via support.google.com/business/gethelp with live signage proof.",
  },
  {
    quadrant: "Q2 • Suspended or Disabled Listing",
    dashboardState: "Visible in dashboard with red 'Suspended' or 'Disabled' banner",
    incognitoMapsState: "Completely missing or hidden from public Google Search & Maps",
    likelyCause:
      "Guideline violation (keyword-stuffed name, virtual office, visible residential address for an SAB) or a restricted email attached under People and access.",
    officialFix:
      "Audit myaccount.google.com/restrictions first, fix every listing guideline violation, and file one clean reinstatement appeal with GST / Trade License & signage proof.",
  },
  {
    quadrant: "Q3 • Removed / Lost From Your Dashboard Only",
    dashboardState: "Completely gone from business.google.com under your signed-in Gmail",
    incognitoMapsState: "Still live and searchable on public Google Maps with all reviews intact",
    likelyCause:
      "Signed into the wrong Google email, removed by another Primary Owner (or former agency), or Google dropped unverified manager access after a security/ownership shift.",
    officialFix:
      "Check all company Gmails first. If still missing, open business.google.com/add → select your exact live listing → click Request Access (3-day silent owner window) — NEVER create a duplicate profile.",
  },
  {
    quadrant: "Q4 • Hard Removed / Deleted From Maps & Dashboard",
    dashboardState: "Missing from your GBP dashboard completely",
    incognitoMapsState: "Gone from incognito Google Maps and direct share links return 'Can't find'",
    likelyCause:
      "Duplicate merge conflict, accidental deletion by an owner/agency, severe repeat policy purge, or unverified listing retired after an extended move/closure signal.",
    officialFix:
      "Extract your vanished Business Profile ID from past Gmail performance reports, collect Place ID / CID + permanent signage photos, and submit an official Support ticket to investigate restoration.",
  },
];

const permanentlyClosedCauses = [
  {
    cause: "Crowdsourced & competitor 'Suggest an edit' clicks",
    howItTriggers:
      "Anyone on Google Maps—including aggressive local competitors or confused passersby who visited during a lunch break or regional holiday—can tap 'Suggest an edit → Close or remove → Permanently closed'. Multiple reports from high-level Local Guides often auto-publish.",
    howToPrevent:
      "Check your GBP dashboard weekly for orange/strikethrough Google updates, configure exact Indian festival & holiday hours in advance, and reject inaccurate edits promptly.",
  },
  {
    cause: "Conflicting hours or dead links on third-party citations",
    howItTriggers:
      "Google's local entity crawler cross-checks your website footer, Facebook Page, Justdial, Sulekha, Practo, Zomato, or IndiaMART. If an abandoned listing says 'Closed' or your website returns a 404/expired domain parking page, Google may flip your GBP status back to Closed repeatedly.",
    howToPrevent:
      "Keep your website live with matching opening hours in HTML + LocalBusiness JSON-LD schema, and clean up or update old social pages and Indian directory profiles.",
  },
  {
    cause: "Outdated Street View imagery or temporary renovation shutters",
    howItTriggers:
      "If shutters were down during a local renovation or Street View photographed an older tenant's signboard, automated freshness checks combined with user reports can flag the storefront as closed.",
    howToPrevent:
      "Upload fresh, authentic daytime exterior and interior photos showing your active permanent signboard, reception desk, and working workspace.",
  },
  {
    cause: "Unmonitored listing marked 'Temporarily Closed' for months",
    howItTriggers:
      "Leaving a profile on 'Temporarily closed' without updating reopening dates or posting updates eventually invites automated or user-submitted conversion into 'Permanently closed'.",
    howToPrevent:
      "Only use 'Temporarily closed' for genuine extended shutdowns (>7 days) and switch back to 'Open with main hours' the day operations resume.",
  },
];

const weeklyDefenceChecklist = [
  {
    step: "Habit 01",
    title: "Save Your Business Profile ID, Place ID & CID Offline",
    detail:
      "Open your GBP dashboard → three-dot menu → Business Profile settings → Advanced settings and copy your numeric Business Profile ID into a shared company document alongside your Google Maps share link and Place ID. If a listing ever disappears, Support needs this exact ID immediately.",
  },
  {
    step: "Habit 02",
    title: "Run a 2-Minute Monday 'Google Updates' Check",
    detail:
      "Search your exact business name while signed in every Monday morning. Review any automated or crowdsourced edits to your hours, phone number, pin location, category, or open/closed status before they distort call flow.",
  },
  {
    step: "Habit 03",
    title: "Keep Your Website & Major Citations Synchronized",
    detail:
      "Ensure your website stays fast and error-free (never an expired domain or maintenance page), with identical NAP and opening hours across your footer, Facebook Page, Instagram bio, Justdial, and vertical directories.",
  },
  {
    step: "Habit 04",
    title: "Configure Holiday & Festival Hours Beforehand",
    detail:
      "Before Durga Puja, Diwali, Eid, Holi, or national holidays, add Special Hours inside GBP. Customers who see accurate festival hours are far less likely to show up to a locked gate and tap 'Mark as closed' on Maps.",
  },
  {
    step: "Habit 05",
    title: "Maintain Dual-Owner Access With Role Discipline",
    detail:
      "Keep two trusted company-controlled Google Accounts as Owners (legal owner as Primary Owner) and strictly limit agencies or staff to Manager access so an ex-vendor can never remove your profile from your dashboard.",
  },
  {
    step: "Habit 06",
    title: "Refresh Authentic Storefront & Activity Signals Quarterly",
    detail:
      "Upload real seasonal photos of your storefront signage, interior workspace, or active service team and respond consistently to customer reviews—clear, living proof that the business is actively serving customers.",
  },
];

export default function RecoverRemovedLostClosedGbpPost({ post }: PostProps) {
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
            GBP Removed, Lost, or Marked Permanently Closed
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
              SN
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
              <span>Quick Answer — Removed, Lost, or &ldquo;Permanently Closed&rdquo;</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-heading md:text-base">
              Before making any edits or building a new listing, run a <strong>30-second 2×2 check</strong> comparing your GBP Dashboard against an <strong>Incognito Google Maps search</strong>: (1) if your live listing was wrongly marked <strong>&ldquo;Permanently Closed&rdquo;</strong> due to a competitor edit or conflicting directory hours, open <em>Edit profile → Hours → Business status → Open with main hours</em>, fix conflicting external websites/directories, and escalate persistent reverts via <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">support.google.com/business/gethelp</code>; (2) if your listing vanished from your dashboard but is <strong>still live on Google Maps</strong>, you only lost access—reclaim it via <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">business.google.com/add</code> → <strong>Request Access</strong> (3-day silent owner window); and (3) if it disappeared from <strong>both</strong> dashboard and Maps, pull your hidden <strong>Business Profile ID</strong> from past Gmail performance reports and contact Support—<strong>never create a duplicate profile</strong>.
            </p>
            <ul className="mt-4 grid gap-2.5 text-xs text-gray-text sm:grid-cols-3">
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">2×2 Triage First</strong>
                Separate access loss from Maps removal
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">Zero Duplicate Profiles</strong>
                Preserve all historical reviews &amp; age
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">Hidden Profile ID Trick</strong>
                Extract vanished IDs from Gmail archives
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
              Figure 1: The 2×2 Google Business Profile disappearance quadrant separating Wrongly Permanently Closed listings (Q1), Policy Suspensions (Q2), Dashboard Access Loss (Q3), and Hard Removals (Q4).
            </figcaption>
          </figure>

          {/* SECTION 1: 2x2 Diagnostic Triage */}
          <section id="two-by-two-triage-matrix" className="space-y-5 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <SearchCheck className="w-4 h-4" aria-hidden="true" />
              <span>Section 01 • Diagnose Before Touching Anything</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Why Was My Google Business Profile Removed? The 2×2 Dashboard vs. Incognito Maps Check
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              When calls suddenly drop to zero and a business owner says <em>&ldquo;Google removed my profile,&rdquo;</em> four completely different technical events can look identical at first glance. Applying the wrong fix—especially panicking and creating a fresh duplicate listing—often triggers a hard suspension or permanently fractures your historical customer reviews.
            </p>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              To identify your exact state in under 30 seconds, open two browser tabs side by side: (1) your signed-in GBP manager at <code className="rounded bg-secondary-bg px-1.5 py-0.5 text-xs text-light-bronze">business.google.com</code>, and (2) an <strong>Incognito / Private window</strong> searching your exact business name + locality on Google Maps. Match what you see against the four quadrants below:
            </p>

            {/* Accessible Keyboard-Scrollable 4-Quadrant Diagnostic Matrix */}
            <div className="pt-2">
              <h3
                id="gbp-disappearance-matrix-heading"
                className="text-lg font-heading font-bold text-heading"
              >
                4-Quadrant GBP Disappearance Matrix: Exact Diagnosis &amp; Official Recovery Path
              </h3>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="gbp-disappearance-matrix-heading"
                className="mt-4 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze/50"
              >
                <table className="w-full min-w-[740px] border-collapse text-left text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border-color bg-primary-bg/70 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      <th scope="col" className="px-4 py-3.5">Quadrant</th>
                      <th scope="col" className="px-4 py-3.5">GBP Dashboard</th>
                      <th scope="col" className="px-4 py-3.5">Incognito Google Maps</th>
                      <th scope="col" className="px-4 py-3.5">Root Cause</th>
                      <th scope="col" className="px-4 py-3.5">Official Fix</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color/60 text-gray-text">
                    {disappearanceQuadrants.map((row) => (
                      <tr key={row.quadrant} className="align-top">
                        <th scope="row" className="px-4 py-3.5 font-semibold text-heading">
                          {row.quadrant}
                        </th>
                        <td className="px-4 py-3.5 leading-relaxed">{row.dashboardState}</td>
                        <td className="px-4 py-3.5 leading-relaxed">{row.incognitoMapsState}</td>
                        <td className="px-4 py-3.5 leading-relaxed">{row.likelyCause}</td>
                        <td className="px-4 py-3.5 leading-relaxed text-heading/90">
                          {row.officialFix}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-text">
                Tip: On mobile devices, swipe horizontally (or focus the table region and use left/right arrow keys) to read all five columns cleanly.
              </p>
            </div>

            <div className="rounded-2xl border border-border-color bg-secondary-bg p-5 text-xs leading-relaxed text-gray-text md:text-sm">
              <strong className="text-heading">Already confirmed Q2 (Red &ldquo;Suspended&rdquo; Banner) or a Disabled Gmail?</strong>{" "}
              Skip straight to our dedicated deep dives:{" "}
              <Link
                href="/blog/fix-suspended-google-business-profile-india"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                Suspended GBP Reinstatement &amp; Video Verification Checklist
              </Link>{" "}
              (for listing guideline suspensions) or{" "}
              <Link
                href="/blog/recover-suspended-google-account-gbp-access"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                Recover a Suspended Google Account &amp; GBP Ownership
              </Link>{" "}
              (for disabled personal/Workspace logins and cascade user restrictions). The rest of this guide focuses on <strong>Q1 (Wrongly Permanently Closed)</strong>, <strong>Q3 (Lost/Unlinked Profile)</strong>, and <strong>Q4 (Hard Removed / Vanished Listing)</strong>.
            </div>
          </section>

          {/* SECTION 2: Why Google Marks Active Businesses Permanently Closed & Anti-Revert Fix */}
          <section id="permanently-closed-fix" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <RefreshCcw className="w-4 h-4" aria-hidden="true" />
              <span>Section 02 • Reopening &ldquo;Permanently Closed&rdquo; Profiles</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Why Did Google Mark My Active Business &ldquo;Permanently Closed&rdquo;—and How Do You Stop It From Reverting?
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Few surprises hurt walk-in footfall faster than discovering a bright red <strong>&ldquo;Permanently closed&rdquo;</strong> badge slapped across your Google Maps profile while your doors are wide open. Even more frustrating: many Indian clinics, coaching centers, spas, and local offices switch the status back to <em>Open</em> in the morning, only to see Google flip it right back to <em>Permanently closed</em> 48 hours later.
            </p>

            {/* Causes Table */}
            <div className="pt-1">
              <h3
                id="closed-causes-table-heading"
                className="text-lg font-heading font-bold text-heading"
              >
                4 Root Causes Behind Wrongful &ldquo;Permanently Closed&rdquo; Badges in India
              </h3>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="closed-causes-table-heading"
                className="mt-4 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze/50"
              >
                <table className="w-full min-w-[680px] border-collapse text-left text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border-color bg-primary-bg/70 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      <th scope="col" className="px-4 py-3.5">Trigger</th>
                      <th scope="col" className="px-4 py-3.5">How Google&apos;s System Triggers It</th>
                      <th scope="col" className="px-4 py-3.5">Durable Prevention Fix</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color/60 text-gray-text">
                    {permanentlyClosedCauses.map((item) => (
                      <tr key={item.cause} className="align-top">
                        <th scope="row" className="px-4 py-3.5 font-semibold text-heading">
                          {item.cause}
                        </th>
                        <td className="px-4 py-3.5 leading-relaxed">{item.howItTriggers}</td>
                        <td className="px-4 py-3.5 leading-relaxed text-heading/90">
                          {item.howToPrevent}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Step-by-Step Reopen & Anti-Revert Playbook */}
            <div className="rounded-2xl border border-bronze/40 bg-secondary-bg p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-border-color bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Official Reopen Workflow
                </span>
                <span className="text-xs text-gray-text">4-Step Anti-Revert Sequence</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-heading">
                How to Reopen a Wrongly Closed Google Business Profile (And Make It Stick)
              </h3>
              <ol className="list-decimal space-y-3 pl-5 text-xs leading-relaxed text-gray-text md:text-sm">
                <li>
                  <strong className="text-heading">Reopen cleanly once inside your verified dashboard:</strong> Sign in with your Owner/Manager Google Account, search your business on Google Search or open GBP Manager, and go to <strong>Edit profile → Business information → Hours → Business status</strong> (or <em>Location → Hours</em> on mobile). Switch from <em>Permanently closed</em> to <strong>Open with main hours</strong>, verify every weekday opening/closing time, and click <strong>Save</strong> once. Do not spam-save multiple times back to back, as rapid repeated edits can trigger an automated review lock.
                </li>
                <li>
                  <strong className="text-heading">Fix conflicting external signals the very same day:</strong> Google&apos;s entity verification crawlers reconcile your GBP against public web sources. Audit your official website (confirm it returns HTTP 200—not a 404, expired domain, or &ldquo;Under Maintenance&rdquo; notice—and displays matching opening hours + <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">LocalBusiness</code> schema), plus your Facebook Page, Instagram bio, Justdial, Practo, Zomato, or Sulekha listings. If any directory still marks your old shop as closed, Google can automatically revert your GBP again.
                </li>
                <li>
                  <strong className="text-heading">Upload fresh, unambiguous proof of active operations:</strong> Add 2–3 authentic daytime photos showing your open entrance, permanent exterior signage, and working interior/reception desk. Fresh visual activity helps both human reviewers and automated freshness systems confirm the business is active.
                </li>
                <li>
                  <strong className="text-heading">Escalate persistent reverts or competitor sabotage via official Support:</strong> If your profile flips back to <em>Permanently closed</em> after syncing external sources—or the dashboard refuses to accept your reopen edit—submit an official ticket at <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">support.google.com/business/gethelp</code>. Include your Business Profile ID, a live link to your website&apos;s contact/hours page, clear exterior signage photos, and a recent utility bill or GST/Trade License showing the active address.
                </li>
              </ol>
            </div>

            {/* Official Relocation Exception Callout */}
            <div className="rounded-2xl border border-amber-500/40 bg-secondary-bg p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-light-bronze">
                <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                <span>Important Official Policy Exception — Moved Address or Rebrand</span>
              </div>
              <p className="text-xs leading-relaxed text-heading md:text-sm">
                <strong>Do NOT simply reopen an old &ldquo;Permanently Closed&rdquo; listing if your business permanently relocated to a new address or underwent a full rebrand under new ownership.</strong> Under Google Business Profile guidelines, when a storefront moves to a brand-new location (or closes and reopens as a different business concept), the clean official path is to keep the old location closed, verify a new Business Profile for the active location, and—when moving the same business entity—contact Google Business Profile Support to request moving eligible historical reviews from the old profile to the newly verified one.
              </p>
            </div>
          </section>

          {/* SECTION 3: Recovering a Lost Profile & Hidden Profile ID Extraction */}
          <section id="recover-lost-profile-and-id" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <FileSearch className="w-4 h-4" aria-hidden="true" />
              <span>Section 03 • Lost Profiles &amp; Hidden Profile ID Recovery</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              How to Recover a Lost Google Business Profile (And Extract a Vanished Profile ID From Gmail)
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              When an owner logs into <code className="rounded bg-secondary-bg px-1.5 py-0.5 text-xs text-light-bronze">business.google.com</code> and sees an empty screen—or the prompt <em>&ldquo;Add your business to Google&rdquo;</em>—the instinct is to fill out the form and start from scratch. <strong>Stop right there.</strong> Creating a second listing for an existing address or brand splits your authority, leaves your hard-earned reviews stranded on the older pin, and frequently triggers an automated duplicate suspension on both listings.
            </p>

            {/* Inline Diagram 2 */}
            <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
              <Image
                src="/images/blog/gbp-reopen-closed-profile-and-id-recovery-2026.webp"
                alt="Forensic GBP recovery blueprint showing how to extract a vanished Business Profile ID from past Gmail performance report links alongside a 4-step workflow to stop Permanently Closed reverts"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 800px"
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
                Figure 2: Part A shows how to extract a vanished numeric Business Profile ID from archived Google performance report emails; Part B maps the 4-step anti-revert sequence for wrongly closed profiles.
              </figcaption>
            </figure>

            {/* Playbook A: Lost From Dashboard (Still Live on Maps) */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-border-color bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Scenario Q3 • Dashboard Missing, Maps Live
                </span>
                <span className="text-xs text-gray-text">3-Day Owner Response Window</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-heading">
                Reclaiming a Profile That Disappeared From Your Dashboard (Still Visible on Maps)
              </h3>
              <ol className="list-decimal space-y-2.5 pl-5 text-xs leading-relaxed text-gray-text md:text-sm">
                <li>
                  <strong className="text-heading">Rule out the &ldquo;Wrong Gmail&rdquo; mistake first:</strong> Over half of &ldquo;lost profile&rdquo; tickets happen because Chrome switched to a personal Gmail instead of the office Gmail that verified the listing. Test every company email—and search each inbox for <em>&ldquo;Google Business Profile&rdquo;</em> or <em>&ldquo;Your performance report&rdquo;</em> to spot which login originally owned it.
                </li>
                <li>
                  <strong className="text-heading">Use official Request Access—never &ldquo;Create a business with this name&rdquo;:</strong> Visit <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">business.google.com/add</code> from your clean, company-owned Google Account. Type your exact business name and click the <strong>existing listing dropdown match</strong>. When Google says someone else manages it, click <strong>Request Access</strong> and select <strong>Ownership</strong>.
                </li>
                <li>
                  <strong className="text-heading">Wait the official 3-day response window:</strong> Google emails the current Primary Owner (for instance, a departed employee or unresponsive freelancer) and gives them <strong>3 days</strong> to approve or reject the request. Save your confirmation email carefully—if the current owner does not respond after 3 days, click the link inside that email to verify and claim ownership yourself (followed by the standard 7-day security wait for new owners).
                </li>
                <li>
                  <strong className="text-heading">Service-Area Business (SAB) note:</strong> If your business hides its street address (e.g., packers &amp; movers, home spa therapists, electricians, or home tutors) and does not populate inside <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">business.google.com/add</code>, contact Google Business Profile Support via <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">support.google.com/business/gethelp</code> and request an official ownership transfer.
                </li>
              </ol>
            </div>

            {/* Playbook B: Forensic Hidden Profile ID Extraction (Hard Removed from Both) */}
            <div className="rounded-2xl border border-bronze/40 bg-secondary-bg p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-border-color bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Scenario Q4 • Vanished From Dashboard &amp; Maps
                </span>
                <span className="text-xs text-gray-text">Forensic ID Extraction Trick</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-heading">
                How to Pull Your Vanished Business Profile ID From Old Google Emails
              </h3>
              <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                If your listing vanished from both your dashboard and public Google Maps—due to an accidental deletion, a bad duplicate merge, or a sudden removal—Google Business Profile Support almost always asks for your numeric <strong>Business Profile ID</strong> before they can look up the archived record. Even if you never wrote it down, you can usually recover it in 60 seconds:
              </p>
              <ol className="list-decimal space-y-2.5 pl-5 text-xs leading-relaxed text-gray-text md:text-sm">
                <li>
                  <strong className="text-heading">Search your Gmail inbox, All Mail, Archive, and Trash:</strong> Search for exact phrases sent automatically by Google: <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">&quot;Your performance report&quot;</code>, <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">&quot;left you a review&quot;</code>, or <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">businessprofile-noreply@google.com</code>.
                </li>
                <li>
                  <strong className="text-heading">Right-click the &ldquo;See Full Report&rdquo; or &ldquo;Read Review&rdquo; button:</strong> Do not just click it (it may redirect to an empty dashboard if the profile is gone). Instead, right-click the button and select <strong>Copy link address</strong>.
                </li>
                <li>
                  <strong className="text-heading">Paste the URL into Notepad and locate the digits after <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">/n/</code>:</strong> Look inside the copied URL for <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">https://business.google.com/n/1234567890123456789</code> (the long 18–20 digit number right after <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">/n/</code> is your exact <strong>Business Profile ID</strong>). Also save any old Google Maps share link or WhatsApp review link you sent customers, which preserves your Place ID / CID.
                </li>
                <li>
                  <strong className="text-heading">File a clear, single Support case with matching proof:</strong> Visit <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">support.google.com/business/gethelp</code>, provide that exact Business Profile ID, explain concisely when the profile disappeared, and attach your official Indian proof pack (GST registration / Trade License / Udyam certificate + permanent storefront signage photos + matching website URL). If a duplicate merge swallowed your profile, explicitly ask Support to review the merge and restore eligible reviews where policy allows.
                </li>
              </ol>
            </div>
          </section>

          {/* SECTION 4: Weekly Edit-Defence & Backup Checklist */}
          <section id="weekly-edit-defence-checklist" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Section 04 • Long-Term Profile Protection</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              The 5-Minute Weekly Edit-Defence &amp; Backup Routine (Never Lose Your Listing Twice)
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Once your listing is restored and open again, a lightweight weekly habit prevents silent competitor edits, accidental vendor lockouts, and missing ID headaches during peak local seasons:
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {weeklyDefenceChecklist.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-light-bronze" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      {item.step}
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

            <div className="rounded-2xl border border-bronze/40 bg-secondary-bg p-6 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-light-bronze">
                Strengthen Entity Symmetry Beyond GBP
              </p>
              <p className="text-xs leading-relaxed text-heading md:text-sm">
                Google trusts listings whose website, schema, and Google Maps pin tell the exact same story. Pair this edit-defence routine with our{" "}
                <Link
                  href="/blog/google-business-profile-optimization-checklist"
                  className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                >
                  9-Step Google Business Profile Optimization Checklist
                </Link>{" "}
                and keep genuine customer review velocity steady via our{" "}
                <Link
                  href="/blog/google-review-management-response-workflow"
                  className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                >
                  Ethical Google Review &amp; Response Workflow
                </Link>
                .
              </p>
            </div>
          </section>

          {/* SECTION 5: Native Accessible FAQ (Zero FAQPage JSON-LD) */}
          <section id="faq" className="space-y-4 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Removed, Lost &amp; &ldquo;Permanently Closed&rdquo; GBP FAQs
            </h2>

            <div className="mt-4 space-y-4">
              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Why did Google suddenly mark my open business as &ldquo;Permanently Closed&rdquo;?</span>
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
                    Most wrongful &ldquo;Permanently Closed&rdquo; flips come from one of three sources: (1) crowdsourced or competitor <strong>&ldquo;Suggest an edit&rdquo;</strong> reports on Google Maps, (2) automated crawlers detecting a closed status, expired domain, or mismatched hours on your website, Facebook Page, or Indian directories like Justdial/Practo, or (3) leaving a profile unmonitored on <em>Temporarily closed</em> for months. Reopen it once in <em>Edit profile → Hours → Business status</em> and immediately clean up conflicting external sources.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>If I remove a Business Profile from my Google Account, does it delete it from Google Maps?</span>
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
                    No—removing a profile from your Google Account (via <em>Remove Business Profile → Stop managing this profile</em>) only unlinks your email&apos;s management access. The public listing usually stays live on Google Maps as an unverified/unmanaged pin, which is why you should reclaim it through <strong>business.google.com/add</strong> rather than creating a brand-new duplicate listing.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Should I create a brand-new Google Business Profile if my old one disappeared?</span>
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
                    <strong>Never create a duplicate profile while an existing listing is suspended, unlinked, or under investigation.</strong> Duplicate listings split local trust signals, strip away your historical Google reviews, and commonly trigger immediate automated suspensions. Always exhaust the 2×2 check, Request Access (if still on Maps), or official Support investigation using your recovered Business Profile ID first. The main exception is when you permanently relocated to a new address or fully rebranded.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Can I recover my customer reviews if my listing was accidentally removed or merged?</span>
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
                    Often yes, though review recovery depends on what caused the disappearance and Google&apos;s eligibility review. If you only lost dashboard access (Q3) or reopened a wrongly closed listing (Q1), your reviews stay intact automatically. If your listing was merged or deleted (Q4), extracting your original <strong>Business Profile ID</strong> from past Gmail performance reports and sharing it with Google Business Profile Support gives reviewers the exact record needed to evaluate restoring eligible reviews.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>How long does it take for a reopened GBP to show &ldquo;Open&rdquo; on Google Maps again?</span>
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
                    Simple status updates inside a verified, healthy dashboard often reflect on Search and Maps within minutes to 24 hours, though Google states edits may take up to several business days to review. If the change stays stuck on <em>Pending</em> or flips back to <em>Permanently closed</em>, fix conflicting external directory/website hours first and then open a single ticket at <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">support.google.com/business/gethelp</code> with signage proof.
                  </p>
                </div>
              </details>
            </div>
          </section>

          {/* Bottom Conversion CTA */}
          <section className="rounded-2xl border border-bronze/40 bg-secondary-bg p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              GBP Recovery, Edit Defence &amp; Governance
            </p>
            <h2 className="mt-2 text-2xl font-heading font-bold text-heading md:text-3xl">
              Need a Clean Audit of a Vanished, Unlinked, or Reverting Google Business Profile?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-text md:text-base">
              Operating from Santoshpur, Kolkata and supporting local businesses remotely across India, Spot My Business helps owners diagnose whether a profile was unlinked, closed by conflicting citations, or hard-removed—and prepares clean, policy-compliant recovery documentation with zero exaggerated promises or backdoor claims.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-bronze/20"
              >
                Request a GBP Diagnostic Review
              </Link>
              <Link
                href="/services/google-business-profile-optimization"
                className="rounded-full border border-border-color px-6 py-3 text-sm font-semibold text-gray-text transition-colors hover:text-heading"
              >
                Explore GBP Optimization →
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
                GBP Removal &amp; Closure Fix Guide
              </h3>

              <ol className="mt-4 space-y-2.5 text-xs text-gray-text">
                <li>
                  <a
                    href="#two-by-two-triage-matrix"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    1. 2×2 Dashboard vs. Incognito Maps Triage
                  </a>
                </li>
                <li>
                  <a
                    href="#permanently-closed-fix"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    2. Fixing &ldquo;Permanently Closed&rdquo; Reverts
                  </a>
                </li>
                <li>
                  <a
                    href="#recover-lost-profile-and-id"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    3. Recovering Lost Profiles &amp; Hidden Profile IDs
                  </a>
                </li>
                <li>
                  <a
                    href="#weekly-edit-defence-checklist"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    4. Weekly 5-Minute Edit-Defence Checklist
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
                  Audit Your Business Profile →
                </Link>
              </div>
            </nav>

            {/* Related Service Pillars */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Related Service Pillars
              </p>
              <h3 className="mt-2 text-base font-heading font-bold text-heading">
                Profile Protection &amp; Local Signals
              </h3>

              <div className="mt-4 space-y-3 text-xs">
                <Link
                  href="/services/google-business-profile-optimization"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">
                    Google Business Profile Optimization
                  </p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Edit monitoring, category calibration, holiday hours &amp; website NAP alignment.
                  </p>
                </Link>

                <Link
                  href="/services/google-maps-seo"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Google Maps SEO</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Pin accuracy, storefront vs. SAB rules &amp; local entity authority signals.
                  </p>
                </Link>

                <Link
                  href="/services/local-seo"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Local SEO</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Website LocalBusiness schema &amp; clean citation consistency that prevents reverts.
                  </p>
                </Link>

                <Link
                  href="/services/reputation-management"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Reputation Management</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Steady review activity &amp; timely replies that signal an open, active business.
                  </p>
                </Link>
              </div>
            </div>

            {/* Companion Recovery Guides */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Companion Recovery Guides</span>
              </div>
              <h3 className="text-base font-heading font-bold text-heading">
                Suspended Listing or Disabled Gmail?
              </h3>
              <p className="text-xs leading-relaxed text-gray-text">
                Use our exact companion checklists if your profile shows a red Suspended banner or your Google Account itself is disabled:
              </p>
              <div className="space-y-2 pt-1">
                <Link
                  href="/blog/fix-suspended-google-business-profile-india"
                  className="flex items-center gap-1.5 text-xs font-semibold text-light-bronze hover:underline"
                >
                  <span>Suspended GBP Reinstatement Checklist</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/blog/recover-suspended-google-account-gbp-access"
                  className="flex items-center gap-1.5 text-xs font-semibold text-light-bronze hover:underline"
                >
                  <span>Recover a Suspended Google Account</span>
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
