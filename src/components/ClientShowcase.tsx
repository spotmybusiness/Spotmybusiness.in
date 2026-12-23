import Image from "next/image";
import { ExternalLink, Activity } from "lucide-react";

interface ClientData {
  id: string;
  name: string;
  website: string;
  linkLabel: string;
  businessType: string;
  market: string;
  reviews: string;
  visibility: string;
  initials: string;
  logo?: string;
  desc: string;
}

const staticClients: ClientData[] = [
  {
    id: "1",
    name: "Jadavpur Vidyapith",
    website: "https://jadavpur-vidyapith-web-smb-1gie.vercel.app/",
    linkLabel: "Website",
    businessType: "Secondary School",
    market: "Jadavpur, Kolkata",
    reviews: "4.4★ Web Rating (350+)",
    visibility: "#1 Branded Search & Knowledge Panel",
    initials: "JV",
    logo: "/images/portfolio/logos/jadavpur-vidyapith-logo.webp",
    desc: "Jadavpur Vidyapith is a historic Govt.-sponsored higher secondary school in South Kolkata.",
  },
  {
    id: "2",
    name: "Bharat Relocators",
    website: "https://bharatrelocators.com/",
    linkLabel: "Website",
    businessType: "Moving & Relocation",
    market: "Haltu, Kolkata",
    reviews: "4.9 Star Rating (300+)",
    visibility: "#1 Bike and Car Transportation Services in India",
    initials: "BR",
    logo: "/images/portfolio/logos/bharat-relocators-logo.webp",
    desc: "Bharat Relocators is a professional moving and relocation service provider in Kolkata.",
  },
  {
    id: "3",
    name: "Royal Home Spa & Massage",
    website: "https://share.google/v5MEm5e4gtQanOJg0",
    linkLabel: "Google Profile",
    businessType: "Home Spa & Massage",
    market: "Kolkata, West Bengal",
    reviews: "5.0 Star Rating (24)",
    visibility: "Top 2 Home Spa Services in Kolkata",
    initials: "RHS",
    logo: "/images/portfolio/logos/royal-home-spa-logo.webp",
    desc: "Royal Home Spa & Massage delivers 24-hour doorstep spa and wellness services across Kolkata.",
  },
  {
    id: "4",
    name: "Haiwaan Music",
    website: "https://share.google/CN9Ltfxk1MyobgPxU",
    linkLabel: "Google Profile",
    businessType: "Recording Studio",
    market: "Mominpore, Kolkata",
    reviews: "5.0 Star Rating (13)",
    visibility: "AI Overview & Top Local Studio",
    initials: "HM",
    logo: "/images/portfolio/logos/haiwaan-music-logo.webp",
    desc: "Haiwaan Music is an independent audio production and recording studio in Mominpore, Kolkata.",
  },
];

