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
    solution:
      "FélixHub imports SIGEduc Excel reports into PostgreSQL, keeps each student’s performance and interventions on the same record, and supports the practice-exam and class-council workflows I use in my coordinator work.",
    ownership:
      "I handled the project from the database design and report parsing through to the screens, access rules, and deployment.",
    status:
      "I use FélixHub in my day-to-day work at the school, especially for practice exams and class councils. The screenshots show how the interface works, and I’ve put the source code, database migrations, and test command on GitHub.",
    cardStatus: "I use it in my day-to-day work at the school.",
    entryPoint: "How I handle SIGEduc reports for class councils",
    statusUpdated: "2026-12",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase", "TanStack Query", "Vitest"],
    categories: ["PRODUCT", "FULL STACK", "EDUCATION"],
    maturity: MATURITY.REAL_WORLD,
    github: "https://github.com/misalima/felixhub",
    institutionalSite: "https://escolajosefelix.com.br",
    featured: true,
    media: {
      hero: PROJECT_MEDIA.felixhub.hero,
      heroAlt:
        "FélixHub module dashboard with shortcuts to student records, the academic dashboard, practice exams, class councils, and incident reports. The interface is in Portuguese because it serves a Brazilian school.",
      heroType: "dashboard",
      gallery: [
        {
          src: PROJECT_MEDIA.felixhub.gallery.overview,
          alt: "School overview by term, with attendance figures, projected pass rates, and open interventions. Interface in Portuguese; FélixHub serves a Brazilian school.",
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
    tagline:
      "A full-stack lesson-plan review product: Go backend, Next.js interface, and asynchronous AI pedagogical analysis.",
    description:
      "Personal full-stack product for multi-school lesson-plan review. Coordinators upload PDF/DOCX plans, a PostgreSQL-backed worker runs Groq analysis, and the UI surfaces live status plus coordinator feedback.",
    context:
      "As a pedagogical coordinator, lesson-plan review still lives across PDFs, messages, and spreadsheets. EduNex is the end-to-end product I built to keep that workflow in one place: upload, analyze, review, and send feedback across school workspaces.",
    problem:
      "Lesson-plan review is slow when every plan needs manual reading, status lives in chats, and there is no shared place for AI support plus a coordinator verdict.",
    solution:
      "EduNex pairs a Go hexagonal backend (PostgreSQL job queue, PDF/DOCX extraction, Groq analysis, WebSocket status) with a Next.js 15 frontend (multi-school switcher, review queue, drag-and-drop upload, detail view with AI analysis and coordinator feedback).",
    ownership:
      "Independent personal project. I designed and implemented the Go backend, PostgreSQL schema and job worker, WebSocket ticket flow, and the Next.js frontend end to end. The frontend repository is private; the backend is public on GitHub.",
    status:
      "Authentication, multi-school workspaces, lesson-plan upload, asynchronous AI analysis, live status updates, coordinator review, and profile preferences are implemented. The public link points to the Go backend on the develop branch.",
    cardStatus: "Full-stack product with AI analysis and coordinator review.",
    entryPoint: "Why analysis runs in a PostgreSQL job queue",
    statusUpdated: "2026-12",
    stack: ["Go", "PostgreSQL", "Next.js", "React", "Redux Toolkit", "Tailwind CSS", "Supabase", "Groq"],
    categories: ["PRODUCT", "FULL STACK", "APPLIED AI"],
    maturity: MATURITY.PERSONAL,
    github: "https://github.com/misalima/edunex-backend/tree/develop",
    featured: true,
    media: {
      hero: PROJECT_MEDIA.edunex.hero,
      heroAlt: "EduNex lesson-plan review queue with status summary, filters, and next-step actions",
      heroType: "dashboard",
      gallery: [
        {
          src: PROJECT_MEDIA.edunex.gallery.detail,
          alt: "Lesson-plan detail with AI pedagogical analysis and coordinator verdict feedback.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.edunex.gallery.upload,
          alt: "Drag-and-drop lesson-plan upload for PDF and DOCX files.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.edunex.gallery.schoolSettings,
          alt: "School settings with disciplines managed for the active workspace.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.edunex.gallery.profile,
          alt: "User profile and preferences screen.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.edunex.gallery.login,
          alt: "EduNex sign-in screen.",
          type: "dashboard",
        },
      ],
    },
    architecture: {
      caption:
        "The HTTP API stays thin. Domain logic sits in the application core. PostgreSQL holds school data and the job queue. Storage, Groq, and WebSocket tickets are adapters. The Next.js client talks to the API and subscribes to status updates.",
      nodes: [
        { id: "web", label: "Next.js UI", description: "Review queue and upload", row: 0, column: 0 },
        { id: "api", label: "Go API", description: "HTTP + WebSocket", row: 0, column: 1 },
        { id: "core", label: "Application Core", description: "Domain and use cases", row: 0, column: 2 },
        { id: "postgres", label: "PostgreSQL", description: "Records + job queue", row: 1, column: 2 },
        { id: "worker", label: "Analysis Worker", description: "Extract + Groq", row: 1, column: 1 },
        { id: "storage", label: "Object Storage", description: "Lesson-plan files", row: 1, column: 0 },
      ],
      connections: [
        { from: "web", to: "api" },
        { from: "api", to: "core" },
        { from: "core", to: "postgres" },
        { from: "core", to: "storage" },
        { from: "worker", to: "postgres" },
        { from: "worker", to: "core" },
      ],
    },
    decisions: [
      {
        id: "hexagonal",
        title: "Keeping domain logic independent from infrastructure",
        projectSlug: "edunex",
        featured: true,
        homeSummary:
          "Hexagonal architecture keeps HTTP, PostgreSQL, storage, and Groq behind ports so the pedagogical core does not import infrastructure types.",
        context:
          "The backend talks to HTTP clients, PostgreSQL, object storage, Groq, and WebSocket clients. If those details leak into the domain, every infrastructure change becomes a business-logic change.",
        decision:
          "Keep use cases in an application core, with HTTP, persistence, storage, and the LLM as adapters. The extra interfaces add implementation overhead, but a provider can change without changing the use-case interface.",
        alternatives: [
          "Organize the service around HTTP handlers and let persistence models travel through the API",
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
        title: "Homemade PostgreSQL job queue for analysis",
        projectSlug: "edunex",
        featured: true,
        homeSummary:
          "Lesson-plan analysis runs in a PostgreSQL-backed worker with SKIP LOCKED claiming, LISTEN/NOTIFY, retries, panic recovery, and a stale-job reaper.",
        context:
          "Extraction and Groq calls are slow and can fail. Putting them on the HTTP request would make the API inherit model latency and leave no clean retry path.",
        decision:
          "Accept the document through the API, persist the lesson plan and enqueue a job in the same transaction, then let a worker claim rows with FOR UPDATE SKIP LOCKED. LISTEN/NOTIFY wakes workers, attempt counts drive retries, panic recovery marks failed work, and a periodic reaper reclaims stale jobs. Clients get live status over WebSocket (single-use tickets) with polling as a fallback.",
        alternatives: [
          "Call the model inside the HTTP request",
          "Introduce a separate broker before the first worker existed",
        ],
        tradeoffs: [
          "Clients need a job-status model instead of one synchronous response",
          "Queue semantics are implemented in SQL rather than inherited from a broker",
          "The API stays responsive when the model is slow",
        ],
      },
    ],
    challenges: [
      {
        title: "Exclusive claiming and crash recovery",
        description:
          "Workers claim a job exclusively with SKIP LOCKED, and attempt counting plus the stale job reaper recover work from crashed workers.",
      },
    ],
    productionConcerns: [
      {
        title: "Extraction and model failure modes",
        description:
          "PDF/DOCX extraction and Groq calls fail in ordinary ways. Failed jobs surface as a readable failed status over WebSocket instead of a silent hanging request.",
      },
    ],
    lessons: [
      "A transactional enqueue next to the lesson-plan insert keeps “accepted” and “queued for analysis” from drifting apart.",
      "Hexagonal boundaries stay useful once tests need to hit a use case without the HTTP layer or the worker process.",
    ],
    snippets: [
      {
        language: "go",
        filename: "internal/infra/postgres/analysis_job_repository.go",
        caption:
          "Workers claim the next pending job with FOR UPDATE SKIP LOCKED, then mark it processing and bump attempts in the same transaction.",
        code: `err := txSilent.Raw(\`
  SELECT * FROM analysis_jobs
  WHERE status = 'pending' AND attempts < ?
  ORDER BY created_at ASC
  LIMIT 1
  FOR UPDATE SKIP LOCKED
\`, maxAttempts).Scan(&job).Error

result := tx.Model(&job).
  Where("attempts < ?", maxAttempts).
  Updates(map[string]interface{}{
    "status":     domain.JobProcessing,
    "started_at": now,
    "attempts":   job.Attempts + 1,
  })`,
      },
    ],
    flow: [
      {
        id: "auth",
        title: "Authenticate",
        explanation: "Supabase Auth issues the session; the Go API validates the JWT and scopes work to the active school workspace.",
      },
      {
        id: "upload",
        title: "Upload lesson plan",
        explanation: "The Next.js UI accepts PDF/DOCX via drag-and-drop. The API stores the file, validates metadata, and records the plan.",
      },
      {
        id: "enqueue",
        title: "Enqueue analysis",
        explanation: "In the same transaction as the lesson-plan insert, a job row is written so acceptance and queueing cannot diverge.",
      },
      {
        id: "worker",
        title: "Extract and analyze",
        explanation: "A worker claims the job, extracts text from PDF/DOCX, calls Groq for pedagogical analysis, and persists the structured result.",
      },
      {
        id: "review",
        title: "Coordinator review",
        explanation: "Live WebSocket updates (with polling fallback) move the plan through the queue. The coordinator reads the AI analysis, writes a verdict and feedback, and marks the feedback as sent.",
      },
    ],
  },
  {
    slug: "memora",
    name: "Memora",
    tagline:
      "Full-stack AI chat with a four-layer long-term memory pipeline and a live transparency panel.",
    description:
      "Personal NestJS + React chat product that combines a recent message window, conversation summary, pgvector semantic retrieval, and durable UserMemory facts extracted in the background.",
    context:
      "Most chat UIs forget everything outside the current prompt window. Memora is the product I built to study multi-layer memory in a real chat loop: what to keep recent, what to summarize, what to retrieve, and what to remember about the user across conversations.",
    problem:
      "A single recent-message window loses older context, while dumping whole histories into the prompt wastes tokens and still fails across conversations.",
    solution:
      "Memora streams replies over SSE while assembling context from four layers in parallel, then shows exactly what was used in a “(What Memora remembered)” panel. Durable facts are extracted asynchronously into UserMemory and managed from settings.",
    ownership:
      "Independent personal project. I designed and implemented the NestJS backend, Prisma/pgvector schema, memory services, SSE chat API, and the React + Vite frontend.",
    status:
      "Auth, streaming chat, four-layer memory, voice dictation, cursor-paginated history, profile menu, and the three-tab settings modal are implemented.",
    cardStatus: "Streaming chat with multi-layer memory and a live recall panel.",
    entryPoint: "How four memory layers share one prompt budget",
    statusUpdated: "2026-12",
    stack: ["NestJS", "Prisma", "PostgreSQL", "pgvector", "React", "Vite", "Tailwind CSS", "SSE"],
    categories: ["PRODUCT", "FULL STACK", "APPLIED AI"],
    maturity: MATURITY.PERSONAL,
    github: "https://github.com/misalima/memora-chat",
    featured: true,
    media: {
      hero: PROJECT_MEDIA.memora.hero,
      heroAlt: "Memora chat with the Memória usada chip and the (What Memora remembered) side panel open",
      heroType: "dashboard",
      gallery: [
        {
          src: PROJECT_MEDIA.memora.gallery.personalization,
          alt: "Settings personalization with memory toggle, custom instructions, and saved memories.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.memora.gallery.profileMenu,
          alt: "Chat sidebar with the profile menu open for settings and account actions.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.memora.gallery.general,
          alt: "Settings general tab with theme selector and voice dictation language.",
          type: "dashboard",
        },
        {
          src: PROJECT_MEDIA.memora.gallery.login,
          alt: "Memora sign-in screen.",
          type: "dashboard",
        },
      ],
    },
    architecture: {
      caption:
        "The React client streams chat over SSE. NestJS orchestrates four memory layers against PostgreSQL + pgvector, then builds the prompt before calling the LLM. Storing message embeddings, summarization, and UserMemory extraction run in the background.",
      nodes: [
        { id: "web", label: "React + Vite", description: "Chat and settings UI", row: 0, column: 0 },
        { id: "api", label: "NestJS API", description: "Auth, chat, SSE", row: 0, column: 1 },
        { id: "memory", label: "Memory Service", description: "Four-layer context", row: 0, column: 2 },
        { id: "postgres", label: "PostgreSQL", description: "Messages + UserMemory", row: 1, column: 2 },
        { id: "vector", label: "pgvector HNSW", description: "Semantic retrieval", row: 1, column: 1 },
        { id: "llm", label: "LLM + Embeddings", description: "Chat and vectors", row: 1, column: 0 },
      ],
      connections: [
        { from: "web", to: "api" },
        { from: "api", to: "memory" },
        { from: "memory", to: "postgres" },
        { from: "memory", to: "vector" },
        { from: "memory", to: "llm" },
        { from: "api", to: "llm" },
      ],
    },
    decisions: [
      {
        id: "four-layer-memory",
        title: "Splitting memory into four layers",
        projectSlug: "memora",
        featured: true,
        homeSummary:
          "Each reply draws from a recent window, a rolling summary, same-conversation pgvector retrieval, and durable UserMemory facts that travel across conversations.",
        context:
          "A fixed recent window forgets older turns in the same chat. Sending the whole history wastes the context budget. Facts that should survive into a new conversation need a store that is not tied to one thread.",
        decision:
          "Build context from four parallel sources: the last N messages, the latest conversation summary, top-K similar messages via pgvector HNSW filtered by conversationId, and UserMemory facts extracted after the turn completes. Storing message embeddings, summarization, and extraction stay off the hot path so a slow model call cannot break the reply.",
        alternatives: [
          "Keep only a recent message window",
          "Persist full transcripts into every prompt",
          "Use a single vector store without summaries or durable facts",
        ],
        tradeoffs: [
          "More moving parts than a simple chat proxy",
          "Similarity thresholds and caps need tuning",
          "Long conversations stay within budget while UserMemory keeps durable facts across chats",
        ],
      },
      {
        id: "memory-transparency",
        title: "Showing what the model remembered",
        projectSlug: "memora",
        featured: true,
        homeSummary:
          "SSE emits memory metadata before tokens so the UI can open a “(What Memora remembered)” panel for the current reply.",
        context:
          "Layered memory is hard to trust if the product never shows which excerpts, summary, or user facts entered the prompt.",
        decision:
          "The stream emits a memory event right after conversationReady and before the first token. The frontend keeps that metadata for the live session and opens a “(What Memora remembered)” side panel with short-term count, summary preview, RAG excerpts, and user memories. Settings expose a memory toggle, custom instructions, and CRUD for saved facts.",
        alternatives: [
          "Hide retrieval entirely behind the reply",
          "Persist per-message memory metadata in a new table from day one",
        ],
        tradeoffs: [
          "Recall chips only survive for replies from the current session unless metadata is persisted later",
          "Users can inspect and edit what the system knows about them",
        ],
      },
    ],
    challenges: [
      {
        title: "Keeping retrieval relevant",
        description:
          "Top-K vector search always returns something. A minimum cosine similarity threshold is required so irrelevant older messages stay out of the prompt.",
      },
    ],
    productionConcerns: [
      {
        title: "Non-fatal memory failures",
        description:
          "Embedding, summary, and extraction errors are logged and skipped so the chat reply still completes. Without real API keys the app runs in mock mode for local end-to-end work.",
      },
    ],
    lessons: [
      "Context is a budget: recent turns, retrieved excerpts, a compressed summary, and durable facts each earn their place for different reasons.",
      "Transparency in the UI makes a multi-layer memory system inspectable instead of magical.",
    ],
    snippets: [
      {
        language: "typescript",
        filename: "memory/memory.service.ts",
        caption:
          "The four retrievals run in parallel after a single query embedding, then the prompt is assembled in a fixed order.",
        code: `const [shortTerm, longTerm, summary, userMemories] =
  await Promise.all([
    this.shortTerm.getRecent(conversationId),
    this.longTermMemory.retrieveRelevantContext(
      conversationId,
      queryEmbedding,
      excludeMessageId,
    ),
    this.summary.getLatest(conversationId),
    this.userMemory.retrieve(userId, queryEmbedding),
  ])

return this.buildMessages({
  shortTerm,
  longTerm,
  summary,
  userMemories,
  currentMessage,
})`,
      },
    ],
    flow: [
      {
        id: "auth",
        title: "Authenticate",
        explanation: "Register/login with bcrypt-hashed passwords and JWT. Profile preferences include memoryEnabled and customInstructions.",
      },
      {
        id: "send",
        title: "Send message",
        explanation: "The client posts to the SSE chat endpoint. A conversation is created on the first message.",
      },
      {
        id: "memory",
        title: "Build memory context",
        explanation: "Four layers resolve in parallel: recent window, rolling summary, same-conversation pgvector retrieval, and cross-conversation UserMemory facts.",
      },
      {
        id: "stream",
        title: "Stream the reply",
        explanation: "SSE emits memory metadata, then tokens. The UI can open the recall panel while the answer is still streaming.",
      },
      {
        id: "background",
        title: "Background persistence",
        explanation: "Embeddings, optional summarization, and UserMemory extraction run asynchronously after the turn.",
      },
    ],
  },
]

/** Display / navigation order for home, /work, and next-case-study cycle. */
export const PROJECT_ORDER = ["edunex", "memora", "felixhub"] as const

export function orderProjects(projects: Project[]): Project[] {
  const rank = new Map(PROJECT_ORDER.map((slug, index) => [slug, index]))
  return [...projects].sort((a, b) => {
    const aRank = rank.get(a.slug as (typeof PROJECT_ORDER)[number])
    const bRank = rank.get(b.slug as (typeof PROJECT_ORDER)[number])
    if (aRank === undefined && bRank === undefined) return 0
    if (aRank === undefined) return 1
    if (bRank === undefined) return -1
    return aRank - bRank
  })
}

export const FEATURED_PROJECTS = orderProjects(PROJECTS).filter((project) => project.featured)
export const CASE_STUDIES = orderProjects(PROJECTS).filter((project) => !project.placeholder)
