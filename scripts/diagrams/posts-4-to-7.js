// HD 1600x900 Blog Diagrams — Posts 4 to 7 (8 unique diagrams, 4 distinct editorial palettes)

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

// ============================================================================
// POST 4 — Palette: Midnight Indigo & Electric Violet / Mint (#0D0F24, #A78BFA, #2DD4BF)
// ============================================================================

// 9. 3-Layer Stacked Architecture Pyramid (SEO Base -> AEO Middle -> GEO Apex)
const geoVsAeoVsSeoArchitecture = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#0D0F24"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#141736" stroke="#2B3066" stroke-width="2"/>
  <circle cx="340" cy="480" r="240" fill="#A78BFA" fill-opacity="0.07"/>
  <circle cx="1320" cy="240" r="200" fill="#2DD4BF" fill-opacity="0.06"/>

  <!-- Header -->
  <text x="72" y="84" fill="#A78BFA" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • AI SEARCH &amp; ENTITY STACK (2026)</text>
  <text x="72" y="132" fill="#F8FAFC" font-size="36" font-weight="800">How Traditional SEO, AEO &amp; GEO Stack Together</text>
  <text x="72" y="168" fill="#C7D2FE" font-size="19">AI search does not replace SEO — each layer feeds the next in a single machine-verifiable pyramid</text>

  <!-- Left Visual Pyramid (x: 72..730) -->
  <g transform="translate(72, 224)">
    <!-- Apex: GEO -->
    <polygon points="325,10 510,192 140,192" fill="#2E1065" stroke="#A78BFA" stroke-width="3"/>
    <text x="325" y="106" fill="#DDD6FE" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">LAYER 3 • APEX</text>
    <text x="325" y="144" fill="#FFFFFF" font-size="28" font-weight="800" text-anchor="middle">GEO</text>
    <text x="325" y="172" fill="#C4B5FD" font-size="15" font-weight="700" text-anchor="middle">AI Entity Synthesis</text>

    <!-- Middle: AEO -->
    <polygon points="130,214 520,214 590,380 60,380" fill="#0F2D3A" stroke="#2DD4BF" stroke-width="3"/>
    <text x="325" y="266" fill="#5EEAD4" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">LAYER 2 • EXTRACTION</text>
    <text x="325" y="308" fill="#FFFFFF" font-size="28" font-weight="800" text-anchor="middle">AEO (Answer Engine)</text>
    <text x="325" y="346" fill="#99F6E4" font-size="16" font-weight="600" text-anchor="middle">Direct Q&amp;A • Tables • AI Overviews</text>

    <!-- Base: Traditional SEO -->
    <polygon points="50,402 600,402 650,564 0,564" fill="#1E254D" stroke="#FBBF24" stroke-width="3"/>
    <text x="325" y="454" fill="#FDE68A" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">LAYER 1 • FOUNDATION</text>
    <text x="325" y="496" fill="#FFFFFF" font-size="28" font-weight="800" text-anchor="middle">Traditional SEO &amp; GBP</text>
    <text x="325" y="534" fill="#E2E8F0" font-size="16" font-weight="600" text-anchor="middle">Crawlable SSG HTML • Maps 3-Pack • Core Web Vitals</text>
  </g>

  <!-- Right Aligned Technical Callout Cards -->
  <g transform="translate(768, 224)">
    <!-- Connector lines -->
    <line x1="-186" y1="104" x2="0" y2="90" stroke="#A78BFA" stroke-width="2.5" stroke-dasharray="6 5"/>
    <line x1="-116" y1="296" x2="0" y2="288" stroke="#2DD4BF" stroke-width="2.5" stroke-dasharray="6 5"/>
    <line x1="-66" y1="484" x2="0" y2="484" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="6 5"/>

    <!-- GEO Card -->
    <rect width="760" height="172" rx="16" fill="#1B1540" stroke="#A78BFA" stroke-width="2"/>
    <text x="28" y="38" fill="#C4B5FD" font-size="15" font-weight="800">GENERATIVE ENGINE OPTIMIZATION (ChatGPT • Gemini • Perplexity)</text>
    <text x="28" y="74" fill="#FFFFFF" font-size="21" font-weight="800">Multi-Source Entity Corroboration &amp; RAG Grounding</text>
    <text x="28" y="108" fill="#E2E8F0" font-size="16.5">• JSON-LD Entity Graph + sameAs links + machine-readable /llms.txt</text>
    <text x="28" y="138" fill="#5EEAD4" font-size="16.5" font-weight="700">• KPI: Brand Citations, AI Recommendations &amp; Referral Visits</text>

    <!-- AEO Card -->
    <g transform="translate(0, 198)">
      <rect width="760" height="172" rx="16" fill="#112438" stroke="#2DD4BF" stroke-width="2"/>
      <text x="28" y="38" fill="#5EEAD4" font-size="15" font-weight="800">ANSWER ENGINE OPTIMIZATION (AI Overviews • Snippets • Voice)</text>
      <text x="28" y="74" fill="#FFFFFF" font-size="21" font-weight="800">Zero-Ambiguity Passage &amp; Fact Extraction</text>
      <text x="28" y="108" fill="#E2E8F0" font-size="16.5">• 40–55 word Quick Answer blocks, question H2s &amp; semantic tables</text>
      <text x="28" y="138" fill="#99F6E4" font-size="16.5" font-weight="700">• KPI: Direct Snippet Share &amp; Zero-Click Authority</text>
    </g>

    <!-- SEO Card -->
    <g transform="translate(0, 396)">
      <rect width="760" height="172" rx="16" fill="#1B2042" stroke="#FBBF24" stroke-width="2"/>
      <text x="28" y="38" fill="#FDE68A" font-size="15" font-weight="800">TRADITIONAL SEO FOUNDATION (Google Search • Bing • Maps)</text>
      <text x="28" y="74" fill="#FFFFFF" font-size="21" font-weight="800">Pre-Rendered HTML That Live AI Crawlers Retrieve First</text>
      <text x="28" y="108" fill="#E2E8F0" font-size="16.5">• Fast static Next.js pages, XML sitemaps, dedicated service &amp; city URLs</text>
      <text x="28" y="138" fill="#FDE68A" font-size="16.5" font-weight="700">• KPI: Organic Impressions, Clicks &amp; Local Enquiries</text>
    </g>
  </g>

  <text x="800" y="840" fill="#94A3B8" font-size="15" text-anchor="middle">Spot My Business AI Search Engineering (/services/ai-search-optimization) • Santoshpur, Kolkata HQ</text>
