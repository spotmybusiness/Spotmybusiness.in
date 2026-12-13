import { SnowCap, MinimalPineTree, MinimalSnowflakeIcon } from "@/components/WinterDecorations";

export default function TrustMarquee() {
  const items = [
    "Website Development & Management",
    "Website SEO & Performance",
    "Google Search & Maps Presence",
    "Google Business Profile Optimization",
    "Reputation Management",
  ];

  // Duplicate the array once to create a seamless infinite scroll effect
  const repeatedItems = [...items, ...items];

  return (
    <div className="w-full bg-secondary-bg border-y border-border-color py-6 overflow-hidden relative z-10">
      {/* Subtle settled snow crust along the top banner edge */}
      <SnowCap variant="banner" className="absolute top-0 left-0 right-0 h-2.5 opacity-80 z-20" />

      {/* Soft gradient masks on left and right for high-end look */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-primary-bg to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-primary-bg to-transparent pointer-events-none z-10" />

      <div className="flex w-max">
        {/* Animated Marquee Strip */}
        <div className="animate-marquee flex gap-12 text-sm font-heading font-semibold uppercase tracking-[0.25em] text-light-bronze/80 items-center">
          {repeatedItems.map((item, index) => (
            <div key={index} className="flex items-center gap-6">
              <span>{item}</span>
              {index % 2 === 0 ? (
                <MinimalPineTree size={14} withStar className="opacity-85" />
              ) : (
                <MinimalSnowflakeIcon size={13} className="text-light-bronze/65" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
