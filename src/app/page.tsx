import { RetreatPageClient } from "@/components/RetreatPageClient";
import { FAQ_ITEMS, RETREAT_BRAND, RETREAT_CONTACT } from "@/data/retreat";
import { requireProductionSiteUrl } from "@/lib/site-url";

const siteUrl = requireProductionSiteUrl();

const resolveUrl = (path: string) => (siteUrl ? `${siteUrl}${path}` : path);

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "MUPPRA Ayurvedic Wellness & Nature Retreat",
    description:
      "A peaceful, family-oriented Ayurvedic wellness and nature retreat in Khatpewadi, Bhukum near Pune—offering quiet accommodation, Ayurvedic wellness experiences, a 100+ cow Goshala, Pathyam vegetarian dining, and serene natural surroundings.",
    url: resolveUrl("/"),
    telephone: "+91-9175692255",
    email: RETREAT_CONTACT.email,
    image: [
      resolveUrl("/images/hero-bhukum.webp"),
      resolveUrl("/images/real-cottage-lawns.webp"),
      resolveUrl("/images/real-dining-hall.webp"),
    ],
    hasMap: RETREAT_CONTACT.googleMapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Off Bharat Petroleum Petrol Pump, near Pathyam Ayurvedic Restaurant, Khatpewadi, Bhukum",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "412115",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RETREAT_CONTACT.coordinates.lat,
      longitude: RETREAT_CONTACT.coordinates.lng,
    },
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Goshala (100+ indigenous Tharparkar & Gir cows)",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Pathyam Dining (On-campus Ayurvedic vegetarian restaurant)",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Accommodation facilities (AC red-brick cottages & balcony rooms)",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Meditation spaces & quiet nature walkways",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Ayurvedic wellness experiences (subject to availability)",
        value: true,
      },
    ],
    sameAs: [
      RETREAT_CONTACT.instagramUrl,
      RETREAT_CONTACT.facebookUrl,
      RETREAT_BRAND.hospitalWebsiteUrl,
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <RetreatPageClient />
    </>
  );
}
