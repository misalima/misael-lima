export const PROFILE = {
  name: "Misael Lima",
  role: "Software Engineer",
  location: "Brazil",
  eyebrow: "Software Engineer · Brazil",
  headline: "Software Engineer",
  summary:
    "Brazilian software engineer who builds products end to end, mostly on the backend.",
  about: [
    "I’m a software engineer who builds products end to end, mostly on the backend, with Go, TypeScript and PostgreSQL, from data modeling and APIs to the React interfaces on top.",
    "Working in public education taught me to translate messy human workflows into data models, which is how FélixHub and EduNex started.",
    "I’m looking for product-minded teams, especially international remote roles.",
  ],
  languages: "Portuguese (native) · English (fluent)",
} as const

export const TECHNOLOGIES = {
  Backend: ["Go", "TypeScript", "Node.js", "NestJS"],
  Data: ["PostgreSQL", "Prisma", "Redis", "Supabase"],
  Frontend: ["React", "Next.js"],
  Infrastructure: ["Docker"],
  AI: ["LLM integration", "RAG"],
} as const
