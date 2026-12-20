import type { ContentBlock } from "./content";

export interface ExperienceEntry {
  slug: string;
  role: string;
  company: string;
  period: string;
  content: ContentBlock[];
  highlights: string[];
  technologies: string[];
  image?: string;
  relatedProjects?: string[];
  relatedAwards?: string[];
}

export const experience: ExperienceEntry[] = [
  {
    slug: "agoda-fullstack-intern",
    role: "Fullstack Software Engineer Intern",
    company: "Agoda",
    period: "Sep 2026 to present",
    content: [
      { type: "text", value: "Built bulk delete, metadata lookup and job monitoring for an internal media back-office tool that Content Operations staff use to manage property images, working across a Kotlin/Ktor backend and a React/TypeScript front end on the Content Enrichment and Media team." },
      { type: "heading", value: "A Postgres-backed batch queue" },
      { type: "text", value: "The flagship piece was the delete worker: jobs of up to 5,000 images had to be sent to a rate-limited downstream service in batches of 20, from several pods, while rolling deploys make old and new pods overlap. The merged design uses the database as the queue. A dispatcher inserts batch rows idempotently in a deterministic order so two pods cannot deadlock, worker loops claim batches with SELECT ... FOR UPDATE SKIP LOCKED, and a sweeper fails batches left running by a pod that died." },
      {
        type: "diagram",
        id: "batch-queue",
        caption: "A simulation of the queue design, not live data. It plays as you scroll to it; the buttons kill a pod or rate-limit the downstream service.",
        steps: [
          "The dispatcher inserts one row per batch of 20 images, always in the same order, so two pods cannot deadlock.",
          "Worker loops on both pods claim rows with SELECT ... FOR UPDATE SKIP LOCKED, so no row is ever claimed twice.",
          "When the downstream service answers 429, the rate controller halves the claim rate, then raises it again after clean answers.",
          "When a pod dies mid-batch, the sweeper fails the rows it left running, and a new pod carries on.",
        ],
      },
      { type: "text", value: "It took three iterations to get there. I dropped an earlier advisory-lock design after removing the lock in an integration test made parallel claims collide every time, which showed the lock was hiding a design problem. A load test on staging finished a 5,000-photo job in 32 seconds and also showed the downstream rejecting most batches with 429s, so I added an optional rate controller with backpressure and built a small cooldown model that reproduced the measured reject rate." },
      { type: "heading", value: "APIs, validation and a restructure" },
      { type: "text", value: "Before the worker, I restructured the backend into a layered architecture with no change on the wire, verified by contract and integration tests and approved by staff engineers. I then built the bulk delete endpoints with a validation scheme the team adopted: each check lives where its answer comes from (JSON decoding, controller, validator, service), with identical duplicates collapsed and conflicting ones rejected. A typed metadata lookup API followed, with strict path validation and distinct error causes." },
      { type: "heading", value: "Testing and release" },
      { type: "text", value: "I created an end-to-end suite that runs on ephemeral environments against the real downstream service on every merge request, so the worker is re-proven by CI instead of by hand. For the production rollout I wrote the pre-merge gates (network check, a probe job with a known-absent id, one agreed real item) and the emergency stop procedure. I also root-caused a production incident from audit and deploy logs: a QA deploy had run a migration against a shared database instance." },
      { type: "heading", value: "Monitoring, front to back" },
      { type: "text", value: "Finally I delivered monitoring for upload and delete jobs: backend endpoints with paging, status filters and a shared failure model, and a React page shared by both job types with tabs, a progress bar and CSV export built in the browser. I prototyped the page as a clickable mock first, then shipped it in small reviewed steps." },
    ],
    highlights: [
      "Designed and shipped a Postgres-backed batch queue (SKIP LOCKED claims, deterministic insert order, sweeper, graceful shutdown) for a multi-pod worker calling a rate-limited API",
      "Load-tested a 5,000-item job at 32 seconds on staging and modelled the downstream rate limit",
      "Restructured a production Kotlin/Ktor backend into layers with no API change, approved by staff engineers",
      "Built a 26-test end-to-end suite on ephemeral environments, run by CI on every merge request",
      "Ran a gated production rollout with probe-job verification and a documented rollback",
      "Root-caused a production incident to a cross-environment database migration",
      "Built the job monitoring front end in React/TypeScript with 373 unit and 55 component tests",
    ],
    technologies: [
      "Kotlin",
      "Ktor",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Testcontainers",
      "Playwright",
      "Vitest",
      "GitLab CI",
      "Kubernetes",
      "OpenTelemetry",
      "Grafana",
    ],
  },
  {
    slug: "omise-fullstack-ai-intern",
    role: "Fullstack Engineer Intern (AI Project)",
    company: "Omise",
    period: "Apr 2026 to Aug 2026",
    content: [
      { type: "text", value: "Worked on the AI/Platform team behind an internal LLM agent platform, where teams configure an agent (a system prompt, tools and a model) and call a shared invocation endpoint instead of building their own LLM stack. I owned the evaluation module and worked across the FastAPI backend and the React front end." },
      { type: "heading", value: "Evaluation for agents" },
      { type: "text", value: "Built the module teams use to measure agent quality: test sets of cases run in the background against an agent with mocked tools, scored by an LLM judge on weighted metrics, with live progress over server-sent events. On top of that I added the regression loop my supervisors wanted: persisted aggregates, baseline-versus-candidate run comparison with a report, CSV import of test cases for the testing team, and a redesigned results view in the front end." },
      { type: "heading", value: "One invocation path" },
      { type: "text", value: "Evaluation originally built its own agent, so it could drift from what production actually ran. I extracted the behaviour-affecting pieces (message construction, extended-thinking setup, agent construction, output filtering) into a shared invocation core used by both chat and evaluation. It is now the production invocation path." },
      { type: "heading", value: "Making a new model stop being an outage" },
      { type: "text", value: "A vendor model upgrade changed how extended reasoning is configured and took production down. I fixed the immediate failure, then went after the cause. My first design was a capability resolver; a reviewer asked whether it unified anything, and when I checked, it had only added a third place answering the same question. The real root cause was that a request was resolved once and then the model was constructed twice from partial copies. The version I kept collapsed the two construction paths into one and removed more code than it added." },
      { type: "text", value: "Because I was leaving and no reviewer was available, the refactor had to be provable. I pinned the exact outbound arguments for every production model in a literal table, mutation-tested that test with three deliberate breaks, then pointed the same unchanged table at the new code path. Following a truncated-output report during this work also uncovered a latent bug that would have sent a rejected sampling parameter to four models." },
    ],
    highlights: [
      "Owned the agent evaluation module: LLM-judge scoring, mocked tools, background runs with SSE progress",
      "Added regression testing for agents: run comparison, reports and CSV import of test cases",
      "Unified chat and evaluation onto one shared invocation core, now the production path",
      "Fixed a production outage caused by a vendor model upgrade on AWS Bedrock",
      "Collapsed two model-construction paths into one, proven safe with a mutation-tested characterisation test",
      "Shipped per-model, admin-configurable attachment support",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "AWS Bedrock",
      "PostgreSQL",
      "Alembic",
      "Redis",
      "React",
      "TypeScript",
      "pytest",
    ],
  },
  {
    slug: "ezzay-platform",
    role: "Backend Developer (Lead)",
    company: "Chulalongkorn University Language Institute (CULI)",
    period: "Aug 2024 to present",
    content: [
      { type: "text", value: "Designed and deployed the backend for an AI exam grading platform at Chulalongkorn University Language Institute (CULI). In a pilot with instructors it cut manual grading workload by 39%." },
      { type: "text", value: "Presented the system and its research findings at IEEE TALE 2025 in Macao, and demonstrated the platform at the \"AI for Smart Admincourt\" roadshow at the Administrative Court of Thailand." },
      { type: "text", value: "Built the REST API in FastAPI, with async background jobs for batch grading. GPT-4o reads the handwriting and a GPT model scores it against the rubric, with PostgreSQL and pgvector for similarity search." },
      { type: "text", value: "Containerized the stack with Docker, stored exam files in AWS S3, and managed the infrastructure with Terraform. CI runs in GitHub Actions with pytest." },
    ],
    highlights: [
      "Cut manual grading workload by 39% in a pilot with instructors",
      "Presented at IEEE TALE 2025 in Macao",
      "Async background jobs for batch grading",
      "GPT-4o for handwriting OCR and rubric-based scoring",
      "PostgreSQL with pgvector for semantic matching",
    ],
    technologies: [
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Docker",
      "AWS S3",
      "Terraform",
      "GitHub Actions",
      "GPT-4o",
    ],
    relatedProjects: ["ezzay-platform"],
    relatedAwards: ["ai-thailand-hackathon-2024"],
  },
];
