// HD 1600x900 Blog Diagrams — Posts 8 to 11 (8 unique diagrams, 4 distinct editorial palettes)

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

// ============================================================================
// POST 8 — Palette: Deep Carbon Graphite & Speedometer Emerald / Amber / Rose
// ============================================================================

// 17. 3 Semicircular SVG Speedometer Gauge Dials (LCP, INP, CLS)
const coreWebVitalsThresholds = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#0F131A"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#161C26" stroke="#283345" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#38BDF8" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • CORE WEB VITALS TELEMETRY (2026)</text>
  <text x="72" y="132" fill="#F8FAFC" font-size="36" font-weight="800">Core Web Vitals Gauges: LCP, INP &amp; CLS Thresholds</text>
  <text x="72" y="168" fill="#CBD5E1" font-size="19">Measured over 28 days of real Chrome visits (CrUX) at the 75th percentile — Mobile &amp; Desktop separately</text>

  <!-- 3 Speedometer Gauge Panels -->
  <g transform="translate(72, 206)">
    <!-- Gauge 1: LCP -->
    <rect width="464" height="546" rx="20" fill="#10151E" stroke="#283345" stroke-width="2"/>
    <text x="232" y="44" fill="#38BDF8" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">LOADING SPEED</text>
    <text x="232" y="78" fill="#FFFFFF" font-size="24" font-weight="800" text-anchor="middle">LCP (Largest Paint)</text>

    <!-- Semicircular Speedometer Arc (center 232, 232, r=120) -->
    <path d="M 112 232 A 120 120 0 0 1 200 116" stroke="#10B981" stroke-width="22" stroke-linecap="round" fill="none"/>
    <path d="M 218 113 A 120 120 0 0 1 304 136" stroke="#F59E0B" stroke-width="22" fill="none"/>
    <path d="M 318 148 A 120 120 0 0 1 352 232" stroke="#F43F5E" stroke-width="22" stroke-linecap="round" fill="none"/>
    <text x="232" y="214" fill="#34D399" font-size="34" font-weight="800" text-anchor="middle">≤ 2.5s</text>
    <text x="232" y="244" fill="#94A3B8" font-size="15" font-weight="700" text-anchor="middle">GOOD TARGET</text>
    <text x="112" y="268" fill="#34D399" font-size="13.5" font-weight="700" text-anchor="middle">Good</text>
    <text x="232" y="274" fill="#FBBF24" font-size="13.5" font-weight="700" text-anchor="middle">2.5–4.0s</text>
    <text x="352" y="268" fill="#FB7185" font-size="13.5" font-weight="700" text-anchor="middle">&gt;4.0s</text>

    <line x1="32" y1="296" x2="432" y2="296" stroke="#232E3F" stroke-width="1.5"/>
    <text x="32" y="330" fill="#F8FAFC" font-size="16" font-weight="700">"Did the hero show up fast?"</text>
    <text x="32" y="366" fill="#CBD5E1" font-size="15.5">• Compress hero WebP (&lt;60 KB)</text>
    <text x="32" y="396" fill="#CBD5E1" font-size="15.5">• Add fetchpriority="high"</text>
    <text x="32" y="426" fill="#CBD5E1" font-size="15.5">• Never lazy-load hero banners</text>
    <text x="32" y="456" fill="#CBD5E1" font-size="15.5">• Keep server TTFB ≤ 0.8s</text>
    <rect x="28" y="480" width="408" height="44" rx="10" fill="#182230"/>
    <text x="232" y="508" fill="#93C5FD" font-size="14.5" font-weight="700" text-anchor="middle">Top Culprit: Heavy 2 MB Hero PNGs</text>

    <!-- Gauge 2: INP -->
    <g transform="translate(496, 0)">
      <rect width="464" height="546" rx="20" fill="#10151E" stroke="#10B981" stroke-width="2.2"/>
      <text x="232" y="44" fill="#34D399" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">TAP RESPONSIVENESS</text>
      <text x="232" y="78" fill="#FFFFFF" font-size="24" font-weight="800" text-anchor="middle">INP (Replaced FID)</text>

      <path d="M 112 232 A 120 120 0 0 1 200 116" stroke="#10B981" stroke-width="22" stroke-linecap="round" fill="none"/>
      <path d="M 218 113 A 120 120 0 0 1 304 136" stroke="#F59E0B" stroke-width="22" fill="none"/>
      <path d="M 318 148 A 120 120 0 0 1 352 232" stroke="#F43F5E" stroke-width="22" stroke-linecap="round" fill="none"/>
      <text x="232" y="214" fill="#34D399" font-size="34" font-weight="800" text-anchor="middle">≤ 200ms</text>
      <text x="232" y="244" fill="#94A3B8" font-size="15" font-weight="700" text-anchor="middle">GOOD TARGET</text>
      <text x="112" y="268" fill="#34D399" font-size="13.5" font-weight="700" text-anchor="middle">Good</text>
      <text x="232" y="274" fill="#FBBF24" font-size="13.5" font-weight="700" text-anchor="middle">200–500ms</text>
      <text x="352" y="268" fill="#FB7185" font-size="13.5" font-weight="700" text-anchor="middle">&gt;500ms</text>

      <line x1="32" y1="296" x2="432" y2="296" stroke="#232E3F" stroke-width="1.5"/>
      <text x="32" y="330" fill="#F8FAFC" font-size="16" font-weight="700">"Did it react when I tapped?"</text>
      <text x="32" y="366" fill="#CBD5E1" font-size="15.5">• Ship 0 KB JS on static pages</text>
      <text x="32" y="396" fill="#CBD5E1" font-size="15.5">• Use native &lt;details&gt; FAQs</text>
      <text x="32" y="426" fill="#CBD5E1" font-size="15.5">• Trim bloated chat/tracker JS</text>
      <text x="32" y="456" fill="#CBD5E1" font-size="15.5">• Break up long main-thread tasks</text>
      <rect x="28" y="480" width="408" height="44" rx="10" fill="#0E2E26"/>
      <text x="232" y="508" fill="#6EE7B7" font-size="14.5" font-weight="700" text-anchor="middle">Replaced FID Officially: 12 Mar 2024</text>
    </g>

    <!-- Gauge 3: CLS -->
    <g transform="translate(992, 0)">
      <rect width="464" height="546" rx="20" fill="#10151E" stroke="#283345" stroke-width="2"/>
      <text x="232" y="44" fill="#FBBF24" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">VISUAL STABILITY</text>
      <text x="232" y="78" fill="#FFFFFF" font-size="24" font-weight="800" text-anchor="middle">CLS (Layout Shift)</text>

      <path d="M 112 232 A 120 120 0 0 1 200 116" stroke="#10B981" stroke-width="22" stroke-linecap="round" fill="none"/>
      <path d="M 218 113 A 120 120 0 0 1 304 136" stroke="#F59E0B" stroke-width="22" fill="none"/>
      <path d="M 318 148 A 120 120 0 0 1 352 232" stroke="#F43F5E" stroke-width="22" stroke-linecap="round" fill="none"/>
      <text x="232" y="214" fill="#34D399" font-size="34" font-weight="800" text-anchor="middle">≤ 0.10</text>
      <text x="232" y="244" fill="#94A3B8" font-size="15" font-weight="700" text-anchor="middle">GOOD TARGET</text>
      <text x="112" y="268" fill="#34D399" font-size="13.5" font-weight="700" text-anchor="middle">Good</text>
      <text x="232" y="274" fill="#FBBF24" font-size="13.5" font-weight="700" text-anchor="middle">0.10–0.25</text>
      <text x="352" y="268" fill="#FB7185" font-size="13.5" font-weight="700" text-anchor="middle">&gt;0.25</text>

      <line x1="32" y1="296" x2="432" y2="296" stroke="#232E3F" stroke-width="1.5"/>
      <text x="32" y="330" fill="#F8FAFC" font-size="16" font-weight="700">"Did Call Now stay still?"</text>
      <text x="32" y="366" fill="#CBD5E1" font-size="15.5">• Set explicit width &amp; height</text>
      <text x="32" y="396" fill="#CBD5E1" font-size="15.5">• Reserve space for embeds</text>
      <text x="32" y="426" fill="#CBD5E1" font-size="15.5">• Self-host fonts w/ swap</text>
      <text x="32" y="456" fill="#CBD5E1" font-size="15.5">• Avoid late top popups</text>
      <rect x="28" y="480" width="408" height="44" rx="10" fill="#182230"/>
      <text x="232" y="508" fill="#FDE68A" font-size="14.5" font-weight="700" text-anchor="middle">Top Culprit: Unsized Images &amp; Banners</text>
    </g>
  </g>

  <!-- Supporting Bottom Bar -->
  <rect x="72" y="776" width="1456" height="68" rx="14" fill="#10151E" stroke="#283345"/>
  <text x="800" y="817" fill="#E2E8F0" font-size="17" font-weight="700" text-anchor="middle">Supporting Diagnostics: TTFB ≤ 0.8s  •  FCP ≤ 1.8s  •  Pass Gate: ≥75% Good Visits on ALL THREE Core Web Vitals</text>
