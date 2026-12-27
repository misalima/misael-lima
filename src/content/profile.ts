export const PROFILE = {
  name: "Misael Lima",
  role: "Software Engineer",
  location: "Brazil",
  eyebrow: "Software engineer · Brazil",
  headline: "Software Engineer with a backend focus.",
  summary:
    "Brazilian software engineer focused on backend systems, end-to-end products, and applied AI.",
  about: [
    "Alongside my work as a full-stack developer at Centro de Inovação EDGE, I also work as a pedagogical coordinator in public education. Moving between those two worlds has taught me to turn complex, human workflows into clear data models, rules, and software behavior.",
    "My engineering work centers on backend architecture and product delivery: modeling domains in PostgreSQL, designing asynchronous workflows, and connecting them to interfaces people can actually use. I work across the stack when a product needs it, while deliberately going deeper on backend and systems engineering.",
    "Software engineering is my long-term direction. I’m especially interested in backend-focused, product-minded teams — including international remote roles.",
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
