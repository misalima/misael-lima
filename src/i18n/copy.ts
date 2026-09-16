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
      status: "Expected 2026",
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
      status: "Conclusão prevista para 2026",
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
        "Working in a cross-functional team on a confidential AI-enabled MVP in controlled validation with client users. Joined early and own foundational backend work under technical supervision.",
      points: [
        "NestJS backend with hexagonal architecture, PostgreSQL modeling, and cookie-based auth",
        "Asynchronous document pipeline with BullMQ, retries, and live status over SSE",
      ],
      note: "Product and client details are omitted under confidentiality obligations.",
      group: "software" as const,
    },
    {
      title: "Backend Development Intern",
      organization: "DIT, Instituto Federal de Alagoas (IFAL)",
      period: "May 2025 to May 2026",
      summary:
        "One-year internship on institutional systems at IFAL’s IT directorate, focused on Go APIs and maintainable architecture.",
      points: ["Go REST APIs with hexagonal architecture, PostgreSQL, and Docker"],
      note: undefined,
      group: "software" as const,
    },
    {
      title: "Pedagogical Coordinator",
      organization: "Secretaria de Estado da Educação de Alagoas",
      period: "May 2023 to Present",
      summary:
        "Coordinate student follow-up, class councils, and school operational workflows. This work gives me direct domain knowledge that informs the data models and product decisions behind my education software projects.",
      points: [] as string[],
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
        "Atuação em equipe multidisciplinar num MVP confidencial com IA, em validação controlada com usuários do cliente. Entrei cedo e cuido do trabalho fundacional de backend sob supervisão técnica.",
      points: [
        "Backend NestJS com arquitetura hexagonal, modelagem em PostgreSQL e autenticação em cookies",
        "Pipeline assíncrono de documentos com BullMQ, retries e status ao vivo via SSE",
      ],
      note: "Detalhes do produto e do cliente foram omitidos devido a obrigações de confidencialidade.",
      group: "software" as const,
    },
    {
      title: "Estagiário de desenvolvimento backend",
      organization: "DIT, Instituto Federal de Alagoas (IFAL)",
      period: "maio de 2025 a maio de 2026",
      summary:
        "Estágio de um ano em sistemas institucionais no Núcleo DIT do IFAL, com foco em APIs em Go e arquitetura limpa.",
      points: ["APIs REST em Go com arquitetura hexagonal, PostgreSQL e Docker"],
      note: undefined,
      group: "software" as const,
    },
    {
      title: "Coordenador pedagógico",
      organization: "Secretaria de Estado da Educação de Alagoas",
      period: "maio de 2023 até agora",
      summary:
        "Coordeno acompanhamento de estudantes, conselhos de classe e fluxos operacionais da escola. Esse trabalho me dá conhecimento de domínio direto que informa os modelos de dados e as decisões de produto nos meus projetos de software para educação.",
      points: [] as string[],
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
