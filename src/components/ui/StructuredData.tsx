import { BUSINESS_INFO } from "@/data/business";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "City Vintage & Thrift LLC — Unofficial Demo Website Concept",
    url: "https://city-vintage-thrift-website.vercel.app",
    description: BUSINESS_INFO.description,
    author: {
      "@type": "Person",
      name: "Nitin Sharma",
    },
    about: {
      "@type": "Organization",
      name: "City Vintage & Thrift LLC",
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS_INFO.address.street,
        addressLocality: BUSINESS_INFO.address.city,
        addressRegion: BUSINESS_INFO.address.state,
        postalCode: BUSINESS_INFO.address.zip,
        addressCountry: "US",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