</svg>
`;

// 10. Proportional Horizontal Stacked Weight Bar Chart + Right 3.5-Star Cutoff Meter
const generativeAiLocalRankingWeights = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#0D0F24"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#141736" stroke="#2B3066" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#2DD4BF" font-size="16" font-weight="800" letter-spacing="3.5">EMPIRICAL RAG BENCHMARK • 13,604 QUERIES ANALYZED</text>
  <text x="72" y="132" fill="#F8FAFC" font-size="36" font-weight="800">How ChatGPT, Gemini &amp; Claude Weight Local Brands</text>
  <text x="72" y="168" fill="#C7D2FE" font-size="19">Retrieval signal breakdown across leading AI answer engines + Gemini's strict ≥3.5★ eligibility gate</text>

  <!-- Left Stacked Bar Data Panel -->
  <g transform="translate(72, 208)">
    <rect width="936" height="580" rx="20" fill="#0F122B" stroke="#2B3066" stroke-width="2"/>

    <!-- Platform 1: ChatGPT -->
    <g transform="translate(36, 36)">
      <text x="0" y="24" fill="#2DD4BF" font-size="21" font-weight="800">1. ChatGPT Search (52.1% Share) — Web / Bing RAG</text>
      <text x="0" y="54" fill="#CBD5E1" font-size="16">Scans Top 5–10 live organic search URLs for real-time grounding</text>
      <!-- Proportional Stacked Bar (total width 864) -->
      <rect x="0" y="72" width="354" height="44" rx="8" fill="#2DD4BF"/>
      <text x="177" y="100" fill="#042F2E" font-size="15.5" font-weight="800" text-anchor="middle">41% Authority &amp; Lists</text>
      <rect x="362" y="72" width="276" height="44" rx="8" fill="#A78BFA"/>
      <text x="500" y="100" fill="#1E1042" font-size="15.5" font-weight="800" text-anchor="middle">32% Site &amp; Schema</text>
      <rect x="646" y="72" width="218" height="44" rx="8" fill="#FBBF24"/>
      <text x="755" y="100" fill="#2E1A04" font-size="15.5" font-weight="800" text-anchor="middle">27% Reviews</text>
    </g>

    <!-- Platform 2: Google Gemini -->
    <g transform="translate(36, 206)">
      <rect x="-14" y="-14" width="892" height="168" rx="16" fill="#181D46" stroke="#A78BFA" stroke-width="1.8"/>
      <text x="8" y="24" fill="#DDD6FE" font-size="21" font-weight="800">2. Google Gemini &amp; AI Overviews (26.9% Share) — Google + GBP</text>
      <text x="8" y="54" fill="#E2E8F0" font-size="16">Local commercial queries heavily weight authentic reviews &amp; citations</text>
      <rect x="8" y="76" width="322" height="48" rx="8" fill="#34D399"/>
      <text x="169" y="106" fill="#042F2E" font-size="16" font-weight="800" text-anchor="middle">38% Local Reviews</text>
      <rect x="338" y="76" width="246" height="48" rx="8" fill="#FBBF24"/>
      <text x="461" y="106" fill="#2E1A04" font-size="16" font-weight="800" text-anchor="middle">29% Citations</text>
      <rect x="592" y="76" width="186" height="48" rx="8" fill="#60A5FA"/>
      <text x="685" y="106" fill="#0B1933" font-size="15" font-weight="800" text-anchor="middle">22% Web</text>
      <rect x="786" y="76" width="80" height="48" rx="8" fill="#A78BFA"/>
      <text x="826" y="106" fill="#1E1042" font-size="14.5" font-weight="800" text-anchor="middle">11%</text>
    </g>

    <!-- Platform 3: Claude -->
    <g transform="translate(36, 396)">
      <text x="0" y="24" fill="#FBBF24" font-size="21" font-weight="800">3. Claude AI (10.6% Share) — Brave Search Live Grounding</text>
      <text x="0" y="54" fill="#CBD5E1" font-size="16">Triggers live search on 67%–81% of commercial prompts; rewards tables</text>
      <rect x="0" y="74" width="864" height="44" rx="8" fill="#1D224A"/>
      <rect x="0" y="74" width="718" height="44" rx="8" fill="#FBBF24"/>
      <text x="359" y="102" fill="#2E1A04" font-size="16" font-weight="800" text-anchor="middle">79%–87% Citation Overlap With Top Organic Pages</text>
    </g>
  </g>

  <!-- Right Panel: 3.5-Star Cutoff Meter + Portfolio Proof -->
  <g transform="translate(1038, 208)">
    <rect width="490" height="580" rx="20" fill="#0F122B" stroke="#2DD4BF" stroke-width="2"/>
    <rect width="490" height="58" rx="20" fill="#10333B"/>
    <text x="245" y="37" fill="#5EEAD4" font-size="17" font-weight="800" text-anchor="middle">GEMINI ≥3.5★ EXCLUSION FILTER</text>

    <!-- Star Gauge Visual -->
    <rect x="28" y="82" width="434" height="148" rx="16" fill="#2B1420" stroke="#FB7185" stroke-width="1.8"/>
    <text x="245" y="118" fill="#FDA4AF" font-size="16" font-weight="800" text-anchor="middle">BELOW 3.5★ = AUTOMATICALLY FILTERED OUT</text>
    <text x="245" y="154" fill="#FFFFFF" font-size="17" text-anchor="middle">Gemini skips local businesses below 3.5★</text>
    <text x="245" y="182" fill="#E2E8F0" font-size="16" text-anchor="middle">even when their website ranks on Page 1.</text>
    <text x="245" y="212" fill="#FDA4AF" font-size="15" font-weight="700" text-anchor="middle">Maintain ≥4.5★ authentic trust safely</text>

    <!-- Recorded Client Benchmarks -->
    <text x="28" y="272" fill="#A78BFA" font-size="15" font-weight="800" letter-spacing="1">RECORDED PORTFOLIO SNAPSHOTS</text>

    <rect x="28" y="290" width="434" height="58" rx="12" fill="#181C40" stroke="#2E356B"/>
    <text x="48" y="325" fill="#F8FAFC" font-size="17" font-weight="700">Science Squad</text>
    <text x="442" y="325" fill="#34D399" font-size="18" font-weight="800" text-anchor="end">5.0★ (30+)</text>

    <rect x="28" y="360" width="434" height="58" rx="12" fill="#181C40" stroke="#2E356B"/>
    <text x="48" y="395" fill="#F8FAFC" font-size="17" font-weight="700">Bharat Relocators</text>
    <text x="442" y="395" fill="#34D399" font-size="18" font-weight="800" text-anchor="end">4.9★ (300+)</text>

    <rect x="28" y="430" width="434" height="58" rx="12" fill="#181C40" stroke="#2E356B"/>
    <text x="48" y="465" fill="#F8FAFC" font-size="17" font-weight="700">Nayak Decorators</text>
    <text x="442" y="465" fill="#34D399" font-size="18" font-weight="800" text-anchor="end">4.8★ (50+)</text>

    <rect x="28" y="500" width="434" height="58" rx="12" fill="#181C40" stroke="#2E356B"/>
    <text x="48" y="535" fill="#F8FAFC" font-size="17" font-weight="700">Republic Packers</text>
    <text x="442" y="535" fill="#34D399" font-size="18" font-weight="800" text-anchor="end">4.7★ (600+)</text>
  </g>

  <text x="800" y="838" fill="#94A3B8" font-size="15" text-anchor="middle">Sources: First Page Sage Generative Engine Optimization Study (Oct 2026) &amp; Recorded Spot My Business Snapshots</text>
</svg>
`;

// ============================================================================
// POST 5 — Palette: Crisp Slate White & Royal Cobalt / Copper (LIGHT FINANCE!)
// ============================================================================

