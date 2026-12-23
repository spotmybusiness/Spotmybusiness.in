import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "./globals.css";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingContactActions from "@/components/FloatingContactActions";
import { ThemeProvider } from "@/components/ThemeProvider";
import WinterAtmosphere from "@/components/WinterAtmosphere";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

import { getLocalBusinessSchema } from "@/lib/business";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.spotmybusiness.in"),

  title: "Spot My Business | Internet Marketing Service in Kolkata",

  description:
    "Spot My Business is an internet marketing service in Kolkata helping businesses grow with Google Business Profile, Google Maps, Local SEO and website solutions.",

  authors: [
    {
      name: "Spot My Business",
    },
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    siteName: "Spot My Business",
    images: [
      {
        url: "/images/og-default.webp",
        width: 1200,
        height: 630,
        alt: "Spot My Business — Web Engineering, Local SEO, Google Maps & AI Search in Kolkata",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    site: "@spotmybusinesss",
    creator: "@spotmybusinesss",
    images: ["/images/og-default.webp"],
  },
};

// Prevent flash of the wrong theme before React loads
const themeScript = `
(function() {
  try {
    var saved = localStorage.getItem('smb-theme');
    var theme = saved || 'system';
    var resolved = theme;

    if (theme === 'system') {
      resolved = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }

    document.documentElement.setAttribute('data-theme', resolved);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getLocalBusinessSchema();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Prevent theme flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />

        {/* LLMs.txt AI Discovery Link */}
        <link rel="describedby" href="/llms.txt" />

        {/* Pinterest Domain Verification */}
        <meta name="p:domain_verify" content="a4bf8e9b760e77d6bc604e2f55814e80" />

        {/* Business Profile Verification */}
        <meta name="business-profile-verification" content="1UV0OrzwFcM-X7sBK4HAXurvXqrcwsF5l8eqntEy96I" />

        {/* Local Business Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>

      <body className="min-h-full bg-primary-bg font-body text-white-text selection:bg-bronze selection:text-white-text">

       


        <ThemeProvider>
          <WinterAtmosphere />
          <Navbar />
          {children}
          <FloatingContactActions />
          <Footer />
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
