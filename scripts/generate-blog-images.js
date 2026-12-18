/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const outputDir = path.join(__dirname, '..', 'public', 'images', 'blog');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 1. GBP vs Website Alignment Diagram
const gbpSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>
  
  <!-- Subtle Gradient Glow -->
  <circle cx="600" cy="80" r="280" fill="#8B5E3C" fill-opacity="0.12"/>
  <circle cx="200" cy="500" r="240" fill="#D4A373" fill-opacity="0.06"/>

  <!-- Header -->
  <text x="60" y="65" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3" text-anchor="start">SPOT MY BUSINESS • LOCAL SEO &amp; GEO ARCHITECTURE</text>
  <text x="60" y="98" fill="#F8F8F8" font-size="24" font-weight="700">Google Business Profile ↔ Website Alignment Blueprint</text>
  <text x="60" y="124" fill="#CFCFCF" font-size="14">Why Local Pack visibility in Kolkata requires 100% On-Page and GBP Service synchronization</text>

  <!-- Left Panel: GBP Profile Mockup -->
  <g transform="translate(60, 155)">
    <rect width="470" height="425" rx="12" fill="#1A1A1A" stroke="#2B2B2B" stroke-width="1.5"/>
    
    <!-- GBP Header Bar -->
    <rect width="470" height="46" rx="12" fill="#222222"/>
    <circle cx="25" cy="23" r="5" fill="#EF4444"/>
    <circle cx="42" cy="23" r="5" fill="#F59E0B"/>
    <circle cx="59" cy="23" r="5" fill="#10B981"/>
    <text x="80" y="28" fill="#A3A3A3" font-size="12" font-weight="600">Google Business Profile Manager</text>
    <rect x="360" y="12" width="95" height="22" rx="11" fill="#10B981" fill-opacity="0.15"/>
    <text x="407" y="27" fill="#34D399" font-size="10" font-weight="700" text-anchor="middle">VERIFIED PIN</text>

    <!-- Profile Details -->
    <text x="25" y="75" fill="#F8F8F8" font-size="17" font-weight="700">Spot My Business</text>
    <rect x="25" y="86" width="165" height="20" rx="4" fill="#8B5E3C" fill-opacity="0.3"/>
    <text x="32" y="100" fill="#E7D3B0" font-size="10.5" font-weight="600">Primary: Internet Marketing Service</text>

    <!-- NAP Block -->
    <g transform="translate(25, 120)">
      <rect width="420" height="78" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="14" y="24" fill="#9CA3AF" font-size="10" font-weight="700" letter-spacing="1">VERIFIED LOCAL NAP (KOLKATA HQ)</text>
      <text x="14" y="44" fill="#F3F4F6" font-size="12.5" font-weight="500">📍 Middle Rd, Sen Para, Santoshpur, Kolkata 700075</text>
      <text x="14" y="65" fill="#34D399" font-size="12.5" font-weight="500">📞 +91 9007960333 / +91 8597913452</text>
    </g>

    <!-- GBP Services Tab -->
    <text x="25" y="222" fill="#E5E7EB" font-size="12" font-weight="700" letter-spacing="0.5">GBP "SERVICES" CATALOG TAB</text>
    
    <g transform="translate(25, 235)">
      <rect width="420" height="38" rx="6" fill="#141414" stroke="#8B5E3C" stroke-width="1.2"/>
      <text x="15" y="24" fill="#F8F8F8" font-size="12" font-weight="600">Google Business Profile Optimization</text>
      <rect x="330" y="8" width="75" height="22" rx="4" fill="#8B5E3C" fill-opacity="0.3"/>
      <text x="367" y="23" fill="#D4A373" font-size="10" font-weight="600" text-anchor="middle">Core Service</text>
    </g>

    <g transform="translate(25, 281)">
      <rect width="420" height="38" rx="6" fill="#141414" stroke="#2E2E2E"/>
      <text x="15" y="24" fill="#F8F8F8" font-size="12" font-weight="600">Google Maps SEO &amp; Local 3-Pack</text>
      <rect x="330" y="8" width="75" height="22" rx="4" fill="#2B2B2B"/>
      <text x="367" y="23" fill="#9CA3AF" font-size="10" font-weight="600" text-anchor="middle">Core Service</text>
    </g>

    <g transform="translate(25, 327)">
      <rect width="420" height="38" rx="6" fill="#141414" stroke="#2E2E2E"/>
      <text x="15" y="24" fill="#F8F8F8" font-size="12" font-weight="600">Local SEO &amp; Micro-Market Architecture</text>
      <rect x="330" y="8" width="75" height="22" rx="4" fill="#2B2B2B"/>
      <text x="367" y="23" fill="#9CA3AF" font-size="10" font-weight="600" text-anchor="middle">Geo Service</text>
    </g>

    <g transform="translate(25, 373)">
      <rect width="420" height="38" rx="6" fill="#141414" stroke="#2E2E2E"/>
      <text x="15" y="24" fill="#F8F8F8" font-size="12" font-weight="600">Website Development &amp; Core Web Vitals</text>
      <rect x="330" y="8" width="75" height="22" rx="4" fill="#2B2B2B"/>
      <text x="367" y="23" fill="#9CA3AF" font-size="10" font-weight="600" text-anchor="middle">Tech Pillar</text>
    </g>
  </g>

  <!-- Central Bridge / Alignment Connectors -->
  <g transform="translate(535, 230)">
    <!-- Connector 1 -->
    <path d="M 0 35 L 125 35" stroke="#D4A373" stroke-width="2.5" stroke-dasharray="5 3"/>
    <circle cx="62" cy="35" r="14" fill="#8B5E3C"/>
    <text x="62" y="39" fill="#F8F8F8" font-size="11" font-weight="800" text-anchor="middle">1:1</text>

    <!-- Connector 2 -->
    <path d="M 0 120 L 125 120" stroke="#10B981" stroke-width="2.5"/>
    <circle cx="62" cy="120" r="14" fill="#047857"/>
    <text x="62" y="124" fill="#F8F8F8" font-size="11" font-weight="800" text-anchor="middle">NAP</text>

    <!-- Connector 3 -->
    <path d="M 0 205 L 125 205" stroke="#D4A373" stroke-width="2.5" stroke-dasharray="5 3"/>
    <circle cx="62" cy="205" r="14" fill="#8B5E3C"/>
    <text x="62" y="209" fill="#F8F8F8" font-size="11" font-weight="800" text-anchor="middle">URL</text>

    <text x="62" y="260" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle" letter-spacing="1">WHITESPARK 2026</text>
    <text x="62" y="278" fill="#9CA3AF" font-size="9" text-anchor="middle">33% Local Organic Weight</text>
    <text x="62" y="293" fill="#9CA3AF" font-size="9" text-anchor="middle">15% Local Pack Weight</text>
  </g>

  <!-- Right Panel: Website Architecture -->
  <g transform="translate(670, 155)">
    <rect width="470" height="425" rx="12" fill="#1A1A1A" stroke="#2B2B2B" stroke-width="1.5"/>
    
    <!-- Browser Header Bar -->
    <rect width="470" height="46" rx="12" fill="#222222"/>
    <circle cx="25" cy="23" r="5" fill="#EF4444"/>
    <circle cx="42" cy="23" r="5" fill="#F59E0B"/>
    <circle cx="59" cy="23" r="5" fill="#10B981"/>
    <rect x="80" y="11" width="280" height="24" rx="6" fill="#141414"/>
    <text x="92" y="27" fill="#9CA3AF" font-size="11">https://www.spotmybusiness.in</text>
    <rect x="375" y="12" width="80" height="22" rx="11" fill="#8B5E3C" fill-opacity="0.2"/>
    <text x="415" y="27" fill="#D4A373" font-size="10" font-weight="700" text-anchor="middle">CRAWLABLE</text>

    <!-- Website Nav Structure -->
    <text x="25" y="75" fill="#F8F8F8" font-size="17" font-weight="700">Dedicated Service Landing Pages</text>
    <text x="25" y="98" fill="#9CA3AF" font-size="11">Each GBP service maps to an indexable, focused internal URL</text>

    <g transform="translate(25, 115)">
      <!-- URL Item 1 -->
      <rect width="420" height="42" rx="6" fill="#141414" stroke="#8B5E3C" stroke-width="1.2"/>
      <text x="14" y="26" fill="#D4A373" font-size="11.5" font-mono="true">/services/google-business-profile-optimization</text>
      <text x="350" y="26" fill="#34D399" font-size="10.5" font-weight="700">200 OK</text>

      <!-- URL Item 2 -->
      <g transform="translate(0, 48)">
        <rect width="420" height="42" rx="6" fill="#141414" stroke="#2E2E2E"/>
        <text x="14" y="26" fill="#D4A373" font-size="11.5" font-mono="true">/services/google-maps-seo</text>
        <text x="350" y="26" fill="#34D399" font-size="10.5" font-weight="700">200 OK</text>
      </g>

      <!-- URL Item 3 -->
      <g transform="translate(0, 96)">
        <rect width="420" height="42" rx="6" fill="#141414" stroke="#2E2E2E"/>
        <text x="14" y="26" fill="#D4A373" font-size="11.5" font-mono="true">/services/local-seo</text>
        <text x="350" y="26" fill="#34D399" font-size="10.5" font-weight="700">200 OK</text>
      </g>
    </g>

    <!-- Schema & NAP in Footer -->
    <g transform="translate(25, 275)">
      <rect width="420" height="125" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="14" y="24" fill="#9CA3AF" font-size="10" font-weight="700" letter-spacing="1">CANONICAL FOOTER &amp; JSON-LD SCHEMA</text>
      <text x="14" y="44" fill="#F3F4F6" font-size="12" font-weight="500">📍 Middle Rd, Sen Para, Santoshpur, Kolkata 700075</text>
      <text x="14" y="64" fill="#E5E7EB" font-size="11" font-mono="true">"@type": "LocalBusiness", "@type": "Service"</text>
      <text x="14" y="84" fill="#E5E7EB" font-size="11" font-mono="true">"geo": { "latitude": 22.495835, "longitude": 88.380628 }</text>
      <rect x="14" y="94" width="392" height="20" rx="4" fill="#10B981" fill-opacity="0.12"/>
      <text x="210" y="108" fill="#34D399" font-size="10" font-weight="600" text-anchor="middle">✓ ZERO DISCREPANCIES DETECTED BY GOOGLE CRAWLERS</text>
    </g>
  </g>

  <!-- Bottom Proof Bar -->
  <rect x="60" y="600" width="1080" height="38" rx="8" fill="#161616" stroke="#262626"/>
  <text x="80" y="624" fill="#D4A373" font-size="11" font-weight="700">CASE STUDY EVIDENCE:</text>
  <text x="240" y="624" fill="#E5E7EB" font-size="11">Applied to Bharat Relocators (/household-shifting) and Nayak Decorators (/event-catering Behala)</text>
  <text x="960" y="624" fill="#34D399" font-size="11" font-weight="700">RESULT: +366% MAP CALLS</text>
</svg>
`;

// 2. Redacted Performance Graph Diagram
const graphSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Glow effect -->
  <circle cx="850" cy="300" r="280" fill="#8B5E3C" fill-opacity="0.12"/>
  <circle cx="400" cy="450" r="200" fill="#10B981" fill-opacity="0.05"/>

  <!-- Header -->
  <text x="60" y="65" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • VERIFIED CLIENT PERFORMANCE SNAPSHOT</text>
  <text x="60" y="98" fill="#F8F8F8" font-size="24" font-weight="700">Google Business Profile Interactions &amp; Phone Calls Growth</text>
  <text x="60" y="124" fill="#CFCFCF" font-size="14">Recorded performance snapshot for Kolkata service business (Moving &amp; Event Operations) following 7-step alignment</text>

  <!-- Scorecard Stat Badges Top Right -->
  <g transform="translate(680, 50)">
    <!-- Badge 1: Calls -->
    <rect width="145" height="72" rx="10" fill="#1F1F1F" stroke="#8B5E3C" stroke-width="1.5"/>
    <text x="16" y="24" fill="#9CA3AF" font-size="10" font-weight="700" letter-spacing="0.5">MONTHLY CALLS</text>
    <text x="16" y="52" fill="#F8F8F8" font-size="22" font-weight="800">84</text>
    <rect x="70" y="34" width="62" height="22" rx="4" fill="#10B981" fill-opacity="0.15"/>
    <text x="101" y="49" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">+366%</text>

    <!-- Badge 2: Impressions -->
    <g transform="translate(155, 0)">
      <rect width="145" height="72" rx="10" fill="#1F1F1F" stroke="#2D2D2D"/>
      <text x="16" y="24" fill="#9CA3AF" font-size="10" font-weight="700" letter-spacing="0.5">LOCAL PACK VIEWS</text>
      <text x="16" y="52" fill="#F8F8F8" font-size="22" font-weight="800">6,480</text>
      <rect x="85" y="34" width="48" height="22" rx="4" fill="#10B981" fill-opacity="0.15"/>
      <text x="109" y="49" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">+478%</text>
    </g>

    <!-- Badge 3: Direction Requests -->
    <g transform="translate(310, 0)">
      <rect width="145" height="72" rx="10" fill="#1F1F1F" stroke="#2D2D2D"/>
      <text x="16" y="24" fill="#9CA3AF" font-size="10" font-weight="700" letter-spacing="0.5">DIRECTIONS</text>
      <text x="16" y="52" fill="#F8F8F8" font-size="22" font-weight="800">142</text>
      <rect x="75" y="34" width="58" height="22" rx="4" fill="#10B981" fill-opacity="0.15"/>
      <text x="104" y="49" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">+317%</text>
    </g>
  </g>

  <!-- Main Chart Container -->
  <g transform="translate(60, 150)">
    <rect width="1080" height="425" rx="12" fill="#171717" stroke="#262626"/>

    <!-- Redacted Client Pill -->
    <rect x="25" y="20" width="380" height="28" rx="14" fill="#242424"/>
    <text x="38" y="38" fill="#D4A373" font-size="11" font-weight="700">CLIENT: </text>
    <text x="88" y="38" fill="#E5E7EB" font-size="11">[REDACTED SNAPSHOT] • SOUTH KOLKATA</text>
    <text x="325" y="38" fill="#10B981" font-size="10" font-weight="700">● LIVE DATA</text>

    <!-- Legend -->
    <g transform="translate(720, 24)">
      <line x1="0" y1="10" x2="30" y2="10" stroke="#D4A373" stroke-width="3"/>
      <circle cx="15" cy="10" r="4" fill="#8B5E3C"/>
      <text x="40" y="14" fill="#F8F8F8" font-size="11" font-weight="600">Customer Phone Inquiries</text>

      <line x1="200" y1="10" x2="230" y2="10" stroke="#60A5FA" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="240" y="14" fill="#9CA3AF" font-size="11">Maps Profile Interactions</text>
    </g>

    <!-- Grid Lines & Y-Axis Labels -->
    <!-- 90 calls -->
    <line x1="80" y1="80" x2="1030" y2="80" stroke="#252525" stroke-width="1"/>
    <text x="65" y="84" fill="#6B7280" font-size="11" text-anchor="end">90</text>

    <!-- 60 calls -->
    <line x1="80" y1="150" x2="1030" y2="150" stroke="#252525" stroke-width="1"/>
    <text x="65" y="154" fill="#6B7280" font-size="11" text-anchor="end">60</text>

    <!-- 30 calls -->
    <line x1="80" y1="220" x2="1030" y2="220" stroke="#252525" stroke-width="1"/>
    <text x="65" y="224" fill="#6B7280" font-size="11" text-anchor="end">30</text>

    <!-- 0 calls -->
    <line x1="80" y1="290" x2="1030" y2="290" stroke="#333333" stroke-width="1.5"/>
    <text x="65" y="294" fill="#6B7280" font-size="11" text-anchor="end">0</text>

    <!-- X-Axis Months -->
    <!-- M1 (Month 1 - May) x = 160 -->
    <!-- M2 (Month 2 - Jun) x = 320 -->
    <!-- M3 (Month 3 - Jul) x = 480 -->
    <!-- M4 (Month 4 - Aug) x = 640 -->
    <!-- M5 (Month 5 - Sep) x = 800 -->
    <!-- M6 (Month 6 - Oct) x = 960 -->

    <text x="160" y="320" fill="#9CA3AF" font-size="12" font-weight="600" text-anchor="middle">Month 1 (May)</text>
    <text x="320" y="320" fill="#9CA3AF" font-size="12" font-weight="600" text-anchor="middle">Month 2 (Jun)</text>
    <text x="480" y="320" fill="#9CA3AF" font-size="12" font-weight="600" text-anchor="middle">Month 3 (Jul)</text>
    <text x="640" y="320" fill="#9CA3AF" font-size="12" font-weight="600" text-anchor="middle">Month 4 (Aug)</text>
    <text x="800" y="320" fill="#9CA3AF" font-size="12" font-weight="600" text-anchor="middle">Month 5 (Sep)</text>
    <text x="960" y="320" fill="#D4A373" font-size="12" font-weight="700" text-anchor="middle">Month 6 (Oct)</text>

    <!-- Vertical Milestone Line at Month 2 -->
    <line x1="320" y1="65" x2="320" y2="290" stroke="#D4A373" stroke-width="1.5" stroke-dasharray="4 4"/>
    <g transform="translate(325, 75)">
      <rect width="210" height="44" rx="6" fill="#8B5E3C" fill-opacity="0.95"/>
      <text x="12" y="18" fill="#F8F8F8" font-size="10.5" font-weight="800">7-STEP ALIGNMENT DEPLOYED</text>
      <text x="12" y="34" fill="#E7D3B0" font-size="9.5">GBP Categories + Dedicated URLs live</text>
    </g>

    <!-- Shaded Area Under Phone Calls Curve -->
    <defs>
      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4A373" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#D4A373" stop-opacity="0.0"/>
      </linearGradient>
    </defs>
    
    <path d="M 160 248 L 320 234 L 480 192 L 640 152 L 800 119 L 960 94 L 960 290 L 160 290 Z" fill="url(#chartGradient)"/>

    <!-- Interaction Secondary Line (Impressions proxy) -->
    <path d="M 160 265 L 320 250 L 480 200 L 640 145 L 800 100 L 960 70" fill="none" stroke="#60A5FA" stroke-width="2" stroke-dasharray="4 3" opacity="0.6"/>

    <!-- Phone Calls Main Line (Points: (160, 248=18), (320, 234=24), (480, 192=42), (640, 152=59), (800, 119=73), (960, 94=84)) -->
    <path d="M 160 248 L 320 234 L 480 192 L 640 152 L 800 119 L 960 94" fill="none" stroke="#D4A373" stroke-width="3.5"/>

    <!-- Data Points with Value Callouts -->
    <!-- Point 1 -->
    <circle cx="160" cy="248" r="6" fill="#141414" stroke="#D4A373" stroke-width="3"/>
    <text x="160" y="238" fill="#CFCFCF" font-size="11" font-weight="700" text-anchor="middle">18</text>

    <!-- Point 2 -->
    <circle cx="320" cy="234" r="6" fill="#141414" stroke="#D4A373" stroke-width="3"/>
    <text x="320" y="224" fill="#CFCFCF" font-size="11" font-weight="700" text-anchor="middle">24</text>

    <!-- Point 3 -->
    <circle cx="480" cy="192" r="6" fill="#141414" stroke="#D4A373" stroke-width="3"/>
    <text x="480" y="182" fill="#F8F8F8" font-size="11" font-weight="700" text-anchor="middle">42</text>

    <!-- Point 4 -->
    <circle cx="640" cy="152" r="6" fill="#141414" stroke="#D4A373" stroke-width="3"/>
    <text x="640" y="142" fill="#F8F8F8" font-size="11" font-weight="700" text-anchor="middle">59</text>

    <!-- Point 5 -->
    <circle cx="800" cy="119" r="6" fill="#141414" stroke="#D4A373" stroke-width="3"/>
    <text x="800" y="109" fill="#F8F8F8" font-size="11" font-weight="700" text-anchor="middle">73</text>

    <!-- Point 6 -->
    <circle cx="960" cy="94" r="8" fill="#10B981" stroke="#F8F8F8" stroke-width="3"/>
    <rect x="925" y="48" width="70" height="32" rx="6" fill="#10B981"/>
    <text x="960" y="68" fill="#FFFFFF" font-size="13" font-weight="800" text-anchor="middle">84 / mo</text>

    <!-- Summary Box at Bottom -->
    <g transform="translate(40, 355)">
      <rect width="1000" height="52" rx="8" fill="#1E1E1E" stroke="#2B2B2B"/>
      <text x="20" y="24" fill="#34D399" font-size="12" font-weight="700">KEY TAKEAWAY:</text>
      <text x="145" y="24" fill="#E5E7EB" font-size="11.5">When website pages directly substantiate GBP services, Google Maps conversions surge by over 3.6x</text>
      <text x="20" y="42" fill="#9CA3AF" font-size="10.5">Telemetry Source: Google Business Profile Insights &amp; Google Search Console Clicks (Verified Local Client Snapshot)</text>
    </g>
  </g>

  <!-- Bottom attribution -->
  <text x="600" y="630" fill="#6B7280" font-size="11" text-anchor="middle">© 2026 Spot My Business • Verified Anonymized Snapshot Data • No Guarantees Implied • Results Reflect Systematic Alignment</text>
</svg>
`;