// 11. 4-Tier Rising Financial Price Scale Bar Chart (Huge legible INR numbers!)
const websiteDevelopmentCostIndia = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#F1F5F9"/>
  <rect x="26" y="26" width="1548" height="848" rx="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#2563EB" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • 2026 INDIA WEB ENGINEERING COST BENCHMARK</text>
  <text x="72" y="132" fill="#0F172A" font-size="36" font-weight="800">Website Cost Tiers in India: DIY vs. Freelancer vs. Agency</text>
  <text x="72" y="168" fill="#475569" font-size="19">Verified 2026 INR market ranges across 49 vendor rate cards &amp; SaaS checkouts (excl. 18% GST — SAC 998314)</text>

  <!-- Rising Bar Chart Columns -->
  <g transform="translate(72, 206)">
    <!-- Tier 1: DIY -->
    <rect x="0" y="164" width="338" height="404" rx="18" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <rect x="0" y="164" width="338" height="12" rx="6" fill="#64748B"/>
    <text x="26" y="210" fill="#475569" font-size="15" font-weight="800">TIER 01 • DIY BUILDERS</text>
    <text x="26" y="260" fill="#0F172A" font-size="34" font-weight="800">₹1.7k – ₹19k/yr</text>
    <text x="26" y="290" fill="#64748B" font-size="15.5">Up to ₹76.8k/yr w/ Shopify apps</text>
    <line x1="26" y1="312" x2="312" y2="312" stroke="#E2E8F0" stroke-width="1.5"/>
    <text x="26" y="346" fill="#334155" font-size="16">• Shopify Basic: ₹1,499/mo*</text>
    <text x="26" y="378" fill="#334155" font-size="16">• Webflow CMS: $25/mo*</text>
    <text x="26" y="410" fill="#334155" font-size="16">• Wix / WP.com: ₹160–1,599/mo</text>
    <rect x="24" y="486" width="290" height="58" rx="12" fill="#E2E8F0"/>
    <text x="169" y="521" fill="#1E293B" font-size="15.5" font-weight="800" text-anchor="middle">Best: Solopreneurs &amp; MVPs</text>

    <!-- Tier 2: Freelancer -->
    <rect x="372" y="114" width="338" height="454" rx="18" fill="#F8FAFC" stroke="#93C5FD" stroke-width="2"/>
    <rect x="372" y="114" width="338" height="12" rx="6" fill="#3B82F6"/>
    <text x="398" y="160" fill="#1D4ED8" font-size="15" font-weight="800">TIER 02 • FREELANCERS</text>
    <text x="398" y="210" fill="#0F172A" font-size="34" font-weight="800">₹5k – ₹1.8L+</text>
    <text x="398" y="240" fill="#475569" font-size="15.5">Kolkata avg: ₹800–₹2,500/hr</text>
    <line x1="398" y1="264" x2="684" y2="264" stroke="#E2E8F0" stroke-width="1.5"/>
    <text x="398" y="298" fill="#334155" font-size="16">• Basic 5–8 pg: ₹10k–₹45k</text>
    <text x="398" y="330" fill="#334155" font-size="16">• Multi-page CMS: ₹25k–₹1.2L</text>
    <text x="398" y="362" fill="#334155" font-size="16">• Metro Senior: ₹1.5k–₹4k/hr</text>
    <text x="398" y="402" fill="#DC2626" font-size="15.5" font-weight="700">⚠ Sub-₹10k skips SEO &amp; QA</text>
    <rect x="396" y="486" width="290" height="58" rx="12" fill="#DBEAFE"/>
    <text x="541" y="521" fill="#1E3A8A" font-size="15.5" font-weight="800" text-anchor="middle">Best: Tight Brochure Scopes</text>

    <!-- Tier 3: Boutique Agency (Highlighted!) -->
    <rect x="744" y="56" width="338" height="512" rx="18" fill="#EFF6FF" stroke="#2563EB" stroke-width="3"/>
    <rect x="744" y="56" width="338" height="46" rx="16" fill="#2563EB"/>
    <text x="913" y="85" fill="#FFFFFF" font-size="15" font-weight="800" text-anchor="middle">TIER 03 • BOUTIQUE AGENCY (SME FIT)</text>
    <text x="770" y="154" fill="#0F172A" font-size="36" font-weight="800">₹40k – ₹5.0L</text>
    <text x="770" y="186" fill="#1E40AF" font-size="16" font-weight="700">Local SME sweet spot: ₹70k–₹2.0L</text>
    <line x1="770" y1="210" x2="1056" y2="210" stroke="#BFDBFE" stroke-width="1.5"/>
    <text x="770" y="246" fill="#1E293B" font-size="16.5" font-weight="600">✓ Custom UI/UX &amp; mobile QA</text>
    <text x="770" y="280" fill="#1E293B" font-size="16.5" font-weight="600">✓ Technical SEO &amp; JSON-LD</text>
    <text x="770" y="314" fill="#1E293B" font-size="16.5" font-weight="600">✓ Full client-owned domain/code</text>
    <text x="770" y="348" fill="#1E293B" font-size="16.5" font-weight="600">✓ Structured AMC (₹2k–15k/mo)</text>
    <rect x="768" y="486" width="290" height="58" rx="12" fill="#2563EB"/>
    <text x="913" y="521" fill="#FFFFFF" font-size="15.5" font-weight="800" text-anchor="middle">Best: Growing SMEs &amp; D2C</text>

    <!-- Tier 4: Mid-Sized / Enterprise -->
    <rect x="1116" y="0" width="340" height="568" rx="18" fill="#FFF7ED" stroke="#C2410C" stroke-width="2"/>
    <rect x="1116" y="0" width="340" height="14" rx="7" fill="#C2410C"/>
    <text x="1142" y="50" fill="#C2410C" font-size="15" font-weight="800">TIER 04 • MID-SIZED AGENCY</text>
    <text x="1142" y="102" fill="#0F172A" font-size="34" font-weight="800">₹1.5L – ₹35L+</text>
    <text x="1142" y="132" fill="#7C2D12" font-size="15.5">Enterprise builds: up to ₹1Cr+</text>
    <line x1="1142" y1="156" x2="1430" y2="156" stroke="#FED7AA" stroke-width="1.5"/>
    <text x="1142" y="192" fill="#334155" font-size="16">• Custom Next.js / React apps</text>
    <text x="1142" y="226" fill="#334155" font-size="16">• ERP / CRM / API integrations</text>
    <text x="1142" y="260" fill="#334155" font-size="16">• High-SKU commerce engines</text>
    <text x="1142" y="294" fill="#334155" font-size="16">• Dedicated SLAs &amp; DevOps</text>
    <rect x="1140" y="486" width="292" height="58" rx="12" fill="#FFEDD5" stroke="#FB923C"/>
    <text x="1286" y="521" fill="#9A3412" font-size="15.5" font-weight="800" text-anchor="middle">Best: Funded SaaS &amp; Portals</text>
  </g>

  <!-- Bottom Note -->
  <rect x="72" y="792" width="1456" height="56" rx="12" fill="#0F172A"/>
  <text x="800" y="827" fill="#F8FAFC" font-size="16" font-weight="700" text-anchor="middle">Kolkata rates sit 38%–47% below Tier-1 metros • Registered agencies add 18% GST (SAC 998314) • Always compare Year-1 TCO</text>
