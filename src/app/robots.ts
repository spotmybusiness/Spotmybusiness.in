import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/images/", "/_next/image"],
      },
      {
        userAgent: "Googlebot",
        allow: ["/", "/images/", "/_next/image"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/", "/images/", "/_next/image"],
      },
    ],
    sitemap: "https://www.spotmybusiness.in/sitemap.xml",
  };
}

