export const PROFILE = {
  name: "Misael Lima",
  role: "Software Engineer",
  location: "Brazil",
  eyebrow: "Software engineer · Brazil",
  headline: "Backend engineer working with Go, TypeScript and PostgreSQL",
  summary:
    "Brazilian software engineer focused on backend systems, end-to-end products, and applied AI.",
  about: [
    "I’m a backend engineer focused on Go, TypeScript, and PostgreSQL — modeling domains, designing asynchronous workflows, and shipping the interfaces people need to use them.",
    "As a pedagogical coordinator in public education, I translate messy human workflows into data models, which is how FélixHub and EduNex started.",
    "I’m looking for backend-focused, product-minded teams — especially international remote roles.",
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