</svg>
`;

// 12. Financial Waterfall Receipt Breakdown (Year-1 TCO + Shopify ₹1,000 Deduction Bar)
const shopifyGstHiddenCostsIndia = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#F1F5F9"/>
  <rect x="26" y="26" width="1548" height="848" rx="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#C2410C" font-size="16" font-weight="800" letter-spacing="3.5">YEAR-1 TOTAL COST OF OWNERSHIP (TCO) • INDIA 2026</text>
  <text x="72" y="132" fill="#0F172A" font-size="36" font-weight="800">Why Sticker Quotes Mislead: TCO &amp; Shopify Fee Math</text>
  <text x="72" y="168" fill="#475569" font-size="19">Exact rupee arithmetic for a ₹60,000 SMB website build vs. Shopify Basic prepaid order deductions in India</text>

  <!-- Left Receipt Waterfall -->
  <g transform="translate(72, 208)">
    <rect width="706" height="580" rx="20" fill="#F8FAFC" stroke="#2563EB" stroke-width="2.2"/>
    <rect width="706" height="58" rx="20" fill="#2563EB"/>
    <text x="32" y="37" fill="#FFFFFF" font-size="18.5" font-weight="800">RECEIPT 01 • ₹60,000 WEBSITE TRUE YEAR-1 TCO</text>

    <!-- Line 1 -->
    <rect x="28" y="82" width="650" height="76" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="48" y="114" fill="#0F172A" font-size="18" font-weight="800">1. Custom SMB Website Build + 18% GST</text>
    <text x="48" y="140" fill="#64748B" font-size="15">₹60,000 base + ₹10,800 GST (SAC 998314)</text>
    <text x="656" y="128" fill="#2563EB" font-size="22" font-weight="800" text-anchor="end">₹70,800</text>

    <!-- Line 2 -->
    <rect x="28" y="172" width="650" height="76" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="48" y="204" fill="#0F172A" font-size="18" font-weight="800">2. Domain (.in / .com) + Managed Hosting</text>
    <text x="48" y="230" fill="#64748B" font-size="15">Reliable Year-1 cloud VPS or edge hosting + SSL</text>
    <text x="656" y="218" fill="#0F172A" font-size="20" font-weight="800" text-anchor="end">₹3.2k – ₹20k</text>

    <!-- Line 3 -->
    <rect x="28" y="262" width="650" height="76" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="48" y="294" fill="#0F172A" font-size="18" font-weight="800">3. Theme / Security / Backup Licenses</text>
    <text x="48" y="320" fill="#64748B" font-size="15">Annual renewals for essential CMS plugins</text>
    <text x="656" y="308" fill="#0F172A" font-size="20" font-weight="800" text-anchor="end">₹3k – ₹20k</text>

    <!-- Line 4 -->
    <rect x="28" y="352" width="650" height="76" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="48" y="384" fill="#0F172A" font-size="18" font-weight="800">4. Annual Maintenance Contract (AMC)</text>
    <text x="48" y="410" fill="#64748B" font-size="15">₹2,000–₹5,000/mo updates, uptime &amp; backups</text>
    <text x="656" y="398" fill="#0F172A" font-size="20" font-weight="800" text-anchor="end">₹24k – ₹60k</text>

    <!-- Total Footer -->
    <rect x="28" y="450" width="650" height="106" rx="14" fill="#0F172A"/>
    <text x="50" y="484" fill="#93C5FD" font-size="14.5" font-weight="800">TRUE YEAR-1 TOTAL COST (BEFORE COPYWRITING)</text>
    <text x="50" y="534" fill="#FFFFFF" font-size="36" font-weight="800">₹1,01,000 – ₹1,70,800</text>
    <rect x="492" y="492" width="164" height="40" rx="20" fill="#2563EB"/>
    <text x="574" y="518" fill="#FFFFFF" font-size="16" font-weight="800" text-anchor="middle">1.7×–2.8× Quote</text>
  </g>

  <!-- Right Shopify India Deduction Breakdown -->
  <g transform="translate(822, 208)">
    <rect width="706" height="580" rx="20" fill="#FFF7ED" stroke="#C2410C" stroke-width="2.2"/>
    <rect width="706" height="58" rx="20" fill="#C2410C"/>
    <text x="32" y="37" fill="#FFFFFF" font-size="18.5" font-weight="800">RECEIPT 02 • SHOPIFY BASIC INDIA ₹1,000 ORDER MATH</text>

    <!-- Visual ₹1,000 Deduction Bar -->
    <rect x="28" y="84" width="650" height="132" rx="14" fill="#FFFFFF" stroke="#FED7AA"/>
    <text x="48" y="116" fill="#9A3412" font-size="15" font-weight="800">PREPAID ORDER STACKED DEDUCTION (4.36% TOTAL)</text>
    <rect x="48" y="136" width="520" height="44" rx="8" fill="#15803D"/>
    <text x="308" y="164" fill="#FFFFFF" font-size="17" font-weight="800" text-anchor="middle">Net Retained: ₹956.40 (95.64%)</text>
    <rect x="574" y="136" width="84" height="44" rx="8" fill="#DC2626"/>
    <text x="616" y="164" fill="#FFFFFF" font-size="15.5" font-weight="800" text-anchor="middle">-₹43.60</text>
    <text x="48" y="202" fill="#475569" font-size="14.5">Shopify Payments is unavailable in India — 3rd-party fee + Indian gateway both apply</text>

    <rect x="28" y="234" width="650" height="84" rx="12" fill="#FFFFFF" stroke="#FED7AA"/>
    <text x="48" y="268" fill="#0F172A" font-size="18" font-weight="800">Shopify Basic 3rd-Party Fee (2.0%)</text>
    <text x="48" y="296" fill="#64748B" font-size="15">Drops to 1.0% on Grow (₹5,599/mo) &amp; 0.6% on Advanced</text>
    <text x="656" y="282" fill="#DC2626" font-size="22" font-weight="800" text-anchor="end">- ₹20.00</text>

    <rect x="28" y="334" width="650" height="84" rx="12" fill="#FFFFFF" stroke="#FED7AA"/>
    <text x="48" y="368" fill="#0F172A" font-size="18" font-weight="800">Indian Gateway (Razorpay / Cashfree ~2% + GST)</text>
    <text x="48" y="396" fill="#64748B" font-size="15">Domestic UPI/card gateway fee + 18% GST = ~2.36%</text>
    <text x="656" y="382" fill="#DC2626" font-size="22" font-weight="800" text-anchor="end">- ₹23.60</text>

    <rect x="28" y="438" width="650" height="118" rx="14" fill="#7C2D12"/>
    <text x="50" y="474" fill="#FED7AA" font-size="15" font-weight="800">REAL MONTHLY BASE + ESSENTIAL APPS</text>
    <text x="50" y="514" fill="#FFFFFF" font-size="26" font-weight="800">₹6,400+/mo  •  Grow breaks even &gt; ₹4.1L/mo</text>
    <text x="50" y="542" fill="#FFEDD5" font-size="15">₹1,499 base + 18% GST + domain + 3 essential paid Shopify apps</text>
  </g>

  <text x="800" y="838" fill="#475569" font-size="15" text-anchor="middle">Verified Oct–Nov 2026 Tariffs • Razorpay, Shopify India &amp; Indian Agency Rate Card Audits • Spot My Business</text>
</svg>
`;

// ============================================================================
// POST 6 — Palette: Dark Crimson Charcoal & Signal Amber / Emerald (#140F10, #F59E0B, #34D399)
// ============================================================================

