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
  Search,
  BarChart3,
  FileCode2,
  CheckCircle2,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog";

interface PostProps {
  post: BlogPost;
}

const gscStatusMatrix = [
  {
    status: "Page with redirect",
    severity: "Healthy (Normal)",
    meaning:
      "URL redirects cleanly to another canonical URL (e.g., http:// → https://, non-www → www, or trailing-slash normalization).",
    action:
      "Ignore in 'All known pages'. Only fix if a redirecting URL was mistakenly listed inside sitemap.xml or internal navigation.",
  },
  {
    status: "Excluded by 'noindex' tag",
    severity: "Healthy (Intentional)",
    meaning:
      "Page explicitly tells Googlebot not to index it via meta robots or X-Robots-Tag (e.g., /privacy-policy, /terms, or admin views).",
    action:
      "Ignore for legal/utility routes. Audit immediately only if a core service, location, or blog URL appears here by mistake.",
  },
  {
    status: "Alternate page with proper canonical tag",
    severity: "Healthy (Normal)",
    meaning:
      "Duplicate or UTM-tagged URL points via rel='canonical' to your main URL, and Google agrees with that choice.",
    action:
      "No action needed—Google is deduplicating URL variants cleanly instead of splitting ranking signals.",
  },
  {
    status: "Discovered – currently not indexed",
    severity: "Monitor / Strengthen",
    meaning:
      "Google knows the URL exists (via sitemap or links) but postponed crawling it due to crawl scheduling, site priority, or server capacity.",
    action:
      "Add contextual internal links from already-indexed pages, verify fast TTFB (≤0.8s), keep sitemap.xml clean, and avoid spamming Request Indexing.",
  },
  {
    status: "Crawled – currently not indexed",
    severity: "Action Required",
    meaning:
      "Googlebot fetched and read the page, then deliberately chose NOT to index it—typically a content uniqueness, thin-page, or intent decision.",
    action:
      "Run 'Test Live URL' to check rendered HTML, deepen unique local/technical substance, consolidate thin clones, then request a single recrawl.",
  },
  {
    status: "Duplicate without user-selected canonical",
    severity: "Action Required",
    meaning:
      "Two or more URLs serve near-identical content without an explicit rel='canonical' tag, forcing Google to guess which version to index.",
    action:
      "Add explicit self-referencing canonicals on every indexable page and remove duplicate parameter/trailing-slash URL generation.",
  },
  {
    status: "Soft 404",
    severity: "Action Required",
    meaning:
      "Page returns HTTP 200 OK to browsers, but Google sees an empty shell, 'not found' message, or failed client-side JavaScript render.",
    action:
      "Return true HTTP 404/410 for discontinued pages, or server-render core HTML content so Googlebot never sees a blank loading spinner.",
  },
  {
    status: "Server error (5xx) / Blocked by robots.txt",
    severity: "Critical Blocker",
    meaning:
      "Hosting timed out during Googlebot's fetch or a robots.txt disallow rule is accidentally blocking crawlable pages or CSS/JS assets.",
    action:
      "Check hosting logs/uptime immediately and verify robots.txt allows all indexable routes and critical layout assets.",
  },
];

