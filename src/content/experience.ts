export interface ExperienceItem {
  title: string
  organization: string
  period?: string
  summary: string
  points: string[]
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Software Engineering",
    organization: "Centro de Inovação Edge",
    period: "2026 — Present",
    summary:
      "Building production software in a team environment, with a backend focus in TypeScript.",
    points: [
      "Backend systems and APIs with NestJS and TypeScript",
      "Frontend integration with React when the product requires it",
      "AI-enabled features and third-party integrations",
      "Code review, debugging and delivery in a production/team setting",
    ],
  },
  {
    title: "Backend development",
    organization: "DIT — IFAL",
    summary:
      "Backend work on institutional systems, with an emphasis on Go, APIs and maintainable architecture.",
    points: [
      "REST APIs in Go",
      "Hexagonal architecture in practice",
      "PostgreSQL and Docker as part of the delivery path",
    ],
  },
  {
    title: "Pedagogical Coordinator",
    organization: "Education",
    summary:
      "Years working directly with school operations gave me first-hand exposure to workflows that later became software products such as ÉlidaHub and EduNex.",
    points: [
      "Direct contact with class councils, student follow-up and coordination routines",
      "A domain background that informs product and data modeling in education systems",
    ],
  },
]
