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
  Gauge,
  Cpu,
  Smartphone,
  Server,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog";

interface PostProps {
  post: BlogPost;
}

const cwvThresholdsMatrix = [
  {
    metric: "LCP (Largest Contentful Paint)",
    role: "Core Web Vital — Loading",
    customerQuestion: '"Did the main hero content show up fast?"',
    good: "≤ 2.5 seconds",
    needsImprovement: "2.5s – 4.0s",
    poor: "> 4.0 seconds",
    primaryCause:
      "Uncompressed 1–3 MB hero images, missing fetchpriority='high', lazy-loaded above-the-fold banners, or slow server TTFB.",
  },
  {
    metric: "INP (Interaction to Next Paint)",
    role: "Core Web Vital — Responsiveness (Replaced FID on 12 Mar 2024)",
    customerQuestion: '"Did the page react immediately when I tapped?"',
    good: "≤ 200 ms",
    needsImprovement: "200 ms – 500 ms",
    poor: "> 500 ms",
    primaryCause:
      "Heavy client-side JavaScript bundles, bloated drag-and-drop builders, unoptimized chat widgets, and long main-thread tasks on mid-range mobile CPUs.",
  },
  {
    metric: "CLS (Cumulative Layout Shift)",
    role: "Core Web Vital — Visual Stability",
    customerQuestion: '"Did the page stay still when I tapped Call Now?"',
    good: "≤ 0.10",
    needsImprovement: "0.10 – 0.25",
    poor: "> 0.25",
    primaryCause:
      "Images/iframes missing explicit width & height attributes, late-loading web fonts causing text reflow, or top-injected announcement banners.",
  },
  {
    metric: "TTFB (Time to First Byte)",
    role: "Supporting Diagnostic — Server",
    customerQuestion: '"How fast did the server respond to my request?"',
    good: "≤ 0.8 seconds",
    needsImprovement: "0.8s – 1.8s",
    poor: "> 1.8 seconds",
    primaryCause:
      "Overloaded shared hosting, uncached database queries on every visit, missing CDN edge caching, or multi-hop HTTP → HTTPS → www redirect chains.",
  },
  {
    metric: "FCP (First Contentful Paint)",
    role: "Supporting Diagnostic — First Paint",
    customerQuestion: '"Did anything appear on the blank screen quickly?"',
    good: "≤ 1.8 seconds",
    needsImprovement: "1.8s – 3.0s",
    poor: "> 3.0 seconds",
    primaryCause:
      "Render-blocking CSS/JS stylesheets in <head>, slow third-party Google Fonts handshakes, or bloated DOM payloads.",
  },
];

const labVsFieldMatrix = [
  {
    dimension: "Data Source",
    lab: "Single synthetic run inside Lighthouse / PageSpeed Insights using throttled hardware.",
    field: "Chrome User Experience Report (CrUX) collected from real opted-in Chrome visitors over a rolling 28-day window.",
  },
  {
    dimension: "User Interactions Measured",
    lab: "None — Lighthouse never taps menus, opens accordions, or fills forms; it substitutes Total Blocking Time (TBT, 30% weight) as an approximation.",
    field: "Captures real INP across every click, tap, and key press throughout the entire page session.",
  },
  {
    dimension: "Device & Network Reality",
    lab: "Fixed simulated profile (can look artificially fast on desktop tests).",
    field: "Reflects real Indian 4G/5G networks, mid-range Android processors, and background app load—evaluated separately for Mobile and Desktop.",
  },
  {
    dimension: "How Passing Is Decided",
    lab: "Weighted 0–100 score (TBT 30%, LCP 25%, CLS 25%, FCP 10%, Speed Index 10%).",
    field: "Strict 75th percentile pass/fail gate: ≥75% of real visits must hit 'Good' on LCP, INP, and CLS simultaneously.",
  },
  {
    dimension: "Best Engineering Use",
    lab: "Debugging regressions locally before deploying code changes.",
    field: "Verifying real visitor experience and Google Search Console Core Web Vitals status.",
  },
];