// 13. Horizontal Incident-Response Timeline Ribbon (with prominent 60-MIN CLOCK badge!)
const gbpSuspensionReinstatementRoadmap = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#140F10"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#1D1517" stroke="#3D262A" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#F59E0B" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • INCIDENT RECOVERY PROTOCOL (INDIA 2026)</text>
  <text x="72" y="132" fill="#FAFAFA" font-size="36" font-weight="800">Suspended GBP Reinstatement: 5-Stage Emergency Timeline</text>
  <text x="72" y="168" fill="#D6C7CA" font-size="19">Fix guideline triggers first, prepare 1:1 Indian legal PDFs, and clear Google's 60-minute evidence session</text>

  <!-- Critical Red Alert Banner -->
  <rect x="72" y="200" width="1456" height="84" rx="16" fill="#3B1219" stroke="#F87171" stroke-width="2"/>
  <rect x="96" y="220" width="214" height="44" rx="22" fill="#EF4444"/>
  <text x="203" y="248" fill="#FFFFFF" font-size="15.5" font-weight="800" text-anchor="middle">CRITICAL RULE #1</text>
  <text x="334" y="238" fill="#FFFFFF" font-size="19" font-weight="800">Never create a duplicate profile — and never open the Evidence Tool until every PDF is ready.</text>
  <text x="334" y="266" fill="#FECACA" font-size="16">Google locks your evidence session to 60 minutes; incomplete uploads trigger instant rejection.</text>

  <!-- Horizontal Timeline Ribbon Track -->
  <line x1="210" y1="364" x2="1390" y2="364" stroke="#57353B" stroke-width="6"/>
  <line x1="210" y1="364" x2="800" y2="364" stroke="#F59E0B" stroke-width="6"/>
  <line x1="800" y1="364" x2="1390" y2="364" stroke="#34D399" stroke-width="6"/>

  <!-- 5 Nodes Along the Timeline -->
  <g transform="translate(72, 326)">
    <!-- Node 1 -->
    <circle cx="138" cy="38" r="32" fill="#F59E0B" stroke="#140F10" stroke-width="6"/>
    <text x="138" y="46" fill="#1C1104" font-size="22" font-weight="800" text-anchor="middle">1</text>
    <rect x="0" y="96" width="274" height="352" rx="16" fill="#151012" stroke="#523539" stroke-width="1.8"/>
    <text x="22" y="136" fill="#F59E0B" font-size="14" font-weight="800">BEFORE APPEAL</text>
    <text x="22" y="170" fill="#FFFFFF" font-size="21" font-weight="800">Fix Violations</text>
    <text x="22" y="212" fill="#E5D8DA" font-size="16">• Strip title keywords</text>
    <text x="22" y="242" fill="#E5D8DA" font-size="16">• Hide SAB home pin</text>
    <text x="22" y="272" fill="#E5D8DA" font-size="16">• Fix fake 24/7 hours</text>
    <text x="22" y="302" fill="#E5D8DA" font-size="16">• Match real signage</text>
    <rect x="20" y="382" width="234" height="46" rx="10" fill="#2A1D1F"/>
    <text x="137" y="411" fill="#FDE68A" font-size="14.5" font-weight="700" text-anchor="middle">1:1 Signage Match</text>

    <!-- Node 2 -->
    <g transform="translate(295, 0)">
      <circle cx="138" cy="38" r="32" fill="#F59E0B" stroke="#140F10" stroke-width="6"/>
      <text x="138" y="46" fill="#1C1104" font-size="22" font-weight="800" text-anchor="middle">2</text>
      <rect x="0" y="96" width="274" height="352" rx="16" fill="#151012" stroke="#523539" stroke-width="1.8"/>
      <text x="22" y="136" fill="#F59E0B" font-size="14" font-weight="800">INDIA PROOF PACK</text>
      <text x="22" y="170" fill="#FFFFFF" font-size="21" font-weight="800">Gather PDFs</text>
      <text x="22" y="212" fill="#E5D8DA" font-size="16">• GST Reg. Certificate</text>
      <text x="22" y="242" fill="#E5D8DA" font-size="16">• Municipal Trade Act</text>
      <text x="22" y="272" fill="#E5D8DA" font-size="16">• Udyam MSME cert</text>
      <text x="22" y="302" fill="#E5D8DA" font-size="16">• Utility bill (same NAP)</text>
      <rect x="20" y="382" width="234" height="46" rx="10" fill="#2A1D1F"/>
      <text x="137" y="411" fill="#FDE68A" font-size="14.5" font-weight="700" text-anchor="middle">Clean PDFs (&lt;19 MB)</text>
    </g>

    <!-- Node 3 (Highlighted 60-Min Window) -->
    <g transform="translate(590, 0)">
      <circle cx="138" cy="38" r="36" fill="#EF4444" stroke="#FFFFFF" stroke-width="5"/>
      <text x="138" y="46" fill="#FFFFFF" font-size="22" font-weight="800" text-anchor="middle">3</text>
      <rect x="0" y="96" width="276" height="352" rx="16" fill="#281216" stroke="#F87171" stroke-width="2.4"/>
      <text x="22" y="136" fill="#FCA5A5" font-size="14" font-weight="800">60-MIN TIMER</text>
      <text x="22" y="170" fill="#FFFFFF" font-size="21" font-weight="800">File Single Appeal</text>
      <text x="22" y="212" fill="#FEE2E2" font-size="16">• Open Appeals Tool</text>
      <text x="22" y="242" fill="#FEE2E2" font-size="16">• Cite exact Profile ID</text>
      <text x="22" y="272" fill="#FEE2E2" font-size="16">• List fixes calmly</text>
      <text x="22" y="302" fill="#FEE2E2" font-size="16">• Upload all proofs</text>
      <rect x="20" y="382" width="236" height="46" rx="10" fill="#EF4444"/>
      <text x="138" y="411" fill="#FFFFFF" font-size="14.5" font-weight="800" text-anchor="middle">Submit Within 60m</text>
    </g>

    <!-- Node 4 -->
    <g transform="translate(886, 0)">
      <circle cx="138" cy="38" r="32" fill="#34D399" stroke="#140F10" stroke-width="6"/>
      <text x="138" y="46" fill="#042F2E" font-size="22" font-weight="800" text-anchor="middle">4</text>
      <rect x="0" y="96" width="274" height="352" rx="16" fill="#151012" stroke="#2D6A54" stroke-width="1.8"/>
      <text x="22" y="136" fill="#6EE7B7" font-size="14" font-weight="800">IF REQUESTED</text>
      <text x="22" y="170" fill="#FFFFFF" font-size="21" font-weight="800">Live Video Verify</text>
      <text x="22" y="212" fill="#E5D8DA" font-size="16">• 1 continuous take</text>
      <text x="22" y="242" fill="#E5D8DA" font-size="16">• 60–90 sec duration</text>
      <text x="22" y="272" fill="#E5D8DA" font-size="16">• Street + Signage +</text>
      <text x="22" y="302" fill="#E5D8DA" font-size="16">  Unlocking door/POS</text>
      <rect x="20" y="382" width="234" height="46" rx="10" fill="#112D23"/>
      <text x="137" y="411" fill="#6EE7B7" font-size="14.5" font-weight="700" text-anchor="middle">Zero Faces / Bank Info</text>
    </g>

    <!-- Node 5 -->
    <g transform="translate(1182, 0)">
      <circle cx="138" cy="38" r="32" fill="#34D399" stroke="#140F10" stroke-width="6"/>
      <text x="138" y="46" fill="#042F2E" font-size="22" font-weight="800" text-anchor="middle">5</text>
      <rect x="0" y="96" width="274" height="352" rx="16" fill="#102920" stroke="#34D399" stroke-width="2.2"/>
      <text x="22" y="136" fill="#6EE7B7" font-size="14" font-weight="800">POST-RECOVERY</text>
      <text x="22" y="170" fill="#FFFFFF" font-size="21" font-weight="800">Re-Review &amp; Guard</text>
      <text x="22" y="212" fill="#D1FAE5" font-size="16">• If denied: 1 Additional</text>
      <text x="22" y="242" fill="#D1FAE5" font-size="16">  Review with new proof</text>
      <text x="22" y="272" fill="#D1FAE5" font-size="16">• Avoid bulk core edits</text>
      <text x="22" y="302" fill="#D1FAE5" font-size="16">• Weekly edit hygiene</text>
      <rect x="20" y="382" width="234" height="46" rx="10" fill="#10B981"/>
      <text x="137" y="411" fill="#042F2E" font-size="14.5" font-weight="800" text-anchor="middle">Policy-Safe Listing</text>
    </g>
  </g>

  <text x="800" y="838" fill="#B5A3A7" font-size="15" text-anchor="middle">Reinstatement decisions belong exclusively to Google — zero guarantees or backdoor claims • Spot My Business</text>