</svg>
`;

// 18. 28-Day CrUX 75% Pass-Gate Histogram + Lighthouse Weighting Breakdown
const labVsCrux75thPercentileDiagnostic = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#0F131A"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#161C26" stroke="#283345" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#F43F5E" font-size="16" font-weight="800" letter-spacing="3.5">WHY VANITY PAGESPEED SCORES MISLEAD • OFFICIAL CrUX LOGIC</text>
  <text x="72" y="132" fill="#F8FAFC" font-size="36" font-weight="800">Synthetic Lab Data vs. 28-Day Real-User CrUX (75% Rule)</text>
  <text x="72" y="168" fill="#CBD5E1" font-size="19">How a site can score 96/100 in a single desktop Lighthouse run yet FAIL Core Web Vitals in Search Console</text>

  <!-- Left: Lighthouse Synthetic Weighting -->
  <g transform="translate(72, 208)">
    <rect width="630" height="580" rx="20" fill="#10151E" stroke="#38BDF8" stroke-width="2"/>
    <rect width="630" height="58" rx="20" fill="#13263A"/>
    <text x="32" y="37" fill="#7DD3FC" font-size="18" font-weight="800">LIGHTHOUSE LAB TEST (SYNTHETIC)</text>

    <text x="32" y="96" fill="#FFFFFF" font-size="20" font-weight="800">Single Simulated Load • Zero Real Taps</text>
    <text x="32" y="126" fill="#94A3B8" font-size="16">Cannot measure real INP — substitutes TBT proxy</text>

    <!-- Horizontal Weight Bars -->
    <g transform="translate(32, 158)">
      <text x="0" y="20" fill="#E2E8F0" font-size="16" font-weight="700">Total Blocking Time (TBT Proxy)</text>
      <text x="566" y="20" fill="#38BDF8" font-size="16" font-weight="800" text-anchor="end">30%</text>
      <rect x="0" y="30" width="566" height="18" rx="9" fill="#1E293B"/>
      <rect x="0" y="30" width="170" height="18" rx="9" fill="#38BDF8"/>

      <text x="0" y="80" fill="#E2E8F0" font-size="16" font-weight="700">Largest Contentful Paint (LCP)</text>
      <text x="566" y="80" fill="#34D399" font-size="16" font-weight="800" text-anchor="end">25%</text>
      <rect x="0" y="90" width="566" height="18" rx="9" fill="#1E293B"/>
      <rect x="0" y="90" width="142" height="18" rx="9" fill="#34D399"/>

      <text x="0" y="140" fill="#E2E8F0" font-size="16" font-weight="700">Cumulative Layout Shift (CLS)</text>
      <text x="566" y="140" fill="#FBBF24" font-size="16" font-weight="800" text-anchor="end">25%</text>
      <rect x="0" y="150" width="566" height="18" rx="9" fill="#1E293B"/>
      <rect x="0" y="150" width="142" height="18" rx="9" fill="#FBBF24"/>

      <text x="0" y="200" fill="#CBD5E1" font-size="16" font-weight="600">FCP (10%) + Speed Index (10%)</text>
      <text x="566" y="200" fill="#94A3B8" font-size="16" font-weight="800" text-anchor="end">20%</text>
      <rect x="0" y="210" width="566" height="18" rx="9" fill="#1E293B"/>
      <rect x="0" y="210" width="114" height="18" rx="9" fill="#64748B"/>
    </g>

    <rect x="32" y="424" width="566" height="128" rx="14" fill="#231D15" stroke="#F59E0B"/>
    <text x="54" y="458" fill="#FBBF24" font-size="15" font-weight="800">THE "99+ SCORE" PLUGIN TRAP</text>
    <text x="54" y="490" fill="#F8FAFC" font-size="16">Script-deferring gimmicks fake a 98 lab score while</text>
    <text x="54" y="518" fill="#CBD5E1" font-size="16">real 4G Android visitors wait 4s+ or face 400ms lag.</text>
  </g>

  <!-- Right: CrUX Histogram With Vertical 75% Pass Gate Line -->
  <g transform="translate(734, 208)">
    <rect width="794" height="580" rx="20" fill="#10151E" stroke="#F43F5E" stroke-width="2.2"/>
    <rect width="794" height="58" rx="20" fill="#32141E"/>
    <text x="32" y="37" fill="#FDA4AF" font-size="18" font-weight="800">CrUX REAL-USER FIELD DATA: WHY ONE METRIC FAILS ALL</text>

    <!-- Chart Area with Vertical 75% Dashed Threshold Line (bar max=560 -> 75% = 420 -> x = 36 + 420 = 456) -->
    <g transform="translate(36, 92)">
      <!-- Vertical 75% Pass Gate Line -->
      <line x1="420" y1="0" x2="420" y2="306" stroke="#FBBF24" stroke-width="3" stroke-dasharray="8 6"/>
      <rect x="342" y="-16" width="156" height="30" rx="15" fill="#F59E0B"/>
      <text x="420" y="4" fill="#1C1104" font-size="13.5" font-weight="800" text-anchor="middle">75% PASS GATE</text>

      <!-- Bar 1: LCP 67.5% FAIL -->
      <text x="0" y="48" fill="#FDA4AF" font-size="18" font-weight="800">LCP: 67.5% Good Visits (FAIL)</text>
      <rect x="0" y="62" width="560" height="36" rx="8" fill="#1E293B"/>
      <rect x="0" y="62" width="378" height="36" rx="8" fill="#F43F5E"/>
      <text x="582" y="87" fill="#FB7185" font-size="20" font-weight="800">67.5% &lt; 75%</text>

      <!-- Bar 2: INP 95.3% PASS -->
      <text x="0" y="148" fill="#6EE7B7" font-size="18" font-weight="800">INP: 95.3% Good Visits (PASS)</text>
      <rect x="0" y="162" width="560" height="36" rx="8" fill="#1E293B"/>
      <rect x="0" y="162" width="534" height="36" rx="8" fill="#10B981"/>
      <text x="582" y="187" fill="#34D399" font-size="20" font-weight="800">95.3% ≥ 75%</text>

      <!-- Bar 3: CLS 98.5% PASS -->
      <text x="0" y="248" fill="#6EE7B7" font-size="18" font-weight="800">CLS: 98.5% Good Visits (PASS)</text>
      <rect x="0" y="262" width="560" height="36" rx="8" fill="#1E293B"/>
      <rect x="0" y="262" width="552" height="36" rx="8" fill="#10B981"/>
      <text x="582" y="287" fill="#34D399" font-size="20" font-weight="800">98.5% ≥ 75%</text>
    </g>

    <!-- Bottom Verdict -->
    <rect x="36" y="424" width="722" height="128" rx="14" fill="#32141E" stroke="#F43F5E" stroke-width="1.8"/>
    <text x="60" y="460" fill="#FDA4AF" font-size="16" font-weight="800">OVERALL SEARCH CONSOLE ASSESSMENT: FAILED</text>
    <text x="60" y="494" fill="#FFFFFF" font-size="17.5" font-weight="600">Even with 95.3% INP and 98.5% CLS, falling under 75% on LCP</text>
    <text x="60" y="524" fill="#E2E8F0" font-size="17">fails the entire URL. Fix the exact real-user bottleneck first.</text>
  </g>

  <text x="800" y="838" fill="#94A3B8" font-size="15" text-anchor="middle">Official Google Search Console CrUX Methodology (web.dev/articles/vitals) • Spot My Business</text>
</svg>
`;

