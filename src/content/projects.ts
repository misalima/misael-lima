import { PROJECT_MEDIA } from "@/config/assets"
import { MATURITY, type Project } from "@/content/types"

export const PROJECTS: Project[] = [
  {
    slug: "elidahub",
    name: "ÉlidaHub",
    tagline:
      "A school management application for student records, class councils, interventions, and staff access control.",
    description:
      "Independent school software used at Escola Estadual Profª. Maria Élida Dias Carvalho Pereira.",
    context:
      "School staff ran student records, class councils, and follow-up across spreadsheets, disconnected reports, and informal processes. The application brings those workflows into one system so coordinators can act from a single student record.",
    problem:
      "School staff ran student records, class councils, and follow-up across spreadsheets, disconnected reports, and informal processes.",
    solution:
      "The application brings student records, class councils, and follow-up interventions into one workflow, with staff permissions and administrative auditing.",
    ownership:
      "Independent system for a specific public school. I designed and implemented the domain model, access control, school workflows, and deployment.",
    status:
      "In use at the school for operational workflows. The public institutional landing page is still under construction and is not an inspectable product demo. Last reviewed September 2026.",
    cardStatus: "In use at the school. The public landing page is not a product demo.",
    entryPoint: "How I modeled school workflows",
    statusUpdated: "2026-09",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase", "TanStack Query", "Vitest"],
    categories: ["PRODUCT", "FULL STACK", "EDUCATION"],
    maturity: MATURITY.REAL_WORLD,
    github: "https://github.com/misalima/elidahub",
    featured: true,
    media: {
      hero: PROJECT_MEDIA.elidahub.hero,
      heroAlt: "ÉlidaHub dashboard for student records and pedagogical workflows",
      heroType: "dashboard",
      gallery: [],
    },
    architecture: {
      caption:
        "Next.js serves the product surface. PostgreSQL holds student records, permissions, and audit data through Supabase.",
      nodes: [
        { id: "next", label: "Next.js", description: "UI and application routes", row: 0, column: 0 },
        { id: "app", label: "Application", description: "School workflows and access rules", row: 1, column: 0 },
        { id: "data", label: "PostgreSQL", description: "Records, auth and auditing", row: 2, column: 0 },
      ],
      connections: [
        { from: "next", to: "app" },
        { from: "app", to: "data" },
      ],
    },
    decisions: [
      {
        id: "school-workflows",
        title: "Connecting school records to the workflows staff already run",
        projectSlug: "elidahub",
        featured: true,
        homeSummary:
          "The data model connects students, class councils, interventions, and staff roles so follow-up starts from one student record.",
        context:
          "Attendance, assessments, interventions, and class councils look like separate tools until a coordinator has to keep one student consistent across all of them.",
        decision:
          "Model students, class councils, interventions, assessments, and staff roles as related records, then build screens around those workflows instead of around isolated forms.",
        alternatives: [
          "Ship a student directory first and add council and intervention modules later",
          "Keep each spreadsheet as a separate import with no shared student identity",
        ],
        tradeoffs: [
          "Domain modeling takes longer than shipping isolated forms",
          "A workflow-first model is harder to reuse outside this school",
          "Staff can move from a council decision to an intervention without reconciling files by hand",
        ],
      },
      {
        id: "access-audit",
        title: "Enforcing staff permissions on writes",
        projectSlug: "elidahub",
        featured: false,
        homeSummary:
          "Coordinators, teachers, and administrators have different permissions; administrative actions are recorded for review.",
        context:
          "The system holds student information and is used by people with different responsibilities. A coordinator, a teacher, and an administrator should not see or change the same records.",
        decision:
          "Enforce role-based permissions in the application layer and record administrative actions for later review. Versioned database migrations keep those rules in source control, and Vitest covers automated checks on the build.",
        alternatives: [
          "Rely on UI hiding alone and add a permission model later",
          "Give the whole staff the same write access to move faster",
        ],
        tradeoffs: [
          "Every new workflow has to declare who may read and write it",
          "Audit records add write-path complexity",
          "Sensitive student data is not left to convention",
        ],
      },
    ],
    challenges: [
      {
        title: "Keeping one student record consistent across workflows",
        description:
          "Attendance, assessments, interventions, and class councils share identity. The hard part was making those processes update the same student without creating parallel copies of the truth.",
      },
    ],
    productionConcerns: [
      {
        title: "What a visitor can inspect today",
        description:
          "The operational application is used internally at the school. The public website is not a working product demo. GitHub has the source, versioned migrations, and the test command.",
      },
    ],
    lessons: [
      "A school system fails when a student exists in more than one place at once.",
      "Permissions only hold if they run on the write path, not only in the interface.",
    ],
  },
  {
    slug: "edunex",
    name: "EduNex",
    tagline: "A Go backend for managing lesson plans and supporting AI-assisted review.",
    description:
      "Personal Go backend for lesson-plan storage and a hexagonal core. Asynchronous LLM analysis is designed, not shipped.",
    context:
      "Lesson-plan review and school records still live across spreadsheets, PDFs, and messages. EduNex is a personal backend for that workflow: store documents, keep records queryable, and later attach AI-assisted review.",
    problem:
      "Lesson-plan review is document-heavy and slow when it depends on manual reading and disconnected files.",
    solution:
      "A Go API with hexagonal architecture, PostgreSQL, Supabase auth and storage, and lesson-plan upload. Asynchronous LLM analysis, analysis storage, and the Next.js interface are planned.",
    ownership:
      "Independent personal project. I designed and implemented the Go backend, PostgreSQL schema, authentication, and lesson-plan storage.",
    status:
      "Backend in active development. Authentication and lesson-plan upload/storage work today. Asynchronous LLM analysis, analysis persistence, and the Next.js interface remain planned. Last reviewed September 2026 against the public README.",
    cardStatus: "Auth and lesson-plan storage work today. LLM analysis is still planned.",
    entryPoint: "Why analysis runs in background jobs",
    statusUpdated: "2026-09",
    stack: ["Go", "PostgreSQL", "Supabase", "Docker"],
    categories: ["BACKEND", "ARCHITECTURE"],
    maturity: MATURITY.ACTIVE,
    github: "https://github.com/misalima/edunex-backend",
    featured: true,
    media: {
      hero: PROJECT_MEDIA.edunex.hero,
      heroAlt: "EduNex backend architecture from API to PostgreSQL",
      heroType: "architecture",
      gallery: [],
    },
    architecture: {
      caption:
        "The HTTP API stays thin. Domain logic sits in the application core. PostgreSQL and Supabase Auth/Storage are adapters. The LLM pipeline is not in this diagram because it is still planned.",
      nodes: [
        { id: "api", label: "Go API", description: "HTTP boundary", row: 0, column: 0 },
        { id: "core", label: "Application Core", description: "Domain and use cases", row: 0, column: 1 },
        { id: "postgres", label: "PostgreSQL", description: "School and document records", row: 0, column: 2 },
        { id: "storage", label: "Supabase Storage", description: "Lesson-plan files", row: 1, column: 2 },
      ],
      connections: [
        { from: "api", to: "core" },
        { from: "core", to: "postgres" },
        { from: "core", to: "storage" },
      ],
    },
    decisions: [
      {
        id: "hexagonal",
        title: "Keeping domain logic independent from infrastructure",
        projectSlug: "edunex",
        featured: true,
        homeSummary:
          "Hexagonal architecture keeps HTTP, PostgreSQL, and storage behind ports so the pedagogical core does not import infrastructure types.",
        context:
          "The backend talks to HTTP clients, PostgreSQL, and Supabase. If those details leak into the domain, every infrastructure change becomes a business-logic change.",
        decision:
          "Keep use cases in an application core, with HTTP, persistence, and storage as adapters. The extra interfaces add implementation overhead, but a provider can change without changing the use-case interface.",
        alternatives: [
          "Organize the service around HTTP handlers and let GORM models travel through the API",
          "Postpone boundaries until a second provider appears",
        ],
        tradeoffs: [
          "More types than a handler-centric service",
          "The first endpoints take longer to write",
          "Domain tests can run without standing up HTTP or the database",
        ],
      },
      {
        id: "async-ai",
        title: "Planned asynchronous analysis pipeline",
        projectSlug: "edunex",
        featured: true,
        homeSummary:
          "The intended design is to accept a document, persist a job, and analyze it in a worker. That pipeline is not implemented yet.",
        context:
          "Lesson-plan analysis depends on extraction and an LLM call. Those steps are slow and can fail. Putting them on the HTTP request would make the API inherit model latency.",
        decision:
          "The designed path is: accept the document through the API, persist work, and let a worker run extraction and analysis. PostgreSQL is the planned job store because the project already runs it. Claiming, retries, and recovery are not implemented yet.",
        alternatives: [
          "Call the model inside the HTTP request when the feature ships",
          "Introduce a separate broker before there is a worker",
        ],
        tradeoffs: [
          "Clients will need a job-status model instead of one synchronous response",
          "Queue semantics will have to be implemented rather than inherited",
          "The API can stay responsive if the model is slow, once the worker exists",
        ],
      },
    ],
    challenges: [
      {
        title: "Planned job-claiming and recovery behavior",
        description:
          "When workers exist, claiming a job will need to be exclusive and recoverable so retries do not analyze the same lesson plan twice. That mechanism is not implemented yet.",
      },
    ],
    productionConcerns: [
      {
        title: "Planned retry path",
        description:
          "LLM calls and document extraction fail in ordinary ways. A retry policy, a failed state, and a recovery path still need to be defined in code before this can be described as a reliability feature.",
      },
    ],
    lessons: [
      "A README that still says “planned” is the source of truth, even if the architecture document already describes the target pipeline.",
      "Hexagonal boundaries are useful as soon as tests need to hit a use case without the HTTP layer.",
    ],
    snippets: [
      {
        language: "go",
        filename: "lessonplan/analyzer.go",
        caption:
          "The analysis port is the intended seam for an LLM adapter. The adapter itself is not the evidence that analysis already runs.",
        code: `type LessonPlanAnalyzer interface {
    Analyze(
        ctx context.Context,
        input AnalysisInput,
    ) (AnalysisResult, error)
}`,
      },
    ],
    flow: [
      {
        id: "auth",
        title: "Authenticate",
        explanation: "Implemented: the API validates a Supabase JWT and treats Supabase Auth as the source of truth.",
      },
      {
        id: "upload",
        title: "Upload lesson plan",
        explanation: "Implemented: the file is stored in a Supabase bucket and accessed through a signed URL.",
      },
      {
        id: "api",
        title: "HTTP API",
        explanation: "Implemented: the Go API validates the request and records the document.",
      },
      {
        id: "persist",
        title: "Record persisted",
        explanation: "Implemented: pedagogical metadata lives in PostgreSQL so the request can return without a model call.",
      },
      {
        id: "job",
        title: "Analysis job",
        explanation: "Planned: a durable job row, exclusive claiming, extraction, LLM analysis, and a persisted result.",
      },
    ],
  },
]

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured)
export const CASE_STUDIES = PROJECTS.filter((project) => !project.placeholder)
