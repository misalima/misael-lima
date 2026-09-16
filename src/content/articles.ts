export interface Article {
  title: string
  description: string
  url: string
  publishedAt: string
  tags: string[]
  language: "pt"
}

export const ARTICLES: Article[] = [
  {
    title: "O que é RAG e por que ele faz diferença em um chat com IA",
    description:
      "How retrieval-augmented generation changes context handling in a long-lived chat, including embeddings, similarity thresholds and the limits of vector search.",
    url: "https://medium.com/@misael.lima/o-que-%C3%A9-rag-e-por-que-ele-faz-diferen%C3%A7a-em-um-chat-com-ia-823733bf8c1e",
    publishedAt: "2026-04-05",
    tags: ["RAG", "TypeScript", "Applied AI"],
    language: "pt",
  },
  {
    title: "Como adicionei chat com IA no meu app (de graça, com GitHub)",
    description:
      "Integrating an LLM chat into a NestJS backend using GitHub Models, keeping the first iteration off paid inference APIs.",
    url: "https://medium.com/@misael.lima/como-adicionei-chat-com-ia-no-meu-app-de-gra%C3%A7a-com-github-7466e5d29832",
    publishedAt: "2026-03-28",
    tags: ["NestJS", "LLM integration", "Backend"],
    language: "pt",
  },
  {
    title: "API REST em Go: aplicando Arquitetura Hexagonal na prática",
    description:
      "Applying ports and adapters in a Go REST API so domain rules stay independent from HTTP and persistence.",
    url: "https://medium.com/@misael.lima/api-rest-em-go-aplicando-arquitetura-hexagonal-na-pr%C3%A1tica-5a3468c6bf8b",
    publishedAt: "2025-09-10",
    tags: ["Go", "Architecture", "Backend"],
    language: "pt",
  },
]