// ============================================================================
// POST 9 — Palette: Warm Sage Mist & Deep Forest / Star Gold (LIGHT TRUST!)
// ============================================================================

// 19. Cyclical 4-Step Habit Loop (Left) + Crisp Policy Do/Don't Board (Right)
const reviewPolicySafeWorkflow = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#F2F7F4"/>
  <rect x="26" y="26" width="1548" height="848" rx="22" fill="#FFFFFF" stroke="#CFE0D5" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#15803D" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • REPUTATION GOVERNANCE (INDIA 2026)</text>
  <text x="72" y="132" fill="#11221B" font-size="36" font-weight="800">Policy-Safe Google Review Loop &amp; Fake-Engagement Traps</text>
  <text x="72" y="168" fill="#475B51" font-size="19">Earn authentic reviews steadily without triggering review sweeps, 30+ day locks, or public warning banners</text>

  <!-- Left: Circular 4-Step Continuous Loop -->
  <g transform="translate(72, 210)">
    <rect width="734" height="580" rx="20" fill="#F5FAF7" stroke="#15803D" stroke-width="2"/>
    <text x="367" y="46" fill="#15803D" font-size="17" font-weight="800" text-anchor="middle" letter-spacing="1.5">REPEATABLE 4-STEP ETHICAL HABIT CYCLE</text>

    <!-- Connecting Loop Arrows -->
    <path d="M 332 184 L 402 184" stroke="#15803D" stroke-width="4"/>
    <polygon points="402,175 418,184 402,193" fill="#15803D"/>

    <path d="M 556 278 L 556 326" stroke="#15803D" stroke-width="4"/>
    <polygon points="547,326 556,342 565,326" fill="#15803D"/>

    <path d="M 402 440 L 332 440" stroke="#B45309" stroke-width="4"/>
    <polygon points="332,431 316,440 332,449" fill="#B45309"/>

    <path d="M 178 342 L 178 294" stroke="#B45309" stroke-width="4"/>
    <polygon points="169,294 178,278 187,294" fill="#B45309"/>

    <!-- Node 1 (Top Left) -->
    <rect x="34" y="84" width="290" height="190" rx="16" fill="#FFFFFF" stroke="#15803D" stroke-width="2"/>
    <rect x="52" y="102" width="90" height="28" rx="14" fill="#15803D"/>
    <text x="97" y="121" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">STEP 01</text>
    <text x="52" y="160" fill="#11221B" font-size="20" font-weight="800">Finish &amp; Confirm</text>
    <text x="52" y="192" fill="#475B51" font-size="15.5">Complete service, shift,</text>
    <text x="52" y="216" fill="#475B51" font-size="15.5">or consultation cleanly.</text>
    <text x="52" y="252" fill="#15803D" font-size="14" font-weight="800">Zero front-desk pressure</text>

    <!-- Node 2 (Top Right) -->
    <rect x="412" y="84" width="290" height="190" rx="16" fill="#FFFFFF" stroke="#15803D" stroke-width="2"/>
    <rect x="430" y="102" width="90" height="28" rx="14" fill="#15803D"/>
    <text x="475" y="121" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">STEP 02</text>
    <text x="430" y="160" fill="#11221B" font-size="20" font-weight="800">2–24h Link Invite</text>
    <text x="430" y="192" fill="#475B51" font-size="15.5">Send official g.page link</text>
    <text x="430" y="216" fill="#475B51" font-size="15.5">on WhatsApp or receipt QR.</text>
    <text x="430" y="252" fill="#15803D" font-size="14" font-weight="800">Client's own 4G/5G IP</text>

    <!-- Node 3 (Bottom Right) -->
    <rect x="412" y="346" width="290" height="190" rx="16" fill="#FFFBEB" stroke="#B45309" stroke-width="2"/>
    <rect x="430" y="364" width="90" height="28" rx="14" fill="#B45309"/>
    <text x="475" y="383" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">STEP 03</text>
    <text x="430" y="422" fill="#11221B" font-size="20" font-weight="800">Open &amp; Unfiltered</text>
    <text x="430" y="454" fill="#475B51" font-size="15.5">Ask every customer equally</text>
    <text x="430" y="478" fill="#475B51" font-size="15.5">with zero gating or script.</text>
    <text x="430" y="514" fill="#B45309" font-size="14" font-weight="800">Zero discounts / cashback</text>

    <!-- Node 4 (Bottom Left) -->
    <rect x="34" y="346" width="290" height="190" rx="16" fill="#11221B" stroke="#15803D" stroke-width="2"/>
    <rect x="52" y="364" width="90" height="28" rx="14" fill="#4ADE80"/>
    <text x="97" y="383" fill="#062218" font-size="13.5" font-weight="800" text-anchor="middle">STEP 04</text>
    <text x="52" y="422" fill="#FFFFFF" font-size="20" font-weight="800">24–48h Reply SLA</text>
    <text x="52" y="454" fill="#D1FAE5" font-size="15.5">Reply calmly to 100% of</text>
    <text x="52" y="478" fill="#D1FAE5" font-size="15.5">5★, 3★ &amp; 1★ reviews.</text>
    <text x="52" y="514" fill="#86EFAC" font-size="14" font-weight="800">Fix friction offline</text>
  </g>

  <!-- Right: Policy Traps Red Warning Board -->
  <g transform="translate(836, 210)">
    <rect width="692" height="580" rx="20" fill="#FEF2F2" stroke="#DC2626" stroke-width="2.2"/>
    <rect width="692" height="60" rx="20" fill="#DC2626"/>
    <text x="32" y="38" fill="#FFFFFF" font-size="18.5" font-weight="800">✕ 4 POLICY TRAPS THAT TRIGGER BANS &amp; WARNINGS</text>

    <rect x="28" y="84" width="636" height="102" rx="14" fill="#FFFFFF" stroke="#FECACA"/>
    <text x="48" y="118" fill="#B91C1C" font-size="18" font-weight="800">1. Cashback, Freebies or ₹200 Off for 5★</text>
    <text x="48" y="150" fill="#44403C" font-size="16">Direct Fake Engagement violation — triggers review sweeps</text>
    <text x="48" y="172" fill="#7F1D1D" font-size="14.5" font-weight="700">&amp; public "Suspected fake reviews removed" consumer banners.</text>

    <rect x="28" y="202" width="636" height="102" rx="14" fill="#FFFFFF" stroke="#FECACA"/>
    <text x="48" y="236" fill="#B91C1C" font-size="18" font-weight="800">2. Review Gating (Filtering Unhappy Clients)</text>
    <text x="48" y="268" fill="#44403C" font-size="16">Pre-screening 1–3★ clients away from Google violates</text>
    <text x="48" y="290" fill="#7F1D1D" font-size="14.5" font-weight="700">Google's unbiased Rating Manipulation rules.</text>

    <rect x="28" y="320" width="636" height="102" rx="14" fill="#FFFFFF" stroke="#FECACA"/>
    <text x="48" y="354" fill="#B91C1C" font-size="18" font-weight="800">3. Clinic / Office Wi-Fi &amp; Kiosk Review Bursts</text>
    <text x="48" y="386" fill="#44403C" font-size="16">Multiple reviews from one IP/device cluster or 500-contact</text>
    <text x="48" y="408" fill="#7F1D1D" font-size="14.5" font-weight="700">WhatsApp blasts trip automated spam filters silently.</text>

    <rect x="28" y="438" width="636" height="114" rx="14" fill="#7F1D1D"/>
    <text x="48" y="474" fill="#FECACA" font-size="18" font-weight="800">4. Bought Review Packs or Staff Swaps</text>
    <text x="48" y="506" fill="#FFFFFF" font-size="16">Penalties: 30+ day lock on new reviews, public warning</text>
    <text x="48" y="532" fill="#FEE2E2" font-size="16">badges, or full Business Profile suspension.</text>
  </g>

  <text x="800" y="838" fill="#475B51" font-size="15" text-anchor="middle">Aligned with Google Maps Contributed Content &amp; Fake Engagement Policy (2026) • Spot My Business</text>
