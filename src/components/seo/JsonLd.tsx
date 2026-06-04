import { COMPANY } from "@/lib/constants";

export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    description:
      "Cestas de presentes personalizadas, café da manhã, românticas e para datas especiais em Limeira - SP.",
    telephone: COMPANY.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address,
      addressLocality: "Limeira",
      addressRegion: "SP",
      postalCode: COMPANY.zip,
      addressCountry: "BR",
    },
    url: "https://carolcestas.vercel.app",
    sameAs: [COMPANY.instagram],
    priceRange: "$$",
    image: "https://carolcestas.vercel.app/og-image.jpg",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
