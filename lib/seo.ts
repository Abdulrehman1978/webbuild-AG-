import type { Metadata } from "next";

const SITE_URL = "https://tax-zone.in"; // Or the actual domain

interface MetadataProps {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}

export function generateMetadata({
  title,
  description,
  path = "",
  noIndex = false,
}: MetadataProps): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title: {
      default: `${title} | Taxzone Navi Mumbai`,
      template: `%s | Taxzone Navi Mumbai`,
    },
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Taxzone",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Taxzone - Your Financial Legacy, Our Lifelong Commitment",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          nocache: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "name": "Taxzone",
  "image": `${SITE_URL}/og-image.jpg`,
  "@id": `${SITE_URL}/#taxzone`,
  "url": SITE_URL,
  "telephone": "+919324264948",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Office No. 908, Grohitam Premises, APMC, Sector-19, Vashi",
    "addressLocality": "Navi Mumbai",
    "addressRegion": "Maharashtra",
    "postalCode": "400705",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 19.074747,
    "longitude": 73.008402
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "10:00",
    "closes": "19:00"
  },
  "sameAs": [
    "https://tax-zone.in",
    "https://maps.app.goo.gl/rY2N2Z7K6vM2bTQLA"
  ],
  "founder": {
    "@type": "Person",
    "name": "Satkut Shamim"
  },
  "foundingDate": "2003",
  "description": "Taxzone is a trusted financial life partner and tax consultancy in Navi Mumbai serving clients since 2003. We provide GST services, Income Tax planning, Bookkeeping, Startup advisory, and Finance/Loans."
};
