import { PROJECT_MEDIA } from "@/config/assets"
import { MATURITY, type Project } from "@/content/types"

export const PROJECTS: Project[] = [
  {
    slug: "felixhub",
    name: "FélixHub",
    tagline:
      "I built FélixHub at the school where I work to help prepare for class councils and follow up with students after the meetings.",
    description:
      "I developed FélixHub for Escola Estadual Professor José Félix de Carvalho Alves, the public school where I work as a pedagogical coordinator.",
    context:
      "There are more than 600 students and more than 30 teachers at the school where I work. To prepare for class councils, the staff used performance spreadsheets exported from SIGEduc, the school network’s system. I wanted to use those reports to see how each student was doing alongside any interventions the school was already following up on. That’s where FélixHub started.",
    problem:
      "The staff prepared for class councils using SIGEduc spreadsheets and consulted student follow-up records separately.",
    solution: "",
    ownership:
      "I handled the project from the database design and report parsing through to the screens the staff use, access rules, and deployment.",
    status:
      "The staff use FélixHub internally as part of their work at the school. The screenshots show how the interface works, and I’ve put the source code, database migrations, and test command on GitHub.",
    cardStatus: "The school staff use it internally.",
    entryPoint: "How I handle SIGEduc reports for class councils",
    statusUpdated: "2026-09",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase", "TanStack Query", "Vitest"],
    categories: ["PRODUCT", "FULL STACK", "EDUCATION"],
    maturity: MATURITY.REAL_WORLD,
    github: "https://github.com/misalima/felixhub",
    institutionalSite: "https://escolajosefelix.com.br",
    featured: true,
    media: {
      hero: PROJECT_MEDIA.felixhub.hero,
      heroAlt: "FélixHub module dashboard with shortcuts to student records, the academic dashboard, practice exams, class councils, and incident reports",
      heroType: "dashboard",
      gallery: [
        {
          src: PROJECT_MEDIA.felixhub.gallery.overview,
          alt: "School overview by term, with attendance figures, projected pass rates, and open interventions.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.felixhub.gallery.reportImport,
          alt: "The class council import screen, where coordinators upload the Excel report and generate a preview.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.felixhub.gallery.examBuilder,
          alt: "The practice exam editor shows the exam form beside the question bank, with a print preview option.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.felixhub.gallery.login,
          alt: "Sign-in screen for school administrators, coordinators, and teachers.",
          type: "dashboard",
        },
      ],
    },
    decisions: [
      {
        id: "school-workflows",
        title: "Using enrollment numbers to identify students",
        projectSlug: "felixhub",
        featured: true,
        homeSummary:
          "Assessments, class council records, and interventions are linked to the same student record.",
        context:
          "When I review a student’s results for a class council, I also need to see whether an intervention is already underway. The report data has to land in the record the staff already use to follow that student.",
        decision:
          "When I import a SIGEduc report, I use the enrollment number to update an existing student record or create one if that number is new. If the same number comes in under two names, the error appears in the preview and blocks confirmation. My Vitest tests also cover missing enrollment numbers and reports for the wrong school year.",
        alternatives: [],
        tradeoffs: [],
      },
      {
        id: "report-versions",
        title: "Updating a report without losing council records",
        projectSlug: "felixhub",
        featured: false,
        homeSummary: "A corrected SIGEduc report creates a new version while keeping the council’s existing records.",
        context:
          "Sometimes the school needs to export a corrected SIGEduc report while a council is already underway. By then, the staff may have assigned teachers, added participants, and entered pedagogical records.",
        decision:
          "I keep report versions separate from the council records. The preview shows what changed against the active report, including students who joined, left, or moved between classes. When the coordinator confirms the new file, the teachers, participants, and pedagogical records stay attached to the council.",
        alternatives: [],
        tradeoffs: [
          "If another version is confirmed while a coordinator is reviewing the preview, I require a new preview so they can check the changes against the report that is now active.",
        ],
      },
      {
        id: "access-audit",
        title: "Where I check staff permissions",
        projectSlug: "felixhub",
        featured: false,
        homeSummary:
          "The application checks staff roles, and PostgreSQL enforces access rules on reads and writes.",
        context:
          "The Supabase anon key is public in the browser, so someone can try to read or write data outside the interface. The database has to reject unauthorized requests, including any that slip through a bug in the application.",
        decision:
          "I check roles in the application and use PostgreSQL RLS and table privileges to restrict direct reads and writes. For account management, for example, a Vitest test verifies that the user must be an active administrator. When someone creates an account, changes its role, or activates or deactivates it, the audit log records who made the change, which account it affected, when it happened, and the before and after values where applicable.",
        alternatives: [],
        tradeoffs: [
          "When I change what a role can read or write, I have to review the TypeScript rule and the SQL policy so they still agree.",
          "The SQL policies are harder to test than the TypeScript rules.",
        ],
      },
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
