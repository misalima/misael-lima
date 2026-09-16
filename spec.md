# Misael Lima — Software Engineering Portfolio
## Product & Implementation Specification

Build a polished personal portfolio for Misael Lima, a Software Engineer with a strong backend focus who builds end-to-end applications and is increasingly working with AI-powered systems.

The website should position him as a serious software engineer capable of understanding and building systems from problem definition to production.

The website must NOT feel like:
- a generic developer portfolio template;
- a design agency landing page;
- an AI-generated cyberpunk website;
- a "junior developer learning 20 technologies" portfolio;
- a résumé converted directly into HTML.

The main impression should be:

> "This engineer has built real systems, understands architecture and backend engineering, can work end-to-end, and can clearly explain technical decisions."

#### Important

- Do not add tons of comments on the code. Only when necessary to explain logic that is not clear on the code. 
- Use a clean code approach, organized, keeping files and code maintainable, clear, and SOLID. 
- Use latest Next.js with App Router. 
- Scaffold with `create-vinext-app`, 'cause I'm going to host it on cloudflare. 
- For icons, use react-icons library, preferring Font Awesome icons. 

---

# 1. Core positioning

Primary positioning:

> Software Engineer with a strong backend focus, building end-to-end applications and increasingly working with AI-powered systems.

Primary areas:

- Backend Engineering
- Software Architecture
- Distributed Systems
- Cloud / Production Systems
- Applied AI
- End-to-End Product Development

Important:

Do NOT describe Misael as:
- AI Expert
- AI Specialist
- Senior Engineer
- Machine Learning Engineer

His AI expertise is still developing.

Preferred language:

- "working with AI-powered systems"
- "growing experience with production AI applications"
- "applied AI"
- "LLM integration"
- "AI agents and workflows"

---

# 2. Design direction

Visual direction:

**Editorial engineering aesthetic.**

Reference feeling:
- Linear
- Vercel
- Stripe engineering pages
- modern technical blogs
- premium SaaS documentation

Do not copy these brands.

The design should feel:
- precise;
- calm;
- technical;
- minimal;
- mature;
- premium;
- slightly personal.

Avoid:
- neon gradients;
- matrix / hacker aesthetics;
- animated particles;
- giant glowing blobs;
- excessive glassmorphism;
- 3D floating cards;
- custom cursors;
- typing effects;
- terminal-style hero sections;
- excessive motion;
- giant technology-logo walls.

---

# 3. Theme

Default design should work beautifully in dark mode.

Suggested visual system:

Background:
deep neutral charcoal / near-black.

Cards:
slightly lighter neutral surfaces.

Text:
off-white rather than pure white.

Secondary text:
muted gray.

Accent:
one restrained accent color.

Possible accent directions:
- muted blue;
- subtle indigo;
- warm amber.

Do not use multiple competing accent colors.

Light mode is optional.

If implemented, both themes must look intentional.

---

# 4. Typography

Use a clean modern sans-serif.

Recommended:
- Geist
- Inter
- Manrope

Optional mono font for technical labels/code:
- Geist Mono
- JetBrains Mono

Typography should carry much of the visual hierarchy.

Hero name/title should be large but not absurdly oversized.

Technical metadata can use mono typography.

---

# 5. Layout

Desktop max-width:

approximately `1200px–1280px`.

Content sections should breathe.

Prefer:
- generous whitespace;
- strong alignment;
- subtle dividers;
- large screenshots;
- restrained card borders.

Responsive design must be excellent.

Mobile should not feel like a collapsed desktop page.

---

# 6. Navigation

Sticky top navbar.

Desktop:

Misael Lima                        Work  About  Writing  Contact

Optional small availability/status indicator.

Example:

`● Building software in Brazil`

Do not add unnecessary menu items.

Mobile:
simple hamburger or compact sheet.

---

# 7. Home page structure

Route:

`/`

Sections:

