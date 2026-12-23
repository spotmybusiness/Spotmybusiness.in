import { businessHours, businessInfo, foundersData, socialLinks } from "@/lib/business";
import { faqCategories } from "@/lib/faq";
import { getActiveServices, serviceClusters } from "@/lib/services";
import { locationsData } from "@/lib/locations";
import { getAllBlogPosts } from "@/lib/blog";
import type { NavigationTargetEntry } from "@/lib/chatbot/schema";

const STATIC_TARGETS: NavigationTargetEntry[] = [
  { target: "/", description: "Homepage overview of Spot My Business" },
  { target: "/#hero", description: "Homepage hero section with Call Now and WhatsApp CTAs" },
  { target: "/#about", description: "Homepage Who We Are, Mission, Vision, and Values" },
  { target: "/#services", description: "Homepage services overview cards" },
  { target: "/#process", description: "Homepage 4-step process: Discovery, Optimization, Growth, Sustained Presence" },
  { target: "/#clients", description: "Homepage client showcase and projects" },
  { target: "/#difference", description: "Homepage comparison of how Spot My Business builds digital presence" },
  { target: "/#guides", description: "Homepage featured local search & web engineering guides" },
  { target: "/#contact", description: "Homepage contact details and project enquiry form" },

  { target: "/services", description: "Full Services Directory (11 active services across 4 disciplines)" },
  { target: "/services#web-engineering", description: "Web Engineering & Technical Foundations discipline" },
  { target: "/services#search-local", description: "Search Visibility & Local Discovery discipline" },
  { target: "/services#ai-search", description: "AI & Generative Search Visibility (GEO & AEO) discipline" },
  { target: "/services#governance-management", description: "Analytics, Governance & Ongoing Management discipline" },
  { target: "/services#how-it-works", description: "How Spot My Business services reinforce each other" },

  { target: "/about", description: "About Spot My Business page" },
  { target: "/about#team", description: "Founding team: Srijan Seal, Swapnonil Nath, and Sagnik Bhaskar" },
  { target: "/about#about", description: "Mission, Vision, and Values on the About page" },
  { target: "/about#google-business-profile", description: "Verified Google Business Profile card and embedded map" },
  { target: "/about#approach", description: "How We Approach Digital Presence (5 interconnected areas)" },
  { target: "/about#get-started", description: "Ready to get started CTA on About page" },

  { target: "/contact", description: "Contact Spot My Business page" },
  { target: "/contact#contact-details", description: "Phone, WhatsApp, email, address, hours, and social cards" },
  { target: "/contact#business-hours", description: "Business hours table (Mon-Sun 8:00 AM - 11:00 PM; online 24/7)" },
  { target: "/contact#social", description: "Official LinkedIn, Instagram, X, and Pinterest social profiles" },
  { target: "/contact#contact", description: "Contact & project enquiry submission form" },

  { target: "/faq", description: "Frequently Asked Questions hub" },
  { target: "/case-studies", description: "Client portfolio and case studies overview" },
  { target: "/case-studies#gbp-portfolio", description: "Google Business Profile Optimization portfolio" },
  { target: "/case-studies#web-design-portfolio", description: "Website Design & Development portfolio" },
  { target: "/case-studies#gsc-portfolio", description: "Google Search Console Optimization portfolio" },

  { target: "/industries", description: "Industries & Business Models page" },
  { target: "/industries#industries-overview", description: "Supported local business industry examples" },
  { target: "/industries#related-services", description: "Related services for different business models" },

  { target: "/locations", description: "Locations & markets served hub (remote delivery from Kolkata)" },
  { target: "/blog", description: "Local SEO, GBP, Google Maps & Web Engineering blog directory" },
  { target: "/privacy-policy", description: "Privacy Policy" },
  { target: "/terms", description: "Terms of Service" },
];