</svg>
`;

// 14. Camera Storyboard / 3-Act Filmstrip (Top Filmstrip = Storefront, Bottom Filmstrip = SAB)
const gbpVideoVerification3Pillars = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#140F10"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#1D1517" stroke="#3D262A" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#F59E0B" font-size="16" font-weight="800" letter-spacing="3.5">LIVE CAMERA STORYBOARD • 60–90 SECONDS • ONE CONTINUOUS TAKE</text>
  <text x="72" y="132" fill="#FAFAFA" font-size="36" font-weight="800">GBP Video Verification Shot List: Storefront vs. SAB</text>
  <text x="72" y="168" fill="#D6C7CA" font-size="19">Film live inside Google Search/Maps with GPS on — never pre-recorded, never paused, zero Aadhaar/faces</text>

  <!-- FILMSTRIP A: STOREFRONT -->
  <g transform="translate(72, 206)">
    <rect width="1456" height="288" rx="18" fill="#151012" stroke="#F59E0B" stroke-width="2"/>
    <rect width="1456" height="52" rx="18" fill="#2E2012"/>
    <circle cx="30" cy="26" r="7" fill="#EF4444"/>
    <text x="50" y="33" fill="#FDE68A" font-size="17" font-weight="800">REC ● FILMSTRIP A • PHYSICAL STOREFRONT (CLINIC / COACHING / SHOP)</text>
    <text x="1426" y="33" fill="#F59E0B" font-size="15" font-weight="800" text-anchor="end">ZERO CUTS OR PAUSES</text>

    <!-- Frame 1 -->
    <rect x="26" y="72" width="444" height="194" rx="14" fill="#1E1719" stroke="#523A22"/>
    <rect x="44" y="88" width="136" height="30" rx="15" fill="#F59E0B"/>
    <text x="112" y="109" fill="#1C1104" font-size="14" font-weight="800" text-anchor="middle">0:00 – 0:25</text>
    <text x="44" y="148" fill="#FFFFFF" font-size="20" font-weight="800">Act 1: Street &amp; Building</text>
    <text x="44" y="182" fill="#E5D8DA" font-size="16">Start outside facing your building.</text>
    <text x="44" y="210" fill="#E5D8DA" font-size="16">Show street sign, neighboring shops,</text>
    <text x="44" y="238" fill="#E5D8DA" font-size="16">&amp; building number matching GBP.</text>

    <text x="488" y="178" fill="#F59E0B" font-size="28" font-weight="800" text-anchor="middle">→</text>

    <!-- Frame 2 -->
    <rect x="506" y="72" width="444" height="194" rx="14" fill="#1E1719" stroke="#523A22"/>
    <rect x="524" y="88" width="136" height="30" rx="15" fill="#F59E0B"/>
    <text x="592" y="109" fill="#1C1104" font-size="14" font-weight="800" text-anchor="middle">0:25 – 0:55</text>
    <text x="524" y="148" fill="#FFFFFF" font-size="20" font-weight="800">Act 2: Permanent Signage</text>
    <text x="524" y="182" fill="#E5D8DA" font-size="16">Pan smoothly onto fixed signboard</text>
    <text x="524" y="210" fill="#E5D8DA" font-size="16">(no paper printouts), reception desk,</text>
    <text x="524" y="238" fill="#E5D8DA" font-size="16">classrooms, cabin, or real stock.</text>

    <text x="968" y="178" fill="#34D399" font-size="28" font-weight="800" text-anchor="middle">→</text>

    <!-- Frame 3 -->
    <rect x="986" y="72" width="444" height="194" rx="14" fill="#102920" stroke="#34D399" stroke-width="1.8"/>
    <rect x="1004" y="88" width="136" height="30" rx="15" fill="#34D399"/>
    <text x="1072" y="109" fill="#042F2E" font-size="14" font-weight="800" text-anchor="middle">0:55 – 1:30</text>
    <text x="1004" y="148" fill="#FFFFFF" font-size="20" font-weight="800">Act 3: Staff-Only Proof</text>
    <text x="1004" y="182" fill="#D1FAE5" font-size="16">Unlock shutter/door with key, enter</text>
    <text x="1004" y="210" fill="#D1FAE5" font-size="16">back desk, tap POS/billing system,</text>
    <text x="1004" y="238" fill="#D1FAE5" font-size="16">&amp; show mounted Trade/GST frame.</text>
  </g>

  <!-- FILMSTRIP B: SERVICE-AREA BUSINESS -->
  <g transform="translate(72, 518)">
    <rect width="1456" height="288" rx="18" fill="#151012" stroke="#34D399" stroke-width="2"/>
    <rect width="1456" height="52" rx="18" fill="#102A22"/>
    <circle cx="30" cy="26" r="7" fill="#34D399"/>
    <text x="50" y="33" fill="#A7F3D0" font-size="17" font-weight="800">REC ● FILMSTRIP B • SERVICE-AREA BUSINESS (MOVERS / CATERER / HOME)</text>
    <text x="1426" y="33" fill="#FDA4AF" font-size="15" font-weight="800" text-anchor="end">AVOID: FACES / AADHAAR / BANK</text>

    <!-- Frame 1 -->
    <rect x="26" y="72" width="444" height="194" rx="14" fill="#1E1719" stroke="#2D5A4B"/>
    <rect x="44" y="88" width="136" height="30" rx="15" fill="#34D399"/>
    <text x="112" y="109" fill="#042F2E" font-size="14" font-weight="800" text-anchor="middle">0:00 – 0:25</text>
    <text x="44" y="148" fill="#FFFFFF" font-size="20" font-weight="800">Act 1: Locality Context</text>
    <text x="44" y="182" fill="#E5D8DA" font-size="16">Confirm GPS inside your real service</text>
    <text x="44" y="210" fill="#E5D8DA" font-size="16">area using a nearby street sign or</text>
    <text x="44" y="238" fill="#E5D8DA" font-size="16">neighborhood landmark (pin hidden).</text>

    <text x="488" y="178" fill="#34D399" font-size="28" font-weight="800" text-anchor="middle">→</text>

    <!-- Frame 2 -->
    <rect x="506" y="72" width="444" height="194" rx="14" fill="#1E1719" stroke="#2D5A4B"/>
    <rect x="524" y="88" width="136" height="30" rx="15" fill="#34D399"/>
    <text x="592" y="109" fill="#042F2E" font-size="14" font-weight="800" text-anchor="middle">0:25 – 0:55</text>
    <text x="524" y="148" fill="#FFFFFF" font-size="20" font-weight="800">Act 2: Fleet &amp; Gear</text>
    <text x="524" y="182" fill="#E5D8DA" font-size="16">Film branded commercial vehicle,</text>
    <text x="524" y="210" fill="#E5D8DA" font-size="16">packing boxes, catering vessels, staff</text>
    <text x="524" y="238" fill="#E5D8DA" font-size="16">uniforms, or active field equipment.</text>

    <text x="968" y="178" fill="#F59E0B" font-size="28" font-weight="800" text-anchor="middle">→</text>

    <!-- Frame 3 -->
    <rect x="986" y="72" width="444" height="194" rx="14" fill="#261C12" stroke="#F59E0B" stroke-width="1.8"/>
    <rect x="1004" y="88" width="136" height="30" rx="15" fill="#F59E0B"/>
    <text x="1072" y="109" fill="#1C1104" font-size="14" font-weight="800" text-anchor="middle">0:55 – 1:30</text>
    <text x="1004" y="148" fill="#FFFFFF" font-size="20" font-weight="800">Act 3: Control &amp; Docs</text>
    <text x="1004" y="182" fill="#FEF3C7" font-size="16">Unlock vehicle or storage bay and</text>
    <text x="1004" y="210" fill="#FEF3C7" font-size="16">show printed invoice book, Udyam /</text>
    <text x="1004" y="238" fill="#FEF3C7" font-size="16">GST certificate &amp; utility bill header.</text>
  </g>

  <text x="800" y="846" fill="#B5A3A7" font-size="15" text-anchor="middle">Aligned with Official Google Business Profile Live Video Verification Guidelines • Spot My Business (Kolkata)</text>
</svg>
`;

// ============================================================================
// POST 7 — Palette: Bengal Terracotta & Warm Cream (LIGHT CULTURAL WARMTH!)
// ============================================================================