</svg>
`;

// 20. Converging 3-Pillar Signal Hub Feeding a Central Maps & Gemini Trust Badge
const reviewSignalsMapsGemini = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#F2F7F4"/>
  <rect x="26" y="26" width="1548" height="848" rx="22" fill="#FFFFFF" stroke="#CFE0D5" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#15803D" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • LOCAL MAPS &amp; AI DISCOVERY SIGNALS</text>
  <text x="72" y="132" fill="#11221B" font-size="36" font-weight="800">How Reviews &amp; Replies Feed Google Maps &amp; Gemini AI</text>
  <text x="72" y="168" fill="#475B51" font-size="19">Three verifiable trust inputs converging into Local 3-Pack relevance, Place Topics, and AI recommendations</text>

  <!-- Top 3 Converging Input Pillars -->
  <g transform="translate(72, 206)">
    <rect width="456" height="248" rx="18" fill="#F5FAF7" stroke="#15803D" stroke-width="2"/>
    <text x="28" y="42" fill="#15803D" font-size="15" font-weight="800">INPUT 01 • VELOCITY &amp; RECENCY</text>
    <text x="28" y="78" fill="#11221B" font-size="22" font-weight="800">Consistent Fresh Proof</text>
    <text x="28" y="114" fill="#475B51" font-size="16.5">Steady weekly reviews prove the</text>
    <text x="28" y="140" fill="#475B51" font-size="16.5">business is active today — not</text>
    <text x="28" y="166" fill="#475B51" font-size="16.5">coasting on stale 2022 praise.</text>
    <rect x="24" y="190" width="408" height="40" rx="10" fill="#DCFCE7"/>
    <text x="228" y="216" fill="#166534" font-size="15" font-weight="800" text-anchor="middle">Steady drip beats sudden spikes</text>

    <g transform="translate(500, 0)">
      <rect width="456" height="248" rx="18" fill="#FFFBEB" stroke="#B45309" stroke-width="2"/>
      <text x="28" y="42" fill="#B45309" font-size="15" font-weight="800">INPUT 02 • PLACE TOPICS TEXT</text>
      <text x="28" y="78" fill="#11221B" font-size="22" font-weight="800">Semantic AI Grounding</text>
      <text x="28" y="114" fill="#475B51" font-size="16.5">Specific customer notes on service</text>
      <text x="28" y="140" fill="#475B51" font-size="16.5">&amp; locality power Google Maps</text>
      <text x="28" y="166" fill="#475B51" font-size="16.5">"Review Justifications" &amp; Gemini.</text>
      <rect x="24" y="190" width="408" height="40" rx="10" fill="#FEF3C7"/>
      <text x="228" y="216" fill="#92400E" font-size="15" font-weight="800" text-anchor="middle">Real detail beats blank 5★ taps</text>
    </g>

    <g transform="translate(1000, 0)">
      <rect width="456" height="248" rx="18" fill="#F5FAF7" stroke="#15803D" stroke-width="2"/>
      <text x="28" y="42" fill="#15803D" font-size="15" font-weight="800">INPUT 03 • OWNER REPLIES</text>
      <text x="28" y="78" fill="#11221B" font-size="22" font-weight="800">Accountability &amp; Floor</text>
      <text x="28" y="114" fill="#475B51" font-size="16.5">Calm 24–48h replies win over the</text>
      <text x="28" y="140" fill="#475B51" font-size="16.5">next 50 buyers sorting by Lowest</text>
      <text x="28" y="166" fill="#475B51" font-size="16.5">&amp; protect your ≥3.5★ trust floor.</text>
      <rect x="24" y="190" width="408" height="40" rx="10" fill="#DCFCE7"/>
      <text x="228" y="216" fill="#166534" font-size="15" font-weight="800" text-anchor="middle">4.5★–4.9★ wins trust naturally</text>
    </g>
  </g>

  <!-- Converging Connector Lines -->
  <path d="M 300 454 L 300 500 L 760 500 L 760 534" stroke="#15803D" stroke-width="3.5" fill="none"/>
  <path d="M 800 454 L 800 534" stroke="#B45309" stroke-width="3.5" fill="none"/>
  <path d="M 1300 454 L 1300 500 L 840 500 L 840 534" stroke="#15803D" stroke-width="3.5" fill="none"/>

  <!-- Central Output Hub -->
  <g transform="translate(180, 536)">
    <rect width="1240" height="122" rx="20" fill="#11221B" stroke="#15803D" stroke-width="2.5"/>
    <text x="620" y="44" fill="#FBBF24" font-size="16" font-weight="800" text-anchor="middle" letter-spacing="2">★ COMBINED LOCAL VISIBILITY OUTCOME ★</text>
    <text x="620" y="84" fill="#FFFFFF" font-size="25" font-weight="800" text-anchor="middle">Google Maps 3-Pack Trust  +  Place Topics  +  Gemini Local Citations</text>
    <text x="620" y="108" fill="#A7F3D0" font-size="15" text-anchor="middle">Higher call &amp; direction conversion without bought ratings or guaranteed star claims</text>
  </g>

  <!-- Recorded Portfolio Snapshot Strip -->
  <rect x="72" y="684" width="1456" height="114" rx="18" fill="#F5FAF7" stroke="#B45309" stroke-width="1.8"/>
  <text x="800" y="718" fill="#B45309" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">RECORDED CLIENT REPUTATION SNAPSHOTS (KOLKATA &amp; WEST BENGAL)</text>
  <text x="800" y="758" fill="#11221B" font-size="21" font-weight="800" text-anchor="middle">Science Squad 5.0★ (30+)  •  Bharat Relocators 4.9★ (300+)  •  Nayak Decorators 4.8★ (50+)  •  Republic Packers 4.7★ (600+)</text>
  <text x="800" y="786" fill="#475B51" font-size="14.5" text-anchor="middle">All client profiles maintained ethically — zero fabricated reviews, zero review gating, zero guaranteed star ratings.</text>

  <text x="800" y="840" fill="#475B51" font-size="15" text-anchor="middle">Spot My Business • Ethical Reputation Management (/services/reputation-management)</text>
</svg>
`;

