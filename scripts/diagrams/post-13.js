// HD 1600x900 Blog Diagrams — Post 13 (Unique Swiss Architectural Paper, Petrol Teal & Schema Amethyst Palette)

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

// 27. Post 13 Hero: Crawl-Ready Semantic HTML5 DOM Blueprint + Unified @graph JSON-LD Entity Graph
const onPageSeoSemanticSchemaBlueprint = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <!-- Light Architectural Paper Canvas -->
  <rect width="1600" height="900" fill="#EBF1EE"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#FAFCFB" stroke="#BFD1CB" stroke-width="2"/>

  <!-- Subtle Architectural Drafting Corner Accents -->
  <path d="M 52 52 H 76 M 52 52 V 76" stroke="#0F766E" stroke-width="2.5" stroke-opacity="0.35"/>
  <path d="M 1548 52 H 1524 M 1548 52 V 76" stroke="#0F766E" stroke-width="2.5" stroke-opacity="0.35"/>
  <path d="M 52 848 H 76 M 52 848 V 824" stroke="#6D28D9" stroke-width="2.5" stroke-opacity="0.35"/>
  <path d="M 1548 848 H 1524 M 1548 848 V 824" stroke="#6D28D9" stroke-width="2.5" stroke-opacity="0.35"/>

  <!-- Header -->
  <text x="72" y="84" fill="#0F766E" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • ON-PAGE &amp; TECHNICAL WEBSITE SEO BLUEPRINT (2026)</text>
  <text x="72" y="130" fill="#0F292E" font-size="36" font-weight="800">Anatomy of a Crawl-Ready Page: Semantic HTML + @graph Schema</text>
  <text x="72" y="166" fill="#3D5A60" font-size="18.5">Pre-rendered server HTML gives Googlebot clean topical hierarchy while linked JSON-LD disambiguates your business entity</text>

  <!-- LEFT PANEL: SEMANTIC HTML5 DOM BLUEPRINT -->
  <g transform="translate(72, 198)">
    <rect width="708" height="606" rx="20" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.2"/>
    <rect width="708" height="54" rx="20" fill="#0F292E"/>
    <rect y="34" width="708" height="20" fill="#0F292E"/>
    <text x="28" y="34" fill="#CCFBF1" font-size="16.5" font-weight="800" letter-spacing="1.2">LAYER 1 • SERVER-RENDERED SEMANTIC HTML5 DOM</text>

    <!-- <head> Block -->
    <rect x="24" y="70" width="660" height="96" rx="14" fill="#FEF7EB" stroke="#D97706" stroke-width="1.8"/>
    <rect x="40" y="84" width="84" height="28" rx="7" fill="#B45309"/>
    <text x="82" y="103" fill="#FFFFFF" font-size="14" font-weight="800" text-anchor="middle">&lt;head&gt;</text>
    <text x="138" y="104" fill="#78350F" font-size="16" font-weight="800">Metadata &amp; Canonical Authority (Static SSR Response)</text>
    <text x="40" y="134" fill="#451A03" font-size="14.5">• Unique &lt;title&gt; (50–60ch) + clear &lt;meta description&gt; (145–158ch)</text>
    <text x="40" y="154" fill="#451A03" font-size="14.5">• Self-referencing &lt;link rel="canonical" href="https://..."&gt; (no query junk)</text>

    <!-- <header> + <nav> Block -->
    <rect x="24" y="178" width="660" height="64" rx="14" fill="#EFF7F6" stroke="#0F766E" stroke-width="1.6"/>
    <rect x="40" y="195" width="144" height="30" rx="7" fill="#0F766E"/>
    <text x="112" y="215" fill="#FFFFFF" font-size="14" font-weight="800" text-anchor="middle">&lt;header&gt; &lt;nav&gt;</text>
    <text x="200" y="208" fill="#0F292E" font-size="15.5" font-weight="800">Crawlable Breadcrumbs &amp; Top Navigation</text>
    <text x="200" y="230" fill="#3D5A60" font-size="14.5">Real &lt;a href="/..."&gt; paths (never JS onClick divs or #hash routes)</text>

    <!-- <main> Block (Core Content Container) -->
    <rect x="24" y="256" width="660" height="252" rx="14" fill="#F4FBF9" stroke="#0F766E" stroke-width="2"/>
    <rect x="40" y="270" width="90" height="28" rx="7" fill="#0F766E"/>
    <text x="85" y="289" fill="#FFFFFF" font-size="14" font-weight="800" text-anchor="middle">&lt;main&gt;</text>
    <text x="144" y="290" fill="#0F292E" font-size="16" font-weight="800">Primary Content Landmark (1 Intent = 1 URL)</text>

    <!-- Inside <main>: H1 -->
    <rect x="40" y="310" width="628" height="44" rx="10" fill="#FFFFFF" stroke="#99D5C9"/>
    <rect x="52" y="319" width="56" height="26" rx="6" fill="#0F292E"/>
    <text x="80" y="337" fill="#5EEAD4" font-size="13.5" font-weight="800" text-anchor="middle">&lt;h1&gt;</text>
    <text x="122" y="337" fill="#0F292E" font-size="15" font-weight="700">Exactly ONE H1 matching primary user intent &amp; page topic</text>

    <!-- Inside <main>: H2 -> H3 Outline -->
    <rect x="40" y="364" width="628" height="62" rx="10" fill="#FFFFFF" stroke="#99D5C9"/>
    <rect x="52" y="374" width="94" height="26" rx="6" fill="#115E59"/>
    <text x="99" y="392" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">&lt;h2&gt;→&lt;h3&gt;</text>
    <text x="160" y="392" fill="#0F292E" font-size="15" font-weight="700">Nested sections (&lt;section&gt; / &lt;article&gt; / &lt;table&gt; / &lt;details&gt;)</text>
    <text x="52" y="416" fill="#3D5A60" font-size="14">No skipped heading levels • Scannable answer blocks for Search &amp; AI</text>

    <!-- Inside <main>: Figure + Contextual Links -->
    <rect x="40" y="436" width="628" height="58" rx="10" fill="#FFFFFF" stroke="#99D5C9"/>
    <rect x="52" y="446" width="126" height="26" rx="6" fill="#0F766E"/>
    <text x="115" y="464" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">&lt;figure&gt; + &lt;a&gt;</text>
    <text x="192" y="464" fill="#0F292E" font-size="15" font-weight="700">WebP images w/ descriptive alt + contextual anchors</text>
    <text x="52" y="485" fill="#3D5A60" font-size="14">Descriptive link copy ("Website SEO audit") instead of vague "click here"</text>

    <!-- <footer> Block -->
    <rect x="24" y="522" width="660" height="64" rx="14" fill="#F1F5F9" stroke="#64748B" stroke-width="1.6"/>
    <rect x="40" y="539" width="96" height="30" rx="7" fill="#334155"/>
    <text x="88" y="559" fill="#FFFFFF" font-size="14" font-weight="800" text-anchor="middle">&lt;footer&gt;</text>
    <text x="152" y="552" fill="#0F292E" font-size="15.5" font-weight="800">Consistent NAP, Trust Links &amp; Service Directory</text>
    <text x="152" y="574" fill="#475569" font-size="14.5">Exact address, phone &amp; hours mirroring your verified Google Business Profile</text>
  </g>

  <!-- Bridge Arrow Between DOM and Schema -->
  <path d="M 786 490 H 812" stroke="#6D28D9" stroke-width="4" stroke-linecap="round"/>
  <polygon points="818,490 806,482 806,498" fill="#6D28D9"/>

  <!-- RIGHT PANEL: UNIFIED @GRAPH JSON-LD ENTITY GRAPH -->
  <g transform="translate(822, 198)">
    <rect width="706" height="606" rx="20" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.2"/>
    <rect width="706" height="54" rx="20" fill="#3B1578"/>
    <rect y="34" width="706" height="20" fill="#3B1578"/>
    <text x="28" y="34" fill="#EDE9FE" font-size="16.5" font-weight="800" letter-spacing="1.2">LAYER 2 • UNIFIED @graph JSON-LD ENTITY GRAPH</text>

    <!-- Node 1: Organization / LocalBusiness (Top Center) -->
    <rect x="118" y="76" width="470" height="114" rx="16" fill="#F5F0FF" stroke="#6D28D9" stroke-width="2"/>
    <rect x="138" y="92" width="232" height="28" rx="14" fill="#6D28D9"/>
    <text x="254" y="111" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">@id: "#organization"</text>
    <text x="386" y="111" fill="#5B21B6" font-size="14" font-weight="800">LocalBusiness / Org</text>
    <text x="138" y="144" fill="#1E1B4B" font-size="15.5" font-weight="700">Canonical Business Identity, Verified HQ &amp; Geo</text>
    <text x="138" y="170" fill="#4C1D95" font-size="14.5">Links official website, phone, hours &amp; social sameAs URLs</text>

    <!-- Connector Lines from Node 1 to Node 2 & Node 3 -->
    <path d="M 248 190 V 222 H 188 V 248" stroke="#6D28D9" stroke-width="2.5" fill="none"/>
    <polygon points="188,254 181,243 195,243" fill="#6D28D9"/>
    <path d="M 458 190 V 222 H 518 V 248" stroke="#6D28D9" stroke-width="2.5" fill="none"/>
    <polygon points="518,254 511,243 525,243" fill="#6D28D9"/>
    <rect x="272" y="206" width="162" height="28" rx="14" fill="#EDE9FE" stroke="#8B5CF6"/>
    <text x="353" y="225" fill="#4C1D95" font-size="13" font-weight="800" text-anchor="middle">provider / publisher @id</text>

    <!-- Node 2: BreadcrumbList + WebPage (Mid-Left) -->
    <rect x="28" y="256" width="314" height="162" rx="16" fill="#EFF7F6" stroke="#0F766E" stroke-width="2"/>
    <rect x="46" y="272" width="164" height="26" rx="13" fill="#0F766E"/>
    <text x="128" y="290" fill="#FFFFFF" font-size="13" font-weight="800" text-anchor="middle">BreadcrumbList</text>
    <text x="46" y="324" fill="#0F292E" font-size="16.5" font-weight="800">Explicit URL Hierarchy</text>
    <text x="46" y="352" fill="#334E54" font-size="14.5">• Home → Services → Pillar</text>
    <text x="46" y="376" fill="#334E54" font-size="14.5">• Mirrors visible &lt;nav&gt; path</text>
    <text x="46" y="400" fill="#0F766E" font-size="14" font-weight="700">Cleaner SERP breadcrumb trails</text>

    <!-- Node 3: Service / BlogPosting (Mid-Right) -->
    <rect x="364" y="256" width="314" height="162" rx="16" fill="#F5F0FF" stroke="#6D28D9" stroke-width="2"/>
    <rect x="382" y="272" width="194" height="26" rx="13" fill="#6D28D9"/>
    <text x="479" y="290" fill="#FFFFFF" font-size="13" font-weight="800" text-anchor="middle">Service / BlogPosting</text>
    <text x="382" y="324" fill="#1E1B4B" font-size="16.5" font-weight="800">Page-Specific Entity</text>
    <text x="382" y="352" fill="#4C1D95" font-size="14.5">• Exact scope &amp; areaServed</text>
    <text x="382" y="376" fill="#4C1D95" font-size="14.5">• Author name + credentials</text>
    <text x="382" y="400" fill="#6D28D9" font-size="14" font-weight="700">Matches visible page facts 1:1</text>

    <!-- Bottom Policy & Accuracy Callout -->
    <rect x="28" y="438" width="650" height="148" rx="16" fill="#FEF7EB" stroke="#D97706" stroke-width="2"/>
    <rect x="48" y="454" width="270" height="28" rx="14" fill="#B45309"/>
    <text x="183" y="473" fill="#FFFFFF" font-size="13" font-weight="800" text-anchor="middle">2026 GOOGLE SCHEMA REALITY</text>
    <text x="48" y="510" fill="#78350F" font-size="17" font-weight="800">Skip Bloated Legacy FAQPage Spam — Build Clean Entity Graphs</text>
    <text x="48" y="538" fill="#451A03" font-size="14">Google retired FAQ rich results across all sites in May 2026. Keep FAQs in clean native</text>
    <text x="48" y="562" fill="#451A03" font-size="14">&lt;details&gt; HTML for readers, and focus JSON-LD on Organization, Service &amp; Article nodes.</text>
  </g>

  <text x="800" y="844" fill="#4A656B" font-size="15" font-weight="600" text-anchor="middle">Aligned with Google Search Central Structured Data &amp; JavaScript SEO Guidelines (2026) • Spot My Business</text>
</svg>
`;

// 28. Post 13 Inline: Hub-and-Spoke Internal Linking vs. Orphaned & Cannibalized Site Architecture
const internalLinkingHubSpokeVsCannibalization = `
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
  <!-- Light Architectural Paper Canvas -->
  <rect width="1600" height="900" fill="#EBF1EE"/>
  <rect x="28" y="28" width="1544" height="844" rx="22" fill="#FAFCFB" stroke="#BFD1CB" stroke-width="2"/>

  <!-- Header -->
  <text x="72" y="84" fill="#0F766E" font-size="16" font-weight="800" letter-spacing="3.5">SPOT MY BUSINESS • SITE ARCHITECTURE &amp; INTERNAL LINKING</text>
  <text x="72" y="130" fill="#0F292E" font-size="36" font-weight="800">Hub-and-Spoke Authority Flow vs. Cannibalized &amp; Orphaned Pages</text>
  <text x="72" y="166" fill="#3D5A60" font-size="18.5">Why clear 3-click hub-and-spoke internal linking gets priority service pages indexed faster than flat or duplicate site trees</text>

  <!-- LEFT PANEL: CLEAN HUB-AND-SPOKE (HEALTHY) -->
  <g transform="translate(72, 198)">
    <rect width="712" height="606" rx="20" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.2"/>
    <rect width="712" height="54" rx="20" fill="#0F766E"/>
    <rect y="34" width="712" height="20" fill="#0F766E"/>
    <text x="28" y="34" fill="#FFFFFF" font-size="16.5" font-weight="800" letter-spacing="1">✓ CLEAN HUB-AND-SPOKE ARCHITECTURE (≤3 CLICKS)</text>

    <!-- Level 0: Homepage -->
    <rect x="216" y="76" width="280" height="64" rx="14" fill="#0F292E" stroke="#0F766E" stroke-width="2"/>
    <text x="356" y="104" fill="#5EEAD4" font-size="13" font-weight="800" text-anchor="middle">DEPTH 0 • DOMAIN HUB</text>
    <text x="356" y="128" fill="#FFFFFF" font-size="18" font-weight="800" text-anchor="middle">Homepage ( / )</text>

    <!-- Arrows Depth 0 -> Depth 1 -->
    <path d="M 276 140 L 128 186" stroke="#0F766E" stroke-width="2.6"/>
    <polygon points="122,188 134,191 130,179" fill="#0F766E"/>
    <path d="M 356 140 V 184" stroke="#0F766E" stroke-width="2.6"/>
    <polygon points="356,190 350,179 362,179" fill="#0F766E"/>
    <path d="M 436 140 L 584 186" stroke="#0F766E" stroke-width="2.6"/>
    <polygon points="590,188 582,179 578,191" fill="#0F766E"/>

    <!-- Level 1: 3 Dedicated Service Pillars -->
    <rect x="28" y="194" width="204" height="82" rx="14" fill="#EFF7F6" stroke="#0F766E" stroke-width="2"/>
    <text x="130" y="218" fill="#0F766E" font-size="12.5" font-weight="800" text-anchor="middle">PILLAR A • DEPTH 1</text>
    <text x="130" y="242" fill="#0F292E" font-size="16" font-weight="800" text-anchor="middle">/services/website-seo</text>
    <text x="130" y="264" fill="#3D5A60" font-size="13" text-anchor="middle">1 Clear Commercial Intent</text>

    <rect x="254" y="194" width="204" height="82" rx="14" fill="#F5F0FF" stroke="#6D28D9" stroke-width="2"/>
    <text x="356" y="218" fill="#6D28D9" font-size="12.5" font-weight="800" text-anchor="middle">PILLAR B • DEPTH 1</text>
    <text x="356" y="242" fill="#1E1B4B" font-size="16" font-weight="800" text-anchor="middle">/services/local-seo</text>
    <text x="356" y="264" fill="#4C1D95" font-size="13" text-anchor="middle">1 Clear Commercial Intent</text>

    <rect x="480" y="194" width="204" height="82" rx="14" fill="#FEF7EB" stroke="#D97706" stroke-width="2"/>
    <text x="582" y="218" fill="#B45309" font-size="12.5" font-weight="800" text-anchor="middle">PILLAR C • DEPTH 1</text>
    <text x="582" y="242" fill="#451A03" font-size="14.5" font-weight="800" text-anchor="middle">/services/google-maps-seo</text>
    <text x="582" y="264" fill="#78350F" font-size="13" text-anchor="middle">1 Clear Commercial Intent</text>

    <!-- Bidirectional Pillar <-> Spoke Arrows -->
    <line x1="130" y1="282" x2="130" y2="338" stroke="#0F766E" stroke-width="2.6"/>
    <polygon points="130,278 124,288 136,288" fill="#0F766E"/>
    <polygon points="130,342 124,332 136,332" fill="#0F766E"/>

    <line x1="356" y1="282" x2="356" y2="338" stroke="#6D28D9" stroke-width="2.6"/>
    <polygon points="356,278 350,288 362,288" fill="#6D28D9"/>
    <polygon points="356,342 350,332 362,332" fill="#6D28D9"/>

    <line x1="582" y1="282" x2="582" y2="338" stroke="#D97706" stroke-width="2.6"/>
    <polygon points="582,278 576,288 588,288" fill="#D97706"/>
    <polygon points="582,342 576,332 588,332" fill="#D97706"/>

    <rect x="208" y="296" width="296" height="28" rx="14" fill="#E6F4F1" stroke="#0F766E"/>
    <text x="356" y="315" fill="#0F292E" font-size="13" font-weight="800" text-anchor="middle">↕ Bidirectional Descriptive Anchor Links</text>

    <!-- Level 2: Supporting Field Guides -->
    <rect x="28" y="346" width="204" height="92" rx="14" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.8"/>
    <text x="130" y="372" fill="#0F766E" font-size="12.5" font-weight="800" text-anchor="middle">SPOKE GUIDE • DEPTH 2</text>
    <text x="130" y="396" fill="#0F292E" font-size="15" font-weight="800" text-anchor="middle">On-Page HTML &amp; Schema</text>
    <text x="130" y="420" fill="#3D5A60" font-size="13" text-anchor="middle">Links up to Website SEO</text>

    <rect x="254" y="346" width="204" height="92" rx="14" fill="#FFFFFF" stroke="#6D28D9" stroke-width="1.8"/>
    <text x="356" y="372" fill="#6D28D9" font-size="12.5" font-weight="800" text-anchor="middle">SPOKE GUIDE • DEPTH 2</text>
    <text x="356" y="396" fill="#1E1B4B" font-size="15" font-weight="800" text-anchor="middle">Local &amp; Hyperlocal SEO</text>
    <text x="356" y="420" fill="#4C1D95" font-size="13" text-anchor="middle">Links up to Local SEO</text>

    <rect x="480" y="346" width="204" height="92" rx="14" fill="#FFFFFF" stroke="#D97706" stroke-width="1.8"/>
    <text x="582" y="372" fill="#B45309" font-size="12.5" font-weight="800" text-anchor="middle">SPOKE GUIDE • DEPTH 2</text>
    <text x="582" y="396" fill="#451A03" font-size="15" font-weight="800" text-anchor="middle">Storefront vs. SAB Maps</text>
    <text x="582" y="420" fill="#78350F" font-size="13" text-anchor="middle">Links up to Maps SEO</text>

    <!-- Lateral Sibling Dotted Connectors -->
    <path d="M 232 392 H 254" stroke="#64748B" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M 458 392 H 480" stroke="#64748B" stroke-width="2" stroke-dasharray="4 3"/>

    <!-- Healthy Outcome Summary Box -->
    <rect x="28" y="462" width="656" height="122" rx="16" fill="#E6F4F1" stroke="#0F766E" stroke-width="1.8"/>
    <text x="50" y="494" fill="#0F292E" font-size="17" font-weight="800">Why Googlebot &amp; Users Reward This Structure:</text>
    <text x="50" y="524" fill="#134E4A" font-size="15">• Every revenue page sits 1–2 clicks from the homepage with clear topical parent.</text>
    <text x="50" y="548" fill="#134E4A" font-size="15">• Editorial field guides capture research queries &amp; pass authority directly to pillars.</text>
    <text x="50" y="572" fill="#134E4A" font-size="15">• Zero competing URLs — Google knows with 100% certainty which page to rank.</text>
  </g>

  <!-- RIGHT PANEL: BROKEN ARCHITECTURE (ORPHANS & CANNIBALIZATION) -->
  <g transform="translate(816, 198)">
    <rect width="712" height="606" rx="20" fill="#FFFFFF" stroke="#BE123C" stroke-width="2.2"/>
    <rect width="712" height="54" rx="20" fill="#9F1239"/>
    <rect y="34" width="712" height="20" fill="#9F1239"/>
    <text x="28" y="34" fill="#FFE4E6" font-size="16.5" font-weight="800" letter-spacing="1">✕ BROKEN ARCHITECTURE: ORPHANS &amp; CANNIBALIZATION</text>

    <!-- Failure 1: Keyword Cannibalization Clash -->
    <rect x="28" y="76" width="656" height="156" rx="16" fill="#FFF1F2" stroke="#F43F5E" stroke-width="1.8"/>
    <text x="48" y="104" fill="#9F1239" font-size="14" font-weight="800" letter-spacing="0.8">FAILURE 1 • KEYWORD CANNIBALIZATION (2 URLS FIGHTING 1 QUERY)</text>

    <rect x="48" y="122" width="246" height="64" rx="12" fill="#FFFFFF" stroke="#BE123C" stroke-width="1.6"/>
    <text x="171" y="148" fill="#881337" font-size="15" font-weight="800" text-anchor="middle">/seo-services-kolkata</text>
    <text x="171" y="172" fill="#64748B" font-size="13.5" text-anchor="middle">Targets "Website SEO India"</text>

    <circle cx="356" cy="154" r="24" fill="#BE123C"/>
    <text x="356" y="161" fill="#FFFFFF" font-size="18" font-weight="800" text-anchor="middle">VS</text>

    <rect x="418" y="122" width="246" height="64" rx="12" fill="#FFFFFF" stroke="#BE123C" stroke-width="1.6"/>
    <text x="541" y="148" fill="#881337" font-size="15" font-weight="800" text-anchor="middle">/best-website-seo-agency</text>
    <text x="541" y="172" fill="#64748B" font-size="13.5" text-anchor="middle">Also targets "Website SEO India"</text>

    <text x="356" y="214" fill="#9F1239" font-size="14.5" font-weight="700" text-anchor="middle">Result: Split internal links + Google swaps URLs erratically on Page 2</text>

    <!-- Failure 2: Orphaned Pages -->
    <rect x="28" y="250" width="656" height="114" rx="16" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.8"/>
    <text x="48" y="278" fill="#9A3412" font-size="14" font-weight="800" letter-spacing="0.8">FAILURE 2 • ORPHANED MONEY PAGES (0 INCOMING LINKS)</text>

    <rect x="48" y="294" width="214" height="50" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-dasharray="6 4"/>
    <text x="155" y="324" fill="#475569" font-size="14.5" font-weight="700" text-anchor="middle">Main Site Navigation</text>

    <line x1="268" y1="319" x2="366" y2="319" stroke="#BE123C" stroke-width="2.5" stroke-dasharray="6 5"/>
    <text x="317" y="311" fill="#BE123C" font-size="18" font-weight="800" text-anchor="middle">✕</text>

    <rect x="372" y="294" width="292" height="50" rx="10" fill="#FFFFFF" stroke="#EA580C" stroke-width="1.8"/>
    <text x="518" y="316" fill="#9A3412" font-size="14.5" font-weight="800" text-anchor="middle">/services/hidden-landing-page</text>
    <text x="518" y="335" fill="#7C2D12" font-size="12.5" text-anchor="middle">Stuck in "Discovered – currently not indexed"</text>

    <!-- Failure 3: Non-Crawlable Links & Canonical Chaos -->
    <rect x="28" y="382" width="656" height="202" rx="16" fill="#FEF2F2" stroke="#BE123C" stroke-width="1.8"/>
    <text x="48" y="412" fill="#9F1239" font-size="14" font-weight="800" letter-spacing="0.8">FAILURE 3 • CRAWL &amp; CANONICAL TRAPS THAT BLEED RANKINGS</text>

    <text x="48" y="446" fill="#881337" font-size="15.5" font-weight="700">1. Non-crawlable JS cards (&lt;div onClick="navigate()"&gt;)</text>
    <text x="68" y="468" fill="#475569" font-size="14">Googlebot only follows real &lt;a href="..."&gt; anchor elements reliably.</text>

    <text x="48" y="500" fill="#881337" font-size="15.5" font-weight="700">2. Generic anchor text ("Read more", "Click here", "Learn more")</text>
    <text x="68" y="522" fill="#475569" font-size="14">Strips topical relevance clues from every internal link on your site.</text>

    <text x="48" y="554" fill="#881337" font-size="15.5" font-weight="700">3. Mismatched canonicals (http:// vs https://, trailing slash, ?utm=)</text>
    <text x="68" y="574" fill="#475569" font-size="14">Forces Google to waste crawl budget resolving duplicate URL copies.</text>
  </g>

  <text x="800" y="844" fill="#4A656B" font-size="15" font-weight="600" text-anchor="middle">Spot My Business • Technical &amp; On-Page Website SEO Architecture (/services/website-seo)</text>
</svg>
`;

module.exports = [
  { file: 'on-page-seo-semantic-html-schema-blueprint-2026.webp', svg: onPageSeoSemanticSchemaBlueprint },
  { file: 'internal-linking-hub-spoke-vs-cannibalization-2026.webp', svg: internalLinkingHubSpokeVsCannibalization },
];