// 15. 3-Sector Vertical Profile Cards with Custom Vector Icons
const kolkataLocalSeo3Verticals = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#FDF6EE"/>
  <rect x="26" y="26" width="1548" height="848" rx="22" fill="#FFFFFF" stroke="#EAD6C0" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#9A3412" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • KOLKATA VERTICAL PLAYBOOK (2026)</text>
  <text x="72" y="132" fill="#231915" font-size="36" font-weight="800">Local SEO by Vertical: Clinics, Coaching &amp; Movers</text>
  <text x="72" y="168" fill="#5C4D44" font-size="19">Each Kolkata sector requires distinct Maps geography, category structure, and buyer conversion triggers</text>

  <!-- 3 Vertical Cards with Custom Vector Badges -->
  <g transform="translate(72, 210)">
    <!-- Vertical 1: Clinics -->
    <rect width="464" height="568" rx="20" fill="#FFFBF7" stroke="#9A3412" stroke-width="2.2"/>
    <rect width="464" height="106" rx="20" fill="#9A3412"/>
    <!-- Medical Cross Icon -->
    <circle cx="60" cy="53" r="30" fill="#FFFFFF"/>
    <rect x="54" y="36" width="12" height="34" rx="3" fill="#9A3412"/>
    <rect x="43" y="47" width="34" height="12" rx="3" fill="#9A3412"/>
    <text x="108" y="48" fill="#FED7AA" font-size="13.5" font-weight="800">VERTICAL 01</text>
    <text x="108" y="76" fill="#FFFFFF" font-size="24" font-weight="800">Clinics &amp; Diagnostics</text>

    <text x="30" y="148" fill="#9A3412" font-size="14" font-weight="800">MAPS CONFIGURATION</text>
    <text x="30" y="178" fill="#231915" font-size="19" font-weight="800">Physical Storefront + Rooftop Pin</text>
    <text x="30" y="206" fill="#5C4D44" font-size="15.5">Facility GBP + individual doctor profiles</text>

    <line x1="30" y1="230" x2="434" y2="230" stroke="#EAD6C0" stroke-width="1.5"/>
    <text x="30" y="264" fill="#9A3412" font-size="14" font-weight="800">KEY KOLKATA RANKING SIGNALS</text>
    <text x="30" y="298" fill="#231915" font-size="16.5">• Specialty category (Dental / ENT / Lab)</text>
    <text x="30" y="328" fill="#231915" font-size="16.5">• Doctor degrees &amp; exact OPD timings</text>
    <text x="30" y="358" fill="#231915" font-size="16.5">• Practo / Lybrate 1:1 NAP symmetry</text>
    <text x="30" y="388" fill="#231915" font-size="16.5">• 1–3 km hyperlocal mobile radius</text>

    <rect x="28" y="458" width="408" height="84" rx="14" fill="#FEF3C7" stroke="#D97706"/>
    <text x="232" y="492" fill="#92400E" font-size="14" font-weight="800" text-anchor="middle">PRIMARY PATIENT ACTION</text>
    <text x="232" y="524" fill="#231915" font-size="18.5" font-weight="800" text-anchor="middle">Tap "Call Clinic" or "Directions"</text>

    <!-- Vertical 2: Coaching -->
    <g transform="translate(496, 0)">
      <rect width="464" height="568" rx="20" fill="#F8FAFF" stroke="#1D4ED8" stroke-width="2.2"/>
      <rect width="464" height="106" rx="20" fill="#1D4ED8"/>
      <!-- Book / Cap Vector Icon -->
      <circle cx="60" cy="53" r="30" fill="#FFFFFF"/>
      <polygon points="60,34 84,47 60,60 36,47" fill="#1D4ED8"/>
      <rect x="46" y="57" width="28" height="12" rx="3" fill="#1D4ED8"/>
      <text x="108" y="48" fill="#BFDBFE" font-size="13.5" font-weight="800">VERTICAL 02</text>
      <text x="108" y="76" fill="#FFFFFF" font-size="24" font-weight="800">Coaching &amp; Schools</text>

      <text x="30" y="148" fill="#1D4ED8" font-size="14" font-weight="800">MAPS CONFIGURATION</text>
      <text x="30" y="178" fill="#0F172A" font-size="19" font-weight="800">Verified Campus Storefront Pin</text>
      <text x="30" y="206" fill="#475569" font-size="15.5">Exact lane &amp; landmark for families</text>

      <line x1="30" y1="230" x2="434" y2="230" stroke="#DBEAFE" stroke-width="1.5"/>
      <text x="30" y="264" fill="#1D4ED8" font-size="14" font-weight="800">KEY KOLKATA RANKING SIGNALS</text>
      <text x="30" y="298" fill="#0F172A" font-size="16.5">• Dedicated Board / JEE / NEET pages</text>
      <text x="30" y="328" fill="#0F172A" font-size="16.5">• Real classroom, lab &amp; faculty proof</text>
      <text x="30" y="358" fill="#0F172A" font-size="16.5">• Synced batch hours on site &amp; GBP</text>
      <text x="30" y="388" fill="#15803D" font-size="16" font-weight="700">✓ Proof: Science Squad 5.0★ (30+)</text>

      <rect x="28" y="458" width="408" height="84" rx="14" fill="#DBEAFE" stroke="#2563EB"/>
      <text x="232" y="492" fill="#1E40AF" font-size="14" font-weight="800" text-anchor="middle">PRIMARY PARENT ACTION</text>
      <text x="232" y="524" fill="#0F172A" font-size="18.5" font-weight="800" text-anchor="middle">Admission Call &amp; Campus Visit</text>
    </g>

    <!-- Vertical 3: Packers & Movers -->
    <g transform="translate(992, 0)">
      <rect width="464" height="568" rx="20" fill="#F4FBF7" stroke="#15803D" stroke-width="2.2"/>
      <rect width="464" height="106" rx="20" fill="#15803D"/>
      <!-- Truck Vector Icon -->
      <circle cx="60" cy="53" r="30" fill="#FFFFFF"/>
      <rect x="40" y="42" width="24" height="18" rx="3" fill="#15803D"/>
      <rect x="65" y="48" width="14" height="12" rx="2" fill="#15803D"/>
      <circle cx="48" cy="63" r="4" fill="#15803D"/>
      <circle cx="72" cy="63" r="4" fill="#15803D"/>
      <text x="108" y="48" fill="#BBF7D0" font-size="13.5" font-weight="800">VERTICAL 03</text>
      <text x="108" y="76" fill="#FFFFFF" font-size="24" font-weight="800">Packers &amp; Movers</text>

      <text x="30" y="148" fill="#15803D" font-size="14" font-weight="800">MAPS CONFIGURATION</text>
      <text x="30" y="178" fill="#0F172A" font-size="19" font-weight="800">Service-Area (SAB) / Hybrid</text>
      <text x="30" y="206" fill="#475569" font-size="15.5">Hide home address • 2-hr corridor</text>

      <line x1="30" y1="230" x2="434" y2="230" stroke="#BBF7D0" stroke-width="1.5"/>
      <text x="30" y="264" fill="#15803D" font-size="14" font-weight="800">KEY KOLKATA RANKING SIGNALS</text>
      <text x="30" y="298" fill="#0F172A" font-size="16.5">• Route pages (Kolkata → WB / India)</text>
      <text x="30" y="328" fill="#0F172A" font-size="16.5">• GST &amp; fleet video verification ready</text>
      <text x="30" y="358" fill="#15803D" font-size="16" font-weight="700">✓ Bharat Relocators: 4.9★ (300+)</text>
      <text x="30" y="388" fill="#15803D" font-size="16" font-weight="700">✓ Republic Packers: 4.7★ (600+)</text>

      <rect x="28" y="458" width="408" height="84" rx="14" fill="#DCFCE7" stroke="#15803D"/>
      <text x="232" y="492" fill="#166534" font-size="14" font-weight="800" text-anchor="middle">PRIMARY HOMEOWNER ACTION</text>
      <text x="232" y="524" fill="#0F172A" font-size="18.5" font-weight="800" text-anchor="middle">Instant Call / WhatsApp Survey</text>
    </g>
  </g>

  <text x="800" y="838" fill="#5C4D44" font-size="15" font-weight="600" text-anchor="middle">Kolkata Corridors: Santoshpur • Jadavpur • Behala • Haltu • Salt Lake • New Town • Howrah • Dankuni</text>
