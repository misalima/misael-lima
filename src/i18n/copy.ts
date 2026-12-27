import type { Locale } from "@/i18n/config"
import { UI, type UiCopy } from "@/i18n/ui"

export type { UiCopy }

export const PROFILE_COPY = {
  en: {
    about: [
      "Alongside my work as a full-stack developer at Centro de Inovação EDGE, I also work as a pedagogical coordinator in public education. Moving between those two worlds has taught me to turn complex, human workflows into clear data models, rules, and software behavior.",
      "My engineering work centers on backend architecture and product delivery: modeling domains in PostgreSQL, designing asynchronous workflows, and connecting them to interfaces people can actually use. I work across the stack when a product needs it, while deliberately going deeper on backend and systems engineering.",
      "Software engineering is my long-term direction. I’m especially interested in backend-focused, product-minded teams — including international remote roles.",
    ],
  },
  pt: {
    about: [
      "Além do meu trabalho como desenvolvedor full stack no Centro de Inovação EDGE, atuo como coordenador pedagógico na educação pública. Circular entre esses dois ambientes me ensinou a transformar processos humanos e complexos em modelos de dados, regras e comportamentos explícitos de sistema.",
      "Meu trabalho em engenharia se concentra em arquitetura de backend e entrega de produto: modelar domínios em PostgreSQL, desenhar fluxos assíncronos e conectá-los a interfaces que as pessoas realmente usam. Atuo em toda a stack quando o produto pede, enquanto aprofundo minha especialização em backend e sistemas.",
      "Minha direção de longo prazo é a engenharia de software. Tenho especial interesse em times orientados a produto, com foco em backend — inclusive em vagas remotas internacionais.",
    ],
  },
} as const

export const EDUCATION_COPY = {
  en: [
    {
      institution: "Federal Institute of Alagoas (IFAL), Arapiraca Campus",
      degree: "Bachelor’s degree in Information Systems",
      status: "Expected February 2027",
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
      status: "Conclusão prevista para fevereiro de 2027",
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
        "I work on a confidential client MVP with a NestJS hexagonal backend, React, PostgreSQL, Prisma, BullMQ, Redis, and SSE.",
      points: [
        "I built the asynchronous PDF processing pipeline with BullMQ, using a worker thread with time and memory limits for text extraction and SSE for live status updates in the frontend.",
        "I implemented token-rotation auth and a configurable business-rules engine with a React Flow visual editor.",
        "I separated failures worth retrying, such as running out of memory, from failures like a timeout on a problematic PDF, so a single file wouldn’t keep tying up the queue.",
        "I implemented immutable versions of agent configurations so each request stays linked to the version it used.",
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
        "I worked on the Go backend for tracking institutional plans, goals, initiatives, and indicators.",
        "I revised the PostgreSQL data model and the API endpoints and input validation that relied on that model.",
      ],
      note: undefined,
      group: "software" as const,
    },
    {
      title: "Backend Development Apprentice",
      organization: "DIT, Instituto Federal de Alagoas (IFAL)",
      period: "Jan 2024 to Jun 2025",
      summary:
        "Apprenticeship at IFAL’s IT directorate building Go REST APIs and an authentication microservice.",
      points: [
        "I developed REST APIs in Go with GORM and PostgreSQL.",
        "I worked on an authentication microservice used by institutional systems.",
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
      title: "Aprendiz de desenvolvimento backend",
      organization: "DIT, Instituto Federal de Alagoas (IFAL)",
      period: "jan. de 2024 a jun. de 2025",
      summary:
        "Aprendizagem na diretoria de TI do IFAL construindo APIs REST em Go e um microsserviço de autenticação.",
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
        "How retrieval-augmented generation changes context handling in a long-lived chat, including embeddings, similarity thresholds and the limits of vector search. A practical implementation note, not an operations case study.",
    },
    {
      description:
        "A learning project: integrating an LLM chat into a NestJS backend using GitHub Models, keeping the first iteration off paid inference APIs.",
    },
    {
      description:
        "A tutorial applying ports and adapters in a small Go REST API so domain rules stay independent from HTTP and persistence.",
    },
  ],
  pt: [
    {
      description:
        "Como retrieval-augmented generation muda o tratamento de contexto num chat de longa duração. Embeddings, limiares de similaridade e os limites da busca vetorial. Nota de implementação, não um caso de operação em produção.",
    },
    {
      description:
        "Projeto de aprendizado: chat com LLM num backend NestJS usando GitHub Models, sem pagar API de inferência na primeira versão.",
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