function ClientCard({ client }: { client: ClientData }) {
  return (
    <div className="w-[330px] md:w-[420px] shrink-0 glass-panel border border-border-color rounded-2xl p-6 md:p-7 flex flex-col justify-between h-[452px] md:h-[472px] relative group hover:border-bronze/40 transition-colors duration-300">
      {/* Accent glow on hover */}
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-bronze/5 blur-[40px] pointer-events-none group-hover:bg-bronze/10 transition-all duration-300" />

      <div className="min-h-[146px] md:min-h-[156px]">
        <div className="flex justify-between items-start gap-3">
          {/* Verified Client Logo or Initials Avatar */}
          {client.logo ? (
            <Image
              src={client.logo}
              alt={`${client.name} logo — Spot My Business local SEO client in ${client.market}`}
              width={48}
              height={48}
              className="w-12 h-12 rounded-full overflow-hidden border border-border-color bg-white object-cover shadow-md group-hover:border-bronze/50 transition-colors shrink-0"
            />
          ) : (
            <div className="w-12 h-12 rounded-2xl bg-secondary-bg border border-border-color flex items-center justify-center font-heading font-bold text-light-bronze text-lg shadow-md group-hover:border-bronze/50 transition-colors">
              {client.initials}
            </div>
          )}

          <a
            href={client.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border-color bg-secondary-bg text-xs text-gray-text hover:text-heading hover:border-bronze/50 transition-colors shrink-0"
            aria-label={`View ${client.name} ${client.linkLabel.toLowerCase()} (opens in new tab)`}
          >
            <span>{client.linkLabel}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>

        <h3 className="text-xl md:text-2xl font-heading font-bold text-heading mt-5 truncate">
          {client.name}
        </h3>
        <p className="text-gray-text text-xs md:text-sm mt-2 leading-relaxed line-clamp-2">
          {client.desc}
        </p>
      </div>

      {/* Reported project metrics */}
      <div className="border-t border-border-color/60 pt-5 mt-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] uppercase tracking-wider text-light-bronze font-semibold">
            Project Snapshot Data
          </span>
          <span className="text-[9px] text-gray-text/50">
            Reported Metrics
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-secondary-bg/50 p-3 border border-border-color/40 min-h-[64px] flex flex-col justify-center">
            <span className="text-[9px] uppercase tracking-wider text-gray-text/60 block">
              Business Type
            </span>
            <p className="text-xs md:text-[13px] font-semibold text-light-bronze mt-1 leading-snug truncate">
              {client.businessType}
            </p>
          </div>
          <div className="rounded-lg bg-secondary-bg/50 p-3 border border-border-color/40 min-h-[64px] flex flex-col justify-center">
            <span className="text-[9px] uppercase tracking-wider text-gray-text/60 block">
              Market
            </span>
            <p className="text-xs md:text-[13px] font-semibold text-champagne mt-1 leading-snug truncate">
              {client.market}
            </p>
          </div>
          <div className="rounded-lg bg-secondary-bg/50 p-3 border border-border-color/40 min-h-[88px] flex flex-col justify-start">
            <span className="text-[9px] uppercase tracking-wider text-gray-text/60 block">
              Reputation
            </span>
            <p className="text-xs md:text-[13px] font-semibold text-heading mt-1 leading-snug">
              {client.reviews}
            </p>
          </div>
          <div className="rounded-lg bg-secondary-bg/50 p-3 border border-border-color/40 min-h-[88px] flex flex-col justify-start">
            <span className="text-[9px] uppercase tracking-wider text-gray-text/60 block">
              Search Position
            </span>
            <p className="text-xs md:text-[13px] font-semibold text-light-bronze mt-1 leading-snug">
              {client.visibility}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ClientShowcase() {
  // Duplicate the cards once for a seamless infinite marquee loop
  const items = [...staticClients, ...staticClients];

  return (
    <section id="clients" className="py-24 md:py-32 relative bg-primary-bg overflow-hidden scroll-mt-24">
      {/* Background glow */}
      <div className="absolute left-0 top-1/3 w-96 h-96 rounded-full bg-bronze/5 blur-[100px] pointer-events-none" />

      {/* Title / Info */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 mb-12 md:mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-light-bronze font-semibold flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-bronze" />
              Selected Client Work
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-heading">
              Client Showcase &amp; Projects
            </h2>
            <p className="text-gray-text text-sm leading-relaxed mt-2">
              Examples of local businesses we have supported with Google Business Profile optimization, local search alignment, and web presence. Displayed metrics represent recorded project snapshots; individual results depend on business model, competition, and market factors.
            </p>
          </div>
          <span className="text-xs text-gray-text/60 tracking-wider flex items-center gap-1.5 self-start md:self-end">
            Continuous scroll →
          </span>
        </div>
      </div>

      {/* Horizontal Marquee */}
      <div className="relative w-full overflow-hidden">
        {/* Gradient edge masks */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-primary-bg to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-primary-bg to-transparent pointer-events-none z-10" />

        {/* Scrolling row — left to right */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <div className="flex gap-8 px-4">
            {items.map((client, idx) => (
              <ClientCard key={`${client.id}-${idx}`} client={client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