</svg>
`;

// 16. Schematic Kolkata Corridor Spine Map + 4-Surface Local Trust Stack
const kolkataMicroMarketNapPlaybook = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#FDF6EE"/>
  <rect x="26" y="26" width="1548" height="848" rx="22" fill="#FFFFFF" stroke="#EAD6C0" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#9A3412" font-size="16" font-weight="800" letter-spacing="3.5">KOLKATA MICRO-MARKET MAP • ZERO DOORWAY SPAM</text>
  <text x="72" y="132" fill="#231915" font-size="36" font-weight="800">Kolkata Search Corridors → 4-Surface Local Trust Stack</text>
  <text x="72" y="168" fill="#5C4D44" font-size="19">Connecting real PIN-code buyer demand across Greater Kolkata into one verified entity footprint</text>

  <!-- Left: Schematic Vertical Kolkata Transit Spine -->
  <g transform="translate(72, 208)">
    <rect width="676" height="580" rx="20" fill="#FFFBF7" stroke="#9A3412" stroke-width="2"/>
    <rect width="676" height="56" rx="20" fill="#9A3412"/>
    <text x="32" y="36" fill="#FFFFFF" font-size="18" font-weight="800">5 REAL KOLKATA BUYER CORRIDORS (NORTH → SOUTH)</text>

    <!-- Vertical Spine Line -->
    <line x1="64" y1="108" x2="64" y2="520" stroke="#9A3412" stroke-width="4"/>

    <!-- Node 1 -->
    <circle cx="64" cy="112" r="14" fill="#9A3412" stroke="#FFFFFF" stroke-width="3"/>
    <text x="98" y="106" fill="#9A3412" font-size="17" font-weight="800">Howrah &amp; Dankuni Suburban Belt</text>
    <text x="98" y="132" fill="#5C4D44" font-size="15.5">Board/JEE coaching hubs &amp; NH-19 freight/relocation demand</text>

    <!-- Node 2 -->
    <circle cx="64" cy="212" r="14" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="3"/>
    <text x="98" y="206" fill="#1D4ED8" font-size="17" font-weight="800">Salt Lake (Bidhannagar) &amp; New Town Rajarhat</text>
    <text x="98" y="232" fill="#5C4D44" font-size="15.5">IT-sector families searching mobile-first for clinics &amp; home shifting</text>

    <!-- Node 3 -->
    <circle cx="64" cy="312" r="14" fill="#15803D" stroke="#FFFFFF" stroke-width="3"/>
    <text x="98" y="306" fill="#15803D" font-size="17" font-weight="800">Haltu • Kasba • EM Bypass (PIN 700078 / 700107)</text>
    <text x="98" y="332" fill="#5C4D44" font-size="15.5">Dense hub for packers &amp; movers, diagnostics &amp; home services</text>

    <!-- Node 4 -->
    <circle cx="64" cy="412" r="16" fill="#D97706" stroke="#FFFFFF" stroke-width="4"/>
    <text x="98" y="406" fill="#B45309" font-size="17" font-weight="800">Santoshpur • Jadavpur • Gariahat • Ballygunge</text>
    <text x="98" y="432" fill="#5C4D44" font-size="15.5">High density of specialty clinics, heritage schools &amp; coaching</text>

    <!-- Node 5 -->
    <circle cx="64" cy="512" r="14" fill="#9A3412" stroke="#FFFFFF" stroke-width="3"/>
    <text x="98" y="506" fill="#9A3412" font-size="17" font-weight="800">Behala &amp; Taratala Corridor (PIN 700034 / 700060)</text>
    <text x="98" y="532" fill="#5C4D44" font-size="15.5">Strong hyperlocal "in Behala" intent for caterers, tutors &amp; movers</text>
  </g>

  <!-- Center Arrow -->
  <circle cx="786" cy="498" r="30" fill="#231915"/>
  <text x="786" y="508" fill="#FFFFFF" font-size="26" font-weight="800" text-anchor="middle">→</text>

  <!-- Right: 4-Surface Local Trust Stack -->
  <g transform="translate(824, 208)">
    <rect width="704" height="580" rx="20" fill="#F4FBF7" stroke="#15803D" stroke-width="2"/>
    <rect width="704" height="56" rx="20" fill="#15803D"/>
    <text x="32" y="36" fill="#FFFFFF" font-size="18" font-weight="800">THE 4-SURFACE KOLKATA TRUST STACK</text>

    <rect x="28" y="78" width="648" height="106" rx="14" fill="#FFFFFF" stroke="#BBF7D0"/>
    <text x="48" y="110" fill="#15803D" font-size="17.5" font-weight="800">1. Google Business Profile (Exact Category + Pin)</text>
    <text x="48" y="138" fill="#231915" font-size="15.5">Real signage name, verified OPD/batch hours, real workplace photos,</text>
    <text x="48" y="162" fill="#5C4D44" font-size="15.5">&amp; UTM-tagged website link routing to a fast mobile landing page.</text>

    <rect x="28" y="200" width="648" height="106" rx="14" fill="#FFFFFF" stroke="#BBF7D0"/>
    <text x="48" y="232" fill="#1D4ED8" font-size="17.5" font-weight="800">2. Dedicated Service &amp; Corridor Website Pages</text>
    <text x="48" y="260" fill="#231915" font-size="15.5">Focused corridor pages with real Kolkata landmarks, LocalBusiness</text>
    <text x="48" y="284" fill="#5C4D44" font-size="15.5">JSON-LD schema, and immediate above-the-fold Call / WhatsApp buttons.</text>

    <rect x="28" y="322" width="648" height="106" rx="14" fill="#FFFFFF" stroke="#BBF7D0"/>
    <text x="48" y="354" fill="#B45309" font-size="17.5" font-weight="800">3. Clean Indian Citations (29% Gemini AI Weight)</text>
    <text x="48" y="382" fill="#231915" font-size="15.5">1:1 phone &amp; address match across Justdial, Sulekha, Practo (clinics),</text>
    <text x="48" y="406" fill="#5C4D44" font-size="15.5">and IndiaMART — zero automated spam directory blasts.</text>

    <rect x="28" y="444" width="648" height="114" rx="14" fill="#15803D"/>
    <text x="48" y="478" fill="#DCFCE7" font-size="17.5" font-weight="800">4. Continuous Ethical Reviews (38% Gemini Weight)</text>
    <text x="48" y="508" fill="#FFFFFF" font-size="15.5">Steady WhatsApp QR review invites after job completion + 48h replies.</text>
    <text x="48" y="534" fill="#FEF08A" font-size="15.5" font-weight="700">Protects ≥3.5★ eligibility across Google Maps &amp; AI Overviews.</text>
  </g>

  <text x="800" y="838" fill="#5C4D44" font-size="15" text-anchor="middle">Spot My Business • Santoshpur, Kolkata HQ (/locations/kolkata &amp; /services/local-seo)</text>
</svg>
`;

module.exports = [
  { file: 'geo-vs-aeo-vs-seo-architecture-2026.webp', svg: geoVsAeoVsSeoArchitecture },
  { file: 'generative-ai-local-ranking-weights-2026.webp', svg: generativeAiLocalRankingWeights },
  { file: 'website-development-cost-india-2026.webp', svg: websiteDevelopmentCostIndia },
  { file: 'shopify-gst-hidden-costs-india-2026.webp', svg: shopifyGstHiddenCostsIndia },
  { file: 'gbp-suspension-reinstatement-roadmap-india-2026.webp', svg: gbpSuspensionReinstatementRoadmap },
  { file: 'gbp-video-verification-3-pillars-india.webp', svg: gbpVideoVerification3Pillars },
  { file: 'kolkata-local-seo-3-verticals-2026.webp', svg: kolkataLocalSeo3Verticals },
  { file: 'kolkata-micro-market-nap-playbook.webp', svg: kolkataMicroMarketNapPlaybook },
];