1. Hero
2. Selected Work
3. Engineering Focus
4. Engineering Decisions
5. Experience
6. Writing
7. About
8. Contact

---

# 8. Hero

The hero should be concise.

Suggested content:

### Eyebrow

`SOFTWARE ENGINEER · BRAZIL`

### Main heading

**I build software systems from problem to production.**

Alternative:

**Software Engineer focused on backend systems and end-to-end products.**

Do not use generic text such as:

"I create amazing digital experiences."

### Supporting paragraph

Use something close to:

> I'm Misael Lima, a Software Engineer with a strong backend focus. I build end-to-end applications and increasingly work with AI-powered systems, with particular interest in architecture, reliability, distributed systems, and production engineering.

### CTAs

Primary:

`View selected work`

Secondary:

`GitHub`

Optional tertiary text link:

`LinkedIn`

---

# 9. Hero visual

Do NOT require a personal portrait.

Instead create an intelligent technical visual placeholder.

Possible composition:

A subtle system diagram showing:

Frontend
↓
API
↓
Application Core
↓
PostgreSQL / Redis / AI

It should feel decorative but real.

Use a reusable placeholder component initially.

Example:

`<TechnicalVisualPlaceholder type="system-map" />`

When real assets are added later, replacing the visual should require only changing a centralized asset path.

---

# 10. Selected Work

This is the most important section.

Heading:

`Selected Work`

Intro:

> A selection of systems I've built to solve real operational problems and explore deeper engineering challenges.

Initially feature:

1. ÉlidaHub
2. EduNex
3. Placeholder for a future third strong project

Do not feature 8–10 projects.

Quality > quantity.

---

# 11. Project Card design

Project cards should be large.

Recommended desktop layout:

text left / visual right.

Alternate alignment between projects if visually appropriate.

Each project card contains:

Project name

Category labels:

Example:
`PRODUCT`
`FULL STACK`
`EDUCATION`

Short description.

Problem summary.

Responsibilities.

Stack.

CTA:

`View case study`

Secondary:
`GitHub`

Example:

## ÉlidaHub

Educational management platform supporting real school workflows.

Problem:
School information and pedagogical workflows were fragmented across spreadsheets, reports and disconnected processes.

Built:
Student management, dashboards, class councils, interventions, assessment workflows, access control and auditing.

Role:
Product · Architecture · Backend · Frontend · Deployment

Stack:
Next.js · TypeScript · PostgreSQL · Supabase

---

# 12. Intelligent image placeholders

All project images must use centralized configuration.

Never hardcode image paths inside components.

Create something similar to:

```ts
// src/config/assets.ts

export const assets = {
  projects: {
    elidahub: {
      hero: null,
      dashboard: null,
      students: null,
      classCouncil: null,
    },

    edunex: {
      hero: null,
      architecture: null,
      lessonPlans: null,
      analysis: null,
    },
  },

  profile: {
    portrait: null,
  },
} as const
```

Or preferably:

```ts
export const PROJECT_MEDIA = {
  elidahub: {
    hero: "/images/placeholders/project-elidahub.svg",
    gallery: [
      "/images/placeholders/dashboard.svg",
      "/images/placeholders/interface.svg",
    ],
  },

  edunex: {
    hero: "/images/placeholders/project-edunex.svg",
    gallery: [
      "/images/placeholders/architecture.svg",
      "/images/placeholders/analysis.svg",
    ],
  },
}
```

The goal is that replacing:

```ts
"/images/placeholders/project-edunex.svg"
```

with:

```ts
"/images/projects/edunex/dashboard.webp"
```

is enough.

No component changes should be required.

----------

# 13. Placeholder component

Create a reusable component:

```tsx
<ProjectMedia
  src={project.media.hero}
  alt={project.media.heroAlt}
  placeholderType="dashboard"
/>
```

If the asset doesn't exist or `src` is null, render an intelligent placeholder.

Placeholder types:

-   dashboard
    
-   architecture
    
-   code
    
-   product
    
-   mobile
    
