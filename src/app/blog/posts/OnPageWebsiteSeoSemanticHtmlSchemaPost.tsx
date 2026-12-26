import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Calendar,
  MapPin,
  Sparkles,
  BookOpen,
  Code2,
  Network,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Layers,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog";

interface PostProps {
  post: BlogPost;
}

const semanticElementMatrix = [
  {
    element: "<title> Tag (50–60 chars)",
    whatGoogleReads:
      "Primary relevance label and the main clickable blue headline shown on Search results pages and browser tabs.",
    commonMistake:
      "Repeating the exact same 'Home | Brand Name' title across 10 pages, or stuffing 5 city names separated by pipes until Google rewrites it.",
    cleanStandard:
      "Unique per URL, front-loaded with the page's exact commercial or editorial intent, cleanly branded at the end.",
  },
  {
    element: "<meta name='description'> (145–158 chars)",
    whatGoogleReads:
      "Editorial summary snippet candidate used to clarify page scope and improve organic click-through rate (not a direct ranking boost).",
    commonMistake:
      "Leaving descriptions blank, duplicating boilerplate across pages, or cramming disconnected comma-separated keywords.",
    cleanStandard:
      "One concise, honest sentence matching the exact searcher intent and highlighting concrete value without hype.",
  },
  {
    element: "<link rel='canonical'> (Absolute HTTPS)",
    whatGoogleReads:
      "Strong consolidation signal telling Google which single URL variant is the master copy for indexing and authority.",
    commonMistake:
      "Pointing every page's canonical to the homepage (de-indexes inner pages), or letting http://, non-www, and ?utm= versions index separately.",
    cleanStandard:
      "Self-referencing absolute URL on your single canonical origin (e.g., https://www.yourdomain.in/services/website-seo) matching internal links 1:1.",
  },
  {
    element: "<main>, <article>, <section>, <nav>",
    whatGoogleReads:
      "Semantic HTML5 landmarks that isolate primary body content from repeating navigation menus, cookie banners, and footer boilerplate.",
    commonMistake:
      "Wrapping the entire page in 12 nested generic <div> tags with zero landmark elements, making boilerplate extraction noisier.",
    cleanStandard:
      "One <main> landmark per page, <nav aria-label='Breadcrumb'> for trails, <article> for guides, and <section> blocks with explicit headings.",
  },
  {
    element: "<h1> → <h2> → <h3> Heading Outline",
    whatGoogleReads:
      "Hierarchical topic map showing what the entire document is about (H1) and how each sub-topic nests cleanly underneath (H2–H3).",
    commonMistake:
      "Using <h1> for navbar logos or styling decorative labels as <h4> while skipping <h2> and <h3>, breaking both accessibility and outline clarity.",
    cleanStandard:
      "Exactly one descriptive <h1> per URL mirroring primary intent, followed by ordered <h2> major sections and nested <h3> sub-sections.",
  },
  {
    element: "<a href> & <img alt> Attributes",
    whatGoogleReads:
      "Crawl discovery paths and topical anchor clues linking your internal URLs and visual assets to the exact topic they explain.",
    commonMistake:
      "Building clickable service cards with <div onClick={...}> (uncrawlable), linking with generic 'Click here' text, or leaving alt='' on content diagrams.",
    cleanStandard:
      "Standard <a href='/target-url'> tags with natural descriptive anchor text and concise, factual alt text on every informative image.",
  },
];

