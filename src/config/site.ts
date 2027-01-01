export const SITE = {
  name: "Misael Lima",
  title: "Misael Lima | Software Engineer",
  description:
    "Software Engineer. I build products end to end, mostly on the backend, with Go, TypeScript and PostgreSQL. Full-Stack Developer at EDGE Innovation Center (UFAL); previously Go backend at DIT/IFAL. Open to international remote roles.",
  descriptionPt:
    "Software Engineer. Construo produtos de ponta a ponta, principalmente no backend, com Go, TypeScript e PostgreSQL. Full-Stack Developer no Centro de Inovação EDGE (UFAL); anteriormente backend em Go na DIT/IFAL. Aberto a vagas remotas internacionais.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://misaellima.com",
  locale: "en_US",
  location: "Brazil",
  availability: "Brazil",
} as const

export function siteDescription(locale: "en" | "pt") {
  return locale === "pt" ? SITE.descriptionPt : SITE.description
}
