export const PROFILE = {
  name: "Misael Lima",
  role: "Software Engineer",
  location: "Brazil",
  eyebrow: "Software engineer · Brazil",
  headline: "I build software systems from problem to production.",
  summary:
    "I'm Misael Lima, a Software Engineer with a strong backend focus. I build end-to-end applications and increasingly work with AI-powered systems, with particular interest in architecture, reliability, distributed systems, and production engineering.",
  about: [
    "I'm a Brazilian software engineer with a background in Information Systems and education. I spent years working directly with real educational workflows before building software to solve some of those problems.",
    "Today I work across the stack, with deeper focus on backend engineering, architecture and increasingly production AI applications. I work in English and Portuguese.",
  ],
  languages: ["Portuguese", "English"],
} as const

export const ENGINEERING_FOCUS = [
  {
    title: "Backend systems",
    body: "Go, Node.js, NestJS, APIs, concurrency, async processing.",
  },
  {
    title: "Data and reliability",
    body: "PostgreSQL, Redis, transactions, queues, reliability.",
  },
  {
    title: "End-to-end products",
    body: "React, Next.js, frontend integration, deployment.",
  },
  {
    title: "Applied AI",
    body: "LLM integrations, AI agents, RAG, structured workflows.",
  },
] as const

export const TECHNOLOGIES = {
  Backend: ["Go", "Node.js", "NestJS", "REST APIs"],
  Data: ["PostgreSQL", "Redis", "Supabase"],
  Frontend: ["React", "Next.js", "TypeScript"],
  Infrastructure: ["Docker", "CI/CD", "Observability"],
  AI: ["LLM Integration", "AI Agents", "RAG", "Tool Calling"],
} as const

export const CURRENTLY_EXPLORING = [
  "Distributed systems",
  "Reliable background processing",
  "Production AI systems",
  "Observability",
  "System design",
] as const