const architectureTraps = [
  {
    trap: "Keyword Cannibalization (Competing URLs)",
    symptom:
      "Two or more pages on your own domain target the exact same search intent (for example, /seo-services and /best-website-seo-kolkata). Google splits impressions, swaps URLs week to week, and stalls both on Page 2.",
    fix: "Assign one primary commercial intent to one canonical URL. Merge overlapping thin pages into the strongest master page and 301-redirect the retired slug permanently.",
  },
  {
    trap: "Orphaned Service or Guide Pages",
    symptom:
      "A newly published page exists in your XML sitemap, yet zero live pages on your site link to it. Googlebot sees minimal internal authority and leaves it parked in 'Discovered – currently not indexed'.",
    fix: "Ensure every indexable service, location, and blog page sits within 1–3 clicks of the homepage via navigation, hub cards, and contextual in-text links.",
  },
  {
    trap: "Non-Crawlable JS Click Handlers & Generic Anchors",
    symptom:
      "Cards navigated via JavaScript router.push() on a <div> element—or buttons all labeled 'Read More' and 'Learn More'—give crawlers weak or missing discovery cues.",
    fix: "Wrap every navigable card and inline reference in a standard <a href='...'> anchor with specific copy (e.g., 'Google Search Console indexing audit' instead of 'click here').",
  },
  {
    trap: "Canonical Drift & Noisy Sitemaps",
    symptom:
      "Internal links point to trailing-slash or HTTP URLs while canonicals use non-trailing HTTPS, or automated plugins include noindex/redirect pages and fake daily lastmod dates inside sitemap.xml.",
    fix: "Keep internal links, canonical tags, and sitemap.xml aligned to the exact same final HTTP 200 URL—and exclude noindex legal pages (like privacy policy and terms) from the sitemap.",
  },
];

const tenPointLaunchChecklist = [
  {
    num: "01",
    title: "Confirm Server-Rendered HTML Source",
    detail:
      "Open 'View Page Source' (Ctrl+U) — verify your H1, core body paragraphs, internal links, canonical tag, and JSON-LD appear in the raw initial HTML, not an empty JS loading spinner.",
  },
  {
    num: "02",
    title: "Check 1 Intent = 1 Canonical URL",
    detail:
      "Search site:yourdomain.in + target topic before publishing to verify no existing service or blog page already owns the exact same search intent.",
  },
  {
    num: "03",
    title: "Validate Title & Meta Description Fit",
    detail:
      "Keep <title> unique and focused (~50–60 characters) and <meta description> clear (~145–158 characters) with zero boilerplate repetition.",
  },
  {
    num: "04",
    title: "Audit Exactly One H1 & Ordered H2–H3",
    detail:
      "Inspect the heading tree to confirm a single visible H1 matching search intent and zero skipped levels (no H1 jumping directly to H4 for styling).",
  },
  {
    num: "05",
    title: "Verify Self-Referencing HTTPS Canonical",
    detail:
      "Confirm <link rel='canonical'> points to the exact production HTTPS URL with matching www/non-www host and trailing-slash convention.",
  },
  {
    num: "06",
    title: "Wire Bidirectional Hub-and-Spoke Links",
    detail:
      "Add 2–4 natural contextual <a href> links from the new page to its parent service pillar and sibling guides—and link back from the pillar page immediately.",
  },
  {
    num: "07",
    title: "Validate Unified @graph JSON-LD",
    detail:
      "Test live markup in Schema Markup Validator & Google Rich Results Test to verify zero syntax errors and 1:1 parity with visible page facts.",
  },
  {
    num: "08",
    title: "Optimize Media Dimensions, WebP & Alt Text",
    detail:
      "Serve compressed WebP/AVIF assets with explicit width/height attributes, priority loading on the hero visual, lazy loading below the fold, and descriptive alt copy.",
  },
  {
    num: "09",
    title: "Confirm Clean Sitemap & Robots Inclusion",
    detail:
      "Verify the new URL resolves HTTP 200, is allowed in robots.txt, appears in sitemap.xml, and carries no accidental noindex header or meta tag.",
  },
  {
    num: "10",
    title: "Inspect Rendered DOM in Search Console",
    detail:
      "After deployment, run URL Inspection → Test Live URL in Google Search Console to confirm Googlebot renders the full page cleanly with zero blocked CSS/JS.",
  },
];