// ============================================================================
// POST 10 — Palette: Deep Prussian Blue & Crisp White / Mint / Amber (#0A1628)
// ============================================================================

// 21. Branching Decision Tree Triage (Top Filter Node -> 3 Color-Coded Buckets)
const gscPageIndexingDiagnosticMatrix = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#0A1628"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#0F2038" stroke="#1F3A5F" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="82" fill="#60A5FA" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • GOOGLE SEARCH CONSOLE TRIAGE TREE</text>
  <text x="72" y="128" fill="#F8FAFC" font-size="36" font-weight="800">Page Indexing Decision Tree: Healthy vs. Actionable</text>
  <text x="72" y="162" fill="#BFDBFE" font-size="18.5">Start with the right filter — stop clicking "Validate Fix" on healthy redirects &amp; intentional noindex URLs</text>

  <!-- Root Entry Node -->
  <rect x="400" y="188" width="800" height="68" rx="34" fill="#1D4ED8" stroke="#93C5FD" stroke-width="2"/>
  <text x="800" y="229" fill="#FFFFFF" font-size="20" font-weight="800" text-anchor="middle">STEP 0: Filter Indexing → Pages by "All submitted pages"</text>

  <!-- Tree Branching Connectors -->
  <path d="M 800 256 L 800 286 M 300 286 L 1300 286 M 300 286 L 300 318 M 800 286 L 800 318 M 1300 286 L 1300 318" stroke="#60A5FA" stroke-width="3" fill="none"/>

  <!-- 3 Color-Coded Decision Buckets -->
  <g transform="translate(72, 318)">
    <!-- Bucket 1: Green Healthy -->
    <rect width="464" height="476" rx="18" fill="#0C1C2E" stroke="#34D399" stroke-width="2.2"/>
    <rect width="464" height="54" rx="18" fill="#0D362B"/>
    <text x="232" y="34" fill="#6EE7B7" font-size="17" font-weight="800" text-anchor="middle">HEALTHY • DO NOT TOUCH</text>

    <rect x="24" y="76" width="416" height="90" rx="12" fill="#12273D" stroke="#224566"/>
    <text x="42" y="108" fill="#6EE7B7" font-size="17.5" font-weight="800">Page with redirect</text>
    <text x="42" y="138" fill="#E2E8F0" font-size="15.5">http → https, non-www → www,</text>
    <text x="42" y="158" fill="#94A3B8" font-size="14.5">or trailing-slash canonicalization</text>

    <rect x="24" y="182" width="416" height="90" rx="12" fill="#12273D" stroke="#224566"/>
    <text x="42" y="214" fill="#6EE7B7" font-size="17.5" font-weight="800">Excluded by 'noindex' tag</text>
    <text x="42" y="244" fill="#E2E8F0" font-size="15.5">/privacy-policy, /terms, or utility</text>
    <text x="42" y="264" fill="#94A3B8" font-size="14.5">routes intentionally kept out</text>

    <rect x="24" y="288" width="416" height="72" rx="12" fill="#12273D" stroke="#224566"/>
    <text x="42" y="320" fill="#6EE7B7" font-size="17.5" font-weight="800">Alternate w/ proper canonical</text>
    <text x="42" y="346" fill="#E2E8F0" font-size="15">Clean UTM / variant deduplication</text>

    <rect x="24" y="380" width="416" height="74" rx="12" fill="#0D362B" stroke="#34D399"/>
    <text x="232" y="412" fill="#FFFFFF" font-size="16" font-weight="800" text-anchor="middle">Never click "Validate Fix" here</text>
    <text x="232" y="438" fill="#A7F3D0" font-size="14.5" text-anchor="middle">These exclusions mean redirects work</text>

    <!-- Bucket 2: Amber Queue -->
    <g transform="translate(496, 0)">
      <rect width="464" height="476" rx="18" fill="#0C1C2E" stroke="#FBBF24" stroke-width="2.2"/>
      <rect width="464" height="54" rx="18" fill="#3B2B10"/>
      <text x="232" y="34" fill="#FDE68A" font-size="17" font-weight="800" text-anchor="middle">CRAWL QUEUE • STRENGTHEN</text>

      <rect x="24" y="76" width="416" height="106" rx="12" fill="#12273D" stroke="#224566"/>
      <text x="42" y="108" fill="#FDE68A" font-size="17.5" font-weight="800">Discovered – not indexed</text>
      <text x="42" y="138" fill="#E2E8F0" font-size="15.5">Google found the URL but postponed</text>
      <text x="42" y="162" fill="#CBD5E1" font-size="15.5">crawling to manage crawl priority.</text>

      <rect x="24" y="198" width="416" height="162" rx="12" fill="#12273D" stroke="#224566"/>
      <text x="42" y="230" fill="#FBBF24" font-size="15" font-weight="800">WHAT ACTUALLY UNSTICKS IT</text>
      <text x="42" y="262" fill="#F8FAFC" font-size="16">• Link from indexed hubs &amp; blogs</text>
      <text x="42" y="294" fill="#F8FAFC" font-size="16">• Keep server TTFB fast (≤0.8s)</text>
      <text x="42" y="326" fill="#F8FAFC" font-size="16">• Keep sitemap.xml 100% 200 OK</text>

      <rect x="24" y="380" width="416" height="74" rx="12" fill="#3B2B10" stroke="#FBBF24"/>
      <text x="232" y="412" fill="#FFFFFF" font-size="16" font-weight="800" text-anchor="middle">Quota: ~10–12 manual pings/day</text>
      <text x="232" y="438" fill="#FEF3C7" font-size="14.5" text-anchor="middle">Use sparingly for flagship new URLs</text>
    </g>

    <!-- Bucket 3: Coral Action Required -->
    <g transform="translate(992, 0)">
      <rect width="464" height="476" rx="18" fill="#0C1C2E" stroke="#FB7185" stroke-width="2.2"/>
      <rect width="464" height="54" rx="18" fill="#3F1523"/>
      <text x="232" y="34" fill="#FDA4AF" font-size="17" font-weight="800" text-anchor="middle">ACTION REQUIRED • FIX ROOT</text>

      <rect x="24" y="76" width="416" height="104" rx="12" fill="#12273D" stroke="#224566"/>
      <text x="42" y="108" fill="#FDA4AF" font-size="17.5" font-weight="800">Crawled – not indexed</text>
      <text x="42" y="138" fill="#E2E8F0" font-size="15.5">Googlebot read it and declined —</text>
      <text x="42" y="162" fill="#CBD5E1" font-size="15.5">fix thin/doorway or duplicate value.</text>

      <rect x="24" y="196" width="416" height="74" rx="12" fill="#12273D" stroke="#224566"/>
      <text x="42" y="228" fill="#FDA4AF" font-size="17.5" font-weight="800">Duplicate without canonical</text>
      <text x="42" y="254" fill="#E2E8F0" font-size="15">Add explicit self rel="canonical"</text>

      <rect x="24" y="286" width="416" height="74" rx="12" fill="#12273D" stroke="#224566"/>
      <text x="42" y="318" fill="#FDA4AF" font-size="17.5" font-weight="800">Soft 404 / 5xx Server Error</text>
      <text x="42" y="344" fill="#E2E8F0" font-size="15">Fix empty shells or hosting timeouts</text>

      <rect x="24" y="380" width="416" height="74" rx="12" fill="#3F1523" stroke="#FB7185"/>
      <text x="232" y="412" fill="#FFFFFF" font-size="16" font-weight="800" text-anchor="middle">Run "Test Live URL" first</text>
      <text x="232" y="438" fill="#FFE4E6" font-size="14.5" text-anchor="middle">Upgrade substance before recrawling</text>
    </g>
  </g>

  <text x="800" y="838" fill="#93C5FD" font-size="15" text-anchor="middle">Aligned with Google Search Central Page Indexing &amp; URL Inspection Docs (2026) • Spot My Business</text>
