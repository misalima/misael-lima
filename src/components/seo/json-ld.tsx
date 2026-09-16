import { SOCIAL_LINKS } from "@/config/links"
import { SITE } from "@/config/site"

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: "Software Engineer",
    url: SITE.url,
    sameAs: [
      SOCIAL_LINKS.github,
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.medium,
      SOCIAL_LINKS.instagram,
    ],
    telephone: "+5582988434518",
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