const exampleGraphSchema = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.yourdomain.in/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.yourdomain.in/services" },
        { "@type": "ListItem", "position": 3, "name": "Website SEO", "item": "https://www.yourdomain.in/services/website-seo" }
      ]
    },
    {
      "@type": "Service",
      "name": "Technical & On-Page Website SEO",
      "url": "https://www.yourdomain.in/services/website-seo",
      "provider": {
        "@type": "LocalBusiness",
        "@id": "https://www.yourdomain.in/#organization",
        "name": "Your Verified Business Name"
      }
    }
  ]
}`;

export default function OnPageWebsiteSeoSemanticHtmlSchemaPost({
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
            On-Page &amp; Technical Website SEO: Semantic HTML &amp; Schema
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
              SB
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
            <span>Santoshpur, Kolkata • Supporting Businesses Across India</span>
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
              <span>Quick Answer — What Actually Moves On-Page Website SEO in 2026</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-heading md:text-base">
              Modern on-page Website SEO is no longer about chasing keyword density plugins or stuffing legacy meta tags. Search engines and AI answer systems reward four concrete engineering foundations: (1) <strong>one primary search intent mapped to one canonical HTTPS URL</strong> so your own pages never cannibalize each other; (2) <strong>server-rendered semantic HTML5</strong> (<code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">&lt;main&gt;</code>, single <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">&lt;h1&gt;</code>, ordered <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">&lt;h2&gt;–&lt;h3&gt;</code>) delivered cleanly in the initial HTTP response; (3) <strong>crawlable hub-and-spoke internal linking</strong> using real <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">&lt;a href&gt;</code> anchors within ≤3 clicks; and (4) <strong>unified <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">@graph</code> JSON-LD structured data</strong> linking your <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">LocalBusiness</code>, <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">Service</code>, and <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">BreadcrumbList</code> nodes accurately.
            </p>
            <ul className="mt-4 grid gap-2.5 text-xs text-gray-text sm:grid-cols-3">
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">SSR Semantic HTML</strong>
                Instant crawl clarity, zero JS shell lag
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">Unified @graph Schema</strong>
                Connected @id entities, no bloated spam
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">≤3-Click Hub &amp; Spoke</strong>
                Zero orphans &amp; zero cannibalization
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
              Figure 1: Architectural blueprint showing how server-rendered semantic HTML5 landmarks (Layer 1) pair directly with a unified @graph JSON-LD entity network (Layer 2).
            </figcaption>
          </figure>

          {/* SECTION 1: Intent Mapping & Semantic HTML5 */}
          <section id="intent-mapping-and-semantic-html" className="space-y-5 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>Section 01 • Crawl Clarity &amp; DOM Architecture</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Semantic HTML5 &amp; Server-Side Rendering: What Googlebot Actually Parses First
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Many modern Indian business websites look polished to a human eye yet struggle to rank because of how their code arrives at Google&apos;s crawler. Google Search processes web pages in three distinct stages: <strong>Crawling</strong> (fetching the raw HTTP HTML), <strong>Rendering</strong> (queuing JavaScript execution inside headless Chromium), and <strong>Indexing</strong> (extracting content, links, and entity signals from the rendered DOM).
            </p>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              When a site ships a blank client-side shell (<code className="rounded bg-secondary-bg px-1.5 py-0.5 text-xs text-light-bronze">&lt;div id=&quot;root&quot;&gt;&lt;/div&gt;</code>) that relies on browser JavaScript to fetch titles, headings, and body copy, every crawl hits the rendering queue—and non-Google crawlers or AI retrieval fetchers that do not execute heavy client bundles often see an empty page. Delivering pre-rendered <strong>Server-Side Rendered (SSR)</strong> or <strong>Statically Generated (SSG)</strong> semantic HTML eliminates that friction completely while strengthening{" "}
              <Link
                href="/blog/core-web-vitals-lcp-inp-cls-business-guide"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                Core Web Vitals (LCP, INP &amp; CLS)
              </Link>{" "}
              at the same time.
            </p>

            {/* Accessible Keyboard-Scrollable 6-Element Semantic Reference Matrix */}
            <div className="pt-2">
              <h3
                id="semantic-html-matrix-heading"
                className="text-lg font-heading font-bold text-heading"
              >
                6 High-Leverage On-Page HTML Elements: Mistakes vs. Clean 2026 Standards
              </h3>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="semantic-html-matrix-heading"
                className="mt-4 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze/50"
              >
                <table className="w-full min-w-[740px] border-collapse text-left text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border-color bg-primary-bg/70 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      <th scope="col" className="px-4 py-3.5">HTML Element</th>
                      <th scope="col" className="px-4 py-3.5">What Googlebot Reads</th>
                      <th scope="col" className="px-4 py-3.5">Common Mistake</th>
                      <th scope="col" className="px-4 py-3.5">Clean 2026 Standard</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color/60 text-gray-text">
                    {semanticElementMatrix.map((row) => (
                      <tr key={row.element} className="align-top">
                        <th scope="row" className="px-4 py-3.5 font-semibold text-heading">
                          {row.element}
                        </th>
                        <td className="px-4 py-3.5 leading-relaxed">{row.whatGoogleReads}</td>
                        <td className="px-4 py-3.5 leading-relaxed">{row.commonMistake}</td>
                        <td className="px-4 py-3.5 leading-relaxed text-heading/90">
                          {row.cleanStandard}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-text">
                Tip: On mobile screens, scroll horizontally (or focus the table region and use arrow keys) to compare all four columns.
              </p>
            </div>
          </section>

          {/* SECTION 2: Unified @graph JSON-LD Schema Architecture */}
          <section id="unified-schema-graph-2026" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <Network className="w-4 h-4" aria-hidden="true" />
              <span>Section 02 • Entity Disambiguation &amp; Schema.org</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Unified <code className="rounded bg-secondary-bg px-2 py-0.5 text-xl text-light-bronze md:text-2xl">@graph</code> JSON-LD Schema Architecture (And What Changed With <code className="rounded bg-secondary-bg px-2 py-0.5 text-xl text-light-bronze md:text-2xl">FAQPage</code> in 2026)
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Clean HTML tells Google <em>what words are on the page</em>; structured data (JSON-LD) tells Google and generative AI engines <em>which verified real-world entities those words belong to</em>. A frequent issue on agency-built and plugin-heavy websites is emitting three or four disconnected JSON-LD scripts on the same URL—one plugin outputs an <code className="rounded bg-secondary-bg px-1 py-0.5 text-xs text-light-bronze">Organization</code> with an old phone number, another emits an isolated <code className="rounded bg-secondary-bg px-1 py-0.5 text-xs text-light-bronze">Article</code>, and neither references the other.
            </p>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Instead, assemble a clean, unified <strong><code className="rounded bg-secondary-bg px-1.5 py-0.5 text-xs text-light-bronze">@graph</code></strong> that anchors every service page, location market page, and field guide back to your canonical <code className="rounded bg-secondary-bg px-1.5 py-0.5 text-xs text-light-bronze">@id</code> business entity—with every fact matching your visible page copy and verified Google Business Profile 1:1:
            </p>

            {/* Clean Copy-Safe JSON-LD Example Block */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg overflow-hidden">
              <div className="flex items-center justify-between border-b border-border-color bg-primary-bg/70 px-5 py-3">
                <span className="text-xs font-bold uppercase tracking-wider text-light-bronze">
                  Clean @graph Pattern • Service Page JSON-LD
                </span>
                <span className="text-[11px] text-gray-text">application/ld+json</span>
              </div>
              <pre className="overflow-x-auto p-5 text-xs leading-relaxed text-heading/95">
                <code>{exampleGraphSchema}</code>
              </pre>
            </div>

            {/* 3 Core Schema Governance Rules */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Rule 01 • Visible Parity
                </span>
                <h3 className="font-heading text-base font-bold text-heading">
                  Never Mark Up Hidden Claims
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Every address, phone number, author credential, and service scope in JSON-LD must match visible text on the rendered page.
                </p>
              </div>
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Rule 02 • Honest LocalBusiness
                </span>
                <h3 className="font-heading text-base font-bold text-heading">
                  No Fake City Branch Nodes
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  On remote service-area pages, use <code className="text-light-bronze">Service</code> with <code className="text-light-bronze">areaServed</code> pointing to your verified HQ—never fabricate local street addresses.
                </p>
              </div>
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                  Rule 03 • AI &amp; GEO Bridge
                </span>
                <h3 className="font-heading text-base font-bold text-heading">
                  Entity Clarity Feeds AI Search
                </h3>
                <p className="text-xs leading-relaxed text-gray-text">
                  Consistent <code className="text-light-bronze">@id</code> + <code className="text-light-bronze">sameAs</code> graphs reinforce entity trust across Google AI Overviews and Gemini (see our{" "}
                  <Link
                    href="/blog/ai-search-optimization-geo-vs-aeo-vs-seo"
                    className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                  >
                    GEO vs. AEO vs. SEO guide
                  </Link>
                  ).
                </p>
              </div>
            </div>

            {/* 2026 FAQPage Deprecation Callout */}
            <div className="rounded-2xl border border-amber-500/40 bg-secondary-bg p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-light-bronze">
                <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                <span>2026 Structured Data Update — The End of FAQ Rich Results</span>
              </div>
              <p className="text-xs leading-relaxed text-heading md:text-sm">
                Outdated SEO checklists still promise instant SERP accordion dropdowns if you paste <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">FAQPage</code> JSON-LD onto every commercial page. Following Google&apos;s 2023 restriction to government and health sites, Google <strong>completely retired FAQ rich results across all websites in May 2026</strong> and phased out the Search Console FAQ appearance report. While valid Schema.org markup isn&apos;t penalized, chasing vanished SERP dropdowns bloats pages unnecessarily. Write clear Q&amp;As in native semantic HTML (<code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">&lt;details&gt;</code> / <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">&lt;summary&gt;</code>) for real human readers and invest your structured data effort into clean <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">LocalBusiness</code>, <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">Service</code>, <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">BreadcrumbList</code>, and <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">BlogPosting</code> graphs.
              </p>
            </div>
          </section>

          {/* SECTION 3: Hub-and-Spoke Internal Linking & Canonical Hygiene */}
          <section id="internal-linking-and-canonicals" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <GitBranch className="w-4 h-4" aria-hidden="true" />
              <span>Section 03 • Internal Linking &amp; Crawl Equity</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Hub-and-Spoke Internal Linking: Ending Orphan Pages &amp; Keyword Cannibalization
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Even a perfectly coded service page fails to climb if it sits isolated from the rest of your domain. Internal links do two jobs simultaneously: they show Googlebot <strong>how to discover pages without relying solely on an XML sitemap</strong>, and they reveal <strong>which commercial URLs carry the highest topical priority</strong> across your business.
            </p>

            {/* Inline Diagram 2 */}
            <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
              <Image
                src="/images/blog/internal-linking-hub-spoke-vs-cannibalization-2026.webp"
                alt="Side-by-side site architecture diagram comparing clean 3-click hub-and-spoke internal linking against broken orphaned pages and keyword-cannibalizing URLs"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 800px"
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
                Figure 2: Clean 3-click Hub-and-Spoke architecture passes contextual authority cleanly between homepage, service pillars, and field guides—avoiding cannibalization and orphaned money pages.
              </figcaption>
            </figure>

            {/* 4 Architecture Traps */}
            <div className="space-y-4">
              {architectureTraps.map((item) => (
                <div
                  key={item.trap}
                  className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5"
                >
                  <h3 className="font-heading text-lg font-bold text-heading">
                    {item.trap}
                  </h3>
                  <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                    <strong className="text-heading">Why it hurts:</strong> {item.symptom}
                  </p>
                  <p className="text-xs leading-relaxed text-heading/95 md:text-sm border-t border-border-color/60 pt-2.5">
                    <strong className="text-light-bronze">Engineering fix:</strong> {item.fix}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-border-color bg-secondary-bg p-5 text-xs leading-relaxed text-gray-text md:text-sm">
              <strong className="text-heading">Diagnosing existing indexation bottlenecks?</strong>{" "}
              Once your internal links and canonicals are clean, verify how Google actually indexes every page using our{" "}
              <Link
                href="/blog/google-search-console-audit-ctr-indexation"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                Google Search Console Audit &amp; Page Indexing Guide
              </Link>
              , and if you serve multiple neighborhoods or cities, review our{" "}
              <Link
                href="/blog/local-seo-strategy-kolkata-indian-businesses"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                Local &amp; Hyperlocal SEO Architecture Guide
              </Link>{" "}
              to build genuinely distinct market pages without triggering doorway-page filters.
            </div>
          </section>

          {/* SECTION 4: 10-Point Pre-Publish On-Page Launch Checklist */}
          <section id="ten-point-on-page-launch-checklist" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Section 04 • Production QA Playbook</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              The 10-Point On-Page &amp; Technical SEO Checklist Before Publishing Any Page
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Run every new service page, city landing page, or educational guide through these ten concrete engineering checks before pushing to production:
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {tenPointLaunchChecklist.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-light-bronze" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      Check {item.num}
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
              On-Page &amp; Technical Website SEO FAQs
            </h2>

            <div className="mt-4 space-y-4">
              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Can Google index React or Next.js websites without Server-Side Rendering (SSR)?</span>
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
                    Googlebot can render client-side JavaScript using headless Chromium, but client-only apps enter a secondary rendering queue—causing slower discovery, occasional partial renders when API calls time out, and weak visibility across non-Google search and AI crawlers. Google Search Central explicitly recommends <strong>SSR or Static Site Generation (SSG)</strong> so core HTML, metadata, headings, and internal links arrive immediately in the initial server response.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Should I still add FAQPage JSON-LD schema to service and blog pages in 2026?</span>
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
                    No visual FAQ rich results appear on Google Search anymore—Google retired them across all websites in May 2026. Keep helpful FAQs directly in clean, accessible HTML (such as native <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">&lt;details&gt;</code> accordions) for visitors and focus your JSON-LD budget on accurate <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">LocalBusiness</code>, <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">Service</code>, <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">BreadcrumbList</code>, and <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">BlogPosting</code> entity markup.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Does having multiple H1 tags or skipping heading levels automatically penalize a site?</span>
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
                    Google will not issue a manual penalty for an extra H1, yet messy heading trees weaken document outline clarity for search parsers, AI summarizers, and screen-reader users alike. Maintaining <strong>one clear H1 per page</strong> and logical H2 → H3 nesting takes zero extra effort during development and keeps both SEO structure and WCAG accessibility spotless.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>How can I quickly check if two pages on my website are cannibalizing each other?</span>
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
                    Open <strong>Google Search Console → Search results</strong>, click a high-value query, and switch to the <strong>Pages</strong> tab. If two or more URLs split impressions for the exact same commercial query—and neither offers a distinct user intent (e.g., commercial service vs. educational checklist)—consolidate the weaker duplicate into the strongest URL and set a permanent 301 redirect.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Do SEO plugin green scores or &lt;meta name=&quot;keywords&quot;&gt; tags improve Google rankings?</span>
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
                    No. Google has ignored <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">&lt;meta name=&quot;keywords&quot;&gt;</code> for over a decade, and traffic-light plugin scores only run crude word-count checks. Real organic visibility comes from genuine topic depth, clean SSR semantic HTML, zero crawl/canonical conflicts, helpful internal linking, fast mobile loading, and verified real-world brand authority.
                  </p>
                </div>
              </details>
            </div>
          </section>

          {/* Bottom Conversion CTA */}
          <section className="rounded-2xl border border-bronze/40 bg-secondary-bg p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              Code-Level On-Page &amp; Technical SEO
            </p>
            <h2 className="mt-2 text-2xl font-heading font-bold text-heading md:text-3xl">
              Want a Direct Code-Level Audit of Your Website&apos;s HTML, Schema &amp; Internal Links?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-text md:text-base">
              Operating from Santoshpur, Kolkata and engineering clean websites for businesses across India, Spot My Business inspects crawl coverage, canonicals, semantic HTML hierarchy, internal linking, and unified Schema.org markup—giving you a prioritized fix roadmap with zero fabricated guarantees.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-bronze/20"
              >
                Request a Technical Website SEO Audit
              </Link>
              <Link
                href="/services/website-seo"
                className="rounded-full border border-border-color px-6 py-3 text-sm font-semibold text-gray-text transition-colors hover:text-heading"
              >
                Explore Website SEO Services →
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
                On-Page &amp; Technical SEO Guide
              </h3>

              <ol className="mt-4 space-y-2.5 text-xs text-gray-text">
                <li>
                  <a
                    href="#intent-mapping-and-semantic-html"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    1. Semantic HTML5 &amp; SSR Crawl Clarity
                  </a>
                </li>
                <li>
                  <a
                    href="#unified-schema-graph-2026"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    2. Unified @graph JSON-LD &amp; 2026 Schema
                  </a>
                </li>
                <li>
                  <a
                    href="#internal-linking-and-canonicals"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    3. Hub-and-Spoke Links &amp; Canonicals
                  </a>
                </li>
                <li>
                  <a
                    href="#ten-point-on-page-launch-checklist"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    4. 10-Point Pre-Publish QA Checklist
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
                  Book a Technical SEO Review →
                </Link>
              </div>
            </nav>

            {/* Related Service Pillars */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Related Service Pillars
              </p>
              <h3 className="mt-2 text-base font-heading font-bold text-heading">
                Web Engineering &amp; Search Foundations
              </h3>

              <div className="mt-4 space-y-3 text-xs">
                <Link
                  href="/services/website-seo"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Website SEO</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Intent mapping, semantic HTML, internal linking &amp; Schema.org graphs.
                  </p>
                </Link>

                <Link
                  href="/services/website-development"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Website Development</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Clean SSR/SSG Next.js websites built search-ready from day one.
                  </p>
                </Link>

                <Link
                  href="/services/website-performance"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Website Performance</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Core Web Vitals tuning for LCP, INP, and CLS on Indian mobile networks.
                  </p>
                </Link>

                <Link
                  href="/services/google-search-console-management"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">
                    Google Search Console Management
                  </p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Indexation diagnostics, rendered DOM checks &amp; CTR optimization.
                  </p>
                </Link>
              </div>
            </div>

            {/* Companion Technical Guides */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>Companion Technical Guides</span>
              </div>
              <h3 className="text-base font-heading font-bold text-heading">
                Pair Clean HTML With Indexing &amp; Speed
              </h3>
              <p className="text-xs leading-relaxed text-gray-text">
                Complete your technical SEO stack with our Search Console and Core Web Vitals field guides:
              </p>
              <div className="space-y-2 pt-1">
                <Link
                  href="/blog/google-search-console-audit-ctr-indexation"
                  className="flex items-center gap-1.5 text-xs font-semibold text-light-bronze hover:underline"
                >
                  <span>Google Search Console Audit Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/blog/core-web-vitals-lcp-inp-cls-business-guide"
                  className="flex items-center gap-1.5 text-xs font-semibold text-light-bronze hover:underline"
                >
                  <span>Core Web Vitals (LCP, INP &amp; CLS) Guide</span>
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
