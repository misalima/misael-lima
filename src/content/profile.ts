export const PROFILE = {
  name: "Misael Lima",
  role: "Software Engineer",
  location: "Brazil",
  eyebrow: "Software engineer · Brazil",
  headline: "Software Engineer with a backend focus.",
  summary:
    "Brazilian software engineer focused on backend systems, end-to-end products, and applied AI.",
  about: [
    "Alongside my software engineering work, I currently work as a pedagogical coordinator. That direct exposure to school operations informs how I model workflows and data in education products such as ÉlidaHub and EduNex.",
    "I currently work in both software development and pedagogical coordination, with my long-term career focused on software engineering.",
  ],
  languages: ["Portuguese", "English"],
} as const

export const TECHNOLOGIES = {
  Backend: ["Go", "TypeScript", "Node.js", "NestJS"],
  Data: ["PostgreSQL", "Redis", "Supabase"],
  Frontend: ["React", "Next.js"],
  Infrastructure: ["Docker"],
  AI: ["LLM integration", "RAG"],
} as const