-   analytics
    

The placeholder should look intentional.

Example dashboard placeholder:

-   browser frame;
    
-   skeleton sidebar;
    
-   navigation;
    
-   cards;
    
-   chart-like shapes;
    
-   tables;
    
-   subtle project name.
    

Not generic gray rectangles.

For architecture placeholders:  
render simplified nodes and connecting lines.

The user will later replace these with high-resolution project screenshots.

----------

# 14. Project data model

Project content must also be centralized.

Example:

```ts
export interface Project {
  slug: string
  name: string
  tagline: string
  description: string

  problem: string
  solution: string

  role: string[]

  stack: string[]

  categories: string[]

  github?: string
  live?: string

  media: {
    hero?: string | null
    heroAlt: string
    gallery?: {
      src: string | null
      alt: string
      type: "dashboard" | "architecture" | "code" | "product"
    }[]
  }

  architecture?: ArchitectureSection

  decisions?: EngineeringDecision[]

  challenges?: Challenge[]

  lessons?: string[]
}
```

Store projects in:

```text
src/content/projects.ts
```

or:

```text
src/data/projects.ts
```

No project text should be deeply hardcoded inside page components.

----------

# 15. Project case study pages

Routes:

```text
/work/elidahub
/work/edunex
```

Each case study should feel closer to an engineering case study than a marketing page.

Structure:

## Header

Project  
Short description  
Role  
Timeline if available  
Stack  
GitHub / Live

Large hero media.

----------

## Context

Explain why the system exists.

----------

## Problem

What operational or technical problem existed?

----------

## Solution

What was built?

----------

## Architecture

Include architecture visualization.

Placeholder initially.

Example:

```text
Next.js
   ↓
Application
   ↓
Supabase / PostgreSQL
```

For EduNex:

```text
Next.js
    ↓
Go API
    ↓
Application Core
   ↙       ↘
Postgres   AI Provider
    ↓
Background Jobs
```

----------

# 16. Engineering Decisions

This should become one of the strongest portfolio differentiators.

Each case study should contain 2–4 technical decisions.

Example EduNex:

### Why Hexagonal Architecture?

Explain:

-   domain isolation;
    
-   infrastructure boundaries;
    
-   testing;
    
-   ability to replace providers.
    

### Why asynchronous AI processing?

Explain:

-   LLM latency;
    
-   HTTP response should not remain open;
    
-   retry requirements;
    
-   job recovery.
    

### Why PostgreSQL-backed jobs?

Explain trade-offs:

-   existing infrastructure;
    
-   durability;
    
-   reduced operational complexity;
    
-   sufficient initial throughput.
    

Do not pretend these decisions were objectively perfect.

Include trade-offs.

Component:

```tsx
<EngineeringDecision
  title=""
  context=""
  decision=""
  alternatives={[]}
  tradeoffs={[]}
/>
```

----------

# 17. Engineering diagram component

Create a reusable lightweight diagram system.

Do NOT introduce an enormous diagram dependency unless necessary.

Possible implementation:  
plain HTML/CSS + SVG connectors.

Components:

```tsx
<ArchitectureDiagram>
  <ArchitectureNode />
  <ArchitectureConnection />
</ArchitectureDiagram>
```

Should support responsive stacking.

Animations should be subtle.

Possible hover:

hover node → highlight related flow.

This can visually demonstrate technical thinking without becoming gimmicky.

----------

# 18. Engineering Focus section

Home section.

Heading:

`What I work on`

Four areas.

### Backend Systems

Go, Node.js, NestJS, APIs, concurrency, async processing.

### Data & Reliability

PostgreSQL, Redis, transactions, queues, reliability.

### End-to-End Products

React, Next.js, frontend integration, deployment.

### Applied AI

LLM integrations, AI agents, RAG, structured workflows.

Avoid skill progress bars.

Never display things like:

`Go ████████ 85%`

----------

# 19. Engineering Decisions section on home

