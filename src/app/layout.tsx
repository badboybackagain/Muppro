import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { requireProductionSiteUrl } from "@/lib/site-url";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const siteUrl = requireProductionSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default:
      "MUPPRA Nature Retreat | Ayurvedic Wellness & Nature Stay Near Pune",
    template: "%s | MUPPRA Nature Retreat",
  },
  description:
    "Discover MUPPRA, a peaceful, family-oriented Ayurvedic wellness and nature retreat in Bhukum near Pune—offering quiet AC cottages, Ayurvedic wellness experiences, a 100+ cow Goshala, Pathyam vegetarian food, and serene natural surroundings.",
  keywords: [
    "Ayurvedic wellness retreat near Pune",
    "Family wellness retreat near Pune",
    "Peaceful nature stay Bhukum",
    "Ayurvedic rejuvenation stay near Pune",
    "Relaxation stay near Pune",
    "Goshala experience near Pune",
    "Wellness retreat for parents near Pune",
    "Pathyam Satvik dining Bhukum",
  ],
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    ...(siteUrl ? { url: `${siteUrl}/` } : {}),
    siteName: "MUPPRA Ayurvedic Wellness & Nature Retreat",
    title: "MUPPRA — A Peaceful Retreat for Every Generation.",
    description:
      "A calm, family-oriented Ayurvedic wellness and nature retreat in Bhukum, Pune—featuring peaceful cottages, traditional wellness sessions, a 100+ cow Goshala, and Pathyam vegetarian dining.",
    ...(siteUrl
      ? {
          images: [
            {
              url: `${siteUrl}/images/hero-bhukum.webp`,
              width: 1376,
              height: 768,
              alt: "MUPPRA Nature Retreat cottages and lush green lawns in Bhukum, Pune",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "MUPPRA | Ayurvedic Wellness & Nature Retreat Near Pune",
    description:
      "Peaceful accommodation, Ayurvedic wellness experiences, Goshala stillness, and Pathyam vegetarian food in Bhukum near Pune.",
    ...(siteUrl ? { images: [`${siteUrl}/images/hero-bhukum.webp`] } : {}),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      {!siteUrl && (
        <head>
          <meta property="og:image" content="/images/hero-bhukum.webp" />
          <meta property="og:image:width" content="1376" />
          <meta property="og:image:height" content="768" />
          <meta name="twitter:image" content="/images/hero-bhukum.webp" />
        </head>
      )}
      <body className="min-h-screen bg-cream text-ink selection:bg-olive selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