</svg>
`;

// 22. Tapered Visual Conversion Funnel (Impressions -> Clicks -> Calls!)
const gscHighImpressionsLowCtrFunnel = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#0A1628"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#0F2038" stroke="#1F3A5F" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#60A5FA" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • SEARCH CONSOLE REVENUE FUNNEL</text>
  <text x="72" y="132" fill="#F8FAFC" font-size="36" font-weight="800">Turning Positions 4–15 Impressions Into Local Calls</text>
  <text x="72" y="168" fill="#BFDBFE" font-size="19">4-stage conversion funnel from Search Console striking-distance queries to qualified phone &amp; WhatsApp leads</text>

  <!-- Left Visual Tapered Funnel (x: 72..920) -->
  <g transform="translate(72, 212)">
    <!-- Funnel Stage 1 (Widest) -->
    <polygon points="0,0 820,0 770,126 50,126" fill="#1D4ED8" stroke="#93C5FD" stroke-width="2"/>
    <text x="410" y="46" fill="#BFDBFE" font-size="14.5" font-weight="800" text-anchor="middle">STAGE 01 • FILTER STRIKING-DISTANCE QUERIES</text>
    <text x="410" y="82" fill="#FFFFFF" font-size="24" font-weight="800" text-anchor="middle">Positions 4–15 • High Impressions • Non-Branded</text>
    <text x="410" y="110" fill="#DBEAFE" font-size="15.5" text-anchor="middle">Last 28–90 days • Exclude brand name • Isolate commercial local intent</text>

    <!-- Funnel Stage 2 -->
    <polygon points="62,146 758,146 708,272 112,272" fill="#1E40AF" stroke="#60A5FA" stroke-width="2"/>
    <text x="410" y="192" fill="#93C5FD" font-size="14.5" font-weight="800" text-anchor="middle">STAGE 02 • REWRITE SERP SNIPPET FOR CTR</text>
    <text x="410" y="228" fill="#FFFFFF" font-size="24" font-weight="800" text-anchor="middle">Exact Service + City Title (50–60 Chars)</text>
    <text x="410" y="256" fill="#DBEAFE" font-size="15.5" text-anchor="middle">Fix cannibalization (wrong URL ranking) • Concrete scope • Zero fluff</text>

    <!-- Funnel Stage 3 -->
    <polygon points="124,292 696,292 646,418 174,418" fill="#0F4C5C" stroke="#2DD4BF" stroke-width="2"/>
    <text x="410" y="338" fill="#5EEAD4" font-size="14.5" font-weight="800" text-anchor="middle">STAGE 03 • UPGRADE LANDING PAGE SUBSTANCE</text>
    <text x="410" y="374" fill="#FFFFFF" font-size="23" font-weight="800" text-anchor="middle">Direct Answer + Internal Links + Local Proof</text>
    <text x="410" y="402" fill="#CCFBF1" font-size="15.5" text-anchor="middle">Point links from blogs/hubs • Fast mobile LCP ≤2.5s &amp; INP ≤200ms</text>

    <!-- Funnel Stage 4 (Narrowest Output: Calls!) -->
    <polygon points="186,438 634,438 584,564 236,564" fill="#0D6E4E" stroke="#34D399" stroke-width="2.5"/>
    <text x="410" y="484" fill="#A7F3D0" font-size="14.5" font-weight="800" text-anchor="middle">STAGE 04 • FRICTIONLESS LEAD CAPTURE</text>
    <text x="410" y="520" fill="#FFFFFF" font-size="24" font-weight="800" text-anchor="middle">Phone Calls &amp; WhatsApp Leads</text>
    <text x="410" y="546" fill="#D1FAE5" font-size="14.5" text-anchor="middle">Tap-to-Call / WhatsApp + /contact tracking</text>
  </g>

  <!-- Right Side Diagnostic Leaks & Measurement Card -->
  <g transform="translate(932, 212)">
    <!-- Top Box: 3 Zero-Call Leaks -->
    <rect width="596" height="292" rx="18" fill="#1C1424" stroke="#FB7185" stroke-width="2"/>
    <rect width="596" height="52" rx="18" fill="#3F1523"/>
    <text x="28" y="33" fill="#FDA4AF" font-size="16.5" font-weight="800">3 LEAKS THAT CAUSE HIGH IMPRESSIONS → ZERO CALLS</text>

    <text x="28" y="92" fill="#FFFFFF" font-size="18" font-weight="800">1. Keyword Cannibalization</text>
    <text x="28" y="118" fill="#CBD5E1" font-size="15.5">Generic homepage ranks instead of your dedicated service page.</text>

    <text x="28" y="162" fill="#FFFFFF" font-size="18" font-weight="800">2. Generic Titles That Blend Into 9 Rivals</text>
    <text x="28" y="188" fill="#CBD5E1" font-size="15.5">"Home | ABC Clinic" loses clicks to specific treatment + city titles.</text>

    <text x="28" y="232" fill="#FFFFFF" font-size="18" font-weight="800">3. Slow 4G Load or Hidden Call Buttons</text>
    <text x="28" y="258" fill="#CBD5E1" font-size="15.5">Mobile buyers bounce if LCP lags or contact buttons sit below the fold.</text>

    <!-- Bottom Box: 30/60/90 Measurement -->
    <g transform="translate(0, 316)">
      <rect width="596" height="248" rx="18" fill="#0D2923" stroke="#34D399" stroke-width="2"/>
      <rect width="596" height="52" rx="18" fill="#0D4234"/>
      <text x="28" y="33" fill="#6EE7B7" font-size="16.5" font-weight="800">HOW TO VERIFY REAL LIFT (30 / 60 / 90 DAYS)</text>

      <text x="28" y="92" fill="#FFFFFF" font-size="17" font-weight="700">✓ Compare Last 28d vs. Previous 28d per target URL</text>
      <text x="28" y="132" fill="#FFFFFF" font-size="17" font-weight="700">✓ Pair GSC clicks with real /contact &amp; Call counts</text>
      <text x="28" y="172" fill="#FFFFFF" font-size="17" font-weight="700">✓ Audit sitemap &amp; canonical image routing monthly</text>
      <text x="28" y="216" fill="#A7F3D0" font-size="15" font-weight="600">Zero vanity traffic promises — strictly first-party GSC telemetry</text>
    </g>
  </g>

  <text x="800" y="838" fill="#93C5FD" font-size="15" text-anchor="middle">Spot My Business • Google Search Console Management (/services/google-search-console-management)</text>
</svg>
`;

// ============================================================================
// POST 11 — Palette: Warm Alabaster Steel & Deep Slate / Teal / Crimson (LIGHT SECURITY!)
// ============================================================================