const serpRewriteExamples = [
  {
    niche: "Dental Clinic (Kolkata)",
    query: '"root canal treatment salt lake kolkata"',
    weakTitle: "Services | BrightSmile Dental Clinic",
    strongTitle: "Root Canal Treatment in Salt Lake, Kolkata | BrightSmile Dental",
    whyItWins:
      "Matches exact treatment + neighborhood intent on mobile screens instead of forcing the patient to guess if the clinic offers endodontics nearby.",
  },
  {
    niche: "Packers & Movers (SAB)",
    query: '"local house shifting haltu kolkata"',
    weakTitle: "Home - Best Packers and Movers India",
    strongTitle: "House Shifting & Packers in Haltu, South Kolkata | Transparent Survey",
    whyItWins:
      "Replaces generic hype ('Best') with hyperlocal service-area precision and concrete scope—filtering for high-intent local families ready to call.",
  },
  {
    niche: "Coaching Institute",
    query: '"class 11 12 science coaching dankuni"',
    weakTitle: "Courses Offered | Academy Portal",
    strongTitle: "Class 11–12 Physics, Chemistry & JEE Coaching in Dankuni | Batch Info",
    whyItWins:
      "Parents immediately see exact board/entrance subjects and locality in the 55-character title before tapping, lifting qualified CTR over vague portals.",
  },
  {
    niche: "B2B Web & SEO Agency",
    query: '"website development cost india freelancer vs agency"',
    weakTitle: "Web Design Pricing & Packages",
    strongTitle: "Website Development Cost in India [2026]: Freelancer vs. Agency",
    whyItWins:
      "Signals up-to-date year relevance and directly mirrors the comparison phrasing buyers actually type into Google Search.",
  },
];

const monthlyGscRoutine = [
  {
    step: "01",
    duration: "5 mins",
    title: "Verify Domain Property & Sitemap Health",
    detail:
      "Open Sitemaps and confirm status reads 'Success' with zero parsing errors and that discovered URL count matches your real indexable page inventory.",
  },
  {
    step: "02",
    duration: "8 mins",
    title: "Check Page Indexing on 'All submitted pages'",
    detail:
      "Filter exclusively to submitted sitemap URLs. Confirm new blog posts and service pages are progressing from Discovered → Indexed and flag any new 'Crawled – currently not indexed' entries.",
  },
  {
    step: "03",
    duration: "10 mins",
    title: "Mine Positions 4–15 High-Impression, Low-CTR Queries",
    detail:
      "Compare Last 28 Days vs. Previous 28 Days (non-branded). Pick 2–3 high-intent local pages with rising impressions and low CTR to refine titles, intros, and internal links.",
  },
  {
    step: "04",
    duration: "4 mins",
    title: "Review Mobile Core Web Vitals (CrUX) & Enhancements",
    detail:
      "Check whether mobile LCP (≤2.5s), INP (≤200ms), or CLS (≤0.1) slipped into 'Needs improvement' after recent image or script changes, and verify Breadcrumb/Structured Data validity.",
  },
  {
    step: "05",
    duration: "3 mins",
    title: "Cross-Check Search Clicks Against Real Enquiries",
    detail:
      "Pair GSC landing-page clicks with actual phone calls, WhatsApp taps, and /contact attribution parameters so optimization prioritizes pages that generate genuine business.",
  },
];