export default function CoreWebVitalsBusinessGuidePost({ post }: PostProps) {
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
            Core Web Vitals Explained: LCP, INP &amp; CLS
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
            Last Updated: <time dateTime={post.modifiedDate}>December 4, 2026</time>
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-heading font-bold leading-tight text-heading sm:text-4xl md:text-5xl">
          Core Web Vitals in Plain English: What LCP, INP, and CLS Measure—and What Actually Fixes Slow Mobile Pages
        </h1>

        <p className="mt-5 text-base md:text-lg leading-relaxed text-gray-text">
          Business owners are routinely pitched &ldquo;guaranteed 99+ Google PageSpeed scores&rdquo; by agencies showing a synthetic desktop screenshot—even while real mobile customers on Indian 4G networks wait four seconds for the homepage to appear or accidentally tap the wrong button as the layout jumps. Grounded directly in Google&rsquo;s official <code className="text-light-bronze">web.dev</code> documentation, this guide translates <strong>LCP</strong>, <strong>INP</strong>, and <strong>CLS</strong> into plain business language and outlines the four engineering fixes that actually remove mobile friction.
        </p>

        {/* Credibility Byline & Verification Log */}
        <div className="mt-6 flex flex-col gap-4 border-y border-border-color py-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-text">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary-bg border border-border-color font-heading font-bold text-light-bronze">
                SB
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
              <span>Grounded in Official Google web.dev &amp; CrUX Standards</span>
            </div>
          </div>

          <details className="group rounded-xl border border-border-color bg-secondary-bg/60 px-4 py-2.5 text-xs text-gray-text">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-heading">
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-light-bronze" aria-hidden="true" />
                Technical Specification &amp; Revision Log (December 2026)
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
                <strong className="text-heading">Dec 04, 2026:</strong> Verified all thresholds against Google&rsquo;s official <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer" className="text-light-bronze underline">web.dev/articles/vitals</a> documentation (LCP &le;2.5s, INP &le;200ms replacing FID since March 12, 2024, CLS &le;0.1, TTFB &le;0.8s, FCP &le;1.8s).
              </li>
              <li>
                <strong className="text-heading">Zero-Hype Engineering Standard:</strong> Spot My Business never sells vanity Lighthouse scores or guarantees ranking spikes from speed tweaks alone—performance exists to eliminate visitor friction and support crawl/conversion health.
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
              <span>Quick Answer: The 3 Core Web Vitals &amp; Good Thresholds (2026)</span>
            </div>
            <p className="mt-3 text-sm md:text-base leading-relaxed text-heading font-medium">
              Google&rsquo;s three Core Web Vitals measure real-world page experience: <strong>LCP</strong> (loading speed, good <strong>&le;2.5s</strong>), <strong>INP</strong> (tap/click responsiveness, which replaced FID on March 12, 2024, good <strong>&le;200ms</strong>), and <strong>CLS</strong> (visual stability, good <strong>&le;0.1</strong>)—evaluated at the <strong>75th percentile</strong> of real Chrome visits over 28 days.
            </p>
            <div className="mt-5 border-t border-border-color pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-light-bronze mb-3">
                Jump to Any Section:
              </p>
              <ul className="grid gap-2 sm:grid-cols-2 text-xs text-gray-text">
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#three-metrics-customer-questions" className="hover:text-light-bronze underline underline-offset-2">
                    1. LCP, INP &amp; CLS Translated Into Customer Questions
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#75th-percentile-lab-vs-field" className="hover:text-light-bronze underline underline-offset-2">
                    2. The 75th Percentile Rule &amp; Lab vs. Field Data
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#four-engineering-fixes" className="hover:text-light-bronze underline underline-offset-2">
                    3. 4 Practical Engineering Fixes That Work
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#no-vanity-scores" className="hover:text-light-bronze underline underline-offset-2">
                    4. Why We Never Promise Vanity PageSpeed Scores
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-light-bronze font-bold">☐</span>
                  <a href="#faq" className="hover:text-light-bronze underline underline-offset-2">
                    5. Frequently Asked Questions (CWV &amp; Rankings)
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
              Figure 1: Official 2026 Core Web Vitals thresholds (LCP &le;2.5s, INP &le;200ms, CLS &le;0.10) plus supporting diagnostics (TTFB &le;0.8s, FCP &le;1.8s) evaluated at the 75th percentile.
            </figcaption>
          </figure>

          {/* Section 1: The Three Metrics Translated Into Real Customer Questions */}
          <section id="three-metrics-customer-questions" className="space-y-5 pt-2">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">
              1. The Three Metrics Translated Into Real Customer Questions
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-text">
              Core Web Vitals are not abstract developer vanity numbers—they map directly to the three moments where a prospective customer in Kolkata, Mumbai, or Bengaluru either stays to call your business or hits the browser Back button. As documented in{" "}
              <a
                href="https://web.dev/explore/learn-core-web-vitals"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light-bronze underline underline-offset-2 hover:text-champagne"
              >
                Google&rsquo;s web.dev Core Web Vitals learning hub
              </a>
              , every metric has three clear bands: <strong>Good</strong>, <strong>Needs Improvement</strong>, and <strong>Poor</strong>:
            </p>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="cwv-thresholds-caption"
              className="mt-6 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze"
            >
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <caption
                  id="cwv-thresholds-caption"
                  className="border-b border-border-color bg-primary-bg/60 px-5 py-3 text-left font-heading text-xs font-bold uppercase tracking-wider text-light-bronze"
                >
                  Table 1: 2026 Core Web Vitals &amp; Supporting Diagnostics Thresholds Matrix (75th Percentile)
                </caption>
                <thead>
                  <tr className="border-b border-border-color bg-primary-bg/40 text-heading font-heading">
                    <th scope="col" className="p-4 font-bold">Metric</th>
                    <th scope="col" className="p-4 font-bold">Real Customer Question</th>
                    <th scope="col" className="p-4 font-bold" style={{ color: "var(--blog-growth, #7B8E77)" }}>
                      Good (75th Pct)
                    </th>
                    <th scope="col" className="p-4 font-bold text-light-bronze">Needs Improvement</th>
                    <th scope="col" className="p-4 font-bold text-red-400">Poor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color text-gray-text">
                  {cwvThresholdsMatrix.map((row, idx) => (
                    <tr
                      key={row.metric}
                      className={idx % 2 === 1 ? "bg-primary-bg/25" : "bg-secondary-bg"}
                    >
                      <th scope="row" className="p-4 font-semibold text-heading align-top">
                        {row.metric}
                        <span className="mt-1 block text-[11px] font-normal text-gray-text/80">
                          {row.role}
                        </span>
                      </th>
                      <td className="p-4 align-top text-xs">
                        <span className="font-medium text-heading">{row.customerQuestion}</span>
                        <span className="mt-1 block text-[11px] text-gray-text/85">
                          Cause: {row.primaryCause}
                        </span>
                      </td>
                      <td
                        className="p-4 align-top font-mono text-xs font-bold"
                        style={{ color: "var(--blog-growth, #7B8E77)" }}
                      >
                        {row.good}
                      </td>
                      <td className="p-4 align-top font-mono text-xs text-light-bronze">
                        {row.needsImprovement}
                      </td>
                      <td className="p-4 align-top font-mono text-xs text-red-400">
                        {row.poor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: 75th Percentile Rule & Lab vs. Field Data */}
          <section id="75th-percentile-lab-vs-field" className="space-y-5 border-t border-border-color pt-10">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">
              2. How Does the 75th Percentile Rule Work—and Why Does Lab Data Differ From Field Data?
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-text">
              Open PageSpeed Insights for almost any Indian small-business website and you will see two very different sections: <strong>&ldquo;Discover what your real users are experiencing&rdquo; (CrUX Field Data)</strong> at the top, and <strong>&ldquo;Diagnose performance issues&rdquo; (Lighthouse Lab Data)</strong> underneath. Confusing the two leads businesses to spend money fixing the wrong problem.
            </p>

            {/* Visual 1: Lab vs CrUX Diagnostic */}
            <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
              <Image
                src="/images/blog/lab-vs-crux-75th-percentile-diagnostic.webp"
                alt="Comparison between Lighthouse synthetic lab scores and 28-day CrUX real-user field data showing why 67.5 percent Good LCP fails overall Core Web Vitals"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 800px"
                className="w-full h-auto object-cover"
              />
              <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
                Figure 2: Why a synthetic Lighthouse test cannot measure live INP, and why falling below 75% on a single Core Web Vital fails the entire URL in Google Search Console.
              </figcaption>
            </figure>

            {/* 75th Percentile Diagnostic Callout Box */}
            <div className="rounded-2xl border-2 border-amber-500/40 bg-secondary-bg p-6 md:p-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>75th Percentile Diagnostic Example</span>
              </div>
              <h3 className="text-lg md:text-xl font-heading font-bold text-heading">
                Why 67.5% Good LCP + 95.3% Good INP + 98.5% Good CLS Still FAILS
              </h3>
              <p className="text-sm leading-relaxed text-gray-text">
                Google does <strong>not</strong> average your three metrics together. To pass Core Web Vitals in{" "}
                <Link
                  href="/services/google-search-console-management"
                  className="text-light-bronze underline underline-offset-2 hover:text-champagne"
                >
                  Google Search Console
                </Link>
                , at least <strong>75% of real visits</strong> over the past 28 days must reach &ldquo;Good&rdquo; on <strong>every single Core Web Vital independently</strong> (evaluated separately for Mobile and Desktop). If 95.3% of mobile taps pass INP and 98.5% pass CLS, but only <strong>67.5%</strong> of visits load the hero image within 2.5 seconds, the entire URL is marked <strong>Failed</strong> until LCP crosses 75%.
              </p>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="lab-vs-field-caption"
              className="mt-6 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze"
            >
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <caption
                  id="lab-vs-field-caption"
                  className="border-b border-border-color bg-primary-bg/60 px-5 py-3 text-left font-heading text-xs font-bold uppercase tracking-wider text-light-bronze"
                >
                  Table 2: Lighthouse Lab Data vs. Search Console CrUX Field Data
                </caption>
                <thead>
                  <tr className="border-b border-border-color bg-primary-bg/40 text-heading font-heading">
                    <th scope="col" className="p-4 font-bold">Comparison Dimension</th>
                    <th scope="col" className="p-4 font-bold">Lighthouse Lab Data (Simulated)</th>
                    <th scope="col" className="p-4 font-bold text-light-bronze">CrUX Field Data (Real Visitors)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color text-gray-text">
                  {labVsFieldMatrix.map((row, idx) => (
                    <tr
                      key={row.dimension}
                      className={idx % 2 === 1 ? "bg-primary-bg/25" : "bg-secondary-bg"}
                    >
                      <th scope="row" className="p-4 font-semibold text-heading align-top">
                        {row.dimension}
                      </th>
                      <td className="p-4 align-top text-xs">{row.lab}</td>
                      <td className="p-4 align-top text-xs font-medium text-heading">
                        {row.field}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Mid-Post Consultation CTA */}
          <aside
            aria-label="Mobile Speed Diagnostic"
            className="rounded-2xl border border-bronze/40 bg-gradient-to-br from-secondary-bg to-primary-bg p-6 md:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                  Real-World Mobile Audit
                </p>
                <h3 className="text-xl font-heading font-bold text-heading">
                  Seeing &ldquo;Poor&rdquo; or &ldquo;Needs Improvement&rdquo; Mobile URLs in Search Console?
                </h3>
                <p className="text-xs md:text-sm text-gray-text leading-relaxed">
                  Share your domain and our Kolkata web engineering team will pinpoint the exact LCP hero bottleneck, blocking JavaScript bundle, or layout shift causing mobile drop-offs—without selling plugin gimmicks.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-3 text-xs md:text-sm font-semibold text-white hover:shadow-lg hover:shadow-bronze/20 transition-all"
                >
                  <span>Request a Speed Audit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Section 3: The 4 Practical Engineering Fixes */}
          <section id="four-engineering-fixes" className="space-y-6 border-t border-border-color pt-10">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">
              3. The 4 Practical Engineering Fixes We Execute at Spot My Business
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-text">
              On our{" "}
              <Link
                href="/services/website-performance"
                className="text-light-bronze underline underline-offset-2 hover:text-champagne"
              >
                Website Performance Optimization
              </Link>{" "}
              and{" "}
              <Link
                href="/services/website-development"
                className="text-light-bronze underline underline-offset-2 hover:text-champagne"
              >
                Custom Website Development
              </Link>{" "}
              projects, fixing mobile Core Web Vitals comes down to four durable architectural changes rather than installing five conflicting caching plugins:
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-light-bronze">
                  <Gauge className="w-4 h-4" aria-hidden="true" />
                  <span>Fix 01 • LCP (&le;2.5s)</span>
                </div>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Compress Hero Media &amp; Elevate LCP Priority
                </h3>
                <p className="text-xs md:text-sm leading-relaxed text-gray-text">
                  Convert multi-megabyte hero PNG/JPEG banners into crisp WebP/AVIF assets (we keep our own article hero diagrams under <strong>45 KB</strong>), set <code className="text-light-bronze">fetchPriority=&quot;high&quot;</code> on the single LCP hero image, and never apply <code className="text-light-bronze">loading=&quot;lazy&quot;</code> above the fold.
                </p>
              </div>

              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-light-bronze">
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                  <span>Fix 02 • INP (&le;200ms)</span>
                </div>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Trim Unnecessary Client-Side JavaScript
                </h3>
                <p className="text-xs md:text-sm leading-relaxed text-gray-text">
                  Mid-range smartphones choke on heavy animation runtimes, bloated page builders, and unused marketing tags. By shipping server-rendered HTML, replacing JS accordions with native <code className="text-light-bronze">&lt;details&gt;</code> elements, and removing idle third-party scripts, mobile taps stay well below 200 ms.
                </p>
              </div>

              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-light-bronze">
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                  <span>Fix 03 • CLS (&le;0.10)</span>
                </div>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Lock Explicit Dimensions on Images, Embeds &amp; Fonts
                </h3>
                <p className="text-xs md:text-sm leading-relaxed text-gray-text">
                  Declare explicit <code className="text-light-bronze">width</code> and <code className="text-light-bronze">height</code> (or CSS <code className="text-light-bronze">aspect-ratio</code>) on every image and Google Maps iframe, self-host web fonts with <code className="text-light-bronze">display: swap</code>, and reserve container heights so Call/WhatsApp buttons never jump under a user&rsquo;s thumb.
                </p>
              </div>

              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-light-bronze">
                  <Server className="w-4 h-4" aria-hidden="true" />
                  <span>Fix 04 • TTFB (&le;0.8s)</span>
                </div>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Lower Server TTFB &amp; Eliminate Redirect Chains
                </h3>
                <p className="text-xs md:text-sm leading-relaxed text-gray-text">
                  Even a lightweight image cannot paint fast if the origin server takes 1.6 seconds to send the first byte. Pre-rendering static HTML (SSG), serving pages via edge CDN nodes, and collapsing <code className="text-light-bronze">http → https → www</code> redirect chains into a single hop cut TTFB dramatically.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Why We Never Promise Vanity PageSpeed Scores */}
          <section id="no-vanity-scores" className="space-y-4 border-t border-border-color pt-10">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">
              4. Why We Never Promise a Vanity &ldquo;99+ PageSpeed Score&rdquo; or Ranking Jump
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-text">
              Google has stated clearly across its Search Essentials and{" "}
              <a
                href="https://web.dev/articles/vitals"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light-bronze underline underline-offset-2 hover:text-champagne"
              >
                official Web Vitals guidance
              </a>{" "}
              that <strong>good Core Web Vitals do not override weak content relevance</strong>. A blazing-fast 100/100 page that fails to answer what a customer is searching for will not outrank a genuinely helpful, authoritative service page.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-gray-text">
              Where Core Web Vitals <em>do</em> pay immediate commercial dividends is <strong>reducing mobile abandonment</strong>: when your website loads cleanly in under 2.5 seconds, responds crisply to taps, and holds steady while a visitor reaches for the Call or WhatsApp button, more of your existing Search and Google Maps clicks convert into real enquiries. (If you are budgeting a rebuild versus optimization, see our{" "}
              <Link
                href="/blog/website-development-price-comparison-india"
                className="text-light-bronze underline underline-offset-2 hover:text-champagne"
              >
                2026 Website Development Price Comparison in India
              </Link>
              .)
            </p>
          </section>

          {/* Section 5: Native HTML FAQs */}
          <section
            id="faq"
            aria-labelledby="faq-heading"
            className="space-y-4 border-t border-border-color pt-10"
          >
            <h2 id="faq-heading" className="text-2xl md:text-3xl font-heading font-bold text-heading">
              Frequently Asked Questions About Core Web Vitals
            </h2>
            <p className="text-sm text-gray-text">
              Clear answers to the most common questions business owners ask about mobile speed and PageSpeed Insights:
            </p>

            <div className="space-y-4 mt-6">
              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>What are the three Core Web Vitals in 2026 and what is a good score?</span>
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
                    The three Core Web Vitals are <strong>Largest Contentful Paint (LCP)</strong> for loading speed (good: <strong>&le;2.5 seconds</strong>), <strong>Interaction to Next Paint (INP)</strong> for responsiveness (good: <strong>&le;200 milliseconds</strong>, replacing First Input Delay on March 12, 2024), and <strong>Cumulative Layout Shift (CLS)</strong> for visual stability (good: <strong>&le;0.1</strong>).
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>How does the 75th percentile rule decide if a website passes Core Web Vitals?</span>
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
                    Google aggregates real Chrome visits over a rolling 28-day window (CrUX) and checks whether at least <strong>75% of visits</strong> achieve the &ldquo;Good&rdquo; threshold on LCP, INP, and CLS individually, assessed separately for mobile and desktop. Failing even one of the three metrics (for example, 67.5% Good LCP) marks the entire URL as Failed.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>Why does my website score 95 on desktop Lighthouse but fail on mobile?</span>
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
                    Desktop laptops have fast multi-core CPUs and fiber broadband, masking heavy JavaScript and unoptimized hero images. On real mid-range Android smartphones over variable 4G networks, the same scripts block main-thread taps (hurting INP) and large images delay hero painting past 2.5 seconds (hurting LCP).
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>Do passing Core Web Vitals guarantee higher Google rankings?</span>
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
                    No. Core Web Vitals are part of Google&rsquo;s page experience signals, but content relevance, search intent alignment, and local trust signals remain primary ranking drivers. Passing Core Web Vitals removes visitor friction and keeps mobile shoppers from bouncing before calling or requesting a quote.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>Why doesn&rsquo;t my small business website show CrUX field data yet?</span>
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
                    CrUX requires a minimum volume of opted-in Chrome visits over 28 days to protect user privacy. Lower-traffic local business sites often see origin-level CrUX data—or only lab diagnostics—until traffic grows. Even without CrUX URL data, fixing LCP image weight, script bloat, and layout shifts directly improves real visitor experience.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base md:text-lg font-bold text-heading">
                  <span>How long does Google Search Console take to verify Core Web Vitals fixes?</span>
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
                    Because CrUX measures a rolling 28-day window of real visitors, clicking &ldquo;Validate Fix&rdquo; in Google Search Console begins a <strong>28-day verification period</strong>. Lab tools reflect code fixes immediately, while field data improves gradually over the next four weeks.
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
              <span>Engineering-Led Speed Optimization</span>
            </div>
            <h2 className="mt-2 text-2xl font-heading font-bold text-heading">
              Diagnose What Actually Slows Down Your Live Website
            </h2>
            <p className="mt-3 text-sm text-gray-text leading-relaxed">
              Operating from Santoshpur, Kolkata and serving businesses remotely across 20 Indian markets, Spot My Business audits hero image weight, JavaScript blocking, layout shifts, and server TTFB—prioritizing real mobile usability over vanity Lighthouse gimmicks.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-bronze/20"
              >
                Request a Core Web Vitals Audit
              </Link>
              <Link
                href="/services/website-performance"
                className="rounded-full border border-border-color px-6 py-3 text-sm font-semibold text-gray-text transition-colors hover:text-heading"
              >
                Explore Website Performance →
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
                Core Web Vitals Guide
              </h3>

              <ol className="mt-4 space-y-2.5 text-xs text-gray-text">
                <li>
                  <a href="#three-metrics-customer-questions" className="hover:text-light-bronze transition-colors block">
                    1. LCP, INP &amp; CLS Thresholds Matrix
                  </a>
                </li>
                <li>
                  <a href="#75th-percentile-lab-vs-field" className="hover:text-light-bronze transition-colors block">
                    2. 75th Percentile &amp; Lab vs. CrUX
                  </a>
                </li>
                <li>
                  <a href="#four-engineering-fixes" className="hover:text-light-bronze transition-colors block">
                    3. 4 Practical Engineering Fixes
                  </a>
                </li>
                <li>
                  <a href="#no-vanity-scores" className="hover:text-light-bronze transition-colors block">
                    4. Why Vanity Scores Mislead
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
                  Audit Your Mobile Speed →
                </Link>
              </div>
            </nav>

            {/* Related Service Pillars */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Related Service Pillars
              </p>
              <h3 className="mt-2 text-base font-heading font-bold text-heading">
                Performance &amp; Engineering
              </h3>

              <div className="mt-4 space-y-3 text-xs">
                <Link
                  href="/services/website-performance"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Website Performance (CWV)</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    LCP, INP, CLS &amp; TTFB remediation grounded in Search Console CrUX data.
                  </p>
                </Link>

                <Link
                  href="/services/google-search-console-management"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Google Search Console Management</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    First-party CWV monitoring, indexation diagnostics &amp; CTR analysis.
                  </p>
                </Link>

                <Link
                  href="/services/website-development"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Custom Website Development</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Fast Next.js static architecture with zero page-builder bloat.
                  </p>
                </Link>

                <Link
                  href="/services/website-management"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Ongoing Website Management</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Preventing new image uploads and scripts from degrading mobile speed.
                  </p>
                </Link>
              </div>
            </div>

            {/* Verified Engineering Proof */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Fast Static Builds
              </p>
              <h3 className="text-base font-heading font-bold text-heading">
                Inspect Our Live Websites
              </h3>
              <p className="text-xs leading-relaxed text-gray-text">
                Test the real-world speed of our portfolio builds including Spot My Business, Bharat Relocators, Science Squad, and Wanna Math.
              </p>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-bronze hover:underline"
              >
                <span>View Website Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
