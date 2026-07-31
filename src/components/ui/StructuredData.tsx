import { BUSINESS_INFO } from "@/data/business";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: BUSINESS_INFO.name,
    description: BUSINESS_INFO.description,
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458e5e?auto=format&fit=crop&w=1200&q=80",
    telephonicUrl: BUSINESS_INFO.email,
    email: BUSINESS_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 43.75489,
      longitude: -87.71485,
    },
    url: "https://city-vintage-thrift-website.vercel.app",
    sameAs: [
      BUSINESS_INFO.socials.instagram.url,
      BUSINESS_INFO.socials.facebook.url,
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
    paymentAccepted: "Cash, Credit Card",
    areaServed: "Sheboygan, WI and surrounding area",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