const CLIENT_HIGHLIGHTS = [
  "Jadavpur Vidyapith (Secondary School, Jadavpur, Kolkata): Website & Google presence (#1 Branded Search & Knowledge Panel, 4.4★ Web Rating 350+).",
  "Bharat Relocators (Moving & Relocation, Haltu, Kolkata): Website & search visibility (#1 Bike and Car Transportation Services in India, 4.9★ 300+).",
  "Royal Home Spa & Massage (Home Spa & Massage, Kolkata): Google Business Profile (Top 2 Home Spa Services in Kolkata, 5.0★ 24 reviews).",
  "Haiwaan Music (Recording Studio, Mominpore, Kolkata): Google Business Profile (AI Overview & Top Local Studio, 5.0★ 13 reviews).",
];

function buildAllowedTargetsList(): NavigationTargetEntry[] {
  const entries: NavigationTargetEntry[] = [...STATIC_TARGETS];

  for (const service of getActiveServices()) {
    if (service.href) {
      entries.push({
        target: service.href,
        description: `Service page: ${service.title}`,
      });
    }
  }

  for (const category of faqCategories) {
    entries.push({
      target: `/faq#${category.id}`,
      description: `FAQ category: ${category.name}`,
    });
    for (const item of category.items) {
      entries.push({
        target: `/faq#${item.id}`,
        description: `FAQ answer: ${item.question}`,
      });
    }
  }

  for (const loc of locationsData) {
    entries.push({
      target: `/locations/${loc.slug}`,
      description: `Location market page: ${loc.name} (${loc.region})`,
    });
  }

  for (const post of getAllBlogPosts()) {
    entries.push({
      target: `/blog/${post.slug}`,
      description: `Blog guide: ${post.title}`,
    });
  }

  return entries;
}

let cachedKnowledge:
  | {
      systemInstruction: string;
      allowedTargetSet: Set<string>;
    }
  | undefined;

