import type { Locale } from "@/i18n/config"
import { UI, type UiCopy } from "@/i18n/ui"

export type { UiCopy }

export const PROFILE_COPY = {
  en: {
    about: [
      "I'm a Brazilian software engineer with a background in Information Systems and education. I spent years working directly with real educational workflows before building software to solve some of those problems.",
      "Today I work across the stack, with deeper focus on backend engineering, architecture and increasingly production AI applications. I work in English and Portuguese.",
    ],
    focus: [
      { title: "Backend systems", body: "Go, Node.js, NestJS, APIs, concurrency, async processing." },
      { title: "Data and reliability", body: "PostgreSQL, Redis, transactions, queues, reliability." },
      { title: "End-to-end products", body: "React, Next.js, frontend integration, deployment." },
      { title: "Applied AI", body: "LLM integrations, AI agents, RAG, structured workflows." },
    ],
    exploring: [
      "Distributed systems",
      "Reliable background processing",
      "Production AI systems",
      "Observability",
      "System design",
    ],
  },
  pt: {
    about: [
      "Sou um engenheiro de software brasileiro, com formação em Sistemas de Informação e passagem pela educação. Passei anos em contato direto com rotinas escolares antes de construir software para parte desses problemas.",
      "Hoje trabalho em toda a stack, com mais profundidade em backend, arquitetura e, cada vez mais, aplicações de IA em produção. Trabalho em inglês e em português.",
    ],
    focus: [
      { title: "Sistemas de backend", body: "Go, Node.js, NestJS, APIs, concorrência, processamento assíncrono." },
      { title: "Dados e confiabilidade", body: "PostgreSQL, Redis, transações, filas, confiabilidade." },
      { title: "Produtos de ponta a ponta", body: "React, Next.js, integração de frontend, deploy." },
      { title: "IA aplicada", body: "Integrações com LLM, agentes, RAG, fluxos estruturados." },
    ],
    exploring: [
      "Sistemas distribuídos",
      "Processamento em background confiável",
      "Sistemas de IA em produção",
      "Observabilidade",
      "System design",
    ],
  },
} as const

export const EXPERIENCE_COPY = {
  en: [
    {
      title: "Software Engineering",
      organization: "Centro de Inovação Edge",
      period: "2026 — Present",
      summary: "Building production software in a team environment, with a backend focus in TypeScript.",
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
      period: undefined,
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
      period: undefined,
      summary:
        "Years working directly with school operations gave me first-hand exposure to workflows that later became software products such as ÉlidaHub and EduNex.",
      points: [
        "Direct contact with class councils, student follow-up and coordination routines",
        "A domain background that informs product and data modeling in education systems",
      ],
    },
  ],
  pt: [
    {
      title: "Engenharia de software",
      organization: "Centro de Inovação Edge",
      period: "2026 — Atual",
      summary: "Construção de software em produção, em time, com foco em backend em TypeScript.",
      points: [
        "Sistemas de backend e APIs com NestJS e TypeScript",
        "Integração de frontend com React quando o produto pede",
        "Funcionalidades com IA e integrações de terceiros",
        "Code review, debugging e entrega em ambiente de produção",
      ],
    },
    {
      title: "Desenvolvimento backend",
      organization: "DIT — IFAL",
      period: undefined,
      summary:
        "Trabalho de backend em sistemas institucionais, com ênfase em Go, APIs e arquitetura sustentável.",
      points: [
        "APIs REST em Go",
        "Arquitetura hexagonal na prática",
        "PostgreSQL e Docker no caminho de entrega",
      ],
    },
    {
      title: "Coordenador pedagógico",
      organization: "Educação",
      period: undefined,
      summary:
        "Anos em operação escolar me deram contato direto com rotinas que depois viraram produtos como ÉlidaHub e EduNex.",
      points: [
        "Contato direto com conselhos de classe, acompanhamento de alunos e rotina de coordenação",
        "Um repertório de domínio que informa modelagem de produto e de dados em sistemas educacionais",
      ],
    },
  ],
} as const

export const ARTICLE_COPY = {
  en: [
    {
      description:
        "How retrieval-augmented generation changes context handling in a long-lived chat, including embeddings, similarity thresholds and the limits of vector search.",
    },
    {
      description:
        "Integrating an LLM chat into a NestJS backend using GitHub Models, keeping the first iteration off paid inference APIs.",
    },
    {
      description:
        "Applying ports and adapters in a Go REST API so domain rules stay independent from HTTP and persistence.",
    },
  ],
  pt: [
    {
      description:
        "Como retrieval-augmented generation muda o tratamento de contexto num chat de longa duração. Embeddings, limiares de similaridade e os limites da busca vetorial.",
    },
    {
      description:
        "Como integrei um chat com LLM num backend NestJS usando GitHub Models, sem pagar API de inferência na primeira versão.",
    },
    {
      description:
        "Ports and adapters numa API REST em Go, para as regras de domínio não dependerem de HTTP nem de persistência.",
    },
  ],
} as const

export function ui(locale: Locale): UiCopy {
  return UI[locale] as UiCopy
}
