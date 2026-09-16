import { SITE } from "@/config/site"

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: "Software Engineer",
    url: SITE.url,
    address: {
      "@type": "PostalAddress",
      addressCountry: "BR",
    },
    description: SITE.description,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
