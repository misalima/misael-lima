export const PROJECT_MEDIA = {
  felixhub: {
    hero: "/images/projects/felixhub/painel-modulos.webp",
    gallery: {
      overview: "/images/projects/felixhub/visao-geral.webp",
      reportImport: "/images/projects/felixhub/importar-relatorio.webp",
      examBuilder: "/images/projects/felixhub/exam-builder.webp",
      login: "/images/projects/felixhub/login.webp",
    },
  },
  edunex: {
    hero: null,
    gallery: [null, null] as Array<string | null>,
  },
} as const

export const PROFILE_MEDIA = {
  portrait: "/images/portrait.jpg",
} as const