// 23. 3-Row Horizontal Escalation Matrix (Lock Type -> Official Recovery Steps -> Hard Policy Rule)
const recoverSuspendedGoogleAccountGbp = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#F4F6F8"/>
  <rect x="26" y="26" width="1548" height="848" rx="22" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#0F766E" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • ACCOUNT &amp; GBP OWNERSHIP RECOVERY (2026)</text>
  <text x="72" y="132" fill="#111827" font-size="36" font-weight="800">Suspended Google Account: 3-Track Recovery Matrix</text>
  <text x="72" y="168" fill="#4B5563" font-size="19">Match your exact lockout row — follow the official Google escalation track and critical time rules</text>

  <!-- Column Headers -->
  <text x="96" y="216" fill="#6B7280" font-size="14" font-weight="800" letter-spacing="1.5">LOCKOUT SCENARIO</text>
  <text x="492" y="216" fill="#6B7280" font-size="14" font-weight="800" letter-spacing="1.5">OFFICIAL GOOGLE RECOVERY SEQUENCE</text>
  <text x="1226" y="216" fill="#6B7280" font-size="14" font-weight="800" letter-spacing="1.5">CRITICAL RULE / LIMIT</text>

  <!-- Row 1: Disabled Consumer Gmail / Workspace -->
  <g transform="translate(72, 232)">
    <rect width="1456" height="170" rx="18" fill="#FFFBEB" stroke="#D97706" stroke-width="2.2"/>
    <rect width="388" height="170" rx="18" fill="#D97706"/>
    <text x="30" y="52" fill="#FEF3C7" font-size="14" font-weight="800">TRACK 01 • LOGIN DISABLED</text>
    <text x="30" y="92" fill="#FFFFFF" font-size="25" font-weight="800">Disabled Gmail or</text>
    <text x="30" y="122" fill="#FFFFFF" font-size="25" font-weight="800">Workspace Login</text>
    <text x="30" y="150" fill="#FEF3C7" font-size="14.5">Blocks Mail, GBP &amp; Search Console</text>

    <text x="420" y="52" fill="#B45309" font-size="15.5" font-weight="800">1. Consumer @gmail.com</text>
    <text x="420" y="80" fill="#111827" font-size="16.5">Sign in on familiar device → read reason → click "Start Appeal" w/ working email.</text>
    <text x="420" y="118" fill="#B45309" font-size="15.5" font-weight="800">2. Google Workspace (name@company.in)</text>
    <text x="420" y="146" fill="#111827" font-size="16.5">Skip consumer forms — Domain Admin restores user inside Google Admin Console.</text>

    <rect x="1150" y="24" width="282" height="122" rx="14" fill="#111827"/>
    <text x="1291" y="64" fill="#FBBF24" font-size="22" font-weight="800" text-anchor="middle">MAX 2 APPEALS</text>
    <text x="1291" y="96" fill="#FFFFFF" font-size="15" text-anchor="middle">Never pay 3rd-party</text>
    <text x="1291" y="118" fill="#FDE68A" font-size="15" font-weight="700" text-anchor="middle">"account unlock" scams</text>
  </g>

  <!-- Row 2: Cascade GBP Suspension -->
  <g transform="translate(72, 424)">
    <rect width="1456" height="170" rx="18" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2.2"/>
    <rect width="388" height="170" rx="18" fill="#B91C1C"/>
    <text x="30" y="52" fill="#FECACA" font-size="14" font-weight="800">TRACK 02 • FLAGGED USER</text>
    <text x="30" y="92" fill="#FFFFFF" font-size="25" font-weight="800">Cascade GBP</text>
    <text x="30" y="122" fill="#FFFFFF" font-size="25" font-weight="800">Suspension Lock</text>
    <text x="30" y="150" fill="#FECACA" font-size="14.5">1 restricted user suspends all GBPs</text>

    <text x="420" y="52" fill="#B91C1C" font-size="15.5" font-weight="800">1. Audit myaccount.google.com/restrictions</text>
    <text x="420" y="80" fill="#111827" font-size="16.5">Check EVERY Owner &amp; Manager listed inside GBP People and access.</text>
    <text x="420" y="118" fill="#B91C1C" font-size="15.5" font-weight="800">2. Migrate Primary Owner → Detach Toxic Email → Appeal</text>
    <text x="420" y="146" fill="#111827" font-size="16.5">Add clean Gmail as Primary Owner, wait 7 days, remove flagged user, then appeal.</text>

    <rect x="1150" y="24" width="282" height="122" rx="14" fill="#111827"/>
    <text x="1291" y="64" fill="#FCA5A5" font-size="22" font-weight="800" text-anchor="middle">7-DAY COOLDOWN</text>
    <text x="1291" y="96" fill="#FFFFFF" font-size="15" text-anchor="middle">Detach restricted user</text>
    <text x="1291" y="118" fill="#FECACA" font-size="15" font-weight="700" text-anchor="middle">BEFORE filing GBP appeal</text>
  </g>

  <!-- Row 3: Permanently Lost / Ex-Vendor Owner -->
  <g transform="translate(72, 616)">
    <rect width="1456" height="170" rx="18" fill="#F0FDFA" stroke="#0F766E" stroke-width="2.2"/>
    <rect width="388" height="170" rx="18" fill="#0F766E"/>
    <text x="30" y="52" fill="#CCFBF1" font-size="14" font-weight="800">TRACK 03 • LOST OWNER</text>
    <text x="30" y="92" fill="#FFFFFF" font-size="25" font-weight="800">Unrecoverable or</text>
    <text x="30" y="122" fill="#FFFFFF" font-size="25" font-weight="800">Ex-Agency Owner</text>
    <text x="30" y="150" fill="#CCFBF1" font-size="14.5">Live Maps listing locked under old email</text>

    <text x="420" y="52" fill="#0F766E" font-size="15.5" font-weight="800">1. Request Official Access (business.google.com/add)</text>
    <text x="420" y="80" fill="#111827" font-size="16.5">Storefronts use Request Access; SABs use GBP Support "Transfer ownership" form.</text>
    <text x="420" y="118" fill="#0F766E" font-size="15.5" font-weight="800">2. Claim After 3 Silent Days + Recover Search Console via DNS</text>
    <text x="420" y="146" fill="#111827" font-size="16.5">Verify via saved confirmation email; verify GSC instantly via Domain DNS TXT.</text>

    <rect x="1150" y="24" width="282" height="122" rx="14" fill="#111827"/>
    <text x="1291" y="64" fill="#5EEAD4" font-size="22" font-weight="800" text-anchor="middle">3-DAY CLAIM RULE</text>
    <text x="1291" y="96" fill="#FFFFFF" font-size="15" text-anchor="middle">NEVER create a duplicate</text>
    <text x="1291" y="118" fill="#99F6E4" font-size="15" font-weight="700" text-anchor="middle">GBP listing (triggers ban)</text>
  </g>

  <text x="800" y="838" fill="#4B5563" font-size="15" text-anchor="middle">Aligned with Google Account Recovery &amp; Business Profile Ownership Transfer Policies (2026) • Spot My Business</text>
