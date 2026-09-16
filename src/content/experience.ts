export interface ExperienceItem {
  title: string
  organization: string
  period?: string
  summary: string
  points: string[]
  note?: string
  group: "software" | "additional"
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Full-Stack Developer",
    organization: "Centro de Inovação EDGE",
    period: "Apr 2026 to Present",
    summary:
      "Working in a cross-functional team on a confidential AI-enabled MVP in controlled validation with client users. Joined early and own foundational backend work under technical supervision.",
    points: [
      "NestJS backend with hexagonal architecture, PostgreSQL modeling, and cookie-based auth",
      "Asynchronous document pipeline with BullMQ, retries, and live status over SSE",
    ],
    note: "Product and client details are omitted under confidentiality obligations.",
    group: "software",
  },
  {
    title: "Backend Development Intern",
    organization: "DIT, Instituto Federal de Alagoas (IFAL)",
    period: "May 2025 to May 2026",
    summary:
      "One-year internship on institutional systems at IFAL’s IT directorate, focused on Go APIs and maintainable architecture.",
    points: ["Go REST APIs with hexagonal architecture, PostgreSQL, and Docker"],
    group: "software",
  },
  {
    title: "Pedagogical Coordinator",
    organization: "Secretaria de Estado da Educação de Alagoas",
    period: "May 2023 to Present",
    summary:
      "Coordinate student follow-up, class councils, and school operational workflows. This work gives me direct domain knowledge that informs the data models and product decisions behind my education software projects.",
    points: [],
    group: "additional",
  },
]