export default function GoogleSearchConsoleAuditCtrIndexationPost({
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
            Google Search Console Audit Guide (Indexation &amp; CTR)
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
            <span>Santoshpur, Kolkata • Serving Businesses Across India</span>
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
              <span>Quick Answer — How to Audit Google Search Console Properly</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-heading md:text-base">
              A practical Google Search Console audit focuses on two first-party reports—never vanity scores. First, open <strong>Indexing → Pages</strong> and switch the top-left filter from <em>&ldquo;All known pages&rdquo;</em> to <strong>&ldquo;All submitted pages&rdquo;</strong> so you ignore harmless redirects and <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">noindex</code> legal URLs while isolating true blockers like <strong>Crawled – currently not indexed</strong> or missing canonicals. Second, open <strong>Performance → Search results</strong>, filter out branded terms, and isolate non-branded local queries in <strong>Positions 4–15 with high impressions and low CTR</strong>—fixing title/meta alignment, content depth, internal linking, and above-the-fold Call/WhatsApp visibility so existing search impressions turn into real enquiries.
            </p>
            <ul className="mt-4 grid gap-2.5 text-xs text-gray-text sm:grid-cols-3">
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">Filter Submitted URLs</strong>
                Ignore harmless redirects &amp; intentional noindex pages
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">Fix Root Causes</strong>
                Separate crawl queues from quality rejections
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">Mine Positions 4–15</strong>
                Convert existing local impressions into calls
              </li>
            </ul>
          </section>

          {/* Hero Diagram */}
          <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
            <Image
              src={post.heroImage}
              alt={post.heroImageAlt}
              width={1200}
              height={675}
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 800px"
              className="h-auto w-full object-cover"
            />
            <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
              Figure 1: Three-tier triage map for the Google Search Console Page Indexing report—separating healthy exclusions from crawl-queue delays and true technical or quality blockers.
            </figcaption>
          </figure>

          {/* SECTION 1: Reading Page Indexing Properly */}
          <section id="reading-page-indexing-report" className="space-y-5 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Section 01 • Page Indexing Triage</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Stop Panicking Over &ldquo;Not Indexed&rdquo; Counts: How to Read the Page Indexing Report
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              The single most common false alarm we see when auditing Indian business websites happens inside <strong>Indexing → Pages</strong>. A founder opens Search Console, sees <em>&ldquo;32 Indexed, 43 Not indexed,&rdquo;</em> and assumes more than half the website is broken.
            </p>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              In reality, Search Console defaults to <strong>&ldquo;All known pages&rdquo;</strong>—a raw bucket containing every URL variant Googlebot has ever encountered: <code className="rounded bg-secondary-bg px-1.5 py-0.5 text-xs text-light-bronze">http://</code> versions, non-<code className="rounded bg-secondary-bg px-1.5 py-0.5 text-xs text-light-bronze">www</code> variants, trailing-slash redirects, UTM-tagged campaign links, and legal boilerplate intentionally marked <code className="rounded bg-secondary-bg px-1.5 py-0.5 text-xs text-light-bronze">noindex</code>. Seeing those URLs under <em>Not indexed</em> is not an error—it proves your canonical redirects and <code className="rounded bg-secondary-bg px-1.5 py-0.5 text-xs text-light-bronze">noindex</code> rules are working exactly as engineered.
            </p>
            <div className="rounded-2xl border border-bronze/40 bg-secondary-bg p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-light-bronze">
                First Diagnostic Rule (Takes 5 Seconds)
              </p>
              <p className="text-sm leading-relaxed text-heading">
                Always click the top-left filter dropdown inside <strong>Indexing → Pages</strong> and switch from <em>All known pages</em> to <strong>All submitted pages</strong>. That isolates strictly the canonical URLs inside your <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">sitemap.xml</code>—giving you the true indexation ratio of pages you actually want ranking in Google.
              </p>
            </div>

            {/* Accessible Keyboard-Scrollable 8-Status Diagnostic Matrix */}
            <div className="pt-2">
              <h3
                id="gsc-status-matrix-heading"
                className="text-lg font-heading font-bold text-heading"
              >
                Master Reference: 8 Google Search Console Non-Indexed Statuses &amp; Exact Actions
              </h3>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="gsc-status-matrix-heading"
                className="mt-4 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze/50"
              >
                <table className="w-full min-w-[700px] border-collapse text-left text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border-color bg-primary-bg/70 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      <th scope="col" className="px-4 py-3.5">GSC Status Label</th>
                      <th scope="col" className="px-4 py-3.5">Triage Tier</th>
                      <th scope="col" className="px-4 py-3.5">What Google Actually Means</th>
                      <th scope="col" className="px-4 py-3.5">Correct Engineering Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color/60 text-gray-text">
                    {gscStatusMatrix.map((row) => (
                      <tr key={row.status} className="align-top">
                        <th scope="row" className="px-4 py-3.5 font-semibold text-heading">
                          {row.status}
                        </th>
                        <td className="px-4 py-3.5 font-medium text-light-bronze whitespace-nowrap">
                          {row.severity}
                        </td>
                        <td className="px-4 py-3.5 leading-relaxed">{row.meaning}</td>
                        <td className="px-4 py-3.5 leading-relaxed">{row.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-text">
                Tip: Scroll horizontally (or tab into the region and use arrow keys) on smaller viewports to inspect every diagnostic column.
              </p>
            </div>
          </section>

          {/* SECTION 2: Discovered vs Crawled Deep Dive */}
          <section id="discovered-vs-crawled-fixes" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              <span>Section 02 • Unsticking Indexation Gaps</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              &ldquo;Discovered – Currently Not Indexed&rdquo; vs. &ldquo;Crawled – Currently Not Indexed&rdquo;
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              These two labels sound nearly identical, yet they require completely different engineering remedies. Treating a quality rejection like a crawl delay—or spamming the <strong>Request Indexing</strong> button daily—wastes weeks without moving a single URL into search results.
            </p>

            <div className="grid gap-5 md:grid-cols-2">
              {/* Discovered Card */}
              <div className="rounded-2xl border border-bronze/40 bg-secondary-bg p-6 space-y-3">
                <span className="inline-block rounded-full border border-border-color bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Status A • Crawl Queue Signal
                </span>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Discovered – currently not indexed
                </h3>
                <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                  Google found the URL (typically via <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">sitemap.xml</code> or links) but <strong>has not fetched it yet</strong>. On a newer or steadily expanding business website, seeing newly published blog posts or city pages sit here for 1–3 weeks is completely normal.
                </p>
                <ul className="space-y-2 pt-2 text-xs text-gray-text border-t border-border-color/60">
                  <li>
                    <strong className="text-heading">1. Add contextual internal links:</strong> Link to the waiting page from your homepage, matching service hub, and already-indexed blog articles. Orphan URLs buried only in sitemaps wait longest.
                  </li>
                  <li>
                    <strong className="text-heading">2. Speed up server TTFB:</strong> Slow shared hosting (&gt;1.8s TTFB) forces Googlebot to throttle crawl concurrency to avoid crashing your server.
                  </li>
                  <li>
                    <strong className="text-heading">3. Prune junk crawl traps:</strong> Eliminate infinite filter parameters, empty WordPress tag archives, and dead pagination so Google spends crawl capacity on real revenue pages.
                  </li>
                </ul>
              </div>

              {/* Crawled Card */}
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
                <span className="inline-block rounded-full border border-border-color bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Status B • Value &amp; Quality Decision
                </span>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Crawled – currently not indexed
                </h3>
                <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                  Googlebot <strong>already crawled and read the page</strong>, then actively declined to index it. Clicking &ldquo;Request Indexing&rdquo; without changing the page rarely works because Google isn&apos;t blocked technically—it judged the page redundant or thin.
                </p>
                <ul className="space-y-2 pt-2 text-xs text-gray-text border-t border-border-color/60">
                  <li>
                    <strong className="text-heading">1. Inspect rendered HTML first:</strong> Use <strong>URL Inspection → Test Live URL → View Tested Page</strong> to confirm Google actually sees your text and headings (not an empty client-JS loading shell).
                  </li>
                  <li>
                    <strong className="text-heading">2. Eliminate doorway clones:</strong> City pages that merely swap &ldquo;Kolkata&rdquo; for &ldquo;Pune&rdquo; across identical paragraphs routinely land here—see our{" "}
                    <Link
                      href="/blog/local-seo-strategy-kolkata-indian-businesses"
                      className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                    >
                      anti-doorway Local SEO architecture guide
                    </Link>
                    .
                  </li>
                  <li>
                    <strong className="text-heading">3. Consolidate thin overlapping URLs:</strong> Merge two 250-word overlapping pages into one authoritative guide and 301-redirect the weaker duplicate.
                  </li>
                </ul>
              </div>
            </div>

            {/* URL Inspection & Validate Fix Discipline Box */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
              <h3 className="text-base font-heading font-bold text-heading md:text-lg">
                URL Inspection Quota &amp; &ldquo;Validate Fix&rdquo; Discipline
              </h3>
              <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                Google does not publish a fixed public quota for manual <strong>Request Indexing</strong> clicks, though real-world properties typically hit a rolling ceiling around <strong>10–12 URLs per 24 hours</strong>. Submitting the same URL five times does not accelerate crawling. Reserve manual requests strictly for brand-new flagship service pages or articles you just substantively upgraded—and let a clean XML sitemap (which supports up to 50,000 URLs / 50 MB uncompressed) handle routine discovery.
              </p>
              <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                Similarly, <strong>never click &ldquo;Validate Fix&rdquo;</strong> on intentional exclusions such as <em>Page with redirect</em> or <em>Excluded by &apos;noindex&apos; tag</em>. Validation fails automatically because those redirects and <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">noindex</code> tags are supposed to stay in place.
              </p>
            </div>
          </section>

          {/* SECTION 3: High Impressions, Low CTR -> Calls */}
          <section id="high-impressions-low-ctr-playbook" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <BarChart3 className="w-4 h-4" aria-hidden="true" />
              <span>Section 03 • Turning Impressions Into Calls</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              High Impressions, Low Clicks: The Positions 4–15 CTR &amp; Conversion Playbook
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Getting indexed is only step one. The fastest, most verifiable revenue gains in Search Console sit inside <strong>Performance → Search results</strong>: pages that Google <em>already</em> trusts enough to show hundreds or thousands of times on Page 1 (Positions 4–10) or top of Page 2 (Positions 11–15), yet almost nobody clicks—or clicks bounce before calling.
            </p>

            {/* Inline Diagram 2 */}
            <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
              <Image
                src="/images/blog/gsc-high-impressions-low-ctr-funnel-2026.webp"
                alt="Four-stage Google Search Console funnel showing how to turn Positions 4 to 15 high-impression queries into clicks, phone calls, and WhatsApp enquiries"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 800px"
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
                Figure 2: The 4-stage pipeline from Search Console striking-distance filters (Positions 4–15) to SERP snippet clarity, on-page proof, and frictionless mobile Call/WhatsApp capture.
              </figcaption>
            </figure>

            <div className="space-y-4 text-sm leading-relaxed text-gray-text md:text-base">
              <h3 className="text-lg font-heading font-bold text-heading">
                Exact 4-Filter Sequence to Surface Striking-Distance Opportunities
              </h3>
              <ol className="list-decimal space-y-2.5 pl-5">
                <li>
                  <strong className="text-heading">Enable all four metric cards:</strong> Toggle <em>Total clicks</em>, <em>Total impressions</em>, <em>Average CTR</em>, and <em>Average position</em> across the <strong>Last 28 days</strong> (or <strong>Last 3 months</strong> if your local niche has lower monthly search volume).
                </li>
                <li>
                  <strong className="text-heading">Exclude branded searches:</strong> Click <strong>+ New → Query → Queries not containing → [your brand name]</strong>. People searching your exact company name naturally click at 30%–60% CTR and mask weak non-branded performance.
                </li>
                <li>
                  <strong className="text-heading">Filter Position between 4 and 15 &amp; sort by Impressions:</strong> These are high-leverage searches where Google already recognizes your relevance, meaning focused title, copy, and internal-link upgrades can lift CTR and rank without starting from zero.
                </li>
                <li>
                  <strong className="text-heading">Audit query-to-page mapping (catch cannibalization):</strong> Click any promising query, then switch from the <em>Queries</em> tab to the <strong>Pages</strong> tab. If Google is showing your generic homepage or an outdated blog post instead of your dedicated service page, strengthen internal anchor links and align headings on the right target URL.
                </li>
              </ol>
            </div>

            {/* Accessible Keyboard-Scrollable SERP Rewrite Table */}
            <div className="pt-2">
              <h3
                id="serp-ctr-rewrite-heading"
                className="text-lg font-heading font-bold text-heading"
              >
                Before vs. After: Turning Vague Indian Local Titles Into Honest, High-CTR Snippets
              </h3>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="serp-ctr-rewrite-heading"
                className="mt-4 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze/50"
              >
                <table className="w-full min-w-[700px] border-collapse text-left text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border-color bg-primary-bg/70 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      <th scope="col" className="px-4 py-3.5">Local Vertical &amp; Query</th>
                      <th scope="col" className="px-4 py-3.5">Weak Low-CTR Title</th>
                      <th scope="col" className="px-4 py-3.5">Clear Intent-Matched Title</th>
                      <th scope="col" className="px-4 py-3.5">Why Searchers Click</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color/60 text-gray-text">
                    {serpRewriteExamples.map((item) => (
                      <tr key={item.niche} className="align-top">
                        <th scope="row" className="px-4 py-3.5">
                          <span className="block font-semibold text-heading">{item.niche}</span>
                          <span className="mt-1 block text-[11px] font-normal text-light-bronze">
                            {item.query}
                          </span>
                        </th>
                        <td className="px-4 py-3.5 text-gray-text/80 line-through decoration-border-color">
                          {item.weakTitle}
                        </td>
                        <td className="px-4 py-3.5 font-medium text-heading">
                          {item.strongTitle}
                        </td>
                        <td className="px-4 py-3.5 leading-relaxed">{item.whyItWins}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
              <h3 className="text-base font-heading font-bold text-heading md:text-lg">
                Why Clicks Still Fail to Produce Calls If Post-Click Friction Exists
              </h3>
              <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                Improving CTR only pays off if the visitor who lands on your page can act smoothly on an Indian 4G/5G smartphone. Check two post-click realities on every high-impression landing page: (1) verify real-user mobile LCP (≤2.5s) and INP (≤200ms) inside Search Console&apos;s Core Web Vitals report—detailed in our{" "}
                <Link
                  href="/blog/core-web-vitals-lcp-inp-cls-business-guide"
                  className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                >
                  Core Web Vitals plain-English guide
                </Link>
                —and (2) make sure a clear service confirmation, direct Tap-to-Call / WhatsApp button, and verifiable trust proof sit cleanly on the first mobile screen.
              </p>
            </div>
          </section>

          {/* SECTION 4: Sitemap, Canonical & Image Ownership Hygiene */}
          <section id="sitemap-and-image-hygiene" className="space-y-5 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <FileCode2 className="w-4 h-4" aria-hidden="true" />
              <span>Section 04 • Sitemaps &amp; Canonical Image Ownership</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Domain Property Setup, Sitemap Hygiene &amp; Fixing Google Images Routing
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Three subtle architectural issues quietly leak crawl efficiency and search traffic across Indian SME websites—and every single one is straightforward to fix once spotted:
            </p>
            <ul className="space-y-3.5 text-sm text-gray-text">
              <li className="rounded-2xl border border-border-color bg-secondary-bg p-5">
                <p className="font-heading text-base font-bold text-heading">
                  1. Verify a DNS Domain Property (<code className="text-xs text-light-bronze">sc-domain:yourdomain.in</code>)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed md:text-sm">
                  URL-prefix properties only track one protocol/host slice (e.g., <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">https://www.</code>). Verifying via a single DNS TXT record gives you full visibility across <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">http</code>, <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">https</code>, apex, <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">www</code>, and subdomains so redirect chains or accidental split-indexing never hide in blind spots.
                </p>
              </li>
              <li className="rounded-2xl border border-border-color bg-secondary-bg p-5">
                <p className="font-heading text-base font-bold text-heading">
                  2. Keep <code className="text-xs text-light-bronze">sitemap.xml</code> Strictly 200-OK Canonical URLs
                </p>
                <p className="mt-1.5 text-xs leading-relaxed md:text-sm">
                  Every URL inside your XML sitemap should return HTTP 200 OK, contain a self-referencing canonical matching the exact sitemap URL (consistent trailing-slash rule), and never include <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">noindex</code> policy pages or 301-redirecting slugs. Pair real <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">&lt;lastmod&gt;</code> dates only when content genuinely updates—never auto-stamp fake daily timestamps across unchanged pages.
                </p>
              </li>
              <li className="rounded-2xl border border-border-color bg-secondary-bg p-5">
                <p className="font-heading text-base font-bold text-heading">
                  3. Map Canonical Image Ownership (Stop Google Images Sending Blog/Team Clicks to <code className="text-xs text-light-bronze">/</code>)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed md:text-sm">
                  Have you ever searched your brand on Google Images, clicked a blog diagram or founder portrait, and noticed Google&apos;s &ldquo;Visit&rdquo; button routes to your homepage (<code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">/</code>) instead of the actual blog post or <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">/about</code> page? That happens when blog thumbnails are rendered as HTML <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">&lt;img&gt;</code> tags on the homepage or team photos are embedded inside site-wide layout JSON-LD. Adding <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">&lt;image:image&gt;</code> entries in your XML sitemap and keeping HTML <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">&lt;img&gt;</code> + <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">ImageObject</code> schema strictly on each asset&apos;s canonical owner page ensures image search visitors land on the exact destination page.
                </p>
              </li>
            </ul>
          </section>

          {/* SECTION 5: 30-Minute Monthly Governance Routine */}
          <section id="monthly-gsc-routine" className="space-y-5 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Section 05 • Sustainable Cadence</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              The 30-Minute Monthly Google Search Console Governance Routine
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Checking Search Console every morning causes knee-jerk edits over normal 48-hour rank noise. Instead, run this focused 30-minute audit once a month—or hand it off under a structured{" "}
              <Link
                href="/services/google-search-console-management"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                Google Search Console management workflow
              </Link>
              :
            </p>

            <ol className="space-y-3">
              {monthlyGscRoutine.map((item) => (
                <li
                  key={item.step}
                  className="flex flex-col gap-2 rounded-2xl border border-border-color bg-secondary-bg p-5 sm:flex-row sm:items-start sm:gap-5"
                >
                  <div className="flex items-center gap-2.5 shrink-0 sm:w-28 sm:flex-col sm:items-start sm:gap-1">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-light-bronze">
                      Check {item.step}
                    </span>
                    <span className="rounded-full border border-border-color bg-primary-bg px-2.5 py-0.5 text-[11px] text-gray-text">
                      {item.duration}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-base font-bold text-heading">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* SECTION 6: Native Accessible FAQ (Zero FAQPage JSON-LD) */}
          <section id="faq" className="space-y-4 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Google Search Console &amp; Indexing FAQs
            </h2>

            <div className="mt-4 space-y-4">
              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Should every single URL in Search Console be &ldquo;Indexed&rdquo;?</span>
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
                    No—and trying to force 100% of &ldquo;All known pages&rdquo; into the index is a mistake. Redirect URLs (<code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">http://</code>, non-www, trailing slashes), UTM tracking variants, API endpoints, and legal pages (<code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">/privacy-policy</code>, <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">/terms</code>) belong in the &ldquo;Not indexed&rdquo; bucket. Judge site health strictly by filtering to <strong>All submitted pages</strong>.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>How long does Google take to index a newly published service page or blog post?</span>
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
                    On an established, fast static site with a clean XML sitemap and internal links from existing hubs, Google often crawls and indexes new guides within a few days to 2–3 weeks. Newer domains or large batches of location pages can sit in <em>Discovered – currently not indexed</em> longer while Google evaluates site-wide quality and crawl demand—no agency can honestly guarantee instant indexing.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Why does Search Console show rising impressions but flat or low clicks?</span>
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
                    Rising impressions with low clicks usually mean your pages are newly entering Page 2 or the lower half of Page 1 (Positions 6–20), where natural CTR is under 2%, OR your title and meta description do not match the searcher&apos;s city/service intent clearly enough to beat higher listings and Google Maps results. Rewriting generic titles, adding dedicated service/locality context, and earning contextual internal links lifts both position and CTR over 30–90 days.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Does submitting a sitemap or verifying Search Console automatically boost rankings?</span>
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
                    No. Search Console is a diagnostic instrument—not a ranking switch. Submitting a clean sitemap removes discovery friction, while actual ranking and conversion gains come from what you engineer using Search Console&apos;s data: clearer service pages, stronger internal links, faster mobile Core Web Vitals, and better GBP/reputation alignment.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Does Google Search Console track AI Overviews and Gemini search impressions?</span>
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
                    Yes—Google includes clicks and impressions from AI Overviews inside your standard Search Console Web Performance totals (though they are not broken out into a separate filter tab today). Keeping your pages cleanly indexed, structured with valid JSON-LD, and written with clear direct-answer sections ensures you stay eligible for both classic blue links and AI-synthesized answers.
                  </p>
                </div>
              </details>
            </div>
          </section>

          {/* Bottom Conversion CTA */}
          <section className="rounded-2xl border border-bronze/40 bg-secondary-bg p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              First-Party Search Diagnostics
            </p>
            <h2 className="mt-2 text-2xl font-heading font-bold text-heading md:text-3xl">
              Want a Clear Technical Audit of Your Google Search Console Data?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-text md:text-base">
              Based in Santoshpur, Kolkata and serving businesses remotely across India, Spot My Business audits domain properties, page indexing gaps, XML/image sitemaps, and Positions 4–15 CTR opportunities—giving you a prioritized engineering roadmap with zero fabricated metrics or guaranteed rank promises.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-bronze/20"
              >
                Request a Search Console Audit
              </Link>
              <Link
                href="/services/google-search-console-management"
                className="rounded-full border border-border-color px-6 py-3 text-sm font-semibold text-gray-text transition-colors hover:text-heading"
              >
                Explore Search Console Management →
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
                Search Console Audit Guide
              </h3>

              <ol className="mt-4 space-y-2.5 text-xs text-gray-text">
                <li>
                  <a
                    href="#reading-page-indexing-report"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    1. Reading Page Indexing &amp; 8-Status Matrix
                  </a>
                </li>
                <li>
                  <a
                    href="#discovered-vs-crawled-fixes"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    2. Discovered vs. Crawled – Not Indexed
                  </a>
                </li>
                <li>
                  <a
                    href="#high-impressions-low-ctr-playbook"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    3. Positions 4–15 High-Impression CTR Playbook
                  </a>
                </li>
                <li>
                  <a
                    href="#sitemap-and-image-hygiene"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    4. Sitemaps &amp; Canonical Image Ownership
                  </a>
                </li>
                <li>
                  <a
                    href="#monthly-gsc-routine"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    5. 30-Minute Monthly GSC Routine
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
                  Diagnose Your Indexation →
                </Link>
              </div>
            </nav>

            {/* Related Service Pillars */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Related Service Pillars
              </p>
              <h3 className="mt-2 text-base font-heading font-bold text-heading">
                Search Architecture &amp; Data
              </h3>

              <div className="mt-4 space-y-3 text-xs">
                <Link
                  href="/services/google-search-console-management"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">
                    Google Search Console Management
                  </p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Domain verification, indexation triage, sitemap governance &amp; CTR insights.
                  </p>
                </Link>

                <Link
                  href="/services/website-seo"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Website SEO &amp; On-Page Architecture</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Canonical hierarchy, title/meta optimization, and internal linking systems.
                  </p>
                </Link>

                <Link
                  href="/services/website-performance"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Website Performance (CWV)</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Fixing mobile LCP, INP, and CLS bottlenecks flagged in CrUX field reports.
                  </p>
                </Link>

                <Link
                  href="/services/ai-search-optimization"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">
                    AI Search Optimization (GEO &amp; AEO)
                  </p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Entity clarity and structured data built for AI Overviews &amp; Gemini.
                  </p>
                </Link>
              </div>
            </div>

            {/* Verified Engineering Proof */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Live Technical Builds</span>
              </div>
              <h3 className="text-base font-heading font-bold text-heading">
                Inspect Our Portfolio Architecture
              </h3>
              <p className="text-xs leading-relaxed text-gray-text">
                Review live client websites and Google Business Profiles we engineer and maintain across Kolkata and West Bengal.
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
