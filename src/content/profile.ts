export const PROFILE = {
  name: "Misael Lima",
  role: "Software Engineer",
  location: "Brazil",
  eyebrow: "Software engineer · Brazil",
  headline: "Software Engineer with a backend focus.",
  summary:
    "Brazilian software engineer focused on backend systems, end-to-end products, and applied AI.",
  about: [
    "I’m a full-stack developer at Centro de Inovação EDGE and a pedagogical coordinator in public education. Working across both has taught me to turn messy, human workflows into clear data models, rules, and software behavior.",
    "Day to day I focus on backend architecture and product delivery: modeling domains in PostgreSQL, designing asynchronous workflows, and connecting them to interfaces people can actually use. I work across the stack when the product needs it, with a deliberate depth in backend and systems engineering.",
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