// 3. Post 1 Hero: 9-Step GBP Optimization Checklist Diagram
const checklistHeroSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="950" cy="120" r="260" fill="#8B5E3C" fill-opacity="0.12"/>
  <circle cx="250" cy="520" r="240" fill="#D4A373" fill-opacity="0.06"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • 2026 PRACTITIONER AUDIT FRAMEWORK</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="25" font-weight="700">Google Business Profile Optimization: 9-Step Verification Architecture</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Calibrating Relevance, Distance, Prominence &amp; Gemini AI Search Eligibility (≥3.5★ Threshold)</text>

  <!-- Top Right Badge -->
  <g transform="translate(930, 50)">
    <rect width="210" height="60" rx="10" fill="#1B1B1B" stroke="#8B5E3C" stroke-width="1.5"/>
    <text x="105" y="25" fill="#D4A373" font-size="10" font-weight="700" letter-spacing="1" text-anchor="middle">GEMINI LOCAL AI WEIGHT</text>
    <text x="105" y="46" fill="#34D399" font-size="14" font-weight="800" text-anchor="middle">38% Reviews • ≥3.5★ Gate</text>
  </g>

  <!-- 3x3 Grid of the 9 Steps -->
  <!-- Row 1 (y=148) -->
  <g transform="translate(60, 148)">
    <!-- Step 1 -->
    <rect width="344" height="122" rx="10" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.4"/>
    <rect x="16" y="16" width="54" height="22" rx="5" fill="#8B5E3C" fill-opacity="0.25"/>
    <text x="43" y="31" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STEP 01</text>
    <text x="275" y="31" fill="#34D399" font-size="10" font-weight="700">NAP + PIN</text>
    <text x="16" y="58" fill="#F8F8F8" font-size="14.5" font-weight="700">Core NAP &amp; Operating Hours</text>
    <text x="16" y="80" fill="#CFCFCF" font-size="11.5">1:1 legal name, street address, postal code,</text>
    <text x="16" y="97" fill="#9CA3AF" font-size="11">verified special hours &amp; direct local phone.</text>

    <!-- Step 2 -->
    <g transform="translate(368, 0)">
      <rect width="344" height="122" rx="10" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.4"/>
      <rect x="16" y="16" width="54" height="22" rx="5" fill="#8B5E3C" fill-opacity="0.25"/>
      <text x="43" y="31" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STEP 02</text>
      <text x="250" y="31" fill="#F59E0B" font-size="10" font-weight="700">#1 RANK DRIVER</text>
      <text x="16" y="58" fill="#F8F8F8" font-size="14.5" font-weight="700">Primary &amp; Secondary Categories</text>
      <text x="16" y="80" fill="#CFCFCF" font-size="11.5">Specific primary category (avoids #1 → #31 drop)</text>
      <text x="16" y="97" fill="#9CA3AF" font-size="11">+ 2 to 4 focused secondary categories.</text>
    </g>

    <!-- Step 3 -->
    <g transform="translate(736, 0)">
      <rect width="344" height="122" rx="10" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.4"/>
      <rect x="16" y="16" width="54" height="22" rx="5" fill="#262626"/>
      <text x="43" y="31" fill="#D4A373" font-size="10.5" font-weight="700" text-anchor="middle">STEP 03</text>
      <text x="260" y="31" fill="#9CA3AF" font-size="10" font-weight="700">CATALOG</text>
      <text x="16" y="58" fill="#F8F8F8" font-size="14.5" font-weight="700">Pre-Defined &amp; Custom Services</text>
      <text x="16" y="80" fill="#CFCFCF" font-size="11.5">Populate service menus, course batches, and</text>
      <text x="16" y="97" fill="#9CA3AF" font-size="11">deliverables mapped to dedicated site URLs.</text>
    </g>
  </g>

  <!-- Row 2 (y=286) -->
  <g transform="translate(60, 286)">
    <!-- Step 4 -->
    <rect width="344" height="122" rx="10" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.4"/>
    <rect x="16" y="16" width="54" height="22" rx="5" fill="#262626"/>
    <text x="43" y="31" fill="#D4A373" font-size="10.5" font-weight="700" text-anchor="middle">STEP 04</text>
    <text x="255" y="31" fill="#9CA3AF" font-size="10" font-weight="700">≤750 CHARS</text>
    <text x="16" y="58" fill="#F8F8F8" font-size="14.5" font-weight="700">Compliant Business Description</text>
    <text x="16" y="80" fill="#CFCFCF" font-size="11.5">Clear scope &amp; neighborhoods served; zero URLs,</text>
    <text x="16" y="97" fill="#9CA3AF" font-size="11">zero phone numbers, zero promotional spam.</text>

    <!-- Step 5 -->
    <g transform="translate(368, 0)">
      <rect width="344" height="122" rx="10" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.4"/>
      <rect x="16" y="16" width="54" height="22" rx="5" fill="#262626"/>
      <text x="43" y="31" fill="#D4A373" font-size="10.5" font-weight="700" text-anchor="middle">STEP 05</text>
      <text x="250" y="31" fill="#9CA3AF" font-size="10" font-weight="700">TRUST SIGNALS</text>
      <text x="16" y="58" fill="#F8F8F8" font-size="14.5" font-weight="700">Attributes &amp; Opening Date</text>
      <text x="16" y="80" fill="#CFCFCF" font-size="11.5">Activate "Years in business" badge, payment</text>
      <text x="16" y="97" fill="#9CA3AF" font-size="11">options, accessibility &amp; consultation modes.</text>
    </g>

    <!-- Step 6 -->
    <g transform="translate(736, 0)">
      <rect width="344" height="122" rx="10" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.4"/>
      <rect x="16" y="16" width="54" height="22" rx="5" fill="#8B5E3C" fill-opacity="0.25"/>
      <text x="43" y="31" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STEP 06</text>
      <text x="235" y="31" fill="#34D399" font-size="10" font-weight="700">DIVERSITY SAFE</text>
      <text x="16" y="58" fill="#F8F8F8" font-size="14.5" font-weight="700">Landing Page &amp; UTM Tracking</text>
      <text x="16" y="80" fill="#CFCFCF" font-size="11.5">Prevent organic/pack URL cannibalization + tag</text>
      <text x="16" y="97" fill="#9CA3AF" font-size="11">with ?utm_source=google&amp;utm_campaign=gbp.</text>
    </g>
  </g>

  <!-- Row 3 (y=424) -->
  <g transform="translate(60, 424)">
    <!-- Step 7 -->
    <rect width="344" height="122" rx="10" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.4"/>
    <rect x="16" y="16" width="54" height="22" rx="5" fill="#262626"/>
    <text x="43" y="31" fill="#D4A373" font-size="10.5" font-weight="700" text-anchor="middle">STEP 07</text>
    <text x="250" y="31" fill="#9CA3AF" font-size="10" font-weight="700">VISUAL PROOF</text>
    <text x="16" y="58" fill="#F8F8F8" font-size="14.5" font-weight="700">Authentic Photos &amp; Signage</text>
    <text x="16" y="80" fill="#CFCFCF" font-size="11.5">10–15 real storefront, classroom, or fleet photos;</text>
    <text x="16" y="97" fill="#9CA3AF" font-size="11">zero stock imagery to pass visual verification.</text>

    <!-- Step 8 -->
    <g transform="translate(368, 0)">
      <rect width="344" height="122" rx="10" fill="#1A1A1A" stroke="#10B981" stroke-width="1.4"/>
      <rect x="16" y="16" width="54" height="22" rx="5" fill="#10B981" fill-opacity="0.2"/>
      <text x="43" y="31" fill="#34D399" font-size="10.5" font-weight="700" text-anchor="middle">STEP 08</text>
      <text x="235" y="31" fill="#34D399" font-size="10" font-weight="700">38% AI SIGNAL</text>
      <text x="16" y="58" fill="#F8F8F8" font-size="14.5" font-weight="700">Review Velocity &amp; ≥3.5★ Gate</text>
      <text x="16" y="80" fill="#CFCFCF" font-size="11.5">Steady ethical reviews + owner replies to trigger</text>
      <text x="16" y="97" fill="#9CA3AF" font-size="11">Map Justifications &amp; Gemini AI citations.</text>
    </g>

    <!-- Step 9 -->
    <g transform="translate(736, 0)">
      <rect width="344" height="122" rx="10" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.4"/>
      <rect x="16" y="16" width="54" height="22" rx="5" fill="#262626"/>
      <text x="43" y="31" fill="#D4A373" font-size="10.5" font-weight="700" text-anchor="middle">STEP 09</text>
      <text x="245" y="31" fill="#9CA3AF" font-size="10" font-weight="700">GOVERNANCE</text>
      <text x="16" y="58" fill="#F8F8F8" font-size="14.5" font-weight="700">Edit Defence &amp; Maintenance</text>
      <text x="16" y="80" fill="#CFCFCF" font-size="11.5">Weekly audit against unauthorized "Suggested</text>
      <text x="16" y="97" fill="#9CA3AF" font-size="11">Edits", pin drift, and seasonal hour changes.</text>
    </g>
  </g>

  <!-- Bottom Evidence Bar -->
  <rect x="60" y="572" width="1080" height="54" rx="10" fill="#181818" stroke="#2B2B2B"/>
  <text x="84" y="596" fill="#D4A373" font-size="11.5" font-weight="700">VERIFIED CLIENT BENCHMARKS:</text>
  <text x="275" y="596" fill="#F3F4F6" font-size="11.5">Science Squad Dankuni (5.0★ • #1 Maps) • Bharat Relocators (4.9★ • 300+ Reviews) • Nayak Decorators Behala (4.8★)</text>
  <text x="84" y="614" fill="#9CA3AF" font-size="10.5">Sources: Google Business Profile Guidelines, Sterling Sky Empirical Category Testing &amp; First Page Sage Oct 2026 GEO Study</text>
</svg>
`;

// 4. Post 1 Visual 1: Science Squad Dankuni GBP Comparison Graphic
const scienceSquadComparisonSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Glows -->
  <circle cx="900" cy="340" r="270" fill="#10B981" fill-opacity="0.07"/>
  <circle cx="300" cy="340" r="240" fill="#EF4444" fill-opacity="0.05"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • FIELD CASE STUDY COMPARISON</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24" font-weight="700">Incomplete Listing vs. Fully Optimized Google Business Profile</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">How structured categories, course batch services, and website alignment elevated Science Squad in Dankuni, West Bengal</text>

  <!-- Left Panel: Unoptimized Coaching Listing -->
  <g transform="translate(60, 150)">
    <rect width="510" height="430" rx="12" fill="#1A1A1A" stroke="#3F2323" stroke-width="1.5"/>
    <rect width="510" height="46" rx="12" fill="#261919"/>
    <circle cx="26" cy="23" r="6" fill="#EF4444"/>
    <text x="44" y="28" fill="#FCA5A5" font-size="12" font-weight="700" letter-spacing="0.5">TYPICAL UNOPTIMIZED COACHING PROFILE</text>
    <rect x="382" y="12" width="110" height="22" rx="11" fill="#EF4444" fill-opacity="0.2"/>
    <text x="437" y="27" fill="#F87171" font-size="10" font-weight="700" text-anchor="middle">POSITION #18+</text>

    <!-- Row items -->
    <g transform="translate(24, 66)">
      <rect width="462" height="58" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#9CA3AF" font-size="10" font-weight="700">PRIMARY CATEGORY SELECTION</text>
      <text x="16" y="42" fill="#F87171" font-size="13" font-weight="600">✗ Generic "Educational Consultant" or "School"</text>
    </g>

    <g transform="translate(24, 136)">
      <rect width="462" height="68" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#9CA3AF" font-size="10" font-weight="700">SERVICES &amp; COURSE CATALOG TAB</text>
      <text x="16" y="42" fill="#E5E7EB" font-size="12.5">✗ Left blank — zero mention of Class 7–12 Boards, JEE,</text>
      <text x="16" y="58" fill="#9CA3AF" font-size="11.5">   NEET, or Spoken English batch schedules</text>
    </g>

    <g transform="translate(24, 216)">
      <rect width="462" height="68" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#9CA3AF" font-size="10" font-weight="700">LINKED WEBSITE &amp; LANDING PAGE</text>
      <text x="16" y="42" fill="#E5E7EB" font-size="12.5">✗ No website or single flyer page without crawlable</text>
      <text x="16" y="58" fill="#9CA3AF" font-size="11.5">   syllabus details, faculty info, or local schema</text>
    </g>

    <g transform="translate(24, 296)">
      <rect width="462" height="58" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#9CA3AF" font-size="10" font-weight="700">STUDENT &amp; PARENT REVIEW SIGNALS</text>
      <text x="16" y="42" fill="#F87171" font-size="12.5">✗ Sporadic unverified ratings; zero owner responses</text>
    </g>

    <rect x="24" y="368" width="462" height="42" rx="8" fill="#261919"/>
    <text x="255" y="394" fill="#FCA5A5" font-size="11.5" font-weight="700" text-anchor="middle">OUTCOME: Invisible for high-intent "coaching center in Dankuni" searches</text>
  </g>

  <!-- Right Panel: Science Squad Dankuni Optimized Profile -->
  <g transform="translate(630, 150)">
    <rect width="510" height="430" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.8"/>
    <rect width="510" height="46" rx="12" fill="#231D16"/>
    <circle cx="26" cy="23" r="6" fill="#10B981"/>
    <text x="44" y="28" fill="#E7D3B0" font-size="12" font-weight="700" letter-spacing="0.5">SCIENCE SQUAD (DANKUNI, WB) • SMB STANDARD</text>
    <rect x="372" y="12" width="120" height="22" rx="11" fill="#10B981" fill-opacity="0.2"/>
    <text x="432" y="27" fill="#34D399" font-size="10" font-weight="700" text-anchor="middle">#1 GOOGLE MAPS</text>

    <!-- Row items -->
    <g transform="translate(24, 66)">
      <rect width="462" height="58" rx="8" fill="#141414" stroke="#8B5E3C" stroke-width="1.2"/>
      <text x="16" y="22" fill="#D4A373" font-size="10" font-weight="700">CALIBRATED CATEGORY HIERARCHY</text>
      <text x="16" y="42" fill="#34D399" font-size="13" font-weight="600">✓ Primary: Coaching Center + Focused Secondary Categories</text>
    </g>

    <g transform="translate(24, 136)">
      <rect width="462" height="68" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="22" fill="#D4A373" font-size="10" font-weight="700">STRUCTURED ACADEMIC SERVICE CATALOG</text>
      <text x="16" y="42" fill="#F8F8F8" font-size="12.5">✓ Class 7–12 Boards, JEE, NEET &amp; Spoken English</text>
      <text x="16" y="58" fill="#9CA3AF" font-size="11.5">   with clear batch schedules &amp; student intake details</text>
    </g>

    <g transform="translate(24, 216)">
      <rect width="462" height="68" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="22" fill="#D4A373" font-size="10" font-weight="700">1:1 WEBSITE &amp; LOCAL ENTITY ALIGNMENT</text>
      <text x="16" y="42" fill="#F8F8F8" font-size="12.5">✓ Dedicated academic website with matching Dankuni NAP,</text>
      <text x="16" y="58" fill="#9CA3AF" font-size="11.5">   course modules, and direct parent call/WhatsApp routing</text>
    </g>

    <g transform="translate(24, 296)">
      <rect width="462" height="58" rx="8" fill="#141414" stroke="#10B981" stroke-width="1.2"/>
      <text x="16" y="22" fill="#34D399" font-size="10" font-weight="700">VERIFIED REPUTATION &amp; GEMINI AI ELIGIBILITY</text>
      <text x="16" y="42" fill="#F8F8F8" font-size="12.5" font-weight="600">✓ 5.0★ Rating (30+ Authentic Reviews) • Passes ≥3.5★ AI Filter</text>
    </g>

    <rect x="24" y="368" width="462" height="42" rx="8" fill="#0F291E" stroke="#10B981" stroke-width="1"/>
    <text x="255" y="394" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="middle">RECORDED SNAPSHOT: #1 Google Maps Position &amp; Direct Admission Inquiries</text>
  </g>

  <!-- Bottom Caption -->
  <text x="600" y="618" fill="#9CA3AF" font-size="11" text-anchor="middle">Recorded client project snapshot from Spot My Business portfolio (/case-studies) • Science Squad, Dankuni, West Bengal</text>
</svg>
`;

// 5. Post 2 Hero: Google Maps SEO Storefront vs. Service-Area Business Diagram
const mapsStorefrontVsSabSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="300" cy="260" r="240" fill="#8B5E3C" fill-opacity="0.1"/>
  <circle cx="900" cy="260" r="240" fill="#10B981" fill-opacity="0.07"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • GOOGLE MAPS SEO ARCHITECTURE (2026)</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24.5" font-weight="700">Storefront Pin vs. Service-Area Boundary Configuration</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Matching your Google Business Profile location settings to how customers actually interact with your business</text>

  <!-- Left Panel: Storefront Model -->
  <g transform="translate(60, 148)">
    <rect width="510" height="405" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.6"/>
    <rect width="510" height="46" rx="12" fill="#231D16"/>
    <circle cx="26" cy="23" r="6" fill="#D4A373"/>
    <text x="44" y="28" fill="#E7D3B0" font-size="12" font-weight="700" letter-spacing="0.5">MODEL A: STOREFRONT &amp; FACILITY BUSINESS</text>
    <rect x="372" y="12" width="120" height="22" rx="11" fill="#8B5E3C" fill-opacity="0.3"/>
    <text x="432" y="27" fill="#E7D3B0" font-size="10" font-weight="700" text-anchor="middle">VISIBLE PIN</text>

    <!-- Visual Radar / Pin Box -->
    <g transform="translate(24, 64)">
      <rect width="462" height="104" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <circle cx="70" cy="52" r="36" fill="#8B5E3C" fill-opacity="0.15" stroke="#D4A373" stroke-dasharray="3 3"/>
      <circle cx="70" cy="52" r="18" fill="#8B5E3C" fill-opacity="0.3"/>
      <circle cx="70" cy="52" r="6" fill="#F8F8F8"/>
      <text x="130" y="32" fill="#D4A373" font-size="11" font-weight="700">PHYSICAL CUSTOMER DESTINATION</text>
      <text x="130" y="54" fill="#F8F8F8" font-size="13" font-weight="600">Customers travel to your premises</text>
      <text x="130" y="74" fill="#9CA3AF" font-size="11.5">Examples: Coaching Centers, Clinics, Retail, Workshops</text>
      <text x="130" y="91" fill="#34D399" font-size="11" font-weight="600">✓ Display full street address, floor &amp; landmark</text>
    </g>

    <!-- Technical Specs -->
    <g transform="translate(24, 182)">
      <rect width="462" height="60" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="23" fill="#9CA3AF" font-size="10" font-weight="700">MAP PIN &amp; SIGNAGE REQUIREMENT</text>
      <text x="16" y="43" fill="#E5E7EB" font-size="12">Rooftop entrance pin + permanent exterior signage photos</text>
    </g>

    <g transform="translate(24, 254)">
      <rect width="462" height="60" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="23" fill="#9CA3AF" font-size="10" font-weight="700">PRIMARY RANKING &amp; CONVERSION SIGNAL</text>
      <text x="16" y="43" fill="#E5E7EB" font-size="12">Immediate proximity radius + "Get Directions" tap velocity</text>
    </g>

    <rect x="24" y="328" width="462" height="54" rx="8" fill="#231D16" stroke="#8B5E3C" stroke-width="1"/>
    <text x="40" y="351" fill="#D4A373" font-size="10.5" font-weight="700">VERIFIED STOREFRONT BENCHMARK:</text>
    <text x="40" y="369" fill="#F8F8F8" font-size="12" font-weight="600">Science Squad (Dankuni, WB) • 5.0★ (30+) • #1 Google Maps</text>
  </g>

  <!-- Right Panel: Service-Area Business (SAB) Model -->
  <g transform="translate(630, 148)">
    <rect width="510" height="405" rx="12" fill="#1A1A1A" stroke="#10B981" stroke-width="1.6"/>
    <rect width="510" height="46" rx="12" fill="#13261F"/>
    <circle cx="26" cy="23" r="6" fill="#10B981"/>
    <text x="44" y="28" fill="#6EE7B7" font-size="12" font-weight="700" letter-spacing="0.5">MODEL B: SERVICE-AREA BUSINESS (SAB)</text>
    <rect x="356" y="12" width="136" height="22" rx="11" fill="#10B981" fill-opacity="0.2"/>
    <text x="424" y="27" fill="#34D399" font-size="10" font-weight="700" text-anchor="middle">BOUNDARY POLYGON</text>

    <!-- Visual Polygon / Zone Box -->
    <g transform="translate(24, 64)">
      <rect width="462" height="104" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <polygon points="42,26 96,20 110,58 84,86 36,78" fill="#10B981" fill-opacity="0.15" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4 2"/>
      <circle cx="72" cy="54" r="4" fill="#34D399"/>
      <text x="130" y="32" fill="#34D399" font-size="11" font-weight="700">ON-SITE DELIVERY AT CUSTOMER LOCATION</text>
      <text x="130" y="54" fill="#F8F8F8" font-size="13" font-weight="600">Your team travels to the client's address</text>
      <text x="130" y="74" fill="#9CA3AF" font-size="11.5">Examples: Packers &amp; Movers, Event Caterers, Home Spa</text>
      <text x="130" y="91" fill="#34D399" font-size="11" font-weight="600">✓ Up to 20 realistic local zones (≤2 hr drive radius)</text>
    </g>

    <!-- Technical Specs -->
    <g transform="translate(24, 182)">
      <rect width="462" height="60" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="23" fill="#9CA3AF" font-size="10" font-weight="700">ADDRESS VISIBILITY &amp; COMPLIANCE RULE</text>
      <text x="16" y="43" fill="#E5E7EB" font-size="12">Hide residential address if unstaffed; define contiguous PINs/cities</text>
    </g>

    <g transform="translate(24, 254)">
      <rect width="462" height="60" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="23" fill="#9CA3AF" font-size="10" font-weight="700">PRIMARY RANKING &amp; CONVERSION SIGNAL</text>
      <text x="16" y="43" fill="#E5E7EB" font-size="12">Website service-area pages + direct Phone / WhatsApp Quote CTR</text>
    </g>

    <rect x="24" y="328" width="462" height="54" rx="8" fill="#13261F" stroke="#10B981" stroke-width="1"/>
    <text x="40" y="351" fill="#34D399" font-size="10.5" font-weight="700">VERIFIED SAB BENCHMARKS:</text>
    <text x="40" y="369" fill="#F8F8F8" font-size="12" font-weight="600">Bharat Relocators (4.9★) &amp; Nayak Decorators Behala (4.8★)</text>
  </g>

  <!-- Bottom Signal Bar -->
  <rect x="60" y="572" width="1080" height="54" rx="10" fill="#181818" stroke="#2B2B2B"/>
  <text x="84" y="596" fill="#D4A373" font-size="11.5" font-weight="700">2026 GOOGLE MAPS SIGNALS:</text>
  <text x="260" y="596" fill="#F3F4F6" font-size="11.5">Verification Centroid Proximity • 15% Website On-Page Weight • 38% Gemini Local Review Weight • Zero Virtual Offices</text>
  <text x="84" y="614" fill="#9CA3AF" font-size="10.5">Aligned with Google Business Profile Address Guidelines, LocalBusiness Schema &amp; BrightLocal Service-Area Standards</text>
</svg>
`;

// 6. Post 2 Visual 1: Storefront vs. SAB Customer Conversion Flow
const storefrontVsSabFlowSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • OPERATIONAL CONVERSION PATHWAYS</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24" font-weight="700">How Searchers Convert on Google Maps: Storefront vs. Service-Area</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Real customer journey architecture from our documented client portfolio (/industries &amp; /case-studies)</text>

  <!-- Top Flow: Storefront (Science Squad Dankuni) -->
  <g transform="translate(60, 152)">
    <rect width="1080" height="205" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.5"/>
    <rect x="24" y="18" width="250" height="24" rx="6" fill="#8B5E3C" fill-opacity="0.25"/>
    <text x="36" y="34" fill="#E7D3B0" font-size="11" font-weight="700">PATHWAY 01 • STOREFRONT CAMPUS MODEL</text>
    <text x="290" y="34" fill="#F8F8F8" font-size="13" font-weight="700">Science Squad (Dankuni, West Bengal) — 5.0★ (30+ Reviews)</text>

    <!-- 4 Flow Nodes -->
    <g transform="translate(24, 58)">
      <rect width="235" height="122" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="24" fill="#D4A373" font-size="10" font-weight="700">1. LOCAL SEARCH QUERY</text>
      <text x="16" y="48" fill="#F8F8F8" font-size="12.5" font-weight="600">"JEE / NEET coaching</text>
      <text x="16" y="66" fill="#F8F8F8" font-size="12.5" font-weight="600">center in Dankuni"</text>
      <text x="16" y="94" fill="#9CA3AF" font-size="10.5">Parent/student searches</text>
      <text x="16" y="109" fill="#9CA3AF" font-size="10.5">within 5 km commuter belt</text>
    </g>

    <text x="271" y="122" fill="#D4A373" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <g transform="translate(284, 58)">
      <rect width="245" height="122" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="24" fill="#D4A373" font-size="10" font-weight="700">2. MAPS PIN VERIFICATION</text>
      <text x="16" y="48" fill="#F8F8F8" font-size="12.5" font-weight="600">Exact street pin + batch</text>
      <text x="16" y="66" fill="#F8F8F8" font-size="12.5" font-weight="600">hours &amp; classroom photos</text>
      <text x="16" y="94" fill="#9CA3AF" font-size="10.5">Confirms safe, accessible</text>
      <text x="16" y="109" fill="#9CA3AF" font-size="10.5">physical facility location</text>
    </g>

    <text x="541" y="122" fill="#D4A373" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <g transform="translate(554, 58)">
      <rect width="245" height="122" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="24" fill="#D4A373" font-size="10" font-weight="700">3. WEBSITE SYLLABUS CHECK</text>
      <text x="16" y="48" fill="#F8F8F8" font-size="12.5" font-weight="600">sciencesquadkolkata.in</text>
      <text x="16" y="66" fill="#F8F8F8" font-size="12.5" font-weight="600">Course explorer &amp; faculty</text>
      <text x="16" y="94" fill="#9CA3AF" font-size="10.5">1:1 NAP &amp; Class 7–12 / JEE</text>
      <text x="16" y="109" fill="#9CA3AF" font-size="10.5">batch timing synchronization</text>
    </g>

    <text x="811" y="122" fill="#34D399" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <g transform="translate(824, 58)">
      <rect width="232" height="122" rx="8" fill="#0F291E" stroke="#10B981" stroke-width="1.2"/>
      <text x="16" y="24" fill="#34D399" font-size="10" font-weight="700">4. STOREFRONT ACTION</text>
      <text x="16" y="48" fill="#F8F8F8" font-size="13" font-weight="700">Tap "Get Directions"</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="13" font-weight="700">&amp; Walk-In Admission</text>
      <text x="16" y="98" fill="#34D399" font-size="11" font-weight="700">#1 Google Maps Position</text>
    </g>
  </g>

  <!-- Bottom Flow: Service-Area Business (Bharat Relocators & Nayak Decorators) -->
  <g transform="translate(60, 382)">
    <rect width="1080" height="205" rx="12" fill="#1A1A1A" stroke="#10B981" stroke-width="1.5"/>
    <rect x="24" y="18" width="250" height="24" rx="6" fill="#10B981" fill-opacity="0.2"/>
    <text x="36" y="34" fill="#34D399" font-size="11" font-weight="700">PATHWAY 02 • SERVICE-AREA (SAB) MODEL</text>
    <text x="290" y="34" fill="#F8F8F8" font-size="13" font-weight="700">Bharat Relocators (Haltu, 4.9★) &amp; Nayak Decorators (Behala, 4.8★)</text>

    <!-- 4 Flow Nodes -->
    <g transform="translate(24, 58)">
      <rect width="235" height="122" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="24" fill="#34D399" font-size="10" font-weight="700">1. HYPERLOCAL INTENT QUERY</text>
      <text x="16" y="48" fill="#F8F8F8" font-size="12.5" font-weight="600">"packers movers Haltu" or</text>
      <text x="16" y="66" fill="#F8F8F8" font-size="12.5" font-weight="600">"caterer in Behala"</text>
      <text x="16" y="94" fill="#9CA3AF" font-size="10.5">Homeowner needs team to</text>
      <text x="16" y="109" fill="#9CA3AF" font-size="10.5">visit their residence/venue</text>
    </g>

    <text x="271" y="122" fill="#34D399" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <g transform="translate(284, 58)">
      <rect width="245" height="122" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="24" fill="#34D399" font-size="10" font-weight="700">2. COVERAGE &amp; TRUST CHECK</text>
      <text x="16" y="48" fill="#F8F8F8" font-size="12.5" font-weight="600">Verified South Kolkata zone</text>
      <text x="16" y="66" fill="#F8F8F8" font-size="12.5" font-weight="600">+ 300+ / 50+ real reviews</text>
      <text x="16" y="94" fill="#9CA3AF" font-size="10.5">Map Justification confirms</text>
      <text x="16" y="109" fill="#9CA3AF" font-size="10.5">specific neighborhood service</text>
    </g>

    <text x="541" y="122" fill="#34D399" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <g transform="translate(554, 58)">
      <rect width="245" height="122" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="24" fill="#34D399" font-size="10" font-weight="700">3. DEDICATED SERVICE URL</text>
      <text x="16" y="48" fill="#F8F8F8" font-size="12.5" font-weight="600">Route / catering menu page</text>
      <text x="16" y="66" fill="#F8F8F8" font-size="12.5" font-weight="600">with instant quote path</text>
      <text x="16" y="94" fill="#9CA3AF" font-size="10.5">Validates fleet, menu items</text>
      <text x="16" y="109" fill="#9CA3AF" font-size="10.5">&amp; transparent process</text>
    </g>

    <text x="811" y="122" fill="#34D399" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <g transform="translate(824, 58)">
      <rect width="232" height="122" rx="8" fill="#0F291E" stroke="#10B981" stroke-width="1.2"/>
      <text x="16" y="24" fill="#34D399" font-size="10" font-weight="700">4. SAB DIRECT ACTION</text>
      <text x="16" y="48" fill="#F8F8F8" font-size="13" font-weight="700">Tap "Call Now" or</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="13" font-weight="700">WhatsApp Quote Form</text>
      <text x="16" y="98" fill="#34D399" font-size="11" font-weight="700">High-Intent Phone Inquiries</text>
    </g>
  </g>

  <!-- Footer Note -->
  <text x="600" y="622" fill="#9CA3AF" font-size="11" text-anchor="middle">Spot My Business • Operational Business Model Taxonomy (/industries) • Recorded Client Portfolio Snapshots</text>
</svg>
`;

// 7. Post 3 Hero: 5-Step Local & Hyperlocal SEO Strategy Diagram
const localSeoFiveStepSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="600" cy="180" r="260" fill="#8B5E3C" fill-opacity="0.1"/>
  <circle cx="920" cy="480" r="220" fill="#10B981" fill-opacity="0.06"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • HYPERLOCAL &amp; LOCAL SEO ARCHITECTURE (2026)</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24.5" font-weight="700">The 5-Step Local SEO System: Website ↔ Google Maps ↔ Near Me Intent</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Building durable neighborhood search visibility across Kolkata and Indian markets without thin doorway pages</text>

  <!-- Central Hub Banner -->
  <g transform="translate(60, 148)">
    <rect width="1080" height="74" rx="10" fill="#1B1815" stroke="#8B5E3C" stroke-width="1.5"/>
    <text x="28" y="30" fill="#D4A373" font-size="11" font-weight="700" letter-spacing="1">CORE ARCHITECTURAL PRINCIPLE (WHITESPARK 2026 BENCHMARK)</text>
    <text x="28" y="54" fill="#F8F8F8" font-size="14" font-weight="600">Website On-Page Signals Drive 33% of Local Organic &amp; 15% of Local Pack Rankings — The Website Anchors Every Surface</text>
    <rect x="910" y="20" width="145" height="34" rx="8" fill="#10B981" fill-opacity="0.2"/>
    <text x="982" y="42" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">ANTI-DOORWAY</text>
  </g>

  <!-- 5-Step Horizontal Cards (y=244) -->
  <g transform="translate(60, 244)">
    <!-- Step 01 -->
    <g transform="translate(0, 0)">
      <rect width="204" height="295" rx="10" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.4"/>
      <rect x="16" y="18" width="58" height="24" rx="6" fill="#8B5E3C" fill-opacity="0.25"/>
      <text x="45" y="34" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STEP 01</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">Local Intent &amp;</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Model Audit</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">Map real neighborhood</text>
      <text x="16" y="136" fill="#CFCFCF" font-size="11.5">phrases ("in Behala",</text>
      <text x="16" y="154" fill="#CFCFCF" font-size="11.5">"near Haltu", "Dankuni")</text>
      <text x="16" y="172" fill="#CFCFCF" font-size="11.5">&amp; buyer urgency.</text>
      <rect x="16" y="228" width="172" height="48" rx="6" fill="#141414" stroke="#2B2B2B"/>
      <text x="26" y="248" fill="#D4A373" font-size="10" font-weight="700">FOCUS:</text>
      <text x="26" y="264" fill="#9CA3AF" font-size="10.5">Hyperlocal vs. City-Wide</text>
    </g>

    <!-- Step 02 -->
    <g transform="translate(219, 0)">
      <rect width="204" height="295" rx="10" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.4"/>
      <rect x="16" y="18" width="58" height="24" rx="6" fill="#8B5E3C" fill-opacity="0.25"/>
      <text x="45" y="34" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STEP 02</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">Anti-Doorway</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Service Pages</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">Create distinct pages</text>
      <text x="16" y="136" fill="#CFCFCF" font-size="11.5">for genuine corridors</text>
      <text x="16" y="154" fill="#CFCFCF" font-size="11.5">with real landmarks,</text>
      <text x="16" y="172" fill="#CFCFCF" font-size="11.5">menus &amp; logistics.</text>
      <rect x="16" y="228" width="172" height="48" rx="6" fill="#141414" stroke="#2B2B2B"/>
      <text x="26" y="248" fill="#34D399" font-size="10" font-weight="700">PROOF:</text>
      <text x="26" y="264" fill="#9CA3AF" font-size="10.5">Nayak &amp; Republic URLs</text>
    </g>

    <!-- Step 03 -->
    <g transform="translate(438, 0)">
      <rect width="204" height="295" rx="10" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.4"/>
      <rect x="16" y="18" width="58" height="24" rx="6" fill="#262626"/>
      <text x="45" y="34" fill="#D4A373" font-size="10.5" font-weight="700" text-anchor="middle">STEP 03</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">Internal Links &amp;</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Contact Paths</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">Connect hub-and-spoke</text>
      <text x="16" y="136" fill="#CFCFCF" font-size="11.5">service pages to friction-</text>
      <text x="16" y="154" fill="#CFCFCF" font-size="11.5">free Call, WhatsApp &amp;</text>
      <text x="16" y="172" fill="#CFCFCF" font-size="11.5">quote inquiry forms.</text>
      <rect x="16" y="228" width="172" height="48" rx="6" fill="#141414" stroke="#2B2B2B"/>
      <text x="26" y="248" fill="#D4A373" font-size="10" font-weight="700">SCHEMA:</text>
      <text x="26" y="264" fill="#9CA3AF" font-size="10.5">Service + areaServed</text>
    </g>

    <!-- Step 04 -->
    <g transform="translate(657, 0)">
      <rect width="204" height="295" rx="10" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.4"/>
      <rect x="16" y="18" width="58" height="24" rx="6" fill="#262626"/>
      <text x="45" y="34" fill="#D4A373" font-size="10.5" font-weight="700" text-anchor="middle">STEP 04</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">NAP Symmetry &amp;</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Indian Citations</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">1:1 character match</text>
      <text x="16" y="136" fill="#CFCFCF" font-size="11.5">across website, GBP &amp;</text>
      <text x="16" y="154" fill="#CFCFCF" font-size="11.5">trusted Indian business</text>
      <text x="16" y="172" fill="#CFCFCF" font-size="11.5">directories (29% AI wt).</text>
      <rect x="16" y="228" width="172" height="48" rx="6" fill="#141414" stroke="#2B2B2B"/>
      <text x="26" y="248" fill="#34D399" font-size="10" font-weight="700">TRUST:</text>
      <text x="26" y="264" fill="#9CA3AF" font-size="10.5">Zero Automated Blasts</text>
    </g>

    <!-- Step 05 -->
    <g transform="translate(876, 0)">
      <rect width="204" height="295" rx="10" fill="#1A1A1A" stroke="#10B981" stroke-width="1.4"/>
      <rect x="16" y="18" width="58" height="24" rx="6" fill="#10B981" fill-opacity="0.2"/>
      <text x="45" y="34" fill="#34D399" font-size="10.5" font-weight="700" text-anchor="middle">STEP 05</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">Search Console</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Refinement</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">Track real neighborhood</text>
      <text x="16" y="136" fill="#CFCFCF" font-size="11.5">query impressions, clicks</text>
      <text x="16" y="154" fill="#CFCFCF" font-size="11.5">&amp; review themes to</text>
      <text x="16" y="172" fill="#CFCFCF" font-size="11.5">refine pages quarterly.</text>
      <rect x="16" y="228" width="172" height="48" rx="6" fill="#141414" stroke="#2B2B2B"/>
      <text x="26" y="248" fill="#34D399" font-size="10" font-weight="700">TELEMETRY:</text>
      <text x="26" y="264" fill="#9CA3AF" font-size="10.5">1st-Party GSC Data</text>
    </g>
  </g>

  <!-- Bottom Bar -->
  <rect x="60" y="562" width="1080" height="62" rx="10" fill="#181818" stroke="#2B2B2B"/>
  <text x="84" y="587" fill="#D4A373" font-size="11.5" font-weight="700">KOLKATA &amp; PAN-INDIA COVERAGE:</text>
  <text x="295" y="587" fill="#F3F4F6" font-size="11.5">Santoshpur HQ • Behala • Haltu • Salt Lake • Dankuni • Delhi NCR • Mumbai • Bengaluru • 20 Verified Markets</text>
  <text x="84" y="607" fill="#9CA3AF" font-size="10.5">Spot My Business (/services/local-seo &amp; /locations) • Remote Engineering from Middle Rd, Sen Para, Santoshpur, Kolkata 700075</text>
</svg>
`;

// 8. Post 3 Visual 1: Authentic Hyperlocal Page vs. Thin Doorway Page
const authenticVsDoorwaySvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Glows -->
  <circle cx="300" cy="340" r="240" fill="#EF4444" fill-opacity="0.05"/>
  <circle cx="900" cy="340" r="260" fill="#10B981" fill-opacity="0.07"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • ANTI-DOORWAY ARCHITECTURE STANDARD</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24" font-weight="700">Thin Programmatic Doorway Page vs. Authentic Hyperlocal Landing Page</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Why Google demotes mass-duplicated city swaps—and how real neighborhood context wins "Near Me" searches</text>

  <!-- Left Panel: Thin Doorway Spam -->
  <g transform="translate(60, 150)">
    <rect width="510" height="430" rx="12" fill="#1A1A1A" stroke="#3F2323" stroke-width="1.5"/>
    <rect width="510" height="46" rx="12" fill="#261919"/>
    <circle cx="26" cy="23" r="6" fill="#EF4444"/>
    <text x="44" y="28" fill="#FCA5A5" font-size="12" font-weight="700" letter-spacing="0.5">THIN DOORWAY PAGE (GOOGLE SPAM POLICY VIOLATION)</text>

    <g transform="translate(24, 66)">
      <rect width="462" height="62" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#9CA3AF" font-size="10" font-weight="700">URL &amp; TEMPLATE PATTERN</text>
      <text x="16" y="42" fill="#F87171" font-size="12" font-weight="600">✗ 150 cloned URLs (/best-service-in-[city-name])</text>
      <text x="16" y="56" fill="#9CA3AF" font-size="10.5">   with identical paragraphs and swapped city tokens</text>
    </g>

    <g transform="translate(24, 140)">
      <rect width="462" height="62" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#9CA3AF" font-size="10" font-weight="700">LOCAL OPERATIONAL CONTEXT</text>
      <text x="16" y="42" fill="#E5E7EB" font-size="12">✗ Zero local landmarks, zero real project history,</text>
      <text x="16" y="56" fill="#9CA3AF" font-size="10.5">   and unverified claims of "local branch offices"</text>
    </g>

    <g transform="translate(24, 214)">
      <rect width="462" height="62" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#9CA3AF" font-size="10" font-weight="700">SCHEMA &amp; GBP ALIGNMENT</text>
      <text x="16" y="42" fill="#E5E7EB" font-size="12">✗ Fake LocalBusiness addresses in cities where</text>
      <text x="16" y="56" fill="#9CA3AF" font-size="10.5">   the business has no physical staff or signage</text>
    </g>

    <g transform="translate(24, 288)">
      <rect width="462" height="62" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#9CA3AF" font-size="10" font-weight="700">GSC &amp; USER BEHAVIOR OUTCOME</text>
      <text x="16" y="42" fill="#F87171" font-size="12">✗ Flagged as "Crawled - currently not indexed"</text>
      <text x="16" y="56" fill="#9CA3AF" font-size="10.5">   or demoted during Google Core &amp; Spam updates</text>
    </g>

    <rect x="24" y="366" width="462" height="44" rx="8" fill="#261919"/>
    <text x="255" y="393" fill="#FCA5A5" font-size="11.5" font-weight="700" text-anchor="middle">RESULT: Zero sustainable traffic &amp; domain-wide trust decay</text>
  </g>

  <!-- Right Panel: Authentic Hyperlocal Page (SMB Standard) -->
  <g transform="translate(630, 150)">
    <rect width="510" height="430" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.8"/>
    <rect width="510" height="46" rx="12" fill="#231D16"/>
    <circle cx="26" cy="23" r="6" fill="#10B981"/>
    <text x="44" y="28" fill="#E7D3B0" font-size="12" font-weight="700" letter-spacing="0.5">AUTHENTIC HYPERLOCAL PAGE (SMB VERIFIED STANDARD)</text>

    <g transform="translate(24, 66)">
      <rect width="462" height="62" rx="8" fill="#141414" stroke="#8B5E3C" stroke-width="1.2"/>
      <text x="16" y="22" fill="#D4A373" font-size="10" font-weight="700">VERIFIED CLIENT URL ARCHITECTURE</text>
      <text x="16" y="42" fill="#34D399" font-size="11.5" font-weight="600">✓ nayakcaterer.com/kolkata/caterers-in-behala</text>
      <text x="16" y="56" fill="#34D399" font-size="11.5" font-weight="600">✓ republicpackers.com/kolkata-packers-movers-west-bengal</text>
    </g>

    <g transform="translate(24, 140)">
      <rect width="462" height="62" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="22" fill="#D4A373" font-size="10" font-weight="700">GENUINE NEIGHBORHOOD &amp; ROUTE PROOF</text>
      <text x="16" y="42" fill="#F8F8F8" font-size="12">✓ Specific catering menus, transit corridors, society</text>
      <text x="16" y="56" fill="#9CA3AF" font-size="10.5">   loading logistics, and transparent service scope</text>
    </g>

    <g transform="translate(24, 214)">
      <rect width="462" height="62" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="22" fill="#D4A373" font-size="10" font-weight="700">HONEST SCHEMA &amp; REMOTE DISCLOSURE</text>
      <text x="16" y="42" fill="#F8F8F8" font-size="12">✓ Service schema with areaServed (City/State) tied</text>
      <text x="16" y="56" fill="#9CA3AF" font-size="10.5">   to verified headquarters — zero fake branch pins</text>
    </g>

    <g transform="translate(24, 288)">
      <rect width="462" height="62" rx="8" fill="#141414" stroke="#10B981" stroke-width="1.2"/>
      <text x="16" y="22" fill="#34D399" font-size="10" font-weight="700">RECORDED CLIENT SNAPSHOT OUTCOMES</text>
      <text x="16" y="42" fill="#F8F8F8" font-size="12" font-weight="600">✓ Nayak Decorators (4.8★, 50+) • #1 Near Me Searches</text>
      <text x="16" y="56" fill="#F8F8F8" font-size="12" font-weight="600">✓ Republic Packers (4.7★, 600+) • Top 10 Movers Kolkata</text>
    </g>

    <rect x="24" y="366" width="462" height="44" rx="8" fill="#0F291E" stroke="#10B981" stroke-width="1"/>
    <text x="255" y="393" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="middle">RESULT: High-intent neighborhood calls &amp; AI Overview citations</text>
  </g>

  <!-- Bottom Caption -->
  <text x="600" y="618" fill="#9CA3AF" font-size="11" text-anchor="middle">Recorded client project snapshots from Spot My Business portfolio (/case-studies) • Anti-Doorway Local SEO Standard</text>
</svg>
`;

// 9. Post 4 Hero: GEO vs. AEO vs. Traditional SEO Architecture (2026)
const geoVsAeoVsSeoSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="260" cy="340" r="220" fill="#8B5E3C" fill-opacity="0.09"/>
  <circle cx="600" cy="340" r="220" fill="#D4A373" fill-opacity="0.08"/>
  <circle cx="940" cy="340" r="240" fill="#10B981" fill-opacity="0.08"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • AI SEARCH &amp; ENTITY ENGINEERING (2026)</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="25" font-weight="700">Traditional SEO vs. Answer Engine (AEO) vs. Generative Engine (GEO)</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">How crawler indexation, direct snippet extraction, and multi-source entity corroboration reinforce one another</text>

  <!-- Column 1: Traditional SEO -->
  <g transform="translate(60, 152)">
    <rect width="340" height="390" rx="12" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.5"/>
    <rect width="340" height="46" rx="12" fill="#222222"/>
    <text x="24" y="29" fill="#E7D3B0" font-size="12" font-weight="700" letter-spacing="1">01 • TRADITIONAL SEO (FOUNDATION)</text>

    <g transform="translate(20, 64)">
      <rect width="300" height="66" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="14" y="22" fill="#D4A373" font-size="10" font-weight="700">PRIMARY MECHANISM</text>
      <text x="14" y="42" fill="#F8F8F8" font-size="12.5" font-weight="600">Crawler Indexation &amp; Blue-Link Ranking</text>
      <text x="14" y="57" fill="#9CA3AF" font-size="10.5">Google Search, Bing, Google Maps 3-Pack</text>
    </g>

    <g transform="translate(20, 142)">
      <rect width="300" height="78" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="14" y="22" fill="#D4A373" font-size="10" font-weight="700">CORE TECHNICAL SIGNALS</text>
      <text x="14" y="42" fill="#E5E7EB" font-size="11.5">• Pre-rendered HTML &amp; XML sitemaps</text>
      <text x="14" y="58" fill="#E5E7EB" font-size="11.5">• Dedicated service &amp; location URLs</text>
      <text x="14" y="72" fill="#E5E7EB" font-size="11.5">• Core Web Vitals (LCP, INP, CLS)</text>
    </g>

    <g transform="translate(20, 232)">
      <rect width="300" height="72" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="14" y="22" fill="#D4A373" font-size="10" font-weight="700">WHY AI ENGINES DEPEND ON IT</text>
      <text x="14" y="42" fill="#CFCFCF" font-size="11">ChatGPT &amp; Perplexity RAG pipelines</text>
      <text x="14" y="58" fill="#CFCFCF" font-size="11">retrieve top-ranked organic search URLs</text>
    </g>

    <rect x="20" y="320" width="300" height="48" rx="8" fill="#1F1B17" stroke="#8B5E3C"/>
    <text x="170" y="348" fill="#E7D3B0" font-size="11.5" font-weight="700" text-anchor="middle">KPI: Impressions, Clicks &amp; Local Calls</text>
  </g>

  <!-- Column 2: Answer Engine Optimization (AEO) -->
  <g transform="translate(430, 152)">
    <rect width="340" height="390" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.6"/>
    <rect width="340" height="46" rx="12" fill="#241D16"/>
    <text x="24" y="29" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="1">02 • ANSWER ENGINE (AEO)</text>

    <g transform="translate(20, 64)">
      <rect width="300" height="66" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="14" y="22" fill="#D4A373" font-size="10" font-weight="700">PRIMARY MECHANISM</text>
      <text x="14" y="42" fill="#F8F8F8" font-size="12.5" font-weight="600">Direct Passage &amp; Q&amp;A Extraction</text>
      <text x="14" y="57" fill="#9CA3AF" font-size="10.5">Featured Snippets, PAA, Voice Assistants</text>
    </g>

    <g transform="translate(20, 142)">
      <rect width="300" height="78" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="14" y="22" fill="#D4A373" font-size="10" font-weight="700">CORE TECHNICAL SIGNALS</text>
      <text x="14" y="42" fill="#E5E7EB" font-size="11.5">• Question-phrased H2/H3 subheadings</text>
      <text x="14" y="58" fill="#E5E7EB" font-size="11.5">• 40–55 word Quick Answer blocks</text>
      <text x="14" y="72" fill="#E5E7EB" font-size="11.5">• Semantic HTML tables &amp; checklists</text>
    </g>

    <g transform="translate(20, 232)">
      <rect width="300" height="72" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="14" y="22" fill="#D4A373" font-size="10" font-weight="700">WHY AI ENGINES DEPEND ON IT</text>
      <text x="14" y="42" fill="#CFCFCF" font-size="11">Self-contained definitions &amp; tables are</text>
      <text x="14" y="58" fill="#CFCFCF" font-size="11">quoted verbatim in AI Overviews</text>
    </g>

    <rect x="20" y="320" width="300" height="48" rx="8" fill="#1F1B17" stroke="#8B5E3C"/>
    <text x="170" y="348" fill="#E7D3B0" font-size="11.5" font-weight="700" text-anchor="middle">KPI: Snippet Share &amp; Zero-Click Authority</text>
  </g>

  <!-- Column 3: Generative Engine Optimization (GEO) -->
  <g transform="translate(800, 152)">
    <rect width="340" height="390" rx="12" fill="#1A1A1A" stroke="#10B981" stroke-width="1.8"/>
    <rect width="340" height="46" rx="12" fill="#12271F"/>
    <text x="24" y="29" fill="#34D399" font-size="12" font-weight="700" letter-spacing="1">03 • GENERATIVE ENGINE (GEO)</text>

    <g transform="translate(20, 64)">
      <rect width="300" height="66" rx="8" fill="#141414" stroke="#10B981" stroke-width="1"/>
      <text x="14" y="22" fill="#34D399" font-size="10" font-weight="700">PRIMARY MECHANISM</text>
      <text x="14" y="42" fill="#F8F8F8" font-size="12.5" font-weight="600">Multi-Source Entity Synthesis (RAG)</text>
      <text x="14" y="57" fill="#9CA3AF" font-size="10.5">ChatGPT, Google Gemini, Perplexity, Claude</text>
    </g>

    <g transform="translate(20, 142)">
      <rect width="300" height="78" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="14" y="22" fill="#34D399" font-size="10" font-weight="700">CORE TECHNICAL SIGNALS</text>
      <text x="14" y="42" fill="#E5E7EB" font-size="11.5">• JSON-LD Entity Graph + sameAs links</text>
      <text x="14" y="58" fill="#E5E7EB" font-size="11.5">• Verified NAP &amp; ≥3.5★ Google Reviews</text>
      <text x="14" y="72" fill="#E5E7EB" font-size="11.5">• Machine-readable /llms.txt v2 index</text>
    </g>

    <g transform="translate(20, 232)">
      <rect width="300" height="72" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="14" y="22" fill="#34D399" font-size="10" font-weight="700">HOW AI MODELS CORROBORATE</text>
      <text x="14" y="42" fill="#CFCFCF" font-size="11">Cross-checks website facts against GBP,</text>
      <text x="14" y="58" fill="#CFCFCF" font-size="11">directories (29%), and reviews (38%)</text>
    </g>

    <rect x="20" y="320" width="300" height="48" rx="8" fill="#0F291E" stroke="#10B981"/>
    <text x="170" y="348" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="middle">KPI: Brand Citations &amp; AI Referral Visits</text>
  </g>

  <!-- Bottom Bar -->
  <rect x="60" y="562" width="1080" height="62" rx="10" fill="#181818" stroke="#2B2B2B"/>
  <text x="84" y="587" fill="#D4A373" font-size="11.5" font-weight="700">UNIFIED SMB ARCHITECTURE:</text>
  <text x="275" y="587" fill="#F3F4F6" font-size="11.5">AI Search Optimization does not replace SEO or GBP — it unifies them into a single machine-verifiable entity graph.</text>
  <text x="84" y="607" fill="#9CA3AF" font-size="10.5">Spot My Business (/services/ai-search-optimization) • Santoshpur, Kolkata HQ • Standards-Based Entity &amp; Schema Engineering</text>
</svg>
`;

// 10. Post 4 Visual 1: 2026 Generative AI Engine Weighting Study & 3.5-Star Gate
const generativeAiWeightsSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="300" cy="300" r="240" fill="#8B5E3C" fill-opacity="0.08"/>
  <circle cx="900" cy="340" r="250" fill="#10B981" fill-opacity="0.08"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">EMPIRICAL RAG BENCHMARK • 13,604 QUERIES ANALYZED (FIRST PAGE SAGE OCT 2026)</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24" font-weight="700">How ChatGPT, Google Gemini &amp; Claude Select Brand Recommendations</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Signal weight distribution across major AI answer engines and why local businesses below 3.5★ are filtered out</text>

  <!-- Left Panel: AI Engine Signal Breakdown -->
  <g transform="translate(60, 150)">
    <rect width="630" height="430" rx="12" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.5"/>
    <text x="24" y="34" fill="#E7D3B0" font-size="13" font-weight="700" letter-spacing="0.5">2026 GENERATIVE ENGINE RETRIEVAL WEIGHTS BY PLATFORM</text>

    <!-- ChatGPT Row -->
    <g transform="translate(24, 54)">
      <rect width="582" height="104" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#34D399" font-size="12" font-weight="700">1. ChatGPT (52.1% AI Search Share) — Bing / Web RAG Retrieval</text>
      <text x="16" y="46" fill="#E5E7EB" font-size="11.5">• Scans Top 5–10 organic search results for real-time grounding</text>
      <text x="16" y="66" fill="#CFCFCF" font-size="11">• Weights: Authority &amp; List Mentions (41%) | Website Content &amp; Schema (32%) | Reviews &amp; Trust (27%)</text>
      <rect x="16" y="78" width="238" height="14" rx="4" fill="#10B981"/>
      <rect x="258" y="78" width="186" height="14" rx="4" fill="#D4A373"/>
      <rect x="448" y="78" width="118" height="14" rx="4" fill="#8B5E3C"/>
    </g>

    <!-- Google Gemini Local Row -->
    <g transform="translate(24, 174)">
      <rect width="582" height="114" rx="8" fill="#141414" stroke="#8B5E3C" stroke-width="1.4"/>
      <text x="16" y="24" fill="#D4A373" font-size="12" font-weight="700">2. Google Gemini Local &amp; AI Overviews (26.9% Share) — Google Index + GBP</text>
      <text x="16" y="46" fill="#F8F8F8" font-size="11.5" font-weight="600">• Local Queries: 38% Local Reviews | 29% Directories &amp; Citations | 22% Website Authority | 11% Social</text>
      <text x="16" y="66" fill="#CFCFCF" font-size="11">• General B2B Queries: 38% Website Content &amp; Schema | 36% Authority &amp; Citations | 26% Reputation</text>
      <rect x="16" y="82" width="220" height="16" rx="4" fill="#10B981"/>
      <text x="26" y="94" fill="#06281E" font-size="9.5" font-weight="800">38% LOCAL REVIEWS</text>
      <rect x="240" y="82" width="168" height="16" rx="4" fill="#D4A373"/>
      <text x="250" y="94" fill="#1A120B" font-size="9.5" font-weight="800">29% CITATIONS</text>
      <rect x="412" y="82" width="154" height="16" rx="4" fill="#8B5E3C"/>
      <text x="422" y="94" fill="#F8F8F8" font-size="9.5" font-weight="700">33% WEB + SOCIAL</text>
    </g>

    <!-- Claude AI Row -->
    <g transform="translate(24, 304)">
      <rect width="582" height="104" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#E7D3B0" font-size="12" font-weight="700">3. Claude AI (10.6% Share) — Brave Search Live RAG Grounding</text>
      <text x="16" y="46" fill="#E5E7EB" font-size="11.5">• Triggers live Brave Search retrieval on 67%–81% of commercial prompts</text>
      <text x="16" y="66" fill="#CFCFCF" font-size="11">• 79%–87% citation overlap with top organic search pages &amp; structured comparison tables</text>
      <rect x="16" y="80" width="460" height="12" rx="4" fill="#D4A373"/>
      <text x="486" y="90" fill="#D4A373" font-size="10" font-weight="700">79–87% OVERLAP</text>
    </g>
  </g>

  <!-- Right Panel: Gemini 3.5-Star Gate & Client Snapshots -->
  <g transform="translate(714, 150)">
    <rect width="426" height="430" rx="12" fill="#1A1A1A" stroke="#10B981" stroke-width="1.6"/>
    <rect width="426" height="48" rx="12" fill="#12271F"/>
    <text x="24" y="30" fill="#34D399" font-size="12" font-weight="700" letter-spacing="0.5">CRITICAL FILTER: GEMINI ≥3.5★ RATING CUTOFF</text>

    <!-- Exclusion Warning Box -->
    <g transform="translate(22, 66)">
      <rect width="382" height="92" rx="8" fill="#261919" stroke="#EF4444" stroke-width="1.2"/>
      <text x="16" y="24" fill="#FCA5A5" font-size="11" font-weight="700">BELOW 3.5 STARS = AUTOMATIC EXCLUSION</text>
      <text x="16" y="46" fill="#E5E7EB" font-size="11.5">Gemini filters out local businesses with a Google</text>
      <text x="16" y="64" fill="#E5E7EB" font-size="11.5">rating under 3.5★ from AI recommendations,</text>
      <text x="16" y="80" fill="#FCA5A5" font-size="11" font-weight="600">even when their website ranks on Page 1.</text>
    </g>

    <!-- Verified SMB Client Benchmarks -->
    <g transform="translate(22, 176)">
      <rect width="382" height="230" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="16" y="26" fill="#D4A373" font-size="10.5" font-weight="700" letter-spacing="0.5">RECORDED SMB CLIENT REPUTATION SNAPSHOTS</text>

      <rect x="16" y="40" width="350" height="38" rx="6" fill="#1B1B1B"/>
      <text x="28" y="64" fill="#F8F8F8" font-size="11.5" font-weight="600">Science Squad (Dankuni)</text>
      <text x="352" y="64" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="end">5.0★ (30+ Reviews)</text>

      <rect x="16" y="86" width="350" height="38" rx="6" fill="#1B1B1B"/>
      <text x="28" y="110" fill="#F8F8F8" font-size="11.5" font-weight="600">Bharat Relocators (Haltu)</text>
      <text x="352" y="110" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="end">4.9★ (300+ Reviews)</text>

      <rect x="16" y="132" width="350" height="38" rx="6" fill="#1B1B1B"/>
      <text x="28" y="156" fill="#F8F8F8" font-size="11.5" font-weight="600">Nayak Decorators (Behala)</text>
      <text x="352" y="156" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="end">4.8★ (50+ Reviews)</text>

      <rect x="16" y="178" width="350" height="38" rx="6" fill="#1B1B1B"/>
      <text x="28" y="202" fill="#F8F8F8" font-size="11.5" font-weight="600">Republic Packers &amp; Movers</text>
      <text x="352" y="202" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="end">4.7★ (600+ Reviews)</text>
    </g>
  </g>

  <!-- Footer Caption -->
  <text x="600" y="618" fill="#9CA3AF" font-size="11" text-anchor="middle">Data Source: First Page Sage Generative Engine Optimization Study (Oct 2026) &amp; Recorded Spot My Business Client Snapshots (/case-studies)</text>
</svg>
`;

// 11. Article 03 Hero: 2026 Website Development Price Comparison in India
const webDevCostIndiaSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="240" cy="300" r="220" fill="#8B5E3C" fill-opacity="0.09"/>
  <circle cx="960" cy="340" r="240" fill="#7B8E77" fill-opacity="0.1"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • 2026 INDIA WEB ENGINEERING COST BENCHMARK</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="25" font-weight="700">Website Development Price Comparison in India (2026): DIY vs. Freelancer vs. Agency</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Verified 2026 INR tiers across 49 vendor rate cards, SaaS checkouts &amp; agency audits (excl. 18% GST under SAC 998314)</text>

  <!-- 4 Tier Cards (y=152) -->
  <g transform="translate(60, 152)">
    <!-- Card 1: DIY -->
    <g transform="translate(0, 0)">
      <rect width="256" height="360" rx="12" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.5"/>
      <rect width="256" height="44" rx="12" fill="#222222"/>
      <text x="20" y="28" fill="#E7D3B0" font-size="11.5" font-weight="700">01 • DIY BUILDERS</text>
      <text x="20" y="76" fill="#F8F8F8" font-size="22" font-weight="700">₹1.7k – ₹19k/yr</text>
      <text x="20" y="98" fill="#9CA3AF" font-size="11">Entry plans; up to ₹76.8k+/yr</text>
      <text x="20" y="113" fill="#9CA3AF" font-size="11">with Shopify Basic + lean apps</text>
      <line x1="20" y1="132" x2="236" y2="132" stroke="#2B2B2B"/>
      <text x="20" y="156" fill="#D4A373" font-size="10" font-weight="700">VERIFIED 2026 PLATFORMS</text>
      <text x="20" y="178" fill="#E5E7EB" font-size="11.5">• Shopify Basic: ₹1,499/mo*</text>
      <text x="20" y="198" fill="#E5E7EB" font-size="11.5">• Webflow CMS: $25/mo*</text>
      <text x="20" y="218" fill="#E5E7EB" font-size="11.5">• WordPress.com: ₹160–640/mo</text>
      <text x="20" y="238" fill="#E5E7EB" font-size="11.5">• Wix: ₹199–₹1,599/mo (IN)</text>
      <rect x="20" y="290" width="216" height="48" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="32" y="311" fill="#D4A373" font-size="10" font-weight="700">BEST FOR:</text>
      <text x="32" y="328" fill="#CFCFCF" font-size="10.5">Solopreneurs &amp; MVP validation</text>
    </g>

    <!-- Card 2: Freelancer -->
    <g transform="translate(274, 0)">
      <rect width="256" height="360" rx="12" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.5"/>
      <rect width="256" height="44" rx="12" fill="#222222"/>
      <text x="20" y="28" fill="#E7D3B0" font-size="11.5" font-weight="700">02 • FREELANCERS</text>
      <text x="20" y="76" fill="#F8F8F8" font-size="22" font-weight="700">₹5k – ₹1.8L+</text>
      <text x="20" y="98" fill="#9CA3AF" font-size="11">Tier-2/3: ₹300–₹1,200/hr</text>
      <text x="20" y="113" fill="#9CA3AF" font-size="11">Metro Senior: ₹1,500–₹4,000/hr</text>
      <line x1="20" y1="132" x2="236" y2="132" stroke="#2B2B2B"/>
      <text x="20" y="156" fill="#D4A373" font-size="10" font-weight="700">SCOPE REALITY</text>
      <text x="20" y="178" fill="#E5E7EB" font-size="11.5">• Basic 5–8 pg: ₹10k–₹45k</text>
      <text x="20" y="198" fill="#E5E7EB" font-size="11.5">• Multi-page CMS: ₹25k–₹1.2L</text>
      <text x="20" y="218" fill="#E5E7EB" font-size="11.5">• Kolkata avg: ₹800–₹2,500/hr</text>
      <text x="20" y="238" fill="#FCA5A5" font-size="11.5">• Sub-₹10k skips SEO &amp; QA</text>
      <rect x="20" y="290" width="216" height="48" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="32" y="311" fill="#D4A373" font-size="10" font-weight="700">BEST FOR:</text>
      <text x="32" y="328" fill="#CFCFCF" font-size="10.5">Tightly scoped brochure sites</text>
    </g>

    <!-- Card 3: Small Boutique Agency -->
    <g transform="translate(548, 0)">
      <rect width="256" height="360" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.8"/>
      <rect width="256" height="44" rx="12" fill="#241D16"/>
      <text x="20" y="28" fill="#D4A373" font-size="11.5" font-weight="700">03 • BOUTIQUE AGENCY</text>
      <text x="20" y="76" fill="#F8F8F8" font-size="22" font-weight="700">₹40k – ₹5.0L</text>
      <text x="20" y="98" fill="#E7D3B0" font-size="11">5–15 Staff • ₹1,500–₹3,500/hr</text>
      <text x="20" y="113" fill="#9CA3AF" font-size="11">SMB sweet spot: ₹70k–₹2.0L</text>
      <line x1="20" y1="132" x2="236" y2="132" stroke="#2B2B2B"/>
      <text x="20" y="156" fill="#7B8E77" font-size="10" font-weight="700">WHAT IS INCLUDED</text>
      <text x="20" y="178" fill="#E5E7EB" font-size="11.5">• Custom UI/UX &amp; mobile QA</text>
      <text x="20" y="198" fill="#E5E7EB" font-size="11.5">• Technical SEO &amp; JSON-LD</text>
      <text x="20" y="218" fill="#E5E7EB" font-size="11.5">• Client-owned domain/code</text>
      <text x="20" y="238" fill="#E5E7EB" font-size="11.5">• Structured AMC (₹2k–15k/mo)</text>
      <rect x="20" y="290" width="216" height="48" rx="8" fill="#182319" stroke="#7B8E77"/>
      <text x="32" y="311" fill="#A3C49D" font-size="10" font-weight="700">BEST FOR:</text>
      <text x="32" y="328" fill="#F8F8F8" font-size="10.5">Local SMEs &amp; growing D2C</text>
    </g>

    <!-- Card 4: Mid-Sized Agency -->
    <g transform="translate(822, 0)">
      <rect width="258" height="360" rx="12" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.5"/>
      <rect width="258" height="44" rx="12" fill="#222222"/>
      <text x="20" y="28" fill="#E7D3B0" font-size="11.5" font-weight="700">04 • MID-SIZED AGENCY</text>
      <text x="20" y="76" fill="#F8F8F8" font-size="22" font-weight="700">₹1.5L – ₹35L+</text>
      <text x="20" y="98" fill="#9CA3AF" font-size="11">30–150 Staff • ₹2,500–₹5,500/hr</text>
      <text x="20" y="113" fill="#9CA3AF" font-size="11">Enterprise: up to ₹1Cr+</text>
      <line x1="20" y1="132" x2="238" y2="132" stroke="#2B2B2B"/>
      <text x="20" y="156" fill="#D4A373" font-size="10" font-weight="700">ENGINEERING SCOPE</text>
      <text x="20" y="178" fill="#E5E7EB" font-size="11.5">• Custom Next.js / React apps</text>
      <text x="20" y="198" fill="#E5E7EB" font-size="11.5">• ERP / CRM / API pipelines</text>
      <text x="20" y="218" fill="#E5E7EB" font-size="11.5">• High-SKU e-commerce</text>
      <text x="20" y="238" fill="#E5E7EB" font-size="11.5">• Dedicated SLAs &amp; DevOps</text>
      <rect x="20" y="290" width="218" height="48" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="32" y="311" fill="#D4A373" font-size="10" font-weight="700">BEST FOR:</text>
      <text x="32" y="328" fill="#CFCFCF" font-size="10.5">Funded SaaS &amp; B2B portals</text>
    </g>
  </g>

  <!-- Bottom Regional & GST Bar -->
  <rect x="60" y="538" width="1080" height="82" rx="10" fill="#181818" stroke="#2B2B2B"/>
  <text x="84" y="566" fill="#D4A373" font-size="11.5" font-weight="700">KOLKATA VS. TIER-1 METRO RATE GAP:</text>
  <text x="342" y="566" fill="#F8F8F8" font-size="11.5">Kolkata freelancers (₹800–₹2,500/hr) sit 38%–47% below Bengaluru/Mumbai/Delhi-NCR (₹1,500–₹4,000/hr).</text>
  <text x="84" y="590" fill="#A3C49D" font-size="11" font-weight="600">TAX &amp; TCO REMINDER:</text>
  <text x="225" y="590" fill="#CFCFCF" font-size="11">All registered agency invoices add 18% GST (SAC 998314). Always evaluate Year-1 Total Cost of Ownership (Domain + Hosting + AMC).</text>
  <text x="84" y="610" fill="#9CA3AF" font-size="10">*Annual billing base tariff before 18% GST • Source: Spot My Business 2026 India Web Pricing Research Synthesis (49 Sources)</text>
</svg>
`;

// 12. Article 03 Visual 1: Hidden Costs, 18% GST & Shopify 4.36% Fee Stacking + Year-1 TCO
const hiddenCostsTcoIndiaSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="300" cy="340" r="230" fill="#8B5E3C" fill-opacity="0.08"/>
  <circle cx="900" cy="340" r="240" fill="#7B8E77" fill-opacity="0.09"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">HIDDEN COST &amp; YEAR-1 TCO BREAKDOWN • INDIA 2026</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24.5" font-weight="700">Why Sticker Quotes Mislead: Year-1 TCO &amp; Shopify India Fee Stacking</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Exact arithmetic for an SMB WordPress build (₹60,000 base) vs. Shopify Basic prepaid order deductions in India</text>

  <!-- Left Panel: Illustrative Year-1 TCO on a ₹60,000 SMB Build -->
  <g transform="translate(60, 152)">
    <rect width="525" height="430" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.6"/>
    <rect width="525" height="46" rx="12" fill="#231D16"/>
    <text x="24" y="29" fill="#E7D3B0" font-size="12" font-weight="700">EXAMPLE 1: YEAR-1 TCO FOR A ₹60,000 CUSTOM SMB WEBSITE</text>

    <g transform="translate(22, 66)">
      <rect width="481" height="52" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#CFCFCF" font-size="11.5" font-weight="600">1. Custom SMB WordPress / CMS Base Build</text>
      <text x="465" y="22" fill="#F8F8F8" font-size="13" font-weight="700" text-anchor="end">₹60,000</text>
      <text x="16" y="40" fill="#9CA3AF" font-size="10.5">+ Mandatory 18% GST (SAC 998314 = ₹10,800) → ₹70,800 invoiced</text>
    </g>

    <g transform="translate(22, 128)">
      <rect width="481" height="52" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#CFCFCF" font-size="11.5" font-weight="600">2. Domain (.in / .com) + Reliable SMB Hosting (Yr 1)</text>
      <text x="465" y="22" fill="#D4A373" font-size="13" font-weight="700" text-anchor="end">₹3,200 – ₹20,000</text>
      <text x="16" y="40" fill="#9CA3AF" font-size="10.5">BigRock / GoDaddy domain + managed shared or cloud VPS</text>
    </g>

    <g transform="translate(22, 190)">
      <rect width="481" height="52" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#CFCFCF" font-size="11.5" font-weight="600">3. Premium Theme / Builder / Essential Plugin Licenses</text>
      <text x="465" y="22" fill="#D4A373" font-size="13" font-weight="700" text-anchor="end">₹3,000 – ₹20,000</text>
      <text x="16" y="40" fill="#9CA3AF" font-size="10.5">Annual renewals for security, backup, caching &amp; form plugins</text>
    </g>

    <g transform="translate(22, 252)">
      <rect width="481" height="52" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#CFCFCF" font-size="11.5" font-weight="600">4. Basic Annual Maintenance Contract (₹2k–₹5k/mo)</text>
      <text x="465" y="22" fill="#D4A373" font-size="13" font-weight="700" text-anchor="end">₹24,000 – ₹60,000</text>
      <text x="16" y="40" fill="#9CA3AF" font-size="10.5">Core updates, uptime checks, SSL &amp; malware patching</text>
    </g>

    <rect x="22" y="324" width="481" height="82" rx="10" fill="#182319" stroke="#7B8E77" stroke-width="1.4"/>
    <text x="40" y="352" fill="#A3C49D" font-size="11" font-weight="700" letter-spacing="0.5">TRUE YEAR-1 TOTAL COST OF OWNERSHIP (BEFORE COPYWRITING)</text>
    <text x="40" y="384" fill="#F8F8F8" font-size="22" font-weight="700">₹1,01,000 – ₹1,70,800</text>
    <text x="465" y="384" fill="#A3C49D" font-size="11.5" font-weight="700" text-anchor="end">1.7x – 2.8x Base Quote</text>
  </g>

  <!-- Right Panel: Shopify India Stacked Transaction Fee Anatomy -->
  <g transform="translate(615, 152)">
    <rect width="525" height="430" rx="12" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.5"/>
    <rect width="525" height="46" rx="12" fill="#261919"/>
    <text x="24" y="29" fill="#FCA5A5" font-size="12" font-weight="700">EXAMPLE 2: SHOPIFY BASIC PREPAID ORDER MATH IN INDIA (₹1,000)</text>

    <g transform="translate(22, 66)">
      <rect width="481" height="72" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#F8F8F8" font-size="12" font-weight="700">Why Fees Stack on Shopify India</text>
      <text x="16" y="44" fill="#CFCFCF" font-size="11">Shopify Payments is unavailable in India — stores pay Shopify's</text>
      <text x="16" y="60" fill="#CFCFCF" font-size="11">3rd-party fee PLUS domestic gateway charges (Razorpay / Cashfree).</text>
    </g>

    <g transform="translate(22, 152)">
      <rect width="481" height="52" rx="8" fill="#141414" stroke="#3F2323"/>
      <text x="16" y="22" fill="#FCA5A5" font-size="11.5" font-weight="600">Shopify Basic 3rd-Party Transaction Fee (2.0%)</text>
      <text x="465" y="22" fill="#FCA5A5" font-size="13" font-weight="700" text-anchor="end">- ₹20.00</text>
      <text x="16" y="40" fill="#9CA3AF" font-size="10.5">Drops to 1.0% on Grow (₹5,599/mo) &amp; 0.6% on Advanced (₹22,680/mo)</text>
    </g>

    <g transform="translate(22, 214)">
      <rect width="481" height="52" rx="8" fill="#141414" stroke="#3F2323"/>
      <text x="16" y="22" fill="#FCA5A5" font-size="11.5" font-weight="600">Indian Payment Gateway (~2.0% + 18% GST = ~2.36%)</text>
      <text x="465" y="22" fill="#FCA5A5" font-size="13" font-weight="700" text-anchor="end">- ₹23.60</text>
      <text x="16" y="40" fill="#9CA3AF" font-size="10.5">Total stacked deduction: 4.36% per ₹1,000 prepaid order (₹956.40 net)</text>
    </g>

    <g transform="translate(22, 276)">
      <rect width="481" height="52" rx="8" fill="#141414" stroke="#8B5E3C"/>
      <text x="16" y="22" fill="#D4A373" font-size="11.5" font-weight="600">Monthly Base + Paid Apps Reality Check</text>
      <text x="465" y="22" fill="#E7D3B0" font-size="13" font-weight="700" text-anchor="end">₹6,400+/mo</text>
      <text x="16" y="40" fill="#9CA3AF" font-size="10.5">₹1,499 base + 18% GST + domain + 3 essential paid Shopify apps</text>
    </g>

    <rect x="22" y="342" width="481" height="64" rx="10" fill="#1F1B17" stroke="#8B5E3C"/>
    <text x="38" y="368" fill="#D4A373" font-size="11" font-weight="700">BREAK-EVEN INSIGHT (BASIC → GROW UPGRADE):</text>
    <text x="38" y="390" fill="#F8F8F8" font-size="11.5">Upgrading to Grow pays for itself above ~₹4.1L/mo prepaid sales (yearly).</text>
  </g>

  <!-- Footer -->
  <text x="600" y="618" fill="#9CA3AF" font-size="11" text-anchor="middle">Verified Oct–Nov 2026 Tariffs • Razorpay, Shopify India (shopify.com/in/pricing) &amp; Indian Agency Rate Card Audits</text>
</svg>
`;

// 13. Post 6 Hero: Suspended Google Business Profile Reinstatement Roadmap (India 2026)
const gbpSuspensionRoadmapSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="240" cy="300" r="220" fill="#8B5E3C" fill-opacity="0.09"/>
  <circle cx="960" cy="340" r="240" fill="#7B8E77" fill-opacity="0.1"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • GOOGLE BUSINESS PROFILE REINSTATEMENT PROTOCOL (INDIA 2026)</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="25" font-weight="700">Fixing a Suspended Google Business Profile in India: The 5-Step Recovery System</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Fix guideline triggers first, prepare exact 1:1 NAP Indian documents, and submit within Google's 60-minute appeal window</text>

  <!-- Critical Warning Strip -->
  <g transform="translate(60, 146)">
    <rect width="1080" height="66" rx="10" fill="#261919" stroke="#EF4444" stroke-width="1.3"/>
    <text x="24" y="28" fill="#FCA5A5" font-size="11" font-weight="700" letter-spacing="0.8">RULE #1 BEFORE CLICKING APPEAL:</text>
    <text x="265" y="28" fill="#F8F8F8" font-size="12.5" font-weight="600">Never create a duplicate profile while suspended, and never open the Evidence Tool until every PDF is ready.</text>
    <text x="24" y="50" fill="#CFCFCF" font-size="11">Google enforces a strict 60-minute evidence upload session—missing documents or unfixed title keywords cause immediate appeal rejection.</text>
  </g>

  <!-- 5-Step Cards (y=232) -->
  <g transform="translate(60, 232)">
    <!-- Step 01 -->
    <g transform="translate(0, 0)">
      <rect width="204" height="300" rx="10" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.4"/>
      <rect x="16" y="18" width="60" height="24" rx="6" fill="#8B5E3C" fill-opacity="0.25"/>
      <text x="46" y="34" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STEP 01</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">Audit &amp; Fix</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Violations First</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">• Strip keyword stuffing</text>
      <text x="16" y="138" fill="#CFCFCF" font-size="11.5">• Hide home address on</text>
      <text x="16" y="155" fill="#CFCFCF" font-size="11.5">  Service-Area (SAB) pins</text>
      <text x="16" y="175" fill="#CFCFCF" font-size="11.5">• Fix fake 24/7 hours</text>
      <rect x="16" y="232" width="172" height="50" rx="6" fill="#141414" stroke="#2B2B2B"/>
      <text x="26" y="252" fill="#D4A373" font-size="10" font-weight="700">CHECK:</text>
      <text x="26" y="268" fill="#9CA3AF" font-size="10.5">Match real signage 1:1</text>
    </g>

    <!-- Step 02 -->
    <g transform="translate(219, 0)">
      <rect width="204" height="300" rx="10" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.4"/>
      <rect x="16" y="18" width="60" height="24" rx="6" fill="#8B5E3C" fill-opacity="0.25"/>
      <text x="46" y="34" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STEP 02</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">Assemble India</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Evidence Folder</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">• GST Reg. Certificate</text>
      <text x="16" y="138" fill="#CFCFCF" font-size="11.5">• Municipal Trade / Shop</text>
      <text x="16" y="155" fill="#CFCFCF" font-size="11.5">  &amp; Establishment Act</text>
      <text x="16" y="175" fill="#CFCFCF" font-size="11.5">• Utility Bill + Udyam</text>
      <rect x="16" y="232" width="172" height="50" rx="6" fill="#141414" stroke="#2B2B2B"/>
      <text x="26" y="252" fill="#D4A373" font-size="10" font-weight="700">FORMAT:</text>
      <text x="26" y="268" fill="#9CA3AF" font-size="10.5">Clean PDFs (&lt;19 MB ZIP)</text>
    </g>

    <!-- Step 03 -->
    <g transform="translate(438, 0)">
      <rect width="204" height="300" rx="10" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.4"/>
      <rect x="16" y="18" width="60" height="24" rx="6" fill="#262626"/>
      <text x="46" y="34" fill="#D4A373" font-size="10.5" font-weight="700" text-anchor="middle">STEP 03</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">Beat the 60-Min</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Appeals Window</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">• Open GBP Appeals Tool</text>
      <text x="16" y="138" fill="#CFCFCF" font-size="11.5">• Cite Profile ID &amp; exact</text>
      <text x="16" y="155" fill="#CFCFCF" font-size="11.5">  corrections made</text>
      <text x="16" y="175" fill="#CFCFCF" font-size="11.5">• Upload proofs at once</text>
      <rect x="16" y="232" width="172" height="50" rx="6" fill="#141414" stroke="#2B2B2B"/>
      <text x="26" y="252" fill="#FCA5A5" font-size="10" font-weight="700">DEADLINE:</text>
      <text x="26" y="268" fill="#9CA3AF" font-size="10.5">Submit in 1 sitting (&lt;60m)</text>
    </g>

    <!-- Step 04 -->
    <g transform="translate(657, 0)">
      <rect width="204" height="300" rx="10" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.4"/>
      <rect x="16" y="18" width="60" height="24" rx="6" fill="#262626"/>
      <text x="46" y="34" fill="#D4A373" font-size="10.5" font-weight="700" text-anchor="middle">STEP 04</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">1-Take Live</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Video Verify</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">• 30 sec – 2 min live</text>
      <text x="16" y="138" fill="#CFCFCF" font-size="11.5">  unedited mobile video</text>
      <text x="16" y="158" fill="#CFCFCF" font-size="11.5">• Location + Signage +</text>
      <text x="16" y="175" fill="#CFCFCF" font-size="11.5">  Unlocking door / POS</text>
      <rect x="16" y="232" width="172" height="50" rx="6" fill="#141414" stroke="#2B2B2B"/>
      <text x="26" y="252" fill="#D4A373" font-size="10" font-weight="700">PRIVACY:</text>
      <text x="26" y="268" fill="#9CA3AF" font-size="10.5">No faces or bank details</text>
    </g>

    <!-- Step 05 -->
    <g transform="translate(876, 0)">
      <rect width="204" height="300" rx="10" fill="#1A1A1A" stroke="#7B8E77" stroke-width="1.6"/>
      <rect x="16" y="18" width="60" height="24" rx="6" fill="#7B8E77" fill-opacity="0.25"/>
      <text x="46" y="34" fill="#A3C49D" font-size="10.5" font-weight="700" text-anchor="middle">STEP 05</text>
      <text x="16" y="68" fill="#F8F8F8" font-size="14.5" font-weight="700">Re-Review &amp;</text>
      <text x="16" y="88" fill="#F8F8F8" font-size="14.5" font-weight="700">Post-Recovery</text>
      <text x="16" y="118" fill="#CFCFCF" font-size="11.5">• If denied: Request</text>
      <text x="16" y="135" fill="#CFCFCF" font-size="11.5">  Additional Review</text>
      <text x="16" y="155" fill="#CFCFCF" font-size="11.5">• Avoid bulk core edits</text>
      <text x="16" y="175" fill="#CFCFCF" font-size="11.5">• Monitor weekly edits</text>
      <rect x="16" y="232" width="172" height="50" rx="6" fill="#182319" stroke="#7B8E77"/>
      <text x="26" y="252" fill="#A3C49D" font-size="10" font-weight="700">OUTCOME:</text>
      <text x="26" y="268" fill="#F8F8F8" font-size="10.5">Policy-Safe Live Listing</text>
    </g>
  </g>

  <!-- Bottom Bar -->
  <rect x="60" y="556" width="1080" height="66" rx="10" fill="#181818" stroke="#2B2B2B"/>
  <text x="84" y="584" fill="#D4A373" font-size="11.5" font-weight="700">ZERO-HYPE POLICY NOTE:</text>
  <text x="255" y="584" fill="#F8F8F8" font-size="11.5">Reinstatement decisions belong exclusively to Google—no agency has "inside access" to override Google policy.</text>
  <text x="84" y="606" fill="#9CA3AF" font-size="10.5">Spot My Business (/services/google-business-profile-optimization) • Verified Against Official Google Business Profile Help Center Guidelines</text>
</svg>
`;

// 14. Post 6 Visual 1: Video Verification 3-Pillar Shot List (Storefront vs. SAB)
const gbpVideoVerificationSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="300" cy="340" r="230" fill="#8B5E3C" fill-opacity="0.08"/>
  <circle cx="900" cy="340" r="240" fill="#7B8E77" fill-opacity="0.09"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">GOOGLE VIDEO VERIFICATION SHOT LIST • 30 SECONDS TO 2 MINUTES (ONE CONTINUOUS TAKE)</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24.5" font-weight="700">Storefront vs. Service-Area Business (SAB): What Your Live Video Must Show</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Recorded live inside Google Maps/Search with GPS enabled — never pre-recorded from phone gallery, never edited or paused</text>

  <!-- Left Panel: Storefront Video Script -->
  <g transform="translate(60, 150)">
    <rect width="525" height="432" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.6"/>
    <rect width="525" height="46" rx="12" fill="#231D16"/>
    <text x="24" y="29" fill="#E7D3B0" font-size="12" font-weight="700">SCRIPT A: PHYSICAL STOREFRONT (CLINIC / COACHING / SHOP)</text>

    <g transform="translate(22, 66)">
      <rect width="481" height="92" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#D4A373" font-size="10.5" font-weight="700">0:00 – 0:25 • PILLAR 1: PROOF OF PHYSICAL LOCATION</text>
      <text x="16" y="46" fill="#F8F8F8" font-size="12" font-weight="600">Start outside on the street facing the building</text>
      <text x="16" y="66" fill="#CFCFCF" font-size="11">Film street/lane board, neighboring shopfronts, landmark,</text>
      <text x="16" y="82" fill="#CFCFCF" font-size="11">and building number matching your GBP postal address.</text>
    </g>

    <g transform="translate(22, 172)">
      <rect width="481" height="92" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#D4A373" font-size="10.5" font-weight="700">0:25 – 0:55 • PILLAR 2: PERMANENT SIGNAGE &amp; INTERIOR</text>
      <text x="16" y="46" fill="#F8F8F8" font-size="12" font-weight="600">Pan smoothly onto permanent mounted board</text>
      <text x="16" y="66" fill="#CFCFCF" font-size="11">Show fixed signboard (not paper printouts/flex banner),</text>
      <text x="16" y="82" fill="#CFCFCF" font-size="11">reception desk, classrooms, consultation room, or stock.</text>
    </g>

    <g transform="translate(22, 278)">
      <rect width="481" height="92" rx="8" fill="#141414" stroke="#7B8E77" stroke-width="1.2"/>
      <text x="16" y="24" fill="#A3C49D" font-size="10.5" font-weight="700">0:55 – 1:30 • PILLAR 3: PROOF OF MANAGEMENT</text>
      <text x="16" y="46" fill="#F8F8F8" font-size="12" font-weight="600">Demonstrate staff-only operational access</text>
      <text x="16" y="66" fill="#CFCFCF" font-size="11">Unlock main door/shutter with key, enter staff cabin, operate</text>
      <text x="16" y="82" fill="#CFCFCF" font-size="11">POS/billing computer, and hold Trade License / GST frame.</text>
    </g>

    <rect x="22" y="384" width="481" height="34" rx="6" fill="#182319"/>
    <text x="262" y="405" fill="#A3C49D" font-size="11" font-weight="700" text-anchor="middle">TARGET LENGTH: 60 – 90 SECONDS • ZERO CUTS OR PAUSES</text>
  </g>

  <!-- Right Panel: Service-Area Business (SAB) Script -->
  <g transform="translate(615, 150)">
    <rect width="525" height="432" rx="12" fill="#1A1A1A" stroke="#7B8E77" stroke-width="1.6"/>
    <rect width="525" height="46" rx="12" fill="#182319"/>
    <text x="24" y="29" fill="#A3C49D" font-size="12" font-weight="700">SCRIPT B: SERVICE-AREA BUSINESS (MOVERS / CATERER / HOME)</text>

    <g transform="translate(22, 66)">
      <rect width="481" height="92" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#A3C49D" font-size="10.5" font-weight="700">0:00 – 0:25 • PILLAR 1: OPERATIONAL BASE CONTEXT</text>
      <text x="16" y="46" fill="#F8F8F8" font-size="12" font-weight="600">Confirm GPS locality without publishing home pin</text>
      <text x="16" y="66" fill="#CFCFCF" font-size="11">Film nearby street sign or neighborhood marker confirming</text>
      <text x="16" y="82" fill="#CFCFCF" font-size="11">your real base locality inside your declared service area.</text>
    </g>

    <g transform="translate(22, 172)">
      <rect width="481" height="92" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#A3C49D" font-size="10.5" font-weight="700">0:25 – 0:55 • PILLAR 2: TOOLS, FLEET &amp; BRANDED GEAR</text>
      <text x="16" y="46" fill="#F8F8F8" font-size="12" font-weight="600">Show physical proof of active field operations</text>
      <text x="16" y="66" fill="#CFCFCF" font-size="11">Film branded delivery/moving vehicle, uniforms, packing</text>
      <text x="16" y="82" fill="#CFCFCF" font-size="11">materials, catering vessels, or specialized service tools.</text>
    </g>

    <g transform="translate(22, 278)">
      <rect width="481" height="92" rx="8" fill="#141414" stroke="#8B5E3C" stroke-width="1.2"/>
      <text x="16" y="24" fill="#D4A373" font-size="10.5" font-weight="700">0:55 – 1:30 • PILLAR 3: OWNERSHIP &amp; DOCUMENTS</text>
      <text x="16" y="46" fill="#F8F8F8" font-size="12" font-weight="600">Prove legal management &amp; vehicle/office control</text>
      <text x="16" y="66" fill="#CFCFCF" font-size="11">Unlock commercial vehicle or storage bay, show printed</text>
      <text x="16" y="82" fill="#CFCFCF" font-size="11">invoice book, Udyam / GST certificate &amp; utility bill header.</text>
    </g>

    <rect x="22" y="384" width="481" height="34" rx="6" fill="#261919"/>
    <text x="262" y="405" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">AVOID: FILMING FACES, BANK ACCOUNT NUMBERS OR AADHAAR/PAN</text>
  </g>

  <!-- Footer -->
  <text x="600" y="618" fill="#9CA3AF" font-size="11" text-anchor="middle">Aligned with Google Business Profile Video Verification Guidelines • Spot My Business Local Visibility Team (Kolkata)</text>
</svg>
`;

// 15. Post 7 Hero: Kolkata Local SEO Checklist for Clinics, Coaching Centers & Movers (2026)
const kolkataThreeVerticalsSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="240" cy="300" r="220" fill="#8B5E3C" fill-opacity="0.09"/>
  <circle cx="960" cy="340" r="240" fill="#7B8E77" fill-opacity="0.1"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • KOLKATA HYPERLOCAL &amp; MAPS PLAYBOOK (2026)</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24.5" font-weight="700">Google Maps &amp; Local SEO Checklist: Clinics, Coaching &amp; Movers in Kolkata</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Why each Kolkata service vertical requires distinct GBP categories, pin vs. SAB boundaries, and anti-doorway locality pages</text>

  <!-- 3 Vertical Columns (y=152) -->
  <g transform="translate(60, 152)">
    <!-- Col 1: Clinics & Healthcare -->
    <g transform="translate(0, 0)">
      <rect width="340" height="388" rx="12" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.5"/>
      <rect width="340" height="46" rx="12" fill="#222222"/>
      <text x="22" y="29" fill="#E7D3B0" font-size="12" font-weight="700">01 • CLINICS &amp; DIAGNOSTICS</text>

      <g transform="translate(20, 64)">
        <rect width="300" height="62" rx="8" fill="#141414" stroke="#2B2B2B"/>
        <text x="14" y="21" fill="#D4A373" font-size="10" font-weight="700">MAPS CONFIGURATION</text>
        <text x="14" y="40" fill="#F8F8F8" font-size="12" font-weight="600">Physical Storefront + Rooftop Pin</text>
        <text x="14" y="55" fill="#9CA3AF" font-size="10.5">Facility GBP + individual doctor profiles</text>
      </g>

      <g transform="translate(20, 138)">
        <rect width="300" height="78" rx="8" fill="#141414" stroke="#2B2B2B"/>
        <text x="14" y="21" fill="#D4A373" font-size="10" font-weight="700">KEY LOCAL SIGNALS</text>
        <text x="14" y="40" fill="#E5E7EB" font-size="11.5">• Specialty primary category (Dental/ENT)</text>
        <text x="14" y="56" fill="#E5E7EB" font-size="11.5">• Doctor degrees &amp; OPD slot timings</text>
        <text x="14" y="72" fill="#E5E7EB" font-size="11.5">• Practo / Lybrate 1:1 NAP symmetry</text>
      </g>

      <g transform="translate(20, 228)">
        <rect width="300" height="72" rx="8" fill="#141414" stroke="#2B2B2B"/>
        <text x="14" y="21" fill="#D4A373" font-size="10" font-weight="700">PRIMARY BUYER ACTION</text>
        <text x="14" y="40" fill="#CFCFCF" font-size="11.5">Tap "Call Clinic" or "Get Directions"</text>
        <text x="14" y="56" fill="#CFCFCF" font-size="11">within 1–3 km neighborhood radius</text>
      </g>

      <rect x="20" y="316" width="300" height="50" rx="8" fill="#1F1B17" stroke="#8B5E3C"/>
      <text x="170" y="346" fill="#E7D3B0" font-size="11" font-weight="700" text-anchor="middle">TRUST GATE: Verified Reviews ≥ 3.5★</text>
    </g>

    <!-- Col 2: Academic Coaching Centers -->
    <g transform="translate(370, 0)">
      <rect width="340" height="388" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.6"/>
      <rect width="340" height="46" rx="12" fill="#241D16"/>
      <text x="22" y="29" fill="#D4A373" font-size="12" font-weight="700">02 • COACHING INSTITUTES</text>

      <g transform="translate(20, 64)">
        <rect width="300" height="62" rx="8" fill="#141414" stroke="#2B2B2B"/>
        <text x="14" y="21" fill="#D4A373" font-size="10" font-weight="700">MAPS CONFIGURATION</text>
        <text x="14" y="40" fill="#F8F8F8" font-size="12" font-weight="600">Physical Classroom Storefront Pin</text>
        <text x="14" y="55" fill="#9CA3AF" font-size="10.5">Exact lane/landmark for parents &amp; students</text>
      </g>

      <g transform="translate(20, 138)">
        <rect width="300" height="78" rx="8" fill="#141414" stroke="#2B2B2B"/>
        <text x="14" y="21" fill="#D4A373" font-size="10" font-weight="700">KEY LOCAL SIGNALS</text>
        <text x="14" y="40" fill="#E5E7EB" font-size="11.5">• Dedicated CBSE/ICSE/JEE/NEET pages</text>
        <text x="14" y="56" fill="#E5E7EB" font-size="11.5">• Real classroom &amp; faculty photos</text>
        <text x="14" y="72" fill="#E5E7EB" font-size="11.5">• Synced batch hours on GBP &amp; site</text>
      </g>

      <g transform="translate(20, 228)">
        <rect width="300" height="72" rx="8" fill="#141414" stroke="#7B8E77"/>
        <text x="14" y="21" fill="#A3C49D" font-size="10" font-weight="700">VERIFIED SMB SNAPSHOT</text>
        <text x="14" y="40" fill="#F8F8F8" font-size="11.5" font-weight="600">Science Squad (Dankuni)</text>
        <text x="14" y="56" fill="#A3C49D" font-size="11">5.0★ (30+ Reviews) • #1 Google Maps</text>
      </g>

      <rect x="20" y="316" width="300" height="50" rx="8" fill="#182319" stroke="#7B8E77"/>
      <text x="170" y="346" fill="#A3C49D" font-size="11" font-weight="700" text-anchor="middle">ACTION: Admission Call &amp; Walk-In Visit</text>
    </g>

    <!-- Col 3: Packers & Movers -->
    <g transform="translate(740, 0)">
      <rect width="340" height="388" rx="12" fill="#1A1A1A" stroke="#7B8E77" stroke-width="1.6"/>
      <rect width="340" height="46" rx="12" fill="#182319"/>
      <text x="22" y="29" fill="#A3C49D" font-size="12" font-weight="700">03 • PACKERS &amp; MOVERS</text>

      <g transform="translate(20, 64)">
        <rect width="300" height="62" rx="8" fill="#141414" stroke="#2B2B2B"/>
        <text x="14" y="21" fill="#A3C49D" font-size="10" font-weight="700">MAPS CONFIGURATION</text>
        <text x="14" y="40" fill="#F8F8F8" font-size="12" font-weight="600">Service-Area Business (SAB) / Hybrid</text>
        <text x="14" y="55" fill="#9CA3AF" font-size="10.5">Hide home address • 2-hr corridor radius</text>
      </g>

      <g transform="translate(20, 138)">
        <rect width="300" height="78" rx="8" fill="#141414" stroke="#2B2B2B"/>
        <text x="14" y="21" fill="#A3C49D" font-size="10" font-weight="700">KEY LOCAL SIGNALS</text>
        <text x="14" y="40" fill="#E5E7EB" font-size="11.5">• Route pages (Kolkata → WB / India)</text>
        <text x="14" y="56" fill="#E5E7EB" font-size="11.5">• GST &amp; fleet video verification ready</text>
        <text x="14" y="72" fill="#E5E7EB" font-size="11.5">• Anti-doorway neighborhood pages</text>
      </g>

      <g transform="translate(20, 228)">
        <rect width="300" height="72" rx="8" fill="#141414" stroke="#7B8E77"/>
        <text x="14" y="21" fill="#A3C49D" font-size="10" font-weight="700">VERIFIED SMB SNAPSHOTS</text>
        <text x="14" y="40" fill="#F8F8F8" font-size="11.5" font-weight="600">Bharat Relocators: 4.9★ (300+)</text>
        <text x="14" y="56" fill="#A3C49D" font-size="11">Republic Packers: 4.7★ (600+)</text>
      </g>

      <rect x="20" y="316" width="300" height="50" rx="8" fill="#182319" stroke="#7B8E77"/>
      <text x="170" y="346" fill="#A3C49D" font-size="11" font-weight="700" text-anchor="middle">ACTION: Instant Call / WhatsApp Quote</text>
    </g>
  </g>

  <!-- Bottom Bar -->
  <rect x="60" y="560" width="1080" height="62" rx="10" fill="#181818" stroke="#2B2B2B"/>
  <text x="84" y="586" fill="#D4A373" font-size="11.5" font-weight="700">KOLKATA MICRO-MARKETS:</text>
  <text x="268" y="586" fill="#F8F8F8" font-size="11.5">Santoshpur • Jadavpur • Behala • Haltu • Kasba • Salt Lake • New Town • Howrah • Dankuni</text>
  <text x="84" y="606" fill="#9CA3AF" font-size="10.5">Spot My Business (/services/local-seo &amp; /locations/kolkata) • Recorded Portfolio Snapshots • Anti-Doorway Local SEO Standard</text>
</svg>
`;

// 16. Post 7 Visual 1: Kolkata Micro-Market Corridor & NAP Synchronization Architecture
const kolkataMicroMarketPlaybookSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Glows -->
  <circle cx="300" cy="340" r="230" fill="#8B5E3C" fill-opacity="0.08"/>
  <circle cx="900" cy="340" r="240" fill="#7B8E77" fill-opacity="0.09"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">KOLKATA MICRO-MARKET ARCHITECTURE • AVOIDING DOORWAY SPAM</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24.5" font-weight="700">Connecting Kolkata Neighborhood Searches to Website &amp; Google Maps</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">How 1:1 NAP symmetry, neighborhood landing pages, and ≥3.5★ reviews compound visibility across dense Kolkata PIN codes</text>

  <!-- Left Panel: 5 High-Intent Kolkata Corridors -->
  <g transform="translate(60, 150)">
    <rect width="535" height="432" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.6"/>
    <rect width="535" height="46" rx="12" fill="#231D16"/>
    <text x="24" y="29" fill="#E7D3B0" font-size="12" font-weight="700">REAL KOLKATA SEARCH CORRIDORS (BY BUYER PROXIMITY)</text>

    <g transform="translate(22, 64)">
      <rect width="491" height="58" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#D4A373" font-size="11" font-weight="700">1. SOUTH KOLKATA (Santoshpur • Jadavpur • Gariahat • Ballygunge)</text>
      <text x="16" y="42" fill="#CFCFCF" font-size="11">High density of dental/specialty clinics, coaching institutes &amp; apartment relocations.</text>
    </g>

    <g transform="translate(22, 134)">
      <rect width="491" height="58" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#D4A373" font-size="11" font-weight="700">2. BEHALA &amp; TARATALA CORRIDOR (PIN 700034 / 700060)</text>
      <text x="16" y="42" fill="#CFCFCF" font-size="11">Strong hyperlocal "in Behala" intent for clinics, tutors, caterers &amp; local movers.</text>
    </g>

    <g transform="translate(22, 204)">
      <rect width="491" height="58" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#D4A373" font-size="11" font-weight="700">3. HALTU • KASBA • EM BYPASS BELT (PIN 700078 / 700107)</text>
      <text x="16" y="42" fill="#CFCFCF" font-size="11">Major hub for inter-city relocation logistics, diagnostic labs &amp; residential services.</text>
    </g>

    <g transform="translate(22, 274)">
      <rect width="491" height="58" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="22" fill="#D4A373" font-size="11" font-weight="700">4. SALT LAKE (BIDHANNAGAR) &amp; NEW TOWN RAJARHAT</text>
      <text x="16" y="42" fill="#CFCFCF" font-size="11">IT-corridor professionals searching on mobile for fast clinic bookings &amp; home shifting.</text>
    </g>

    <g transform="translate(22, 344)">
      <rect width="491" height="58" rx="8" fill="#141414" stroke="#7B8E77"/>
      <text x="16" y="22" fill="#A3C49D" font-size="11" font-weight="700">5. HOWRAH &amp; DANKUNI SUBURBAN BELT</text>
      <text x="16" y="42" fill="#CFCFCF" font-size="11">High-intent board exam coaching &amp; NH-19 freight/relocation corridors.</text>
    </g>
  </g>

  <!-- Right Panel: 4-Surface NAP & Signal Sync -->
  <g transform="translate(615, 150)">
    <rect width="525" height="432" rx="12" fill="#1A1A1A" stroke="#7B8E77" stroke-width="1.6"/>
    <rect width="525" height="46" rx="12" fill="#182319"/>
    <text x="24" y="29" fill="#A3C49D" font-size="12" font-weight="700">THE 4-SURFACE KOLKATA LOCAL TRUST STACK</text>

    <g transform="translate(22, 66)">
      <rect width="481" height="72" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#F8F8F8" font-size="12" font-weight="700">Surface 1: Google Business Profile (Exact Primary Category)</text>
      <text x="16" y="44" fill="#CFCFCF" font-size="11">Exact signage name, accurate OPD/batch hours, real photos, and</text>
      <text x="16" y="60" fill="#CFCFCF" font-size="11">UTM-tagged website URL linking to a fast mobile landing page.</text>
    </g>

    <g transform="translate(22, 150)">
      <rect width="481" height="72" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#F8F8F8" font-size="12" font-weight="700">Surface 2: Dedicated Website Service &amp; Corridor Pages</text>
      <text x="16" y="44" fill="#CFCFCF" font-size="11">One focused page per core service/corridor with real Kolkata</text>
      <text x="16" y="60" fill="#CFCFCF" font-size="11">landmarks, LocalBusiness JSON-LD schema &amp; click-to-call bar.</text>
    </g>

    <g transform="translate(22, 234)">
      <rect width="481" height="72" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#F8F8F8" font-size="12" font-weight="700">Surface 3: Clean Indian Citations (29% Gemini Local Wt)</text>
      <text x="16" y="44" fill="#CFCFCF" font-size="11">1:1 phone &amp; address match on Sulekha, Justdial, Practo (clinics),</text>
      <text x="16" y="60" fill="#CFCFCF" font-size="11">and IndiaMART — zero automated spam directory blasts.</text>
    </g>

    <g transform="translate(22, 318)">
      <rect width="481" height="90" rx="8" fill="#182319" stroke="#7B8E77"/>
      <text x="16" y="24" fill="#A3C49D" font-size="11.5" font-weight="700">Surface 4: Continuous Review Velocity (38% Gemini Local Wt)</text>
      <text x="16" y="45" fill="#F8F8F8" font-size="11.5">Ask happy patients, parents &amp; relocation clients via WhatsApp QR</text>
      <text x="16" y="62" fill="#CFCFCF" font-size="11">right after service completion and reply calmly within 48 hours.</text>
      <text x="16" y="79" fill="#A3C49D" font-size="10.5" font-weight="700">Maintains ≥3.5★ eligibility across Google Maps &amp; AI Overviews.</text>
    </g>
  </g>

  <!-- Footer -->
  <text x="600" y="618" fill="#9CA3AF" font-size="11" text-anchor="middle">Spot My Business • Santoshpur, Kolkata HQ • Local SEO &amp; Google Maps Architecture</text>
</svg>
`;

// 17. Post 8 Hero: 2026 Core Web Vitals Thresholds Diagram (LCP, INP, CLS & TTFB)
const coreWebVitalsThresholdsSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="240" cy="300" r="220" fill="#8B5E3C" fill-opacity="0.09"/>
  <circle cx="960" cy="340" r="240" fill="#7B8E77" fill-opacity="0.1"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • WEB ENGINEERING &amp; CORE WEB VITALS (2026)</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="25" font-weight="700">Core Web Vitals Thresholds Explained: LCP, INP &amp; CLS (75th Percentile)</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Evaluated from 28 days of real Chrome user visits (CrUX) separately on mobile and desktop — not synthetic lab scores</text>

  <!-- 3 Core Web Vital Cards (y=152) -->
  <g transform="translate(60, 152)">
    <!-- LCP Card -->
    <g transform="translate(0, 0)">
      <rect width="340" height="360" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.6"/>
      <rect width="340" height="46" rx="12" fill="#231D16"/>
      <text x="22" y="29" fill="#E7D3B0" font-size="12" font-weight="700">01 • LCP (LOADING PERFORMANCE)</text>
      <text x="22" y="76" fill="#F8F8F8" font-size="17" font-weight="700">Largest Contentful Paint</text>
      <text x="22" y="98" fill="#CFCFCF" font-size="11.5">"Did the main content show up fast?"</text>

      <!-- Threshold Bar -->
      <rect x="22" y="122" width="110" height="28" rx="6" fill="#182319" stroke="#7B8E77"/>
      <text x="77" y="140" fill="#A3C49D" font-size="11" font-weight="700" text-anchor="middle">GOOD ≤ 2.5s</text>
      <rect x="138" y="122" width="96" height="28" rx="6" fill="#2A2115" stroke="#D4A373"/>
      <text x="186" y="140" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">2.5s – 4.0s</text>
      <rect x="240" y="122" width="78" height="28" rx="6" fill="#261919" stroke="#EF4444"/>
      <text x="279" y="140" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">&gt; 4.0s</text>

      <line x1="22" y1="168" x2="318" y2="168" stroke="#2B2B2B"/>
      <text x="22" y="192" fill="#D4A373" font-size="10" font-weight="700">WHAT FIXES SLOW MOBILE LCP</text>
      <text x="22" y="214" fill="#E5E7EB" font-size="11.5">• Compress hero visuals (&lt;45 KB WebP)</text>
      <text x="22" y="234" fill="#E5E7EB" font-size="11.5">• Add fetchpriority="high" on hero image</text>
      <text x="22" y="254" fill="#E5E7EB" font-size="11.5">• Never lazy-load above-the-fold hero</text>
      <text x="22" y="274" fill="#E5E7EB" font-size="11.5">• Keep server TTFB ≤ 0.8s (SSG/CDN)</text>

      <rect x="22" y="298" width="296" height="44" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="170" y="324" fill="#CFCFCF" font-size="11" font-weight="600" text-anchor="middle">Primary Culprit: Uncompressed 2MB Hero PNGs</text>
    </g>

    <!-- INP Card -->
    <g transform="translate(370, 0)">
      <rect width="340" height="360" rx="12" fill="#1A1A1A" stroke="#7B8E77" stroke-width="1.6"/>
      <rect width="340" height="46" rx="12" fill="#182319"/>
      <text x="22" y="29" fill="#A3C49D" font-size="12" font-weight="700">02 • INP (RESPONSIVENESS — REPLACED FID)</text>
      <text x="22" y="76" fill="#F8F8F8" font-size="17" font-weight="700">Interaction to Next Paint</text>
      <text x="22" y="98" fill="#CFCFCF" font-size="11.5">"Did the page react when I tapped?"</text>

      <!-- Threshold Bar -->
      <rect x="22" y="122" width="110" height="28" rx="6" fill="#182319" stroke="#7B8E77"/>
      <text x="77" y="140" fill="#A3C49D" font-size="11" font-weight="700" text-anchor="middle">GOOD ≤ 200ms</text>
      <rect x="138" y="122" width="96" height="28" rx="6" fill="#2A2115" stroke="#D4A373"/>
      <text x="186" y="140" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">200 – 500ms</text>
      <rect x="240" y="122" width="78" height="28" rx="6" fill="#261919" stroke="#EF4444"/>
      <text x="279" y="140" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">&gt; 500ms</text>

      <line x1="22" y1="168" x2="318" y2="168" stroke="#2B2B2B"/>
      <text x="22" y="192" fill="#A3C49D" font-size="10" font-weight="700">WHAT FIXES SLUGGISH MOBILE INP</text>
      <text x="22" y="214" fill="#E5E7EB" font-size="11.5">• Ship 0 KB JS on static content pages</text>
      <text x="22" y="234" fill="#E5E7EB" font-size="11.5">• Use native &lt;details&gt; over JS accordions</text>
      <text x="22" y="254" fill="#E5E7EB" font-size="11.5">• Remove bloated chat/tracker scripts</text>
      <text x="22" y="274" fill="#E5E7EB" font-size="11.5">• Break up long main-thread tasks</text>

      <rect x="22" y="298" width="296" height="44" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="170" y="324" fill="#CFCFCF" font-size="11" font-weight="600" text-anchor="middle">Replaced FID Officially on March 12, 2024</text>
    </g>

    <!-- CLS Card -->
    <g transform="translate(740, 0)">
      <rect width="340" height="360" rx="12" fill="#1A1A1A" stroke="#2D2D2D" stroke-width="1.5"/>
      <rect width="340" height="46" rx="12" fill="#222222"/>
      <text x="22" y="29" fill="#E7D3B0" font-size="12" font-weight="700">03 • CLS (VISUAL STABILITY)</text>
      <text x="22" y="76" fill="#F8F8F8" font-size="17" font-weight="700">Cumulative Layout Shift</text>
      <text x="22" y="98" fill="#CFCFCF" font-size="11.5">"Did the Call button stay still on tap?"</text>

      <!-- Threshold Bar -->
      <rect x="22" y="122" width="110" height="28" rx="6" fill="#182319" stroke="#7B8E77"/>
      <text x="77" y="140" fill="#A3C49D" font-size="11" font-weight="700" text-anchor="middle">GOOD ≤ 0.10</text>
      <rect x="138" y="122" width="96" height="28" rx="6" fill="#2A2115" stroke="#D4A373"/>
      <text x="186" y="140" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">0.10 – 0.25</text>
      <rect x="240" y="122" width="78" height="28" rx="6" fill="#261919" stroke="#EF4444"/>
      <text x="279" y="140" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">&gt; 0.25</text>

      <line x1="22" y1="168" x2="318" y2="168" stroke="#2B2B2B"/>
      <text x="22" y="192" fill="#D4A373" font-size="10" font-weight="700">WHAT LOCKS CLS AT 0.00</text>
      <text x="22" y="214" fill="#E5E7EB" font-size="11.5">• Explicit width &amp; height on all images</text>
      <text x="22" y="234" fill="#E5E7EB" font-size="11.5">• Reserve space for embeds &amp; banners</text>
      <text x="22" y="254" fill="#E5E7EB" font-size="11.5">• Self-hosted next/font with swap</text>
      <text x="22" y="274" fill="#E5E7EB" font-size="11.5">• Avoid late top-injected popups</text>

      <rect x="22" y="298" width="296" height="44" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="170" y="324" fill="#CFCFCF" font-size="11" font-weight="600" text-anchor="middle">Primary Culprit: Unsized Images &amp; Font Swap</text>
    </g>
  </g>

  <!-- Supporting Diagnostics Bar -->
  <rect x="60" y="534" width="1080" height="86" rx="10" fill="#181818" stroke="#2B2B2B"/>
  <text x="84" y="562" fill="#D4A373" font-size="11.5" font-weight="700">SUPPORTING DIAGNOSTIC METRICS:</text>
  <text x="328" y="562" fill="#F8F8F8" font-size="11.5">TTFB (Time to First Byte): Good ≤ 0.8s  •  FCP (First Contentful Paint): Good ≤ 1.8s</text>
  <text x="84" y="586" fill="#A3C49D" font-size="11" font-weight="600">PASSING CONDITION:</text>
  <text x="224" y="586" fill="#CFCFCF" font-size="11">At least 75% of real Chrome visits over 28 days must hit "Good" on ALL THREE Core Web Vitals simultaneously.</text>
  <text x="84" y="608" fill="#9CA3AF" font-size="10">Grounded in Google web.dev Core Web Vitals Documentation • Spot My Business (/services/website-performance)</text>
</svg>
`;

// 18. Post 8 Visual 1: Lighthouse Lab Data vs. CrUX 75th Percentile Failure Diagnostic
const labVsCruxDiagnosticSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Subtle Glows -->
  <circle cx="300" cy="340" r="230" fill="#8B5E3C" fill-opacity="0.08"/>
  <circle cx="900" cy="340" r="240" fill="#EF4444" fill-opacity="0.06"/>

  <!-- Header -->
  <text x="60" y="62" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">DIAGNOSTIC BREAKDOWN • WHY VANITY PAGESPEED SCORES MISLEAD</text>
  <text x="60" y="96" fill="#F8F8F8" font-size="24.5" font-weight="700">Lighthouse Lab Data vs. 28-Day CrUX Field Data (The 75th Percentile Rule)</text>
  <text x="60" y="122" fill="#CFCFCF" font-size="13.5">Why a website can score 96/100 in a single desktop lab test and still FAIL Core Web Vitals in Google Search Console</text>

  <!-- Left Panel: Synthetic Lab Test (Lighthouse) -->
  <g transform="translate(60, 150)">
    <rect width="525" height="432" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.5"/>
    <rect width="525" height="46" rx="12" fill="#231D16"/>
    <text x="24" y="29" fill="#E7D3B0" font-size="12" font-weight="700">LIGHTHOUSE LAB DATA (SYNTHETIC SIMULATION)</text>

    <g transform="translate(22, 66)">
      <rect width="481" height="80" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#D4A373" font-size="10.5" font-weight="700">HOW IT MEASURES</text>
      <text x="16" y="45" fill="#F8F8F8" font-size="12" font-weight="600">Single simulated load on a fixed test server</text>
      <text x="16" y="64" fill="#CFCFCF" font-size="11">Zero real users clicking, scrolling, or tapping dropdowns.</text>
    </g>

    <g transform="translate(22, 160)">
      <rect width="481" height="126" rx="8" fill="#141414" stroke="#2B2B2B"/>
      <text x="16" y="24" fill="#D4A373" font-size="10.5" font-weight="700">LIGHTHOUSE PERFORMANCE SCORE WEIGHTING</text>
      <text x="16" y="48" fill="#E5E7EB" font-size="11.5">• Total Blocking Time (TBT — lab proxy for INP): 30%</text>
      <text x="16" y="68" fill="#E5E7EB" font-size="11.5">• Largest Contentful Paint (LCP): 25%</text>
      <text x="16" y="88" fill="#E5E7EB" font-size="11.5">• Cumulative Layout Shift (CLS): 25%</text>
      <text x="16" y="108" fill="#9CA3AF" font-size="11">• FCP (10%) + Speed Index (10%) — cannot measure real INP!</text>
    </g>

    <rect x="22" y="304" width="481" height="106" rx="10" fill="#1F1B17" stroke="#8B5E3C"/>
    <text x="38" y="330" fill="#D4A373" font-size="11" font-weight="700">THE AGENCY "99+ SCORE" GIMMICK:</text>
    <text x="38" y="352" fill="#F8F8F8" font-size="11.5">A script-deferring plugin can fake a 98 desktop Lighthouse score</text>
    <text x="38" y="370" fill="#F8F8F8" font-size="11.5">while real Indian 4G Android visitors still wait 4.2s for hero</text>
    <text x="38" y="388" fill="#F8F8F8" font-size="11.5">images or experience 400ms lag when tapping "Call Now".</text>
  </g>

  <!-- Right Panel: 28-Day CrUX Field Assessment -->
  <g transform="translate(615, 150)">
    <rect width="525" height="432" rx="12" fill="#1A1A1A" stroke="#EF4444" stroke-width="1.5"/>
    <rect width="525" height="46" rx="12" fill="#261919"/>
    <text x="24" y="29" fill="#FCA5A5" font-size="12" font-weight="700">CRUX FIELD DATA: WHY ONE WEAK METRIC FAILS THE URL</text>

    <g transform="translate(22, 66)">
      <rect width="481" height="66" rx="8" fill="#141414" stroke="#EF4444"/>
      <text x="16" y="23" fill="#FCA5A5" font-size="11" font-weight="700">LCP: 67.5% Good Visits (FAIL — Below 75% Threshold)</text>
      <rect x="16" y="36" width="300" height="14" rx="4" fill="#261919"/>
      <rect x="16" y="36" width="202" height="14" rx="4" fill="#EF4444"/>
      <text x="330" y="48" fill="#FCA5A5" font-size="11" font-weight="700">67.5% &lt; 75%</text>
    </g>

    <g transform="translate(22, 146)">
      <rect width="481" height="66" rx="8" fill="#141414" stroke="#7B8E77"/>
      <text x="16" y="23" fill="#A3C49D" font-size="11" font-weight="700">INP: 95.3% Good Visits (PASS — Above 75% Threshold)</text>
      <rect x="16" y="36" width="300" height="14" rx="4" fill="#182319"/>
      <rect x="16" y="36" width="286" height="14" rx="4" fill="#7B8E77"/>
      <text x="330" y="48" fill="#A3C49D" font-size="11" font-weight="700">95.3% ≥ 75%</text>
    </g>

    <g transform="translate(22, 226)">
      <rect width="481" height="66" rx="8" fill="#141414" stroke="#7B8E77"/>
      <text x="16" y="23" fill="#A3C49D" font-size="11" font-weight="700">CLS: 98.5% Good Visits (PASS — Above 75% Threshold)</text>
      <rect x="16" y="36" width="300" height="14" rx="4" fill="#182319"/>
      <rect x="16" y="36" width="295" height="14" rx="4" fill="#7B8E77"/>
      <text x="330" y="48" fill="#A3C49D" font-size="11" font-weight="700">98.5% ≥ 75%</text>
    </g>

    <rect x="22" y="312" width="481" height="98" rx="10" fill="#261919" stroke="#EF4444" stroke-width="1.2"/>
    <text x="38" y="338" fill="#FCA5A5" font-size="11.5" font-weight="700">OVERALL SEARCH CONSOLE RESULT: FAILED</text>
    <text x="38" y="360" fill="#F8F8F8" font-size="11.5">Even with 95.3% INP and 98.5% CLS, falling short of 75%</text>
    <text x="38" y="378" fill="#F8F8F8" font-size="11.5">on LCP alone fails the entire URL's mobile CWV assessment.</text>
    <text x="38" y="396" fill="#CFCFCF" font-size="10.5">Fix the exact failing bottleneck first — never chase vanity scores.</text>
  </g>

  <!-- Footer -->
  <text x="600" y="618" fill="#9CA3AF" font-size="11" text-anchor="middle">Official Google Search Console CrUX Methodology (web.dev/articles/vitals) • Spot My Business Web Engineering</text>
</svg>
`;

// 19. Post 9 Hero: Policy-Safe Google Review & Response Workflow (India 2026)
const reviewPolicySafeWorkflowSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Header -->
  <text x="60" y="60" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • REPUTATION GOVERNANCE FRAMEWORK</text>
  <text x="60" y="94" fill="#F8F8F8" font-size="24" font-weight="700">Policy-Safe Google Review &amp; Response Workflow (India 2026)</text>
  <text x="60" y="120" fill="#CFCFCF" font-size="13.5">A repeatable, Google-compliant habit that builds Maps &amp; Gemini AI trust without triggering fake-engagement penalties</text>

  <!-- 4-Step Ethical Loop -->
  <g transform="translate(60, 148)">
    <!-- Step 1 -->
    <rect width="248" height="156" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.4"/>
    <rect x="18" y="16" width="84" height="22" rx="11" fill="#8B5E3C" fill-opacity="0.28"/>
    <text x="60" y="31" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STEP 01</text>
    <text x="18" y="62" fill="#F8F8F8" font-size="14" font-weight="700">Complete &amp; Confirm</text>
    <text x="18" y="84" fill="#CFCFCF" font-size="11.5">Finish treatment, delivery,</text>
    <text x="18" y="102" fill="#CFCFCF" font-size="11.5">or course milestone first.</text>
    <text x="18" y="132" fill="#D4A373" font-size="10.5" font-weight="600">Never pressure at reception</text>

    <text x="263" y="84" fill="#D4A373" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <!-- Step 2 -->
    <g transform="translate(278, 0)">
      <rect width="248" height="156" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.4"/>
      <rect x="18" y="16" width="84" height="22" rx="11" fill="#8B5E3C" fill-opacity="0.28"/>
      <text x="60" y="31" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STEP 02</text>
      <text x="18" y="62" fill="#F8F8F8" font-size="14" font-weight="700">2–24h WhatsApp / QR</text>
      <text x="18" y="84" fill="#CFCFCF" font-size="11.5">Send direct GBP short link</text>
      <text x="18" y="102" fill="#CFCFCF" font-size="11.5">after service completion.</text>
      <text x="18" y="132" fill="#D4A373" font-size="10.5" font-weight="600">Posted on client's own 4G/5G</text>
    </g>

    <text x="541" y="84" fill="#D4A373" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <!-- Step 3 -->
    <g transform="translate(556, 0)">
      <rect width="248" height="156" rx="12" fill="#1A1A1A" stroke="#7B8E77" stroke-width="1.4"/>
      <rect x="18" y="16" width="84" height="22" rx="11" fill="#7B8E77" fill-opacity="0.25"/>
      <text x="60" y="31" fill="#A3C49D" font-size="10.5" font-weight="700" text-anchor="middle">STEP 03</text>
      <text x="18" y="62" fill="#F8F8F8" font-size="14" font-weight="700">Unfiltered &amp; Honest</text>
      <text x="18" y="84" fill="#CFCFCF" font-size="11.5">Invite every customer equally</text>
      <text x="18" y="102" fill="#CFCFCF" font-size="11.5">with zero gating or script.</text>
      <text x="18" y="132" fill="#A3C49D" font-size="10.5" font-weight="600">Zero discounts or cashback</text>
    </g>

    <text x="819" y="84" fill="#7B8E77" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <!-- Step 4 -->
    <g transform="translate(834, 0)">
      <rect width="246" height="156" rx="12" fill="#182319" stroke="#7B8E77" stroke-width="1.6"/>
      <rect x="18" y="16" width="84" height="22" rx="11" fill="#7B8E77" fill-opacity="0.28"/>
      <text x="60" y="31" fill="#A3C49D" font-size="10.5" font-weight="700" text-anchor="middle">STEP 04</text>
      <text x="18" y="62" fill="#F8F8F8" font-size="14" font-weight="700">24–48h Owner Reply</text>
      <text x="18" y="84" fill="#CFCFCF" font-size="11.5">Reply to 100% of reviews—</text>
      <text x="18" y="102" fill="#CFCFCF" font-size="11.5">positive, mixed, or critical.</text>
      <text x="18" y="132" fill="#A3C49D" font-size="10.5" font-weight="600">Calm, specific, human tone</text>
    </g>
  </g>

  <!-- Comparison Panels -->
  <g transform="translate(60, 330)">
    <!-- Left: Policy-Safe -->
    <rect width="525" height="260" rx="12" fill="#161D17" stroke="#7B8E77" stroke-width="1.4"/>
    <rect width="525" height="44" rx="12" fill="#1D2B1F"/>
    <circle cx="24" cy="22" r="5.5" fill="#7B8E77"/>
    <text x="42" y="27" fill="#A3C49D" font-size="12" font-weight="700" letter-spacing="0.5">POLICY-SAFE HABITS (BUILDS DURABLE TRUST)</text>

    <text x="24" y="76" fill="#A3C49D" font-size="12" font-weight="700">✓ Steady Weekly Cadence</text>
    <text x="24" y="95" fill="#CFCFCF" font-size="11.5">Ask 3–10 real customers per week rather than bulk 500-contact blasts</text>

    <text x="24" y="128" fill="#A3C49D" font-size="12" font-weight="700">✓ Natural Open Prompting</text>
    <text x="24" y="147" fill="#CFCFCF" font-size="11.5">"Share what service you took and how your experience was"—never scripted</text>

    <text x="24" y="180" fill="#A3C49D" font-size="12" font-weight="700">✓ Separate Resolution Channel</text>
    <text x="24" y="199" fill="#CFCFCF" font-size="11.5">Acknowledge criticism publicly; resolve billing/case details via phone/email</text>

    <text x="24" y="232" fill="#A3C49D" font-size="12" font-weight="700">✓ Evidence-Based Spam Reporting</text>
    <text x="24" y="250" fill="#CFCFCF" font-size="11.5">Flag policy-violating competitor fakes via Google's Review Management Tool</text>

    <!-- Right: Policy Traps -->
    <g transform="translate(555, 0)">
      <rect width="525" height="260" rx="12" fill="#1E1515" stroke="#EF4444" stroke-width="1.4"/>
      <rect width="525" height="44" rx="12" fill="#2A1919"/>
      <circle cx="24" cy="22" r="5.5" fill="#EF4444"/>
      <text x="42" y="27" fill="#FCA5A5" font-size="12" font-weight="700" letter-spacing="0.5">POLICY TRAPS (RISK SWEEPS, WARNINGS &amp; BANS)</text>

      <text x="24" y="76" fill="#FCA5A5" font-size="12" font-weight="700">✕ Discounts, Freebies or Cashback</text>
      <text x="24" y="95" fill="#CFCFCF" font-size="11.5">"Show a 5★ review for ₹200 off" violates Google's Fake Engagement Policy</text>

      <text x="24" y="128" fill="#FCA5A5" font-size="12" font-weight="700">✕ Review Gating (Pre-Screening Funnels)</text>
      <text x="24" y="147" fill="#CFCFCF" font-size="11.5">Routing only happy clients to Google while hiding 1–3★ complaints privately</text>

      <text x="24" y="180" fill="#FCA5A5" font-size="12" font-weight="700">✕ Office Wi-Fi &amp; Reception Kiosk Bursts</text>
      <text x="24" y="199" fill="#CFCFCF" font-size="11.5">Multiple reviews from one IP/device cluster trigger automated spam deletion</text>

      <text x="24" y="232" fill="#FCA5A5" font-size="12" font-weight="700">✕ Paid Review Swaps or Employee Accounts</text>
      <text x="24" y="250" fill="#CFCFCF" font-size="11.5">Can trigger 30+ day review locks &amp; public "Fake reviews removed" banners</text>
    </g>
  </g>

  <!-- Footer -->
  <text x="600" y="625" fill="#9CA3AF" font-size="11" text-anchor="middle">Aligned with Google Maps Contributed Content &amp; Fake Engagement Policy (2026) • Spot My Business Reputation Governance</text>
</svg>
`;

// 20. Post 9 Inline Visual: How Reviews & Owner Replies Feed Google Maps & Gemini AI
const reviewSignalsMapsGeminiSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Header -->
  <text x="60" y="60" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • LOCAL MAPS &amp; AI DISCOVERY SIGNALS</text>
  <text x="60" y="94" fill="#F8F8F8" font-size="24" font-weight="700">How Customer Reviews &amp; Owner Replies Shape Maps &amp; Gemini AI</text>
  <text x="60" y="120" fill="#CFCFCF" font-size="13.5">Three core trust signal pillars Google evaluates across Local 3-Pack rankings, Place Topics, and AI recommendations</text>

  <!-- 3 Primary Signal Columns -->
  <g transform="translate(60, 150)">
    <!-- Column 1 -->
    <rect width="340" height="325" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.5"/>
    <rect width="340" height="44" rx="12" fill="#231D16"/>
    <text x="20" y="27" fill="#E7D3B0" font-size="12" font-weight="700">01 • VELOCITY &amp; RECENCY</text>

    <text x="20" y="76" fill="#F8F8F8" font-size="14" font-weight="700">Consistent Fresh Proof</text>
    <text x="20" y="99" fill="#CFCFCF" font-size="11.5">Fresh monthly reviews confirm the</text>
    <text x="20" y="117" fill="#CFCFCF" font-size="11.5">business is active and delivering</text>
    <text x="20" y="135" fill="#CFCFCF" font-size="11.5">today—not relying on 2022 praise.</text>

    <rect x="20" y="158" width="300" height="70" rx="8" fill="#141414" stroke="#2D2D2D"/>
    <text x="34" y="180" fill="#D4A373" font-size="10.5" font-weight="700">HEALTHY PATTERN</text>
    <text x="34" y="200" fill="#E5E7EB" font-size="11.5">Steady weekly/monthly drip aligned</text>
    <text x="34" y="216" fill="#E5E7EB" font-size="11.5">with real client transaction volume</text>

    <rect x="20" y="240" width="300" height="66" rx="8" fill="#141414" stroke="#2D2D2D"/>
    <text x="34" y="262" fill="#FCA5A5" font-size="10.5" font-weight="700">ANOMALY RISK</text>
    <text x="34" y="282" fill="#CFCFCF" font-size="11.5">0 reviews for 8 months → 40 in 2 days</text>
    <text x="34" y="298" fill="#CFCFCF" font-size="11.5">triggers automated spam holdbacks</text>

    <!-- Column 2 -->
    <g transform="translate(370, 0)">
      <rect width="340" height="325" rx="12" fill="#1A1A1A" stroke="#7B8E77" stroke-width="1.5"/>
      <rect width="340" height="44" rx="12" fill="#182319"/>
      <text x="20" y="27" fill="#A3C49D" font-size="12" font-weight="700">02 • PLACE TOPICS &amp; AI TEXT</text>

      <text x="20" y="76" fill="#F8F8F8" font-size="14" font-weight="700">Semantic Grounding</text>
      <text x="20" y="99" fill="#CFCFCF" font-size="11.5">Specific customer descriptions feed</text>
      <text x="20" y="117" fill="#CFCFCF" font-size="11.5">Google Maps "Review Justifications"</text>
      <text x="20" y="135" fill="#CFCFCF" font-size="11.5">and Gemini local summaries.</text>

      <rect x="20" y="158" width="300" height="70" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="180" fill="#A3C49D" font-size="10.5" font-weight="700">HIGH-SIGNAL DETAIL</text>
      <text x="34" y="200" fill="#E5E7EB" font-size="11.5">"Punctual packing in Haltu, zero</text>
      <text x="34" y="216" fill="#E5E7EB" font-size="11.5">damage during Kolkata house shift"</text>

      <rect x="20" y="240" width="300" height="66" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="262" fill="#9CA3AF" font-size="10.5" font-weight="700">LOW-SIGNAL REVIEW</text>
      <text x="34" y="282" fill="#CFCFCF" font-size="11.5">"Nice service" / blank 5★ star tap</text>
      <text x="34" y="298" fill="#CFCFCF" font-size="11.5">adds zero topic context for AI search</text>
    </g>

    <!-- Column 3 -->
    <g transform="translate(740, 0)">
      <rect width="340" height="325" rx="12" fill="#1A1A1A" stroke="#D4A373" stroke-width="1.5"/>
      <rect width="340" height="44" rx="12" fill="#231D16"/>
      <text x="20" y="27" fill="#E7D3B0" font-size="12" font-weight="700">03 • REPLIES &amp; RATING FLOOR</text>

      <text x="20" y="76" fill="#F8F8F8" font-size="14" font-weight="700">Active Governance &amp; Trust</text>
      <text x="20" y="99" fill="#CFCFCF" font-size="11.5">Prompt replies prove real human</text>
      <text x="20" y="117" fill="#CFCFCF" font-size="11.5">accountability—especially when</text>
      <text x="20" y="135" fill="#CFCFCF" font-size="11.5">buyers read 1–3★ complaints first.</text>

      <rect x="20" y="158" width="300" height="70" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="180" fill="#D4A373" font-size="10.5" font-weight="700">PRACTICAL TARGETS</text>
      <text x="34" y="200" fill="#E5E7EB" font-size="11.5">≥3.5★ baseline eligibility floor;</text>
      <text x="34" y="216" fill="#E5E7EB" font-size="11.5">4.5★–4.9★ wins buyer trust naturally</text>

      <rect x="20" y="240" width="300" height="66" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="262" fill="#A3C49D" font-size="10.5" font-weight="700">RESPONSE DISCIPLINE</text>
      <text x="34" y="282" fill="#E5E7EB" font-size="11.5">Reply within 24–48h with zero</text>
      <text x="34" y="298" fill="#E5E7EB" font-size="11.5">copy-paste spam or defensive tone</text>
    </g>
  </g>

  <!-- Verified Portfolio Snapshot Bar -->
  <rect x="60" y="502" width="1080" height="92" rx="12" fill="#181818" stroke="#8B5E3C" stroke-width="1.2"/>
  <text x="84" y="530" fill="#D4A373" font-size="11" font-weight="700" letter-spacing="1">RECORDED PORTFOLIO SNAPSHOTS (AUTHENTIC LOCAL REPUTATION IN KOLKATA &amp; WB)</text>
  <text x="84" y="556" fill="#F8F8F8" font-size="13" font-weight="600">Science Squad: 5.0★ (30+)   •   Bharat Relocators: 4.9★ (300+)   •   Nayak Decorators: 4.8★ (50+)   •   Republic Packers: 4.7★ (600+)</text>
  <text x="84" y="578" fill="#9CA3AF" font-size="11">All profiles maintained with honest customer feedback—zero purchased testimonials, zero review gating, zero guaranteed star scores.</text>

  <!-- Footer -->
  <text x="600" y="628" fill="#9CA3AF" font-size="11" text-anchor="middle">Spot My Business • Google Business Profile &amp; Reputation Management (/services/reputation-management)</text>
</svg>
`;

// 21. Post 10 Hero: Google Search Console Page Indexing Diagnostic Map (2026)
const gscIndexingDiagnosticSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Header -->
  <text x="60" y="60" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • TECHNICAL SEO DIAGNOSTICS</text>
  <text x="60" y="94" fill="#F8F8F8" font-size="24" font-weight="700">Google Search Console Page Indexing: Healthy vs. Actionable Statuses</text>
  <text x="60" y="120" fill="#CFCFCF" font-size="13.5">Filter by "All submitted pages" first—separate harmless exclusions from real crawl, quality &amp; canonical bottlenecks</text>

  <!-- 3 Triage Columns -->
  <g transform="translate(60, 148)">
    <!-- Column 1: Healthy / Ignore -->
    <rect width="340" height="430" rx="12" fill="#161D17" stroke="#7B8E77" stroke-width="1.5"/>
    <rect width="340" height="44" rx="12" fill="#1D2B1F"/>
    <circle cx="24" cy="22" r="5.5" fill="#7B8E77"/>
    <text x="40" y="27" fill="#A3C49D" font-size="12" font-weight="700">01 • HEALTHY (DO NOT TOUCH)</text>

    <rect x="20" y="62" width="300" height="74" rx="8" fill="#141414" stroke="#2D2D2D"/>
    <text x="34" y="84" fill="#A3C49D" font-size="11.5" font-weight="700">Page with redirect</text>
    <text x="34" y="103" fill="#CFCFCF" font-size="11">http → https, non-www → www, or</text>
    <text x="34" y="119" fill="#CFCFCF" font-size="11">trailing-slash canonical cleanup</text>

    <rect x="20" y="148" width="300" height="74" rx="8" fill="#141414" stroke="#2D2D2D"/>
    <text x="34" y="170" fill="#A3C49D" font-size="11.5" font-weight="700">Excluded by 'noindex' tag</text>
    <text x="34" y="189" fill="#CFCFCF" font-size="11">Legal pages (/privacy-policy, /terms)</text>
    <text x="34" y="205" fill="#CFCFCF" font-size="11">or private admin/utility endpoints</text>

    <rect x="20" y="234" width="300" height="74" rx="8" fill="#141414" stroke="#2D2D2D"/>
    <text x="34" y="256" fill="#A3C49D" font-size="11.5" font-weight="700">Alternate with proper canonical</text>
    <text x="34" y="275" fill="#CFCFCF" font-size="11">UTM/query variants cleanly pointing</text>
    <text x="34" y="291" fill="#CFCFCF" font-size="11">to your main canonical page URL</text>

    <rect x="20" y="324" width="300" height="86" rx="8" fill="#1D2B1F" stroke="#7B8E77" stroke-width="1"/>
    <text x="34" y="348" fill="#A3C49D" font-size="10.5" font-weight="700">ENGINEERING RULE</text>
    <text x="34" y="368" fill="#F8F8F8" font-size="11.5">Never click "Validate Fix" on healthy</text>
    <text x="34" y="385" fill="#F8F8F8" font-size="11.5">redirects or intentional noindex URLs.</text>

    <!-- Column 2: Crawl Queue / Strengthen -->
    <g transform="translate(370, 0)">
      <rect width="340" height="430" rx="12" fill="#1A1815" stroke="#D4A373" stroke-width="1.5"/>
      <rect width="340" height="44" rx="12" fill="#231D16"/>
      <circle cx="24" cy="22" r="5.5" fill="#D4A373"/>
      <text x="40" y="27" fill="#E7D3B0" font-size="12" font-weight="700">02 • CRAWL QUEUE (STRENGTHEN)</text>

      <rect x="20" y="62" width="300" height="88" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="84" fill="#E7D3B0" font-size="11.5" font-weight="700">Discovered – currently not indexed</text>
      <text x="34" y="103" fill="#CFCFCF" font-size="11">Google found the URL via sitemap or</text>
      <text x="34" y="119" fill="#CFCFCF" font-size="11">links, but postponed crawling it to</text>
      <text x="34" y="135" fill="#CFCFCF" font-size="11">manage crawl capacity &amp; priority.</text>

      <rect x="20" y="162" width="300" height="146" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="184" fill="#D4A373" font-size="10.5" font-weight="700">WHAT ACTUALLY UNSTICKS IT</text>
      <text x="34" y="206" fill="#E5E7EB" font-size="11">• Add contextual internal links from</text>
      <text x="34" y="222" fill="#E5E7EB" font-size="11">  already-indexed hubs &amp; blog guides</text>
      <text x="34" y="244" fill="#E5E7EB" font-size="11">• Trim slow TTFB (&gt;0.8s) &amp; thin URLs</text>
      <text x="34" y="266" fill="#E5E7EB" font-size="11">• Keep sitemap.xml clean (no 404s or</text>
      <text x="34" y="282" fill="#E5E7EB" font-size="11">  redirecting URLs inside sitemap)</text>

      <rect x="20" y="324" width="300" height="86" rx="8" fill="#231D16" stroke="#8B5E3C" stroke-width="1"/>
      <text x="34" y="348" fill="#E7D3B0" font-size="10.5" font-weight="700">QUOTA DISCIPLINE</text>
      <text x="34" y="368" fill="#F8F8F8" font-size="11.5">Request Indexing (~10–12/day) only</text>
      <text x="34" y="385" fill="#F8F8F8" font-size="11.5">for priority new pages—never spam.</text>
    </g>

    <!-- Column 3: Action Required -->
    <g transform="translate(740, 0)">
      <rect width="340" height="430" rx="12" fill="#1E1515" stroke="#EF4444" stroke-width="1.5"/>
      <rect width="340" height="44" rx="12" fill="#2A1919"/>
      <circle cx="24" cy="22" r="5.5" fill="#EF4444"/>
      <text x="40" y="27" fill="#FCA5A5" font-size="12" font-weight="700">03 • ACTION REQUIRED (FIX ROOT)</text>

      <rect x="20" y="62" width="300" height="86" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="84" fill="#FCA5A5" font-size="11.5" font-weight="700">Crawled – currently not indexed</text>
      <text x="34" y="103" fill="#CFCFCF" font-size="11">Googlebot read the page and declined</text>
      <text x="34" y="119" fill="#CFCFCF" font-size="11">indexing—typically thin/doorway copy,</text>
      <text x="34" y="135" fill="#CFCFCF" font-size="11">near-duplicates, or weak unique value.</text>

      <rect x="20" y="160" width="300" height="68" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="182" fill="#FCA5A5" font-size="11.5" font-weight="700">Duplicate without user canonical</text>
      <text x="34" y="201" fill="#CFCFCF" font-size="11">Missing rel="canonical" causes Google</text>
      <text x="34" y="217" fill="#CFCFCF" font-size="11">to guess which URL version to index.</text>

      <rect x="20" y="240" width="300" height="68" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="262" fill="#FCA5A5" font-size="11.5" font-weight="700">Soft 404 / 5xx Server Errors</text>
      <text x="34" y="281" fill="#CFCFCF" font-size="11">Empty shell pages returning 200 OK</text>
      <text x="34" y="297" fill="#CFCFCF" font-size="11">or unstable shared-hosting timeouts.</text>

      <rect x="20" y="324" width="300" height="86" rx="8" fill="#2A1919" stroke="#EF4444" stroke-width="1"/>
      <text x="34" y="348" fill="#FCA5A5" font-size="10.5" font-weight="700">FIX BEFORE RE-TESTING</text>
      <text x="34" y="368" fill="#F8F8F8" font-size="11.5">Run "Test Live URL", fix content/HTML</text>
      <text x="34" y="385" fill="#F8F8F8" font-size="11.5">substance, then trigger one recrawl.</text>
    </g>
  </g>

  <!-- Footer -->
  <text x="600" y="622" fill="#9CA3AF" font-size="11" text-anchor="middle">Aligned with Google Search Central Page Indexing &amp; URL Inspection Documentation (2026) • Spot My Business</text>
</svg>
`;

// 22. Post 10 Inline Visual: High-Impressions, Low-CTR Recovery Funnel (Positions 4-15 -> Calls)
const gscHighImpressionsCtrFunnelSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Header -->
  <text x="60" y="60" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • SEARCH CONSOLE REVENUE DIAGNOSTIC</text>
  <text x="60" y="94" fill="#F8F8F8" font-size="24" font-weight="700">Turning High GSC Impressions Into Calls: Positions 4–15 Playbook</text>
  <text x="60" y="120" fill="#CFCFCF" font-size="13.5">A 4-stage pipeline from Search Console Performance filters to qualified phone, WhatsApp &amp; enquiry conversions</text>

  <!-- 4-Stage Pipeline -->
  <g transform="translate(60, 152)">
    <!-- Stage 1 -->
    <rect width="246" height="196" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.5"/>
    <rect x="18" y="16" width="90" height="22" rx="11" fill="#8B5E3C" fill-opacity="0.28"/>
    <text x="63" y="31" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STAGE 01</text>
    <text x="18" y="64" fill="#F8F8F8" font-size="14" font-weight="700">Filter Strikes (Pos 4–15)</text>
    <text x="18" y="88" fill="#CFCFCF" font-size="11.5">• Last 28–90 days data</text>
    <text x="18" y="108" fill="#CFCFCF" font-size="11.5">• High Impressions, Low CTR</text>
    <text x="18" y="128" fill="#CFCFCF" font-size="11.5">• Exclude brand-name terms</text>
    <text x="18" y="148" fill="#CFCFCF" font-size="11.5">• Isolate local buyer intent</text>
    <text x="18" y="178" fill="#D4A373" font-size="10.5" font-weight="600">Find hidden page-1/2 demand</text>

    <text x="262" y="104" fill="#D4A373" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <!-- Stage 2 -->
    <g transform="translate(278, 0)">
      <rect width="246" height="196" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.5"/>
      <rect x="18" y="16" width="90" height="22" rx="11" fill="#8B5E3C" fill-opacity="0.28"/>
      <text x="63" y="31" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">STAGE 02</text>
      <text x="18" y="64" fill="#F8F8F8" font-size="14" font-weight="700">Fix Title &amp; Meta Match</text>
      <text x="18" y="88" fill="#CFCFCF" font-size="11.5">• Mirror exact service + city</text>
      <text x="18" y="108" fill="#CFCFCF" font-size="11.5">• Clear 50–60 char &lt;title&gt;</text>
      <text x="18" y="128" fill="#CFCFCF" font-size="11.5">• Concrete scope in meta</text>
      <text x="18" y="148" fill="#CFCFCF" font-size="11.5">• Zero clickbait or fluff</text>
      <text x="18" y="178" fill="#D4A373" font-size="10.5" font-weight="600">Earn the click over rivals</text>
    </g>

    <text x="540" y="104" fill="#D4A373" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <!-- Stage 3 -->
    <g transform="translate(556, 0)">
      <rect width="246" height="196" rx="12" fill="#1A1A1A" stroke="#7B8E77" stroke-width="1.5"/>
      <rect x="18" y="16" width="90" height="22" rx="11" fill="#7B8E77" fill-opacity="0.25"/>
      <text x="63" y="31" fill="#A3C49D" font-size="10.5" font-weight="700" text-anchor="middle">STAGE 03</text>
      <text x="18" y="64" fill="#F8F8F8" font-size="14" font-weight="700">Deepen Page Substance</text>
      <text x="18" y="88" fill="#CFCFCF" font-size="11.5">• Answer query in first 100w</text>
      <text x="18" y="108" fill="#CFCFCF" font-size="11.5">• Add real local proof &amp; FAQ</text>
      <text x="18" y="128" fill="#CFCFCF" font-size="11.5">• Point internal links from</text>
      <text x="18" y="148" fill="#CFCFCF" font-size="11.5">  related blogs &amp; hub pages</text>
      <text x="18" y="178" fill="#A3C49D" font-size="10.5" font-weight="600">Lift relevance into Top 5</text>
    </g>

    <text x="818" y="104" fill="#7B8E77" font-size="18" font-weight="800" text-anchor="middle">→</text>

    <!-- Stage 4 -->
    <g transform="translate(834, 0)">
      <rect width="246" height="196" rx="12" fill="#182319" stroke="#7B8E77" stroke-width="1.6"/>
      <rect x="18" y="16" width="90" height="22" rx="11" fill="#7B8E77" fill-opacity="0.28"/>
      <text x="63" y="31" fill="#A3C49D" font-size="10.5" font-weight="700" text-anchor="middle">STAGE 04</text>
      <text x="18" y="64" fill="#F8F8F8" font-size="14" font-weight="700">Remove Mobile Friction</text>
      <text x="18" y="88" fill="#CFCFCF" font-size="11.5">• Tap-to-Call &amp; WhatsApp</text>
      <text x="18" y="108" fill="#CFCFCF" font-size="11.5">  visible above the fold</text>
      <text x="18" y="128" fill="#CFCFCF" font-size="11.5">• Mobile LCP ≤2.5s / INP ≤200ms</text>
      <text x="18" y="148" fill="#CFCFCF" font-size="11.5">• Tracked /contact CTA URLs</text>
      <text x="18" y="178" fill="#A3C49D" font-size="10.5" font-weight="600">Convert clicks to enquiries</text>
    </g>
  </g>

  <!-- Bottom Diagnostic Pair -->
  <g transform="translate(60, 376)">
    <!-- Left Box -->
    <rect width="525" height="206" rx="12" fill="#1A1815" stroke="#8B5E3C" stroke-width="1.3"/>
    <text x="24" y="34" fill="#D4A373" font-size="11.5" font-weight="700" letter-spacing="0.5">3 REASONS HIGH IMPRESSIONS STILL PRODUCE ZERO CALLS</text>

    <text x="24" y="68" fill="#F8F8F8" font-size="12" font-weight="600">1. Wrong Page Ranking (Cannibalization)</text>
    <text x="24" y="86" fill="#CFCFCF" font-size="11">Homepage shows up for a specific service instead of its dedicated URL.</text>

    <text x="24" y="114" fill="#F8F8F8" font-size="12" font-weight="600">2. Generic Title That Blends Into 9 Competitors</text>
    <text x="24" y="132" fill="#CFCFCF" font-size="11">"Home | ABC Clinic" loses clicks to clear service + neighborhood titles.</text>

    <text x="24" y="160" fill="#F8F8F8" font-size="12" font-weight="600">3. Mobile Speed &amp; Contact Friction After the Click</text>
    <text x="24" y="178" fill="#CFCFCF" font-size="11">Slow 4G loads or hidden phone/WhatsApp links lose impatient buyers.</text>

    <!-- Right Box -->
    <g transform="translate(555, 0)">
      <rect width="525" height="206" rx="12" fill="#161D17" stroke="#7B8E77" stroke-width="1.3"/>
      <text x="24" y="34" fill="#A3C49D" font-size="11.5" font-weight="700" letter-spacing="0.5">HOW TO MEASURE REAL PROGRESS (30 / 60 / 90 DAYS)</text>

      <text x="24" y="68" fill="#F8F8F8" font-size="12" font-weight="600">• Compare Same-Page CTR &amp; Position Cohorts</text>
      <text x="24" y="86" fill="#CFCFCF" font-size="11">Use GSC Date Comparison (Last 28d vs. Previous 28d) per target URL.</text>

      <text x="24" y="114" fill="#F8F8F8" font-size="12" font-weight="600">• Pair GSC Data With Real Enquiry Attribution</text>
      <text x="24" y="132" fill="#CFCFCF" font-size="11">Track which landing pages &amp; guides actually generate calls or forms.</text>

      <text x="24" y="160" fill="#F8F8F8" font-size="12" font-weight="600">• Verify Image &amp; Sitemap Alignment Monthly</text>
      <text x="24" y="178" fill="#CFCFCF" font-size="11">Ensure new posts &amp; service visuals map cleanly to their target pages.</text>
    </g>
  </g>

  <!-- Footer -->
  <text x="600" y="622" fill="#9CA3AF" font-size="11" text-anchor="middle">Spot My Business • Google Search Console Management (/services/google-search-console-management)</text>
</svg>
`;

// 23. Post 11 Hero: Recovering a Suspended Google Account & Linked Business Profile (2026)
const recoverGoogleAccountGbpSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Header -->
  <text x="60" y="60" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • ACCOUNT &amp; ASSET RECOVERY PLAYBOOK</text>
  <text x="60" y="94" fill="#F8F8F8" font-size="24" font-weight="700">Recovering a Suspended Google Account &amp; Linked Business Profile</text>
  <text x="60" y="120" fill="#CFCFCF" font-size="13.5">Three official 2026 recovery tracks for disabled Gmail/Workspace logins, cascade GBP locks, and lost primary owners</text>

  <!-- 3 Recovery Tracks -->
  <g transform="translate(60, 148)">
    <!-- Track 1: Disabled Account -->
    <rect width="340" height="430" rx="12" fill="#1A1815" stroke="#D4A373" stroke-width="1.5"/>
    <rect width="340" height="44" rx="12" fill="#231D16"/>
    <circle cx="24" cy="22" r="5.5" fill="#D4A373"/>
    <text x="40" y="27" fill="#E7D3B0" font-size="12" font-weight="700">TRACK 01 • DISABLED LOGIN</text>

    <rect x="20" y="62" width="300" height="86" rx="8" fill="#141414" stroke="#2D2D2D"/>
    <text x="34" y="84" fill="#E7D3B0" font-size="11.5" font-weight="700">Consumer Gmail Account</text>
    <text x="34" y="103" fill="#CFCFCF" font-size="11">Sign in → read restriction notice →</text>
    <text x="34" y="119" fill="#CFCFCF" font-size="11">click "Start Appeal" with a working</text>
    <text x="34" y="135" fill="#CFCFCF" font-size="11">contact email (max 2 official appeals).</text>

    <rect x="20" y="160" width="300" height="68" rx="8" fill="#141414" stroke="#2D2D2D"/>
    <text x="34" y="182" fill="#E7D3B0" font-size="11.5" font-weight="700">Google Workspace Account</text>
    <text x="34" y="201" fill="#CFCFCF" font-size="11">Skip consumer forms—domain admin</text>
    <text x="34" y="217" fill="#CFCFCF" font-size="11">restores user via Google Admin Console.</text>

    <rect x="20" y="240" width="300" height="68" rx="8" fill="#141414" stroke="#2D2D2D"/>
    <text x="34" y="262" fill="#E7D3B0" font-size="11.5" font-weight="700">Check Service-Level Flags</text>
    <text x="34" y="281" fill="#CFCFCF" font-size="11">Audit myaccount.google.com/restrictions</text>
    <text x="34" y="297" fill="#CFCFCF" font-size="11">to spot hidden GBP/Maps bans early.</text>

    <rect x="20" y="324" width="300" height="86" rx="8" fill="#231D16" stroke="#8B5E3C" stroke-width="1"/>
    <text x="34" y="348" fill="#E7D3B0" font-size="10.5" font-weight="700">SECURITY WARNING</text>
    <text x="34" y="368" fill="#F8F8F8" font-size="11.5">Never pay 3rd-party "unlock" agents—</text>
    <text x="34" y="385" fill="#F8F8F8" font-size="11.5">only official Google appeals work.</text>

    <!-- Track 2: Cascade GBP Suspension -->
    <g transform="translate(370, 0)">
      <rect width="340" height="430" rx="12" fill="#1E1515" stroke="#EF4444" stroke-width="1.5"/>
      <rect width="340" height="44" rx="12" fill="#2A1919"/>
      <circle cx="24" cy="22" r="5.5" fill="#EF4444"/>
      <text x="40" y="27" fill="#FCA5A5" font-size="12" font-weight="700">TRACK 02 • CASCADE GBP LOCK</text>

      <rect x="20" y="62" width="300" height="74" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="84" fill="#FCA5A5" font-size="11.5" font-weight="700">1. Identify the Flagged User</text>
      <text x="34" y="103" fill="#CFCFCF" font-size="11">One penalized owner or agency email</text>
      <text x="34" y="119" fill="#CFCFCF" font-size="11">can suspend every linked GBP profile.</text>

      <rect x="20" y="148" width="300" height="74" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="170" fill="#FCA5A5" font-size="11.5" font-weight="700">2. Migrate + Wait 7 Days</text>
      <text x="34" y="189" fill="#CFCFCF" font-size="11">Add a clean Gmail as Primary Owner;</text>
      <text x="34" y="205" fill="#CFCFCF" font-size="11">wait mandatory 7-day security window.</text>

      <rect x="20" y="234" width="300" height="74" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="256" fill="#FCA5A5" font-size="11.5" font-weight="700">3. Detach User, Then Appeal</text>
      <text x="34" y="275" fill="#CFCFCF" font-size="11">Remove restricted email from People</text>
      <text x="34" y="291" fill="#CFCFCF" font-size="11">&amp; access before filing GBP appeal.</text>

      <rect x="20" y="324" width="300" height="86" rx="8" fill="#2A1919" stroke="#EF4444" stroke-width="1"/>
      <text x="34" y="348" fill="#FCA5A5" font-size="10.5" font-weight="700">CRITICAL SEQUENCE</text>
      <text x="34" y="368" fill="#F8F8F8" font-size="11.5">Appealing while a flagged user stays</text>
      <text x="34" y="385" fill="#F8F8F8" font-size="11.5">attached causes instant rejections.</text>
    </g>

    <!-- Track 3: Unrecoverable Owner -->
    <g transform="translate(740, 0)">
      <rect width="340" height="430" rx="12" fill="#161D17" stroke="#7B8E77" stroke-width="1.5"/>
      <rect width="340" height="44" rx="12" fill="#1D2B1F"/>
      <circle cx="24" cy="22" r="5.5" fill="#7B8E77"/>
      <text x="40" y="27" fill="#A3C49D" font-size="12" font-weight="700">TRACK 03 • LOST OWNER CLAIM</text>

      <rect x="20" y="62" width="300" height="74" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="84" fill="#A3C49D" font-size="11.5" font-weight="700">1. Request Official Access</text>
      <text x="34" y="103" fill="#CFCFCF" font-size="11">Submit via business.google.com/add</text>
      <text x="34" y="119" fill="#CFCFCF" font-size="11">(SABs use GBP Support transfer form).</text>

      <rect x="20" y="148" width="300" height="74" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="170" fill="#A3C49D" font-size="11.5" font-weight="700">2. Wait 3-Day Owner Window</text>
      <text x="34" y="189" fill="#CFCFCF" font-size="11">Current owner has 3 days to reply;</text>
      <text x="34" y="205" fill="#CFCFCF" font-size="11">no reply unlocks verification option.</text>

      <rect x="20" y="234" width="300" height="74" rx="8" fill="#141414" stroke="#2D2D2D"/>
      <text x="34" y="256" fill="#A3C49D" font-size="11.5" font-weight="700">3. Verify &amp; Respect 7-Day Lock</text>
      <text x="34" y="275" fill="#CFCFCF" font-size="11">Save confirmation email; new owners</text>
      <text x="34" y="291" fill="#CFCFCF" font-size="11">gain full admin rights after 7 days.</text>

      <rect x="20" y="324" width="300" height="86" rx="8" fill="#1D2B1F" stroke="#7B8E77" stroke-width="1"/>
      <text x="34" y="348" fill="#A3C49D" font-size="10.5" font-weight="700">NEVER DO THIS</text>
      <text x="34" y="368" fill="#F8F8F8" font-size="11.5">Never create a duplicate GBP listing—</text>
      <text x="34" y="385" fill="#F8F8F8" font-size="11.5">duplicates trigger hard suspensions.</text>
    </g>
  </g>

  <!-- Footer -->
  <text x="600" y="622" fill="#9CA3AF" font-size="11" text-anchor="middle">Aligned with Google Account Recovery &amp; Business Profile Ownership Policies (2026) • Spot My Business</text>
</svg>
`;

// 24. Post 11 Inline Visual: 6-Layer Prevention Fortress Against Google Account & GBP Suspensions
const preventAccountGbpSuspensionSvg = `
<svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <!-- Background -->
  <rect width="1200" height="675" fill="#0B0B0B"/>
  <rect x="20" y="20" width="1160" height="635" rx="16" fill="#141414" stroke="#242424" stroke-width="2"/>

  <!-- Header -->
  <text x="60" y="60" fill="#D4A373" font-size="12" font-weight="700" letter-spacing="3">SPOT MY BUSINESS • ZERO-DOWNTIME ACCOUNT GOVERNANCE</text>
  <text x="60" y="94" fill="#F8F8F8" font-size="24" font-weight="700">How to Prevent Google Account &amp; GBP Suspensions (6-Layer Shield)</text>
  <text x="60" y="120" fill="#CFCFCF" font-size="13.5">Proactive ownership architecture and security hygiene that protect GBP, Search Console, Analytics &amp; Ads</text>

  <!-- Row 1 (Cards 1-3) -->
  <g transform="translate(60, 152)">
    <!-- Card 1 -->
    <rect width="340" height="196" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.5"/>
    <rect x="20" y="18" width="96" height="22" rx="11" fill="#8B5E3C" fill-opacity="0.28"/>
    <text x="68" y="33" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">LAYER 01</text>
    <text x="20" y="66" fill="#F8F8F8" font-size="15" font-weight="700">Dual-Owner Redundancy</text>
    <text x="20" y="92" fill="#CFCFCF" font-size="11.5">Keep 1 Primary Owner + 1 Backup Owner</text>
    <text x="20" y="110" fill="#CFCFCF" font-size="11.5">on a separate clean Google Account for</text>
    <text x="20" y="128" fill="#CFCFCF" font-size="11.5">GBP and DNS-verified Search Console.</text>
    <text x="20" y="168" fill="#D4A373" font-size="11" font-weight="600">✓ Eliminates single-Gmail lockouts</text>

    <!-- Card 2 -->
    <g transform="translate(370, 0)">
      <rect width="340" height="196" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.5"/>
      <rect x="20" y="18" width="96" height="22" rx="11" fill="#8B5E3C" fill-opacity="0.28"/>
      <text x="68" y="33" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">LAYER 02</text>
      <text x="20" y="66" fill="#F8F8F8" font-size="15" font-weight="700">Strict Role Separation</text>
      <text x="20" y="92" fill="#CFCFCF" font-size="11.5">Business owner stays Primary Owner.</text>
      <text x="20" y="110" fill="#CFCFCF" font-size="11.5">Marketing agencies, freelancers, and</text>
      <text x="20" y="128" fill="#CFCFCF" font-size="11.5">staff strictly receive Manager access.</text>
      <text x="20" y="168" fill="#D4A373" font-size="11" font-weight="600">✓ Stops hostile agency lockouts</text>
    </g>

    <!-- Card 3 -->
    <g transform="translate(740, 0)">
      <rect width="340" height="196" rx="12" fill="#1A1A1A" stroke="#8B5E3C" stroke-width="1.5"/>
      <rect x="20" y="18" width="96" height="22" rx="11" fill="#8B5E3C" fill-opacity="0.28"/>
      <text x="68" y="33" fill="#E7D3B0" font-size="10.5" font-weight="700" text-anchor="middle">LAYER 03</text>
      <text x="20" y="66" fill="#F8F8F8" font-size="15" font-weight="700">Isolate Business Gmail</text>
      <text x="20" y="92" fill="#CFCFCF" font-size="11.5">Never use your GBP Owner Gmail for</text>
      <text x="20" y="110" fill="#CFCFCF" font-size="11.5">Local Guide reviews, YouTube debates,</text>
      <text x="20" y="128" fill="#CFCFCF" font-size="11.5">or unverified browser extensions.</text>
      <text x="20" y="168" fill="#D4A373" font-size="11" font-weight="600">✓ Blocks cross-product penalties</text>
    </g>
  </g>

  <!-- Row 2 (Cards 4-6) -->
  <g transform="translate(60, 376)">
    <!-- Card 4 -->
    <rect width="340" height="196" rx="12" fill="#161D17" stroke="#7B8E77" stroke-width="1.5"/>
    <rect x="20" y="18" width="96" height="22" rx="11" fill="#7B8E77" fill-opacity="0.25"/>
    <text x="68" y="33" fill="#A3C49D" font-size="10.5" font-weight="700" text-anchor="middle">LAYER 04</text>
    <text x="20" y="66" fill="#F8F8F8" font-size="15" font-weight="700">2SV, Passkeys &amp; Recovery</text>
    <text x="20" y="92" fill="#CFCFCF" font-size="11.5">Enable Authenticator/Passkey 2-Step</text>
    <text x="20" y="110" fill="#CFCFCF" font-size="11.5">Verification, maintain active recovery</text>
    <text x="20" y="128" fill="#CFCFCF" font-size="11.5">phone + email, and save backup codes.</text>
    <text x="20" y="168" fill="#A3C49D" font-size="11" font-weight="600">✓ Prevents hijack &amp; spam takeover</text>

    <!-- Card 5 -->
    <g transform="translate(370, 0)">
      <rect width="340" height="196" rx="12" fill="#161D17" stroke="#7B8E77" stroke-width="1.5"/>
      <rect x="20" y="18" width="96" height="22" rx="11" fill="#7B8E77" fill-opacity="0.25"/>
      <text x="68" y="33" fill="#A3C49D" font-size="10.5" font-weight="700" text-anchor="middle">LAYER 05</text>
      <text x="20" y="66" fill="#F8F8F8" font-size="15" font-weight="700">Zero Spam or Bulk Bots</text>
      <text x="20" y="92" fill="#CFCFCF" font-size="11.5">Avoid cold-email spam blasts from your</text>
      <text x="20" y="110" fill="#CFCFCF" font-size="11.5">owner Gmail, shady GBP auto-posters,</text>
      <text x="20" y="128" fill="#CFCFCF" font-size="11.5">or shared password logins across IPs.</text>
      <text x="20" y="168" fill="#A3C49D" font-size="11" font-weight="600">✓ Keeps account trust score clean</text>
    </g>

    <!-- Card 6 -->
    <g transform="translate(740, 0)">
      <rect width="340" height="196" rx="12" fill="#161D17" stroke="#7B8E77" stroke-width="1.5"/>
      <rect x="20" y="18" width="96" height="22" rx="11" fill="#7B8E77" fill-opacity="0.25"/>
      <text x="68" y="33" fill="#A3C49D" font-size="10.5" font-weight="700" text-anchor="middle">LAYER 06</text>
      <text x="20" y="66" fill="#F8F8F8" font-size="15" font-weight="700">90-Day Access Audits</text>
      <text x="20" y="92" fill="#CFCFCF" font-size="11.5">Audit GBP People &amp; access, Search</text>
      <text x="20" y="110" fill="#CFCFCF" font-size="11.5">Console, and Ads every quarter; revoke</text>
      <text x="20" y="128" fill="#CFCFCF" font-size="11.5">departed staff &amp; ex-vendors promptly.</text>
      <text x="20" y="168" fill="#A3C49D" font-size="11" font-weight="600">✓ Prevents orphaned cascade risk</text>
    </g>
  </g>

  <!-- Footer -->
  <text x="600" y="622" fill="#9CA3AF" font-size="11" text-anchor="middle">Spot My Business • Google Business Profile &amp; Digital Asset Governance (/services/google-business-profile-optimization)</text>
</svg>
`;

async function generate() {
  const file1 = path.join(outputDir, 'gbp-website-alignment-kolkata.webp');
  const file2 = path.join(outputDir, 'google-maps-call-growth-kolkata.webp');
  const file3 = path.join(outputDir, 'gbp-optimization-9-step-checklist.webp');
  const file4 = path.join(outputDir, 'science-squad-gbp-comparison.webp');
  const file5 = path.join(outputDir, 'google-maps-seo-storefront-vs-sab.webp');
  const file6 = path.join(outputDir, 'storefront-vs-sab-conversion-flow.webp');
  const file7 = path.join(outputDir, 'local-seo-5-step-strategy-india.webp');
  const file8 = path.join(outputDir, 'authentic-location-page-vs-doorway.webp');
  const file9 = path.join(outputDir, 'geo-vs-aeo-vs-seo-architecture-2026.webp');
  const file10 = path.join(outputDir, 'generative-ai-local-ranking-weights-2026.webp');
  const file11 = path.join(outputDir, 'website-development-cost-india-2026.webp');
  const file12 = path.join(outputDir, 'shopify-gst-hidden-costs-india-2026.webp');
  const file13 = path.join(outputDir, 'gbp-suspension-reinstatement-roadmap-india-2026.webp');
  const file14 = path.join(outputDir, 'gbp-video-verification-3-pillars-india.webp');
  const file15 = path.join(outputDir, 'kolkata-local-seo-3-verticals-2026.webp');
  const file16 = path.join(outputDir, 'kolkata-micro-market-nap-playbook.webp');
  const file17 = path.join(outputDir, 'core-web-vitals-thresholds-2026.webp');
  const file18 = path.join(outputDir, 'lab-vs-crux-75th-percentile-diagnostic.webp');
  const file19 = path.join(outputDir, 'google-review-policy-safe-workflow-india.webp');
  const file20 = path.join(outputDir, 'review-signals-maps-gemini-ai-2026.webp');
  const file21 = path.join(outputDir, 'gsc-page-indexing-diagnostic-matrix-2026.webp');
  const file22 = path.join(outputDir, 'gsc-high-impressions-low-ctr-funnel-2026.webp');
  const file23 = path.join(outputDir, 'recover-suspended-google-account-gbp-2026.webp');
  const file24 = path.join(outputDir, 'prevent-google-account-gbp-suspension-fortress.webp');

  console.log('Rendering gbp-website-alignment-kolkata.webp...');
  await sharp(Buffer.from(gbpSvg))
    .webp({ quality: 90 })
    .toFile(file1);
  console.log('Saved:', file1);

  console.log('Rendering google-maps-call-growth-kolkata.webp...');
  await sharp(Buffer.from(graphSvg))
    .webp({ quality: 90 })
    .toFile(file2);
  console.log('Saved:', file2);

  console.log('Rendering gbp-optimization-9-step-checklist.webp...');
  await sharp(Buffer.from(checklistHeroSvg))
    .webp({ quality: 55, effort: 6 })
    .toFile(file3);
  console.log('Saved:', file3);

  console.log('Rendering science-squad-gbp-comparison.webp...');
  await sharp(Buffer.from(scienceSquadComparisonSvg))
    .webp({ quality: 72, effort: 6 })
    .toFile(file4);
  console.log('Saved:', file4);

  console.log('Rendering google-maps-seo-storefront-vs-sab.webp...');
  await sharp(Buffer.from(mapsStorefrontVsSabSvg))
    .webp({ quality: 62, effort: 6 })
    .toFile(file5);
  console.log('Saved:', file5);

  console.log('Rendering storefront-vs-sab-conversion-flow.webp...');
  await sharp(Buffer.from(storefrontVsSabFlowSvg))
    .webp({ quality: 62, effort: 6 })
    .toFile(file6);
  console.log('Saved:', file6);

  console.log('Rendering local-seo-5-step-strategy-india.webp...');
  await sharp(Buffer.from(localSeoFiveStepSvg))
    .webp({ quality: 62, effort: 6 })
    .toFile(file7);
  console.log('Saved:', file7);

  console.log('Rendering authentic-location-page-vs-doorway.webp...');
  await sharp(Buffer.from(authenticVsDoorwaySvg))
    .webp({ quality: 62, effort: 6 })
    .toFile(file8);
  console.log('Saved:', file8);

  console.log('Rendering geo-vs-aeo-vs-seo-architecture-2026.webp...');
  await sharp(Buffer.from(geoVsAeoVsSeoSvg))
    .webp({ quality: 56, effort: 6 })
    .toFile(file9);
  console.log('Saved:', file9);

  console.log('Rendering generative-ai-local-ranking-weights-2026.webp...');
  await sharp(Buffer.from(generativeAiWeightsSvg))
    .webp({ quality: 56, effort: 6 })
    .toFile(file10);
  console.log('Saved:', file10);

  console.log('Rendering website-development-cost-india-2026.webp...');
  await sharp(Buffer.from(webDevCostIndiaSvg))
    .webp({ quality: 56, effort: 6 })
    .toFile(file11);
  console.log('Saved:', file11);

  console.log('Rendering shopify-gst-hidden-costs-india-2026.webp...');
  await sharp(Buffer.from(hiddenCostsTcoIndiaSvg))
    .webp({ quality: 56, effort: 6 })
    .toFile(file12);
  console.log('Saved:', file12);

  console.log('Rendering gbp-suspension-reinstatement-roadmap-india-2026.webp...');
  await sharp(Buffer.from(gbpSuspensionRoadmapSvg))
    .webp({ quality: 56, effort: 6 })
    .toFile(file13);
  console.log('Saved:', file13);

  console.log('Rendering gbp-video-verification-3-pillars-india.webp...');
  await sharp(Buffer.from(gbpVideoVerificationSvg))
    .webp({ quality: 50, effort: 6 })
    .toFile(file14);
  console.log('Saved:', file14);

  console.log('Rendering kolkata-local-seo-3-verticals-2026.webp...');
  await sharp(Buffer.from(kolkataThreeVerticalsSvg))
    .webp({ quality: 54, effort: 6 })
    .toFile(file15);
  console.log('Saved:', file15);

  console.log('Rendering kolkata-micro-market-nap-playbook.webp...');
  await sharp(Buffer.from(kolkataMicroMarketPlaybookSvg))
    .webp({ quality: 54, effort: 6 })
    .toFile(file16);
  console.log('Saved:', file16);

  console.log('Rendering core-web-vitals-thresholds-2026.webp...');
  await sharp(Buffer.from(coreWebVitalsThresholdsSvg))
    .webp({ quality: 52, effort: 6 })
    .toFile(file17);
  console.log('Saved:', file17);

  console.log('Rendering lab-vs-crux-75th-percentile-diagnostic.webp...');
  await sharp(Buffer.from(labVsCruxDiagnosticSvg))
    .webp({ quality: 52, effort: 6 })
    .toFile(file18);
  console.log('Saved:', file18);

  console.log('Rendering google-review-policy-safe-workflow-india.webp...');
  await sharp(Buffer.from(reviewPolicySafeWorkflowSvg))
    .webp({ quality: 52, effort: 6 })
    .toFile(file19);
  console.log('Saved:', file19);

  console.log('Rendering review-signals-maps-gemini-ai-2026.webp...');
  await sharp(Buffer.from(reviewSignalsMapsGeminiSvg))
    .webp({ quality: 52, effort: 6 })
    .toFile(file20);
  console.log('Saved:', file20);

  console.log('Rendering gsc-page-indexing-diagnostic-matrix-2026.webp...');
  await sharp(Buffer.from(gscIndexingDiagnosticSvg))
    .webp({ quality: 52, effort: 6 })
    .toFile(file21);
  console.log('Saved:', file21);

  console.log('Rendering gsc-high-impressions-low-ctr-funnel-2026.webp...');
  await sharp(Buffer.from(gscHighImpressionsCtrFunnelSvg))
    .webp({ quality: 52, effort: 6 })
    .toFile(file22);
  console.log('Saved:', file22);

  console.log('Rendering recover-suspended-google-account-gbp-2026.webp...');
  await sharp(Buffer.from(recoverGoogleAccountGbpSvg))
    .webp({ quality: 52, effort: 6 })
    .toFile(file23);
  console.log('Saved:', file23);

  console.log('Rendering prevent-google-account-gbp-suspension-fortress.webp...');
  await sharp(Buffer.from(preventAccountGbpSuspensionSvg))
    .webp({ quality: 52, effort: 6 })
    .toFile(file24);
  console.log('Saved:', file24);
}

generate().catch(err => {
  console.error('Error generating images:', err);
  process.exit(1);
});