</svg>
`;

// 24. Central Vault Shield + 6 Radial Orbit Defense Nodes (3 Left / 3 Right)
const preventGoogleAccountGbpFortress = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <rect width="1600" height="900" fill="#F4F6F8"/>
  <rect x="26" y="26" width="1548" height="848" rx="22" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#0F766E" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • 20-MINUTE ZERO-DOWNTIME HARDENING</text>
  <text x="72" y="132" fill="#111827" font-size="36" font-weight="800">The 6-Layer Shield Against Account &amp; GBP Suspensions</text>
  <text x="72" y="168" fill="#4B5563" font-size="19">Proactive ownership governance protecting Google Business Profile, Search Console, Analytics &amp; Ads</text>

  <!-- Connector Spokes From Center Shield (800, 500) to Left & Right Nodes -->
  <line x1="556" y1="298" x2="676" y2="430" stroke="#0F766E" stroke-width="3" stroke-dasharray="7 5"/>
  <line x1="556" y1="498" x2="652" y2="498" stroke="#0F766E" stroke-width="3" stroke-dasharray="7 5"/>
  <line x1="556" y1="698" x2="676" y2="566" stroke="#0F766E" stroke-width="3" stroke-dasharray="7 5"/>

  <line x1="1044" y1="298" x2="924" y2="430" stroke="#0F766E" stroke-width="3" stroke-dasharray="7 5"/>
  <line x1="1044" y1="498" x2="948" y2="498" stroke="#0F766E" stroke-width="3" stroke-dasharray="7 5"/>
  <line x1="1044" y1="698" x2="924" y2="566" stroke="#0F766E" stroke-width="3" stroke-dasharray="7 5"/>

  <!-- Central Security Vault Shield Emblem -->
  <g transform="translate(800, 498)">
    <circle r="156" fill="#F0FDFA" stroke="#99F6E4" stroke-width="2" stroke-dasharray="8 6"/>
    <path d="M 0 -118 L 106 -76 L 106 10 C 106 78 52 122 0 144 C -52 122 -106 78 -106 10 L -106 -76 Z" fill="#111827" stroke="#0F766E" stroke-width="5"/>
    <text x="0" y="-42" fill="#5EEAD4" font-size="14.5" font-weight="800" text-anchor="middle" letter-spacing="1.5">PROTECTED</text>
    <text x="0" y="-4" fill="#FFFFFF" font-size="26" font-weight="800" text-anchor="middle">BUSINESS</text>
    <text x="0" y="28" fill="#FFFFFF" font-size="26" font-weight="800" text-anchor="middle">VAULT</text>
    <rect x="-74" y="48" width="148" height="34" rx="17" fill="#0F766E"/>
    <text x="0" y="70" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">GBP • GSC • ADS</text>
  </g>

  <!-- Left 3 Defense Nodes -->
  <g transform="translate(72, 214)">
    <!-- Node 1 -->
    <rect width="484" height="168" rx="16" fill="#F8FAFC" stroke="#0F766E" stroke-width="2"/>
    <rect x="22" y="20" width="96" height="28" rx="14" fill="#0F766E"/>
    <text x="70" y="39" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">LAYER 01</text>
    <text x="132" y="40" fill="#111827" font-size="20" font-weight="800">Dual-Owner Backup</text>
    <text x="22" y="84" fill="#374151" font-size="16">Keep 1 Primary + 1 Backup Owner on a</text>
    <text x="22" y="110" fill="#374151" font-size="16">separate clean Gmail &amp; DNS Search Console.</text>
    <text x="22" y="146" fill="#0F766E" font-size="14.5" font-weight="800">✓ Zero single-Gmail lockout risk</text>

    <!-- Node 2 -->
    <g transform="translate(0, 200)">
      <rect width="484" height="168" rx="16" fill="#F8FAFC" stroke="#0F766E" stroke-width="2"/>
      <rect x="22" y="20" width="96" height="28" rx="14" fill="#0F766E"/>
      <text x="70" y="39" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">LAYER 02</text>
      <text x="132" y="40" fill="#111827" font-size="20" font-weight="800">Owner vs. Manager</text>
      <text x="22" y="84" fill="#374151" font-size="16">Legal owner stays Primary Owner; agencies</text>
      <text x="22" y="110" fill="#374151" font-size="16">&amp; staff strictly hold Manager permissions.</text>
      <text x="22" y="146" fill="#0F766E" font-size="14.5" font-weight="800">✓ Prevents ex-vendor lockouts</text>
    </g>

    <!-- Node 3 -->
    <g transform="translate(0, 400)">
      <rect width="484" height="168" rx="16" fill="#F8FAFC" stroke="#0F766E" stroke-width="2"/>
      <rect x="22" y="20" width="96" height="28" rx="14" fill="#0F766E"/>
      <text x="70" y="39" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">LAYER 03</text>
      <text x="132" y="40" fill="#111827" font-size="20" font-weight="800">Quiet Owner Gmail</text>
      <text x="22" y="84" fill="#374151" font-size="16">Keep Local Guide reviews, YouTube &amp; risky</text>
      <text x="22" y="110" fill="#374151" font-size="16">extensions off your business owner login.</text>
      <text x="22" y="146" fill="#0F766E" font-size="14.5" font-weight="800">✓ Blocks cross-product strikes</text>
    </g>
  </g>

  <!-- Right 3 Defense Nodes -->
  <g transform="translate(1044, 214)">
    <!-- Node 4 -->
    <rect width="484" height="168" rx="16" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
    <rect x="22" y="20" width="96" height="28" rx="14" fill="#D97706"/>
    <text x="70" y="39" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">LAYER 04</text>
    <text x="132" y="40" fill="#111827" font-size="20" font-weight="800">Passkeys &amp; 2SV</text>
    <text x="22" y="84" fill="#374151" font-size="16">Enable Authenticator/Passkey 2SV, recovery</text>
    <text x="22" y="110" fill="#374151" font-size="16">phone + email &amp; offline backup codes.</text>
    <text x="22" y="146" fill="#B45309" font-size="14.5" font-weight="800">✓ Stops hijacks &amp; spam takeovers</text>

    <!-- Node 5 -->
    <g transform="translate(0, 200)">
      <rect width="484" height="168" rx="16" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
      <rect x="22" y="20" width="96" height="28" rx="14" fill="#D97706"/>
      <text x="70" y="39" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">LAYER 05</text>
      <text x="132" y="40" fill="#111827" font-size="20" font-weight="800">Zero Spam or Bots</text>
      <text x="22" y="84" fill="#374151" font-size="16">Never send cold-spam blasts, use auto-bots,</text>
      <text x="22" y="110" fill="#374151" font-size="16">or share passwords across random IPs.</text>
      <text x="22" y="146" fill="#B45309" font-size="14.5" font-weight="800">✓ Keeps account trust score clean</text>
    </g>

    <!-- Node 6 -->
    <g transform="translate(0, 400)">
      <rect width="484" height="168" rx="16" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
      <rect x="22" y="20" width="96" height="28" rx="14" fill="#D97706"/>
      <text x="70" y="39" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">LAYER 06</text>
      <text x="132" y="40" fill="#111827" font-size="20" font-weight="800">90-Day Audits</text>
      <text x="22" y="84" fill="#374151" font-size="16">Review GBP People &amp; access and Search</text>
      <text x="22" y="110" fill="#374151" font-size="16">Console quarterly; revoke exited staff.</text>
      <text x="22" y="146" fill="#B45309" font-size="14.5" font-weight="800">✓ Eliminates orphaned risk</text>
    </g>
  </g>

  <text x="800" y="838" fill="#4B5563" font-size="15" text-anchor="middle">Spot My Business • Google Business Profile &amp; Digital Asset Governance (/services/google-business-profile-optimization)</text>
</svg>
`;

module.exports = [
  { file: 'core-web-vitals-thresholds-2026.webp', svg: coreWebVitalsThresholds },
  { file: 'lab-vs-crux-75th-percentile-diagnostic.webp', svg: labVsCrux75thPercentileDiagnostic },
  { file: 'google-review-policy-safe-workflow-india.webp', svg: reviewPolicySafeWorkflow },
  { file: 'review-signals-maps-gemini-ai-2026.webp', svg: reviewSignalsMapsGemini },
  { file: 'gsc-page-indexing-diagnostic-matrix-2026.webp', svg: gscPageIndexingDiagnosticMatrix },
  { file: 'gsc-high-impressions-low-ctr-funnel-2026.webp', svg: gscHighImpressionsLowCtrFunnel },
  { file: 'recover-suspended-google-account-gbp-2026.webp', svg: recoverSuspendedGoogleAccountGbp },
  { file: 'prevent-google-account-gbp-suspension-fortress.webp', svg: preventGoogleAccountGbpFortress },
];