Show 3 compact cards pulled from project case studies.

Example titles:

`Designing asynchronous AI processing`

`Keeping domain logic independent from infrastructure`

`Modeling real school workflows in software`

Card structure:

```text
PROJECT
Decision title

2-line explanation

Read decision →
```

This immediately demonstrates thinking.

----------

# 20. Experience section

Avoid a generic résumé timeline occupying half the site.

Use a concise timeline.

Potential structure:

### Software Engineering

Edge / current software work

Show:

-   backend systems;
    
-   TypeScript/NestJS;
    
-   AI-enabled systems;
    
-   integrations;
    
-   production/team environment.
    

### Software projects / institutional work

IFAL or relevant development experience.

### Education domain background

Pedagogical Coordinator

Keep this concise but explain why it matters:

> Years working directly with school operations gave me first-hand exposure to workflows that later became software products such as ÉlidaHub and EduNex.

This transforms the unusual career background into product/domain credibility.

----------

# 21. Writing section

Pull from static data initially.

Do not depend on Medium API.

Example:

```ts
export const ARTICLES = [
  {
    title: "...",
    description: "...",
    url: "...",
    publishedAt: "...",
    tags: ["Go", "Backend"],
  }
]
```

Display latest 3 articles.

CTA:

`Read all articles on Medium`

Medium:

