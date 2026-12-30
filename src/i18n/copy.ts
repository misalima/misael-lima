import type { Locale } from "@/i18n/config"
import { UI, type UiCopy } from "@/i18n/ui"

export type { UiCopy }

export const PROFILE_COPY = {
  en: {
    about: [
      "I’m a full-stack developer at Centro de Inovação EDGE and a pedagogical coordinator in public education. Working across both has taught me to turn messy, human workflows into clear data models, rules, and software behavior.",
      "Day to day I focus on backend architecture and product delivery: modeling domains in PostgreSQL, designing asynchronous workflows, and connecting them to interfaces people can actually use. I work across the stack when the product needs it, with a deliberate depth in backend and systems engineering.",
      "I’m looking for backend-focused, product-minded teams — especially international remote roles.",
    ],
  },
  pt: {
    about: [
      "Além do meu trabalho como desenvolvedor full stack no Centro de Inovação EDGE, atuo como coordenador pedagógico na educação pública. Circular entre esses dois ambientes me ensinou a transformar processos humanos e complexos em modelos de dados, regras e comportamentos explícitos de sistema.",
      "Meu trabalho em engenharia se concentra em arquitetura de backend e entrega de produto: modelar domínios em PostgreSQL, desenhar fluxos assíncronos e conectá-los a interfaces que as pessoas realmente usam. Atuo em toda a stack quando o produto pede, enquanto aprofundo minha especialização em backend e sistemas.",
      "Busco times orientados a produto, com foco em backend — em especial vagas remotas internacionais.",
    ],
  },
} as const

export const EDUCATION_COPY = {
  en: [
    {
      institution: "Federal Institute of Alagoas (IFAL), Arapiraca Campus",
      degree: "Bachelor’s degree in Information Systems",
      status: "Expected June 2027",
    },
    {
      institution: "State University of Alagoas (UNEAL)",
      degree: "Bachelor’s degree in Letters — English",
      status: "2019",
    },
  ],
  pt: [
    {
      institution: "Instituto Federal de Alagoas (IFAL), Campus Arapiraca",
      degree: "Bacharelado em Sistemas de Informação",
      status: "Previsão jun/2027",
    },
    {
      institution: "Universidade Estadual de Alagoas (UNEAL)",
      degree: "Graduação em Letras — Inglês",
      status: "2019",
    },
  ],
} as const

