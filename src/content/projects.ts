import { PROJECT_MEDIA } from "@/config/assets"
import { MATURITY, type Project } from "@/content/types"

export const PROJECTS: Project[] = [
  {
    slug: "elidahub",
    name: "ÉlidaHub",
    tagline: "Educational management platform supporting real school workflows.",
    description:
      "A real-world educational management platform used to support school operations, from student records to pedagogical follow-up.",
    context:
      "School teams were running day-to-day operations across spreadsheets, disconnected reports and informal processes. Information about students, classes and pedagogical follow-up existed, but it was fragmented and hard to act on.",
    problem:
      "School information and pedagogical workflows were fragmented across spreadsheets, reports and disconnected processes.",
    solution:
      "A web platform covering student management, pedagogical dashboards, class councils, interventions, assessments, attendance-related workflows, access control and auditing.",
    role: ["Product", "Architecture", "Backend", "Frontend", "Deployment"],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "TanStack Query",
      "Vitest",
    ],
    categories: ["PRODUCT", "FULL STACK", "EDUCATION"],
    maturity: MATURITY.REAL_WORLD,
    github: "https://github.com/misalima/elidahub",
    featured: true,
    media: {
      hero: PROJECT_MEDIA.elidahub.hero,
      heroAlt: "ÉlidaHub dashboard for student records and pedagogical workflows",
      heroType: "dashboard",
      gallery: [
        {
          src: PROJECT_MEDIA.elidahub.gallery[0],
          alt: "Student records and class overview in ÉlidaHub",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.elidahub.gallery[1],
          alt: "Pedagogical follow-up interface in ÉlidaHub",
          type: "product",
        },
      ],
    },
    architecture: {
      caption: "Application and data sit close together, with the product served as a Next.js application over PostgreSQL.",
      nodes: [
        { id: "next", label: "Next.js", description: "UI and application routes", row: 0, column: 1 },
        { id: "app", label: "Application", description: "School workflows and access rules", row: 1, column: 1 },
        { id: "data", label: "Supabase / PostgreSQL", description: "Records, auth and auditing", row: 2, column: 1 },
      ],
      connections: [
        { from: "next", to: "app" },
        { from: "app", to: "data" },
      ],
    },
    decisions: [
      {
        id: "school-workflows",
        title: "Modeling real school workflows in software",
        projectSlug: "elidahub",
        featured: true,
        homeSummary:
          "The domain was modeled around how schools actually operate, not around generic CRUD screens.",
        context:
          "The first version of the problem was not a missing database. It was operational: class councils, interventions, attendance and student follow-up already existed as real processes, just not as a coherent system.",
        decision:
          "Model the product around school workflows first, then map those workflows onto records, permissions and dashboards. Screens exist to support a process, not the other way around.",
        alternatives: [
          "Start from a generic student CRUD and add reports later",
          "Digitize each spreadsheet as an isolated module",
        ],
        tradeoffs: [
          "Domain modeling takes longer than shipping isolated forms",
          "Workflow-first design is harder to reuse outside education",
          "The product stays closer to how people actually work",
        ],
      },
      {
        id: "access-audit",
        title: "Treat access control and auditing as product requirements",
        projectSlug: "elidahub",
        featured: false,
        homeSummary:
          "Role-based access and auditability were designed into the system rather than added as a later layer.",
        context:
          "School systems hold sensitive student information and are used by people with different responsibilities. A coordinator, a teacher and an administrator should not see or change the same things.",
        decision:
          "Make access control and auditing first-class parts of the application: roles constrain what can be done, and important actions can be traced.",
        alternatives: [
          "A single shared login for the school team",
          "Defer auditing until after the operational workflows shipped",
        ],
        tradeoffs: [
          "Permission models add complexity to every feature",
          "Auditing has to be designed into writes, not patched onto the UI",
          "The operational risk of a school system is reduced",
        ],
      },
      {
        id: "supabase-delivery",
        title: "Ship a production school system with Next.js and Supabase",
        projectSlug: "elidahub",
        featured: false,
        homeSummary:
          "The stack favored a coherent product surface and a managed PostgreSQL backend over a custom service split.",
        context:
          "The system needed to be used, not merely demonstrated. That meant authentication, a relational data model, and a web interface that school staff could operate.",
        decision:
          "Use Next.js for the product surface and Supabase/PostgreSQL for data, auth and persistence so the system could reach production as one application.",
        alternatives: [
          "A separate API service from day one",
          "A lighter no-code school tool",
        ],
        tradeoffs: [
          "Application logic lives closer to the product layer than in a dedicated backend",
          "Replacing the data layer later would require an explicit extraction",
          "The operational surface area stays smaller for a single-product system",
        ],
      },
    ],
    challenges: [
      {
        title: "Turning fragmented school processes into one coherent model",
        description:
          "Attendance, assessments, interventions and class councils look like separate tools until you have to keep a single student record consistent across them.",
      },
    ],
    productionConcerns: [
      {
        title: "Who can see and change student data",
        description:
          "A school product is not finished when the screens work. Access rules and traceability have to hold under real staff usage.",
      },
    ],
    lessons: [
      "Software for schools fails when it ignores the workflow that already exists in the institution.",
      "Permissions and audit trails are part of the product, not infrastructure extras.",
    ],
  },
  {
    slug: "edunex",
    name: "EduNex",
    tagline:
      "A platform for pedagogical coordination workflows, with a Go backend and AI-assisted analysis.",
    description:
      "A platform designed to improve pedagogical coordination workflows while exploring robust backend architecture and AI-assisted document analysis.",
    context:
      "Pedagogical coordination involves reviewing lesson plans, following student progress and keeping institutional processes aligned. Those reviews are slow when they depend on manual reading and disconnected files. EduNex is where that operational problem meets backend architecture and applied AI.",
    problem:
      "Pedagogical review work is document-heavy, difficult to standardize, and too slow to keep up with the actual school calendar when it is done entirely by hand.",
    solution:
      "A Go backend using hexagonal architecture, PostgreSQL, asynchronous background processing and LLM-assisted analysis of lesson plans, with a Next.js interface for the coordination workflow.",
    role: ["Product", "Architecture", "Backend", "Frontend", "Deployment"],
    stack: ["Go", "PostgreSQL", "Supabase", "Docker", "Next.js"],
    categories: ["BACKEND", "ARCHITECTURE", "APPLIED AI"],
    maturity: MATURITY.ACTIVE,
    github: "https://github.com/misalima/edunex-backend",
    featured: true,
    media: {
      hero: PROJECT_MEDIA.edunex.hero,
      heroAlt: "EduNex architecture spanning API, application core, PostgreSQL and AI processing",
      heroType: "architecture",
      gallery: [
        {
          src: PROJECT_MEDIA.edunex.gallery[0],
          alt: "EduNex backend architecture from API to workers",
          type: "architecture",
        },
        {
          src: PROJECT_MEDIA.edunex.gallery[1],
          alt: "Lesson plan analysis flow in EduNex",
          type: "analytics",
        },
      ],
    },
    architecture: {
      caption: "The HTTP API stays thin. Domain logic sits in the application core, with PostgreSQL and the AI provider behind explicit boundaries.",
      nodes: [
        { id: "next", label: "Next.js", description: "Coordination UI", row: 0, column: 1 },
        { id: "api", label: "Go API", description: "HTTP boundary", row: 1, column: 1 },
        { id: "core", label: "Application Core", description: "Domain and use cases", row: 2, column: 1 },
        { id: "postgres", label: "PostgreSQL", description: "State and job records", row: 3, column: 0 },
        { id: "ai", label: "AI Provider", description: "LLM analysis", row: 3, column: 2 },
        { id: "jobs", label: "Background Jobs", description: "Async document pipeline", row: 4, column: 1 },
      ],
      connections: [
        { from: "next", to: "api" },
        { from: "api", to: "core" },
        { from: "core", to: "postgres" },
        { from: "core", to: "ai" },
        { from: "core", to: "jobs" },
        { from: "jobs", to: "postgres" },
        { from: "jobs", to: "ai" },
      ],
    },
    decisions: [
      {
        id: "hexagonal",
        title: "Keeping domain logic independent from infrastructure",
        projectSlug: "edunex",
        featured: true,
        homeSummary:
          "Hexagonal architecture keeps the domain isolated so HTTP, PostgreSQL and the AI provider remain replaceable adapters.",
        context:
          "The system talks to HTTP clients, PostgreSQL and an LLM provider. If those details leak into the domain, every infrastructure change becomes a business-logic change.",
        decision:
          "Use hexagonal architecture: the application core owns use cases, while HTTP, persistence and the AI provider sit behind ports and adapters.",
        alternatives: [
          "A layered service with SQL and HTTP types in the same files",
          "A framework-first structure organized around handlers",
        ],
        tradeoffs: [
          "More types and boundaries than a simple CRUD service",
          "Slower for the first endpoints, faster when providers change",
          "Testing can target the domain without standing up infrastructure",
        ],
      },
      {
        id: "async-ai",
        title: "Designing asynchronous AI processing",
        projectSlug: "edunex",
        featured: true,
        homeSummary:
          "LLM analysis runs in background jobs so HTTP requests do not stay open for model latency, retries or recovery.",
        context:
          "Lesson-plan analysis depends on document extraction and an LLM call. Those steps are slow, can fail, and should not dictate the lifetime of an HTTP request.",
        decision:
          "Accept the document through the API, create a job, and let a worker run extraction and analysis asynchronously. The client reads the result when it is ready.",
        alternatives: [
          "Run the LLM call inside the HTTP request",
          "Push work to a dedicated queue product immediately",
        ],
        tradeoffs: [
          "Clients need a job status model instead of a single synchronous response",
          "Workers need idempotency and retry behavior",
          "The API stays responsive when the model is slow or unavailable",
        ],
      },
      {
        id: "pg-jobs",
        title: "Why PostgreSQL-backed jobs",
        projectSlug: "edunex",
        featured: false,
        homeSummary:
          "Jobs live in PostgreSQL first: durable, inspectable, and aligned with the existing operational stack.",
        context:
          "The system already depended on PostgreSQL. Introducing a separate broker would add moving parts before the workload justified them.",
        decision:
          "Persist jobs in PostgreSQL and have workers claim and process them. Durability and operational simplicity mattered more than maximum throughput at this stage.",
        alternatives: [
          "Redis lists or streams",
          "A hosted queue such as SQS",
        ],
        tradeoffs: [
          "Throughput is bounded by what PostgreSQL can lock and update comfortably",
          "Queue semantics have to be implemented rather than inherited",
          "Operations stay inside infrastructure the project already runs",
        ],
      },
    ],
    challenges: [
      {
        title: "Preventing duplicate background processing",
        description:
          "Workers can overlap, retries can replay, and a lesson plan must not be analyzed twice as if it were two different jobs. Claiming a job has to be exclusive and recoverable.",
      },
    ],
    productionConcerns: [
      {
        title: "Retry and recovery strategy",
        description:
          "LLM calls and document extraction fail in ordinary ways. Jobs need a defined retry path, a visible failed state, and a way to resume without corrupting results.",
      },
    ],
    lessons: [
      "If the model is in the request path, the API inherits the model's latency and failure modes.",
      "Hexagonal boundaries are most useful the moment you need to replace a provider or test a use case in isolation.",
    ],
    snippets: [
      {
        language: "go",
        filename: "lessonplan/analyzer.go",
        caption: "The domain depends on an analysis port, not on a specific LLM vendor.",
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
        id: "upload",
        title: "Upload lesson plan",
        explanation: "A coordinator submits a document through the product interface.",
      },
      {
        id: "api",
        title: "HTTP API",
        explanation: "The Go API validates the request and records the work to be done.",
      },
      {
        id: "job",
        title: "Job created",
        explanation: "A durable job row is stored so the request can return without waiting on the model.",
      },
      {
        id: "worker",
        title: "Background worker",
        explanation: "A worker claims the job. Claiming has to be exclusive to avoid duplicate processing.",
      },
      {
        id: "extract",
        title: "Document extraction",
        explanation: "The file is turned into text the rest of the pipeline can use.",
      },
      {
        id: "llm",
        title: "LLM analysis",
        explanation: "The analysis adapter calls the model. Failures here should retry at the job level.",
      },
      {
        id: "persist",
        title: "Result persisted",
        explanation: "The structured result is stored and the job is marked complete for the UI to read.",
      },
    ],
  },
  {
    slug: "next",
    name: "Next system",
    tagline: "A future case study, reserved for work that is ready to be written about.",
    description:
      "This slot stays empty until there is another system with a real problem, a clear architecture and production concerns worth explaining.",
    context: "",
    problem: "",
    solution: "",
    role: [],
    stack: [],
    categories: ["RESERVED"],
    maturity: MATURITY.ACTIVE,
    featured: true,
    placeholder: true,
    media: {
      hero: null,
      heroAlt: "Placeholder for a future project",
      heroType: "product",
      gallery: [],
    },
  },
]

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured)
export const CASE_STUDIES = PROJECTS.filter((project) => !project.placeholder)