[https://medium.com/@misael.lima](https://medium.com/@misael.lima)

----------

# 22. About section

Keep relatively short.

Suggested direction:

> I'm a Brazilian software engineer with a background in Information Systems and education. I spent years working directly with real educational workflows before building software to solve some of those problems.

> Today I work across the stack, with deeper focus on backend engineering, architecture and increasingly production AI applications.

Mention fluent English if appropriate.

Avoid long biography.

----------

# 23. Contact

Simple.

Heading:

`Let's build something useful.`

Links:

GitHub:  
[https://github.com/misalima](https://github.com/misalima)

LinkedIn:  
[https://www.linkedin.com/in/misaellima](https://www.linkedin.com/in/misaellima)

Medium:  
[https://medium.com/@misael.lima](https://medium.com/@misael.lima)

Instagram:  
[https://instagram.com/misael.limaa](https://instagram.com/misael.limaa)

Email:  
centralized constant.

Do not create a backend contact form initially.

Use mailto.

----------

# 24. Social links configuration

Create:

```ts
export const SOCIAL_LINKS = {
  github: "https://github.com/misalima",
  linkedin: "https://www.linkedin.com/in/misaellima",
  medium: "https://medium.com/@misael.lima",
  instagram: "https://instagram.com/misael.limaa",
  email: "mailto:...",
}
```

Never duplicate these links in components.

----------

# 25. Technology presentation

No giant logo cloud.

Use grouped text-based technology lists.

Example:

### Backend

Go  
Node.js  
NestJS  
REST APIs

### Data

PostgreSQL  
Redis  
Supabase

### Frontend

React  
Next.js  
TypeScript

### Infrastructure

Docker  
CI/CD  
Observability

### AI

LLM Integration  
AI Agents  
RAG  
Tool Calling

Technology is supporting evidence.

Projects are the primary evidence.

----------

# 26. Optional "Currently Exploring"

Small section.

Possible items:

Distributed systems  
Reliable background processing  
Production AI systems  
Observability  
System design

Do not make this section visually dominant.

----------

# 27. Motion

Use motion sparingly.

Good:

-   fade/translate on initial section reveal;
    
-   subtle project-media hover;
    
-   architecture node highlight;
    
-   small button transitions.
    

Bad:

-   scroll hijacking;
    
-   constant parallax;
    
-   spinning technologies;
    
-   mouse-follow effects;
    
-   large animated backgrounds.
    

Respect:

```css
prefers-reduced-motion
```

----------

# 28. Interaction details

Buttons:

strong hover state.

Project cards:

slight border/surface change.

Links:

clear focus state.

Architecture nodes:

optional hover highlight.

Navigation:

active section indicator optional.

Images:

optional zoom/lightbox in case studies.

----------

# 29. Accessibility

Must include:

-   semantic HTML;
    
-   keyboard navigation;
    
-   visible focus;
    
-   sufficient contrast;
    
-   correct heading hierarchy;
    
-   descriptive alt text;
    
-   reduced-motion support;
    
-   accessible dialogs if image gallery/lightbox exists.
    

Target WCAG AA.

----------

# 30. Performance

Portfolio should feel extremely fast.

Use:

-   Next.js Image;
    
-   responsive image sizes;
    
-   WebP/AVIF;
    
-   lazy loading;
    
-   server components where appropriate;
    
-   minimal client-side JS;
    
-   no unnecessary animation libraries.
    

Target:

Lighthouse:  
Performance > 90  
Accessibility > 95  
Best Practices > 95  
SEO > 95

----------

# 31. SEO

Metadata:

Title:

`Misael Lima — Software Engineer`

Description:

`Software Engineer focused on backend systems, end-to-end applications and applied AI.`

Add:

Open Graph metadata.

Generate project-specific metadata.

Create:

-   sitemap;
    
-   robots.txt;
    
-   canonical URLs.
    

Structured data optional:

Person  
Article  
SoftwareApplication where appropriate.

----------

# 32. Technical stack

Recommended:

Next.js  
TypeScript  
Tailwind CSS

Optional:  
shadcn/ui for primitives only.

Motion:  
Framer Motion / Motion only if necessary.

Icons:  
Lucide.

Avoid installing large dependencies for trivial functionality.

----------

# 33. Suggested project structure

```text
src/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   │
│   ├── work/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   │
│   └── about/
│
├── components/
│   ├── layout/
│   │   ├── navbar.tsx
│   │   └── footer.tsx
│   │
│   ├── home/
│   │   ├── hero.tsx
│   │   ├── selected-work.tsx
│   │   ├── engineering-focus.tsx
│   │   ├── engineering-decisions.tsx
│   │   ├── experience.tsx
│   │   └── writing.tsx
│   │
│   ├── projects/
│   │   ├── project-card.tsx
│   │   ├── project-media.tsx
│   │   ├── project-gallery.tsx
│   │   └── engineering-decision.tsx
│   │
│   ├── architecture/
│   │   ├── architecture-diagram.tsx
│   │   ├── architecture-node.tsx
│   │   └── architecture-connection.tsx
│   │
│   └── ui/
│
├── content/
│   ├── projects.ts
│   ├── articles.ts
│   ├── experience.ts
│   └── profile.ts
│
├── config/
│   ├── assets.ts
│   ├── links.ts
│   └── site.ts
│
└── lib/
```

----------

# 34. Media directory

```text
public/
└── images/
    ├── placeholders/
    │   ├── dashboard.svg
    │   ├── architecture.svg
    │   ├── code.svg
    │   ├── analytics.svg
    │   └── product.svg
    │
    ├── projects/
    │   ├── elidahub/
    │   └── edunex/
    │
    └── profile/
```

Every real image should eventually have:

-   desktop WebP/AVIF;
    
-   appropriate dimensions;
    
-   descriptive alt text.
    

----------

# 35. Placeholder behavior

If:

```ts
src === null
```

render placeholder.

If path fails to load:  
fallback to placeholder.

Example API:

```tsx
<ProjectMedia
  src={media.src}
  fallback="dashboard"
  title="ÉlidaHub dashboard"
/>
```

This should allow the site to look production-quality even before real screenshots are added.

----------

# 36. Engineering Proof concept

Introduce small pieces of engineering evidence throughout the site.

Possible elements:

### Architecture Snapshot

small diagram.

### Engineering Decision

technical trade-off.

### Challenge

example:

"Preventing duplicate background processing."

### Production Concern

example:

"Retry and recovery strategy."

### What I Owned

example:

Product design  
Backend  
Frontend  
Architecture  
Deployment

This is one of the major differentiators of the website.

----------

# 37. Avoid fabricated metrics

Never invent:

-   number of users;
    
-   performance improvements;
    
-   revenue;
    
-   percentages;
    
-   latency;
    
-   school usage figures;
    
-   uptime.
    

If a metric is unknown, omit it.

Support future optional data:

```ts
metrics?: [
  {
    label: string
    value: string
    verified: boolean
  }
]
```

Only render verified metrics.

----------

# 38. Code snippets

Case studies may contain very short curated snippets.

Example:

```go
type LessonPlanAnalyzer interface {
    Analyze(
        ctx context.Context,
        input AnalysisInput,
    ) (AnalysisResult, error)
}
```

Purpose:

demonstrate architecture concepts.

Do not turn the portfolio into documentation.

Maximum:  
1–3 snippets per case study.

----------

# 39. Possible interactive system flow

For EduNex case study, create a subtle interactive flow:

```text
Upload lesson plan
       ↓
HTTP API
       ↓
Job created
       ↓
Background worker
       ↓
Document extraction
       ↓
LLM analysis
       ↓
Result persisted
```

On hover/tap:

highlight each stage.

Optional short technical explanation appears.

No complex animation required.

This is an excellent visual demonstration of backend architecture.

----------

# 40. Project maturity indicators

Instead of generic project labels like:

"Completed"

Use context:

`REAL-WORLD PRODUCT`

`ACTIVE`

`PERSONAL PROJECT`

`LEARNING / EXPERIMENT`

Centralize these values.

This increases transparency.

----------

# 41. Footer

Simple:

`Misael Lima`

`Software Engineer · Brazil`

GitHub / LinkedIn / Medium

Optional:

`Built with Next.js and TypeScript.`

Do not add unnecessary slogans.

----------

# 42. Initial content

Use the following projects first.

## ÉlidaHub

Description:

A real-world educational management platform used to support school operations.

Capabilities include:

-   student records;
    
-   pedagogical dashboards;
    
-   class councils;
    
-   interventions;
    
-   assessments;
    
-   attendance-related workflows;
    
-   access control;
    
-   audit functionality.
    

Stack:

Next.js  
React  
TypeScript  
PostgreSQL  
Supabase  
TanStack Query  
Vitest

Role:

Product  
Architecture  
Frontend  
Backend  
Deployment

GitHub:

[https://github.com/misalima/elidahub](https://github.com/misalima/elidahub)

----------

## EduNex

Description:

A platform designed to improve pedagogical coordination workflows while exploring robust backend architecture and AI-assisted workflows.

Architecture:

Go backend using Hexagonal Architecture.

Relevant concepts:

-   domain isolation;
    
-   PostgreSQL;
    
-   Supabase;
    
-   asynchronous background processing;
    
-   document processing;
    
-   LLM integration;
    
-   worker-based analysis.
    

Stack:

Go  
PostgreSQL  
Supabase  
Docker  
Next.js

GitHub:

[https://github.com/misalima/edunex-backend](https://github.com/misalima/edunex-backend)

----------

# 43. Copy style

Writing style should be:

-   clear;
    
-   concise;
    
-   technical;
    
-   confident;
    
-   factual.
    

Avoid:

"passionate developer"

"technology enthusiast"

"crafting beautiful experiences"

"turning coffee into code"

"building the future"

"AI enthusiast"

"10x developer"

Use evidence rather than adjectives.

----------

# 44. Final objective

The website should answer these questions within approximately 60 seconds:

Who is Misael?

What kind of engineer is he?

What has he actually built?

What technical problems has he worked on?

Can he work across the stack?

Does he understand architecture?

Does he understand production concerns?

Is his AI experience real or merely buzzwords?

Can I inspect his work?

Can I contact him?

The final experience should feel like the portfolio of an engineer who is transitioning toward increasingly complex backend and AI-enabled systems — not someone trying to impress with visual gimmicks.

```