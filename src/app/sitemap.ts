import type { MetadataRoute } from "next";

import { getAllLocationSlugs } from "@/lib/locations";
import { getAllBlogPosts } from "@/lib/blog";

const SITE_RELEASE_DATE = "2026-11-18";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.spotmybusiness.in";

  const staticRoutes = [
    "",
    "/services",
    "/services/internet-marketing",
    "/services/google-business-profile-optimization",
    "/services/google-maps-seo",
    "/services/local-seo",
    "/services/reputation-management",
    "/services/website-development",
    "/services/website-management",
    "/services/website-seo",
    "/services/website-performance",
    "/services/ai-search-optimization",
    "/services/google-search-console-management",
    "/industries",
    "/locations",
    "/case-studies",
    "/blog",
    "/about",
    "/contact",
    "/faq",
  ];

  const staticRouteImages: Record<string, string[]> = {
    "": [
      `${baseUrl}/images/og-default.webp`,
      `${baseUrl}/assets/logo.png`,
      `${baseUrl}/images/srijan-seal-ceo-spot-my-business-jadavpur-university.webp`,
    ],
    "/services/ai-search-optimization": [
      `${baseUrl}/images/blog/geo-vs-aeo-vs-seo-architecture-2026.webp`,
    ],
    "/services/google-business-profile-optimization": [
      `${baseUrl}/images/blog/gbp-optimization-9-step-checklist.webp`,
      `${baseUrl}/images/blog/science-squad-gbp-comparison.webp`,
    ],
    "/services/google-maps-seo": [
      `${baseUrl}/images/blog/google-maps-seo-storefront-vs-sab.webp`,
    ],
    "/services/local-seo": [
      `${baseUrl}/images/blog/local-seo-5-step-strategy-india.webp`,
    ],
    "/services/website-development": [
      `${baseUrl}/images/portfolio/bharat-relocators-preview.webp`,
      `${baseUrl}/images/portfolio/science-squad-preview.webp`,
    ],
    "/about": [
      `${baseUrl}/images/srijan-seal-ceo-spot-my-business-jadavpur-university.webp`,
      `${baseUrl}/images/team/smb-founders.webp`,
      `${baseUrl}/images/team/swapnonil.webp`,
      `${baseUrl}/images/team/sagnik.webp`,
    ],
    "/case-studies": [
      `${baseUrl}/images/portfolio/jadavpur-vidyapith-preview.webp`,
      `${baseUrl}/images/portfolio/smb-preview.webp`,
      `${baseUrl}/images/portfolio/bharat-relocators-preview.webp`,
      `${baseUrl}/images/portfolio/science-squad-preview.webp`,
      `${baseUrl}/images/portfolio/the-linguist-preview.webp`,
      `${baseUrl}/images/portfolio/wanna-math-preview.webp`,
      `${baseUrl}/images/portfolio/logos/smb-logo.webp`,
      `${baseUrl}/images/portfolio/logos/science-squad-logo.webp`,
      `${baseUrl}/images/portfolio/logos/bharat-relocators-logo.webp`,
      `${baseUrl}/images/portfolio/logos/nayak-caterer-logo.webp`,
      `${baseUrl}/images/portfolio/logos/the-linguist-logo.webp`,
      `${baseUrl}/images/portfolio/logos/royal-home-spa-logo.webp`,
      `${baseUrl}/images/portfolio/logos/jadavpur-vidyapith-logo.webp`,
      `${baseUrl}/images/portfolio/logos/haiwaan-music-logo.webp`,
      `${baseUrl}/images/portfolio/logos/wanna-math-logo.webp`,
    ],
  };

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route === "" ? `${baseUrl}/` : `${baseUrl}${route}`,
    lastModified: SITE_RELEASE_DATE,
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.8 : 0.7,
    ...(staticRouteImages[route] ? { images: staticRouteImages[route] } : {}),
  }));

  const locationEntries: MetadataRoute.Sitemap = getAllLocationSlugs().map((slug) => ({
    url: `${baseUrl}/locations/${slug}`,
    lastModified: SITE_RELEASE_DATE,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = getAllBlogPosts().map((post) => {
    const postImages = [
      post.heroImage,
      ...post.secondaryImages.filter((img) => img.startsWith("/images/blog/")),
    ].map((img) => `${baseUrl}${img}`);

    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.modifiedDate,
      changeFrequency: "monthly",
      priority: 0.8,
      images: Array.from(new Set(postImages)),
    };
  });

  return [...staticEntries, ...locationEntries, ...blogEntries];
}
