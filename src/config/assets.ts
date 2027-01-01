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
    hero: "/images/projects/edunex/lesson-plans-queue.webp",
    gallery: {
      detail: "/images/projects/edunex/lesson-plan-detail.webp",
      upload: "/images/projects/edunex/lesson-plan-upload.webp",
      schoolSettings: "/images/projects/edunex/school-settings.webp",
      profile: "/images/projects/edunex/profile.webp",
      login: "/images/projects/edunex/login.webp",
    },
  },
  memora: {
    hero: "/images/projects/memora/chat-memory-panel.webp",
    gallery: {
      personalization: "/images/projects/memora/settings-personalization.webp",
      profileMenu: "/images/projects/memora/chat-profile-menu.webp",
      general: "/images/projects/memora/settings-general.webp",
      login: "/images/projects/memora/login.webp",
    },
  },
} as const

export const PROFILE_MEDIA = {
  /** Optimized hero portrait (~1000px WebP). Original JPEG kept at /images/portrait.jpg. */
  portrait: "/images/portrait.webp",
} as const

export const SITE_MEDIA = {
  ogImage: "/images/og-image.png",
} as const