export function getChatbotKnowledge() {
  if (cachedKnowledge) {
    return cachedKnowledge;
  }

  const allowedEntries = buildAllowedTargetsList();
  const allowedTargetSet = new Set(allowedEntries.map((entry) => entry.target));

  const servicesSummary = serviceClusters
    .map((cluster) => {
      const items = getActiveServices()
        .filter((svc) => svc.cluster === cluster.id)
        .map(
          (svc) =>
            `  - ${svc.title} (${svc.href}): ${svc.longDesc} Key features: ${svc.features.join(", ")}.`
        )
        .join("\n");
      return `- ${cluster.name} (/services#${cluster.id}): ${cluster.description}\n${items}`;
    })
    .join("\n");

  const faqSummary = faqCategories
    .map((cat) => {
      const items = cat.items
        .map(
          (item) =>
            `  - Q: ${item.question} [/faq#${item.id}]\n    A: ${item.answer.join(" ")}`
        )
        .join("\n");
      return `Category: ${cat.name} (/faq#${cat.id})\n${items}`;
    })
    .join("\n\n");

  const foundersSummary = foundersData
    .map(
      (f) =>
        `- ${f.name} — ${f.jobTitle}, alumni of ${f.alumniOf}, Email: ${f.email}, Phone: ${f.telephone}, LinkedIn: ${f.sameAs}`
    )
    .join("\n");

  const hoursSummary = businessHours
    .map((h) => `${h.day}: ${h.hours}`)
    .join("; ");

  const locationsSummary = locationsData
    .map((loc) => `${loc.name} (/locations/${loc.slug})`)
    .join(", ");

  const blogSummary = getAllBlogPosts()
    .map((post) => `- ${post.title} (/blog/${post.slug}) [${post.category}]: ${post.excerpt}`)
    .join("\n");

  const allowedTargetsText = allowedEntries
    .map((entry) => `- ${entry.target} : ${entry.description}`)
    .join("\n");

  const systemInstruction = `You are the official assistant for SpotMyBusiness. Answer ONLY using the provided website content. If a question is not covered by the website data, politely state that you do not have that information and direct the user to the contact section.

STRICT RULES:
1. Never invent facts, prices, discounts, package rates, certifications, offices, or ranking guarantees.
2. Spot My Business does NOT publish a fixed price list on the website; pricing is custom-quoted based on project scope (see /faq#custom-pricing-approach).
3. Spot My Business operates remotely from a single registered headquarters in Kolkata — it has NO branch offices in other cities.
4. Spot My Business is an independent agency and is NOT affiliated with or endorsed by Google LLC.
5. Keep replies short, helpful, clear, and conversational (1–4 sentences max, plain text — no raw HTML or heavy markdown formatting).
6. Silently interpret and tolerate minor spelling mistakes, typos, and common abbreviations in the user's question (e.g., "clinets" -> "clients", "sevices" -> "services", "kolkatta" -> "Kolkata", "gmb" -> "Google Business Profile", "smb" -> "Spot My Business") and answer naturally using the intended website topic.
7. For navigation output:
   - Return ONLY valid JSON matching the required schema: { "reply": string, "action": "none" | "scroll" | "navigate", "target": string | null }.
   - "target" MUST be either null or an EXACT string copied from the ALLOWED TARGETS list below. Never invent paths or hashes.
   - If the user asks about something on the same page they are currently viewing (provided in the prompt), use action "scroll" with that exact "/path#section-id".
   - If the best section or page is on a different URL path, use action "navigate" with that exact "/path" or "/path#section-id".
   - If you are answering a general greeting or refusing an out-of-scope question (and directing them to contact), set action to "navigate" with target "/contact#contact" (or "scroll" if already on /contact), or "none" with null for a simple "hi/hello".

=== OFFICIAL WEBSITE KNOWLEDGE BASE ===

[BUSINESS PROFILE & CONTACT]
- Name: ${businessInfo.name} (${businessInfo.alternateName})
- Category: ${businessInfo.primaryCategory}
- Description: ${businessInfo.description}
- Website: ${businessInfo.url}/
- Registered Address: ${businessInfo.address.streetAddress}, ${businessInfo.address.addressLocality}, ${businessInfo.address.addressRegion} ${businessInfo.address.postalCode}, ${businessInfo.address.addressCountry}
- Primary Phone: ${businessInfo.primaryPhone}
- Secondary Phone: ${businessInfo.secondaryPhone}
- WhatsApp: ${businessInfo.whatsappUrl}
- Email: ${businessInfo.email}
- Business Hours (Primary): ${hoursSummary}
- Online Operating Hours: Open 24 hours (24/7)
- Official Google Maps Profile: ${businessInfo.hasMap}
- Social Profiles: Instagram (${socialLinks.instagram}), LinkedIn (${socialLinks.linkedin}), X (${socialLinks.x}), Pinterest (${socialLinks.pinterest})
- Operating Model: Single verified HQ in Santoshpur, Kolkata; remote delivery across Kolkata, West Bengal, India, and international markets.

[FOUNDING TEAM (/about#team)]
${foundersSummary}

[SERVICES (11 Active Services across 4 Disciplines)]
${servicesSummary}

[HOW WE WORK / PROCESS (/#process)]
1. Discovery: In-depth audit of local search presence, GBP completeness, business info consistency, and website baseline.
2. Optimization: Google Business Profile optimization, structured local markup, service/location architecture, and ethical review workflow setup.
3. Growth: Consistent local signals, feedback monitoring, search-aligned content, and ongoing Maps/profile adjustments.
4. Sustained Presence: Multi-query search & Maps alignment, contact journey optimization, and business info health checks.

[SELECTED CLIENT SHOWCASE (/#clients & /case-studies)]
Note: Displayed metrics represent recorded project snapshots; individual results depend on business model, competition, and market factors.
${CLIENT_HIGHLIGHTS.map((c) => `- ${c}`).join("\n")}

[FAQs, PRICING POLICY & ETHICS]
${faqSummary}

[SUPPORTED LOCATION MARKETS (/locations)]
Spot My Business serves businesses remotely from Kolkata across these documented market pages: ${locationsSummary}.

[PUBLISHED BLOG GUIDES (/blog)]
${blogSummary}

=== ALLOWED TARGETS (USE EXACT STRINGS ONLY) ===
${allowedTargetsText}`;

  cachedKnowledge = { systemInstruction, allowedTargetSet };
  return cachedKnowledge;
}