export const EXPERIENCE_COPY = {
  en: [
    {
      title: "Full-Stack Developer",
      organization: "Centro de Inovação EDGE",
      period: "Apr 2026 to Present",
      summary:
        "Building a confidential client MVP with a NestJS hexagonal backend, React, PostgreSQL, Prisma, BullMQ, Redis, and SSE.",
      points: [
        "Built an asynchronous PDF processing pipeline with BullMQ — text extraction in a worker thread with time/memory limits, and live status updates over SSE.",
        "Implemented token-rotation auth and a configurable business-rules engine with a React Flow visual editor.",
        "Separated retryable failures (e.g. out-of-memory) from terminal ones (e.g. timeout on a bad PDF) so one file couldn’t stall the queue.",
        "Introduced immutable agent-configuration versions so each request stays tied to the version it used.",
      ],
      note: "Product and client details are omitted under confidentiality obligations.",
      group: "software" as const,
    },
    {
      title: "Backend Development Intern",
      organization: "DIT, Instituto Federal de Alagoas (IFAL)",
      period: "Jun 2025 to Jun 2026",
      summary:
        "One-year internship on institutional systems at IFAL’s IT directorate, focused on Go APIs and a strategic-planning platform.",
      points: [
        "Worked on the Go backend for tracking institutional plans, goals, initiatives, and indicators.",
        "Revised the PostgreSQL data model and the API endpoints and validation that depended on it.",
      ],
      note: undefined,
      group: "software" as const,
    },
    {
      title: "Backend Development Volunteer",
      organization: "DIT, Instituto Federal de Alagoas (IFAL)",
      period: "Jan 2024 to Jun 2025",
      summary:
        "Volunteer work at IFAL’s IT directorate building Go REST APIs and an authentication microservice.",
      points: [
        "Developed REST APIs in Go with GORM and PostgreSQL.",
        "Contributed to an authentication microservice used by institutional systems.",
      ],
      note: undefined,
      group: "software" as const,
    },
    {
      title: "Pedagogical Coordinator",
      organization: "Secretaria de Estado da Educação de Alagoas",
      period: "May 2023 to Present",
      summary:
        "I work with the school staff to organize class councils and follow up with students.",
      points: [
        "I built projects like FélixHub and EduNex based on problems I encountered firsthand in that work.",
      ],
      note: undefined,
      group: "additional" as const,
    },
  ],
  pt: [
    {
      title: "Desenvolvedor Full Stack",
      organization: "Centro de Inovação EDGE",
      period: "abr. de 2026 até agora",
      summary:
        "Trabalho num MVP confidencial de cliente com backend NestJS em arquitetura hexagonal, React, PostgreSQL, Prisma, BullMQ, Redis e SSE.",
      points: [
        "Construí o pipeline assíncrono de processamento de PDFs com BullMQ, com extração de texto numa worker thread limitada por tempo e memória e status ao vivo no frontend via SSE.",
        "Implementei autenticação com rotação de tokens e um motor configurável de regras de negócio com editor visual em React Flow.",
        "Separei as falhas que valem nova tentativa, como falta de memória, das que não valem, como um timeout, pra um PDF problemático não ficar ocupando a fila.",
        "Implementei o versionamento imutável das configurações dos agentes, pra cada requisição continuar ligada à versão que usou.",
      ],
      note: "Detalhes de produto e cliente omitidos por obrigação de confidencialidade.",
      group: "software" as const,
    },
    {
      title: "Estagiário de desenvolvimento backend",
      organization: "DIT, Instituto Federal de Alagoas (IFAL)",
      period: "jun. de 2025 a jun. de 2026",
      summary:
        "Estágio de um ano em sistemas institucionais na diretoria de TI do IFAL, com foco em APIs em Go e numa plataforma de planejamento estratégico.",
      points: [
        "Trabalhei no backend em Go para acompanhar planos institucionais, metas, iniciativas e indicadores.",
        "Ajustei o modelo de dados no PostgreSQL e os endpoints e validações de entrada que usavam esse modelo.",
      ],
      note: undefined,
      group: "software" as const,
    },
    {
      title: "Voluntário de desenvolvimento backend",
      organization: "DIT, Instituto Federal de Alagoas (IFAL)",
      period: "jan. de 2024 a jun. de 2025",
      summary:
        "Trabalho voluntário na diretoria de TI do IFAL construindo APIs REST em Go e um microsserviço de autenticação.",
      points: [
        "Desenvolvi APIs REST em Go com GORM e PostgreSQL.",
        "Trabalhei num microsserviço de autenticação usado por sistemas institucionais.",
      ],
      note: undefined,
      group: "software" as const,
    },
    {
      title: "Coordenador pedagógico",
      organization: "Secretaria de Estado da Educação de Alagoas",
      period: "maio de 2023 até agora",
      summary:
        "Organizo os conselhos de classe e acompanho os alunos junto com a equipe da escola.",
      points: [
        "Construí projetos como o FélixHub e o EduNex a partir de problemas que conheci por dentro nesse trabalho.",
      ],
      note: undefined,
      group: "additional" as const,
    },
  ],
} as const

export const ARTICLE_COPY = {
  en: [
    {
      description:
        "How retrieval-augmented generation changes context handling in a long-lived chat, including embeddings, similarity thresholds, and the limits of vector search.",
    },
    {
      description:
        "Integrating an LLM chat into a NestJS backend using GitHub Models, keeping the first iteration off paid inference APIs.",
    },
    {
      description:
        "Applying ports and adapters in a small Go REST API so domain rules stay independent from HTTP and persistence.",
    },
  ],
  pt: [
    {
      description:
        "Como retrieval-augmented generation muda o tratamento de contexto num chat de longa duração: embeddings, limiares de similaridade e os limites da busca vetorial.",
    },
    {
      description:
        "Como integrar chat com LLM num backend NestJS usando GitHub Models, sem pagar API de inferência na primeira versão.",
    },
    {
      description:
        "Tutorial de ports and adapters numa API REST simples em Go, para as regras de domínio não dependerem de HTTP nem de persistência.",
    },
  ],
} as const

export function ui(locale: Locale): UiCopy {
  return UI[locale] as UiCopy
}
