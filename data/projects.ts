import type { ContentBlock } from "./content";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  metric?: string;
  status?: string;
  description: string[];
  content?: ContentBlock[];
  stack: string[];
  role: string;
  timeline: string;
  links: { label: string; href: string }[];
  highlights: string[];
  categories: string[];
  featured?: boolean;
  image?: string;
  screenshots?: string[];
  relatedExperience?: string[];
  relatedAwards?: string[];
}

export const projects: Project[] = [
  {
    slug: "ezzay-platform",
    title: "CULI: AI Exam Grading Platform",
    metric: "39% less manual grading · IEEE published",
    tagline:
      "A platform that automates language proficiency exam evaluation for Chulalongkorn University using OCR, GPT-based scoring, and vector similarity search.",
    description: [
      "Grading hundreds of handwritten language proficiency exams by hand is slow and inconsistent. CULI automates the pipeline from scanned exam papers to scored reports with rubric-level feedback.",
    ],
    content: [
      // --- The Problem ---
      { type: "heading", value: "The Problem" },
      { type: "text", value: "Every semester, Chulalongkorn University's language institute processes thousands of handwritten proficiency exams. Instructors grade each one by hand against a multi-dimensional rubric. It takes weeks, and graders disagree with each other. A single batch of 1000 exams could take a team of four instructors over two weeks to grade, with inter-rater reliability averaging below 70%." },
      { type: "text", value: "CULI automates the pipeline from scanned exam papers to scored reports with rubric-level feedback. Grading that took weeks now takes hours, and every exam is scored against the same rubric in the same way." },

      // --- Pipeline Architecture ---
      { type: "heading", value: "Pipeline Architecture" },
      { type: "text", value: "The grading pipeline is a five-stage async workflow. When instructors upload exam PDFs, each page is extracted as an image via PyMuPDF and pushed through an image preprocessing pipeline: normalization, grayscale conversion, Otsu's binary thresholding, and morphological operations to remove red pen annotations that would confuse the OCR model. Processed images are stored in AWS S3 with a content-addressed naming scheme to avoid re-processing duplicates." },
      { type: "text", value: "GPT-4o then reads the handwritten text from the preprocessed images. A separate GPT model then evaluates the extracted text against the configured rubric, scoring across four dimensions (Task Completion, Organization, Style & Language Expression, and Structural Variety & Accuracy), each on a 0 to 2.5 scale. The model also writes a justification for every sub-score that cites specific passages from the student's writing." },

      // --- Dashboard ---
      { type: "heading", value: "Dashboard & Project Management" },
      { type: "text", value: "The dashboard shows system-wide metrics: total exam count, processing status breakdown (pending, processing, processed, failed), completion rate, average score, and a score distribution histogram. The statistics come from materialized database views that refresh on a configurable interval, so dashboard queries stay fast with thousands of exams." },
      { type: "image", src: "/projects/ezzay-platform/cover.jpg", caption: "Dashboard: real-time statistics, score distribution, and processing status" },

      { type: "text", value: "The platform organizes work into Projects. Each one maps to a specific course section and grading rubric. Instructors create a project, bind it to a Task (the rubric configuration), and bulk-upload exam PDFs. The system splits multi-page PDFs, queues each page for processing, and tracks status at both the project and individual exam level." },
      { type: "image", src: "/projects/ezzay-platform/projects.jpg", caption: "Projects: each project groups exams by course, section, and grading rubric" },
      { type: "image", src: "/projects/ezzay-platform/inside_project.jpg", caption: "Project detail: exam list with processing status and score overview" },

      // --- Exam Grading Detail ---
      { type: "heading", value: "Exam Grading in Detail" },
      { type: "text", value: "Each graded exam has five tabs. The Details tab shows the scanned image alongside metadata: exam ID, page number, processing status, total score, and timestamps. Instructors can trigger re-evaluation (useful after rubric adjustments), export individual results as PDF or CSV, or manually override scores when the AI's judgment needs correction." },
      { type: "image", src: "/projects/ezzay-platform/project_exam_details.jpg", caption: "Exam detail: scanned image with metadata, status, and total score" },

      { type: "text", value: "The Scores tab breaks the score down by rubric dimension, with a progress bar for each. Instructors can see patterns across a cohort. If a class scores low on Organization but high on Task Completion, the cause is more likely the teaching than the grading." },
      { type: "image", src: "/projects/ezzay-platform/score_dist.jpg", caption: "Score breakdown: four rubric dimensions with visual progress indicators" },

      // --- OCR & Text Processing ---
      { type: "heading", value: "OCR & Text Processing" },
      { type: "text", value: "The Student tab shows metadata extracted directly from the exam sheet (student ID, section, seat number, and exam room), all read from the student's handwriting. Nobody types this in, and each result is linked to the student record automatically." },
      { type: "image", src: "/projects/ezzay-platform/student_info.jpg", caption: "Student information: OCR-extracted metadata from handwritten exam sheets" },

      { type: "text", value: "The Text tab shows the raw OCR output beside an AI-cleaned version. Instructors can check the OCR on difficult handwriting, and the cleaned text is exactly what the grading model evaluated." },
      { type: "image", src: "/projects/ezzay-platform/text.jpg", caption: "Text: raw OCR extraction alongside the AI-improved version" },

      // --- AI Feedback & Few-Shot Learning ---
      { type: "heading", value: "AI Feedback & Few-Shot Learning" },
      { type: "text", value: "The Feedback tab shows the model's reasoning. Each exam gets an overall comment on strengths and weaknesses, then a justification for each criterion that explains the sub-score and quotes the student's writing. Instructors can read the reasoning and override the score when they disagree." },
      { type: "image", src: "/projects/ezzay-platform/feedback.jpg", caption: "Feedback: AI-generated comment and per-criterion scoring justification" },

      { type: "text", value: "To make grading more consistent over time, every graded exam is embedded into a 1536-dimensional vector using OpenAI's text-embedding model and stored in PostgreSQL via pgvector with an HNSW index. When grading a new exam, the system retrieves the three most semantically similar previously-graded exams and includes them as few-shot examples in the prompt. The model then scores against earlier graded exams as well as the rubric instructions." },

      // --- Rubric Configuration ---
      { type: "heading", value: "Rubric Configuration" },
      { type: "text", value: "A Task is the configuration that controls grading. It holds the course metadata, the rubric criteria with scoring bands, example evaluations to calibrate the model, and the original exam instructions. A writing proficiency exam is graded differently from a reading comprehension test, and a new Task covers that difference without code changes." },
      { type: "image", src: "/projects/ezzay-platform/task.jpg", caption: "Tasks: rubric configuration that drives AI evaluation behavior" },

      // --- Infrastructure & Auth ---
      { type: "heading", value: "Access Control & Administration" },
      { type: "text", value: "Authentication uses JWT with role-based access control. Administrators manage user accounts and system-level settings, while teachers are scoped to their own projects and exams. Token refresh uses HTTP-only cookies with sliding expiration." },
      { type: "image", src: "/projects/ezzay-platform/users.jpg", caption: "User management: admin-only account registration and role assignment" },
      { type: "image", src: "/projects/ezzay-platform/settings.jpg", caption: "Settings: profile, notifications, and email preferences" },

      // --- Backend & Deployment ---
      { type: "heading", value: "Backend & Deployment" },
      { type: "text", value: "All heavy processing (PDF extraction, image preprocessing, OCR, and AI grading) runs as async background jobs with configurable batch sizes, retry logic with exponential backoff, and token-bucket rate limiting to stay within OpenAI API quotas. The job queue recovers from partial failures. If a batch of 50 exams fails at exam #37, the retry resumes from #37 and does not reprocess the whole batch." },
      { type: "text", value: "The REST API is built with FastAPI using a layered architecture: routers, services, and repositories with dependency injection. The frontend uses React 19, Vite, TypeScript, and Tailwind CSS, with TanStack Query for server state management, Zustand for client state, and Zod for runtime schema validation at API boundaries." },

      // --- Infrastructure ---
      { type: "heading", value: "Infrastructure as Code" },
      { type: "text", value: "The production environment is defined in Terraform and Ansible and built by one idempotent setup script that runs seven phases in order, from provisioning to validation. Terraform provisions the AWS Lightsail VPS, an RDS PostgreSQL instance with pgvector for embedding storage, an S3 bucket for exam image storage, IAM credentials scoped to S3-only access, and generates the SSH key pairs. State is managed remotely via HCP Terraform Cloud." },
      { type: "text", value: "Ansible handles OS hardening across three playbooks: SSH lockdown with key-only authentication, UFW default-deny firewall, fail2ban for brute-force protection, unattended security upgrades, and NTP synchronization. A separate playbook installs Docker CE with log rotation, and a third bootstraps Dokploy, a self-hosted PaaS that provides a web dashboard for managing deployments, environment variables, and SSL certificates via Let's Encrypt." },
      { type: "text", value: "The Dokploy dashboard is not reachable from the public internet. Port 3000 is left out of the Lightsail firewall rules, so access needs an SSH tunnel. The application itself serves traffic on ports 80 and 443 through Traefik with automatic HTTPS. A GitHub webhook deploys on push: a push to main triggers a rebuild and rolling update through Dokploy." },

      // --- Research & Publication ---
      { type: "heading", value: "Research & Publication" },
      { type: "text", value: "This project started from a research question: can AI grade essays as reliably as human assessors, and can it get better over time? The team co-authored a paper titled \"Adaptive Prompt-Based AES: A Teacher-AI Collaborative System for Improving Essay Scoring Accuracy over Time,\" which was presented at IEEE TALE (Teaching, Assessment, and Learning for Engineering) 2025. The paper proposes adaptive prompting: the system keeps every teacher-graded essay and retrieves the most similar ones as examples, so its scores align better with teachers as more essays are graded." },
      { type: "text", value: "In a pilot with real instructors, manual grading workload fell by 39%, with a 10% discrepancy between human and AI scores. The CULI platform is the production implementation of the method tested in that research." },
      { type: "text", value: "The platform was also presented at the \"AI for Smart Admincourt\" event at the Administrative Court of Thailand in May 2025. The Ezzay research team, alongside Asst. Prof. Dr. Chulaporn Kongkeo and Asst. Prof. Dr. Dittaya Wanvarie, demonstrated AI-assisted essay evaluation in a roadshow." },
      { type: "image", src: "/projects/ezzay-platform/admincourt-roadshow.png", caption: "Ezzay team presenting at the AI for Smart Admincourt roadshow, Administrative Court of Thailand" },
      { type: "attachments", title: "Publications & Coverage", items: [
        { label: "IEEE Xplore, DOI: 10.1109/TALE66047.2025.11346459", href: "https://doi.org/10.1109/TALE66047.2025.11346459", kind: "paper" },
        { label: "CULI News: AI for Smart Admincourt Roadshow", href: "https://www.culi.chula.ac.th/th/language-institute-news/view/187", kind: "website" },
      ]},
    ],
    stack: [
      "FastAPI",
      "Python",
      "React",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "OpenAI API",
      "AWS S3",
      "Docker",
      "Terraform",
      "Ansible",
      "Dokploy",
      "AWS Lightsail",
      "AWS RDS",
      "GitHub Actions",
    ],
    role: "Backend Developer (Lead)",
    timeline: "2024 to present",
    links: [],
    highlights: [
      "Automated grading pipeline: PDF upload, OCR, AI scoring, report generation",
      "GPT-powered OCR with image preprocessing (grayscale, thresholding, noise reduction)",
      "Rubric-based scoring across four dimensions with detailed justification feedback",
      "Few-shot learning via pgvector semantic similarity search (1536-dim embeddings, HNSW index)",
      "Async background job processing with retry logic, exponential backoff, and rate limiting",
      "JWT authentication with role-based access control (admin/teacher)",
      "PDF and CSV report generation for individual exams and full project batches",
      "React 19 frontend with TanStack Query, Zustand, and Zod validation",
      "Full IaC with Terraform (Lightsail + RDS + S3 + IAM) and Ansible (hardening + Docker + Dokploy)",
      "7-phase idempotent setup script with resume support and 20-check validation suite",
      "Dokploy PaaS with SSH-tunnel-only dashboard access and git-push auto-deployment",
      "CI/CD pipeline with GitHub Actions and automated test suites (pytest + Vitest)",
      "Research presented at IEEE TALE 2025 in Macao, covering the few-shot grading method",
    ],
    image: "/projects/ezzay-platform/cover.jpg",
    categories: ["AI / ML", "Full-Stack", "Infrastructure"],
    featured: true,
    relatedExperience: ["ezzay-platform"],
    relatedAwards: ["ieee-tale-macau-2025", "ai-thailand-hackathon-2024"],
  },
  {
    slug: "homelab-kubernetes",
    title: "Hybrid Edge Kubernetes Cluster",
    metric: "99.9% uptime · zero open ports",
    tagline:
      "A K3s cluster spanning a local Proxmox hypervisor and an AWS EC2 edge node, connected over a zero-trust Tailscale mesh with no open inbound ports.",
    description: [
      "A hybrid Kubernetes architecture that splits responsibilities between a local Proxmox VM for compute-heavy workloads and an AWS EC2 instance that acts purely as a lightweight public edge, with zero open inbound ports on either node.",
    ],
    content: [
      { type: "heading", value: "The Problem" },
      { type: "text", value: "Self-hosting gives me free compute and full control with no monthly cloud bill. Serving public traffic from a home network usually means exposing the home IP and opening firewall ports, and a dynamic IP behind ISP-level NAT makes it harder still. This cluster serves traffic to the internet with every inbound port closed." },

      { type: "heading", value: "Hybrid Architecture" },
      { type: "text", value: "The cluster spans two nodes with distinct roles. The home node is a Proxmox VM (4 vCPU, 8GB RAM) running the K3s server and all application workloads. All the compute happens here. The cloud node is a small AWS EC2 instance used only as a public edge. It runs Traefik as the L7 ingress controller, pinned via Kubernetes node selectors, and forwards all traffic to the home node over an encrypted tunnel. Public services run on hardware I already own." },
      { type: "image", src: "/projects/homelab-kubernetes/architecture.png", caption: "Architecture: hybrid cluster spanning Proxmox (home) and AWS EC2 (edge) over Tailscale mesh" },

      { type: "heading", value: "Zero-Trust Networking" },
      { type: "text", value: "The nodes talk to each other only over a Tailscale mesh VPN, where every connection is mutually authenticated and encrypted. Neither node has any open inbound ports. Public traffic enters only through a Cloudflare Tunnel, which handles DDoS protection, WAF, and SSL termination before traffic reaches the cluster. Flannel is configured to route pod-to-pod traffic over the Tailscale interface, so cross-node pod networking works over the encrypted tunnel." },

      { type: "heading", value: "Infrastructure as Code" },
      { type: "text", value: "The infrastructure is defined in code. Terraform provisions both the Proxmox VM and the AWS EC2 instance with its VPC, security groups, and SSH key pairs. Ansible hardens both nodes. It sets UFW to default-deny, disables password SSH, turns on unattended security upgrades, and restricts SSH to Tailscale IPs once the mesh is up." },
      { type: "text", value: "One idempotent script runs the whole setup in six phases: Terraform provisioning, Ansible hardening, Tailscale mesh establishment, K3s cluster creation, ingress configuration, and application deployment via ArgoCD. Each phase can be resumed on its own, and the script checks the health of each layer before moving on." },

      { type: "heading", value: "GitOps & Application Delivery" },
      { type: "text", value: "ArgoCD deploys applications with a GitOps workflow. A push to the repository triggers a sync across the cluster. The platform currently hosts this portfolio site, a time-tracking service (Wakapi), and several backend applications. Every deployment is declared in Git, and ArgoCD reconciles the cluster against it." },
      { type: "text", value: "The cluster has maintained 99.9% uptime since deployment and currently serves this portfolio site to production traffic. New projects and services deploy through the same GitOps pipeline with no manual steps." },
    ],
    stack: [
      "K3s",
      "Terraform",
      "Ansible",
      "Tailscale",
      "Cloudflare Tunnel",
      "Traefik",
      "ArgoCD",
      "Docker",
      "Proxmox",
      "AWS EC2",
      "Ubuntu",
    ],
    role: "Infrastructure Engineer",
    timeline: "2024 to present",
    links: [
      { label: "GitHub (Private)", href: "https://github.com/34RTHY/Homelab_Setup" },
    ],
    highlights: [
      "Zero open inbound ports: all public ingress flows through Cloudflare Tunnel",
      "Zero-trust networking via Tailscale mesh with encrypted pod-to-pod traffic across nodes",
      "Full infrastructure-as-code with Terraform (Proxmox + AWS) and Ansible (OS hardening)",
      "Single idempotent script orchestrates all six provisioning phases with resume support",
      "Node labeling separates concerns: compute-heavy workloads stay local, edge routing runs in the cloud",
      "GitOps application delivery with ArgoCD for automated, declarative deployments",
      "UFW default-deny firewalls with SSH locked to Tailscale IPs after bootstrap",
    ],
    image: "/projects/homelab-kubernetes/architecture.png",
    categories: ["Infrastructure"],
    featured: true,
  },
  {
    slug: "choudai",
    title: "Choudai",
    metric: "Go · Clean Architecture · Escrow payments",
    tagline:
      "A Mercari-style C2C marketplace for Thai secondhand goods, built in Go with Clean Architecture and a custom escrow system against transaction fraud.",
    status: "In Active Development",
    description: [
      "Choudai is a consumer-to-consumer e-commerce platform designed as a \"Mercari for Thailand\", a dedicated, trust-first marketplace for buying and selling secondhand goods domestically, with a competitive edge in curating quality secondhand products imported from Japan.",
    ],
    content: [
      { type: "heading", value: "The Problem" },
      { type: "text", value: "Peer-to-peer trading in Thailand happens mostly in social media groups, general classifieds, and chat negotiations, with no buyer protection. Fraud is common. Sellers disappear after receiving payment, buyers dispute deliveries, and no neutral party mediates. Choudai is a marketplace where the platform holds the payment until the buyer confirms the item." },

      { type: "heading", value: "Platform & Market Position" },
      { type: "text", value: "The platform serves two markets. The first is the domestic secondhand market: everyday items traded between Thai consumers. The second is secondhand goods imported from Japan, which Thai buyers value for their price and condition. General marketplaces do not focus on the Japanese imports." },

      { type: "heading", value: "Escrow-First Trust Model" },
      { type: "text", value: "The platform is built around a custom escrow payment system. When a buyer purchases an item, the platform holds the payment and does not forward it to the seller. Funds are released once the buyer confirms delivery and that the item matches its listing. This covers the most common C2C frauds: non-delivery, misrepresented items, and payment disputes." },
      { type: "text", value: "Users are verified as well. Every account needs phone verification, and a customer identity system supports Thai National ID verification with PDPA consent tracking, as Thailand's data protection law requires." },

      { type: "heading", value: "Core Features" },
      { type: "text", value: "Sellers create detailed product listings with structured metadata, while buyers navigate inventory through search and filtering. Chat is tied to a product listing. Buyer and seller negotiate inside the app, and the conversation is kept for dispute resolution." },

      { type: "heading", value: "Backend Architecture" },
      { type: "text", value: "The backend follows Clean Architecture with separate layers: domain entities and repository interfaces at the core, usecases encapsulating business logic, and HTTP controllers at the delivery boundary. Dependencies point inward. The domain layer knows nothing about frameworks, databases, or transport protocols, so the business logic can be tested on its own and infrastructure can change without touching it." },
      { type: "text", value: "The API is built with Go and the Gin framework, chosen for throughput and goroutine-based concurrency, which a marketplace with concurrent transactions needs. PostgreSQL is the primary datastore. SQLC generates type-safe Go code from plain SQL and checks the queries at compile time, so there is no ORM. Redis caches sessions and frequently read data such as popular listings." },
      { type: "text", value: "Authentication uses Auth0 with the PKCE flow for the mobile frontend and RS256 JWT validation on the backend. The API validates tokens against Auth0's JWKS endpoint with response caching, checks issuer and audience claims, and extracts custom scopes for authorization. All protected routes sit behind JWT middleware that returns consistent error responses." },

      { type: "heading", value: "12-Factor App Compliance" },
      { type: "text", value: "The backend follows the 12-Factor App methodology. Configuration comes from environment variables, and Viper loads it in layers: defaults, .env files for local development, and environment variable overrides in production. The application ships as a statically-linked binary in a minimal Alpine Docker image with multi-stage builds, debug symbols stripped, and API documentation bundled. Graceful shutdown handles SIGINT/SIGTERM with request draining and a 5-second timeout." },

      { type: "heading", value: "Frontend" },
      { type: "text", value: "The mobile frontend is built with React Native and Expo SDK 54, targeting iOS, Android, and web from a single codebase. The UI uses React Native Paper (Material Design) with file-based routing via Expo Router, Reanimated for animations, and Storybook for developing components in isolation." },
    ],
    stack: ["Go", "Gin", "PostgreSQL", "Redis", "Auth0", "Docker", "React Native", "Expo"],
    role: "Backend Engineer",
    timeline: "2024 to present",
    links: [],
    highlights: [
      "Custom escrow payment system against peer-to-peer transaction fraud",
      "Clean Architecture with separate layers and dependency inversion",
      "12-Factor App methodology: externalized config, stateless processes, graceful shutdown",
      "Auth0 PKCE authentication with RS256 JWT validation and scope-based authorization",
      "Type-safe database layer with SQLC: compile-time-verified SQL, no ORM",
      "Thai National ID verification with PDPA consent tracking",
      "Contextual chat linked to product listings for in-context negotiation",
      "React Native + Expo cross-platform mobile frontend with Storybook",
      "Multi-stage Docker builds with stripped binaries on Alpine",
      "Git Flow branching strategy with semantic versioning",
    ],
    image: "/projects/choudai/cover.jpg",
    categories: ["Full-Stack", "Backend"],
    featured: true,
  },
  {
    slug: "resume-generator",
    title: "AI Resume Generator",
    tagline:
      "A resume tool that generates a variation targeted at each job, has six AI agents review it, and compiles the PDF with LaTeX.",
    description: [
      "A full-stack platform that transforms the resume writing process from guesswork into a data-driven workflow: analyzing target companies, rewriting content to match specific roles, and scoring results through multiple evaluation perspectives.",
    ],
    content: [
      { type: "heading", value: "The Problem" },
      { type: "text", value: "A resume gets interviews when it frames the candidate's experience for the specific company and role. Most job seekers send one resume everywhere. It misses keywords, misjudges tone, and fails ATS filters before a human reads it. Tailoring a resume by hand for every application works, but it takes too long to do every time." },

      { type: "heading", value: "How It Works" },
      { type: "text", value: "Users start with a base resume containing their complete work history, skills, and projects. When targeting a specific position, they provide company and job details, or let the system scrape and research the company automatically via Tavily web search. The platform then analyzes the gap between the candidate's profile and the target role, and generates a tailored resume variation using GPT-4o with structured outputs via the Instructor framework." },
      { type: "image", src: "/projects/resume-generator/dashboard.jpg", caption: "Dashboard: overview of resumes, recent activity, and quick actions" },
      { type: "text", value: "The rewriting step has hard constraints. It keeps all factual data (titles, dates, company names) and rewrites descriptions with stronger verbs, quantified results, and STAR-method framing. It injects relevant keywords from the job description and adapts tone based on detected company archetype: Enterprise/FinTech gets a 'Balanced Tech Lead' voice emphasizing reliability and governance, AI/Big Tech gets a 'Bold Innovator' tone highlighting research and vision, Startups get direct impact-driven language, and Creative companies get user-centric storytelling." },
      { type: "image", src: "/projects/resume-generator/global-profile.jpg", caption: "Global profile: base resume data shared across all variations" },
      { type: "image", src: "/projects/resume-generator/profile-detail.jpg", caption: "Profile detail: editing work experience, skills, and projects" },
      { type: "image", src: "/projects/resume-generator/create-profile.jpg", caption: "Creating a new resume profile" },

      { type: "heading", value: "Resume Generation & Variations" },
      { type: "text", value: "Each base resume can have many variations, one per company or role. The platform keeps a snapshot of every generated version, so users can compare how the same experience is framed for different readers." },
      { type: "image", src: "/projects/resume-generator/generated-variations.jpg", caption: "Generated variations: multiple tailored versions from a single base resume" },
      { type: "image", src: "/projects/resume-generator/resume-detail.jpg", caption: "Viewing a specific resume variation with section-by-section content" },
      { type: "image", src: "/projects/resume-generator/pdf-preview.jpg", caption: "Live PDF preview: LaTeX-compiled resume ready for download" },
      { type: "image", src: "/projects/resume-generator/archived-resumes.jpg", caption: "Archived resumes: version history and past variations" },

      { type: "heading", value: "Six-Agent Evaluation System" },
      { type: "text", value: "Six AI agents evaluate every generated resume, each from a different reader's point of view. An ATS Scanner checks keyword density and format compatibility. A Hiring Manager evaluates role fit and career trajectory. A Senior Engineer peer-reviews technical credibility. A Recruiter assesses first-impression quality. An HR Specialist checks for consistency and red flags. And a Visual Recruiter uses GPT-4o's vision capabilities to perform a 6-second visual scan of the rendered PDF, judging layout hierarchy, typography, and visual balance." },
      { type: "image", src: "/projects/resume-generator/ai-evaluation.jpg", caption: "AI evaluation: six agents scoring the resume from different perspectives" },
      { type: "text", value: "Each agent returns a score with specific positives, negatives, and suggestions. The resume is only marked 'ready' when all six agents score above 85. Users can then apply AI-powered fixes (either conservative edits that preserve the original structure or aggressive rewrites) and re-evaluate until all six agents pass it." },
      { type: "image", src: "/projects/resume-generator/evaluation-results.jpg", caption: "Evaluation results: per-agent scores with detailed feedback" },
      { type: "image", src: "/projects/resume-generator/improvement-suggestions.jpg", caption: "AI-powered improvement suggestions with actionable fixes" },

      { type: "heading", value: "LaTeX PDF Generation" },
      { type: "text", value: "Resumes compile to PDF through a separate LaTeX service. The template engine supports eight typeface families, custom section ordering and naming, clickable hyperlinks, and automatic date formatting. Users can also drop into a CodeMirror editor to customize the LaTeX source directly. The compilation service runs in a separate Docker container to isolate the TeX runtime from the main application." },

      { type: "heading", value: "Application Tracking & Analytics" },
      { type: "text", value: "The platform also tracks job applications through a pipeline (Draft, Applied, Interviewing, Accepted, Rejected) with metadata for salary ranges, interview rounds, and contact persons. An analytics dashboard visualizes application statistics, pipeline funnels, activity heatmaps, and cumulative API cost tracking across OpenAI and Tavily usage." },
      { type: "image", src: "/projects/resume-generator/application-board.jpg", caption: "Application board: tracking job applications and their status" },
      { type: "image", src: "/projects/resume-generator/kanban-pipeline.jpg", caption: "Kanban pipeline: drag-and-drop application stage management" },
      { type: "image", src: "/projects/resume-generator/application-detail.jpg", caption: "Application detail: salary, interview rounds, contacts, and notes" },

      { type: "heading", value: "Structured AI Outputs" },
      { type: "text", value: "I decided not to ask the LLM for free-form text and parse it with regex. Every AI call goes through the Instructor framework, a library that wraps OpenAI's function calling API with Zod schema validation. Each expected output shape is defined as a Zod schema at compile time, and Instructor guarantees the LLM response conforms to that schema or retries. The resume generation endpoint returns a typed ResumeData object." },
      { type: "text", value: "The evaluation system makes six independent agent calls, each bound to its own output schema: score (0 to 100), status enum, positives array, negatives array, and suggestions array. The Visual Recruiter agent uses GPT-4o's multimodal capabilities: the resume is first compiled to PDF, rendered as a 150 DPI PNG, and sent as an image input alongside the text prompt, so the model can judge visual hierarchy and layout as well as content." },

      { type: "heading", value: "LaTeX Compilation Pipeline" },
      { type: "text", value: "PDF generation runs through a dedicated Node.js/Express microservice that wraps pdflatex. The main application generates LaTeX source from structured resume data using a template engine with placeholder substitution (<<key>> syntax), LaTeX special character escaping, and conditional section rendering based on visibility toggles. The generated .tex file is sent to the compilation service, which writes it to a temporary directory, runs pdflatex, and streams the resulting PDF binary back." },
      { type: "text", value: "The template system supports eight font families via the psnfss package, dynamic section ordering through a configurable structure prompt, custom section titles, automatic date formatting (ISO to human-readable), and nested bullet point generation from delimited strings. Hyperlinks for email, phone, LinkedIn, and GitHub are embedded as clickable \\href elements. The service runs in its own Docker container with a full TeX Live installation, which keeps the ~2GB TeX runtime out of the application image." },

      { type: "heading", value: "Document Parsing & Import" },
      { type: "text", value: "Users can bootstrap their profile by uploading an existing resume in PDF, DOCX, or plain text format. The system extracts raw text using pdf-parse for PDFs and mammoth for Word documents, normalizes whitespace, and then passes the extracted text through GPT-4o with a structured schema to parse it into the application's ResumeData format. Work experience, education, skills, and projects are filled in from the uploaded document." },

      { type: "heading", value: "Architecture & Infrastructure" },
      { type: "text", value: "The full stack runs on Next.js 16 with TypeScript, using Prisma as the ORM against PostgreSQL. The database schema models resumes, resume sections (experience, education, skills, projects, awards, custom sections), variations with JSON snapshots, evaluations with per-agent scores, and API usage tracking for cost analytics. SWR handles client-side data fetching with automatic revalidation." },
      { type: "text", value: "The frontend uses Tailwind CSS for styling, Framer Motion for animations, Radix UI primitives for accessible components, Recharts for analytics visualizations, @dnd-kit for drag-and-drop in the kanban board, and CodeMirror for the LaTeX editor. State management uses React Context providers: one for resume data with auto-save tracking, and one for the application pipeline." },
      { type: "text", value: "The platform runs in Docker Compose as three services: the Next.js application, PostgreSQL 15 on Alpine, and the LaTeX compilation service. The application image uses multi-stage builds to separate the build environment from the production runtime. Prisma migrations run automatically on container startup." },

      { type: "heading", value: "Proving the System" },
      { type: "text", value: "This isn't a theoretical tool. I'm actively using it to land my own internships. Every application I send goes through the full pipeline: company research, targeted generation, six-agent evaluation, iterative fixes, and LaTeX compilation. The system is its own proof of concept: if the resumes it produces get me interviews, the methodology works. That process is currently underway." },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "OpenAI GPT-4o",
      "LaTeX",
      "Docker",
      "Tailwind CSS",
      "Framer Motion",
    ],
    role: "Full-Stack Developer",
    timeline: "2024 to present",
    links: [],
    image: "/projects/resume-generator/dashboard.jpg",
    categories: ["AI / ML", "Full-Stack"],
    highlights: [
      "Six AI evaluation agents scoring resumes from ATS, hiring manager, engineer, recruiter, HR, and visual perspectives",
      "GPT-4o with Instructor + Zod for schema-validated structured outputs",
      "Company archetype detection adapting resume tone (Enterprise, Big Tech, Startup, Creative)",
      "LaTeX PDF compilation service with 8 typefaces, custom sections, and clickable hyperlinks",
      "Multimodal visual evaluation using GPT-4o vision on rendered PDF screenshots",
      "Application tracking pipeline with analytics dashboard and API cost monitoring",
      "Resume variation management with version snapshots and evaluation history",
      "Tavily web search integration for automated company research",
      "Dockerized three-service architecture (Next.js + PostgreSQL + LaTeX compiler)",
    ],
  },
  {
    slug: "caremate",
    title: "CareMate",
    tagline:
      "A clinical decision support system for medical coding, symptom analysis, and differential diagnosis, built on DBRX, LlamaIndex, and a RAG pipeline backed by MongoDB.",
    description: [
      "CareMate was built to speed up three of the most time-consuming tasks in clinical practice: looking up medical codes, analyzing patient symptoms, and generating differential diagnoses.",
    ],
    content: [
      { type: "heading", value: "The Problem" },
      { type: "text", value: "Healthcare professionals lose a lot of time to administrative and diagnostic overhead. Finding the correct ICD-11, CPT, or HCPCS codes for a clinical report by hand is slow and error-prone. Symptom triage relies heavily on individual clinician experience, and differential diagnosis (the process of narrowing down possible conditions from a set of symptoms) requires cross-referencing a large body of medical knowledge under time pressure. CareMate handles all three in one application." },

      { type: "heading", value: "Medical Code Suggestion" },
      { type: "text", value: "The first module replaces manual code lookup. Clinicians input a clinical report or diagnosis description, and the system analyzes the text to suggest the most relevant standardized codes across three coding systems: ICD-11 (International Classification of Diseases) for diagnosis classification, CPT (Current Procedural Terminology) for procedure billing, and HCPCS (Healthcare Common Procedure Coding System) for services and equipment. The system returns code suggestions in seconds." },

      { type: "heading", value: "Symptom Analysis" },
      { type: "text", value: "In the symptom analysis module, users describe their symptoms in natural language, and CareMate uses its medical knowledge base to suggest potential conditions, recommend next steps, and flag urgency indicators. It is a decision-support tool and does not replace clinical judgment. Clinicians use it to prioritize investigations, and patients to understand when to seek immediate care." },

      { type: "heading", value: "Differential Diagnosis" },
      { type: "text", value: "The differential diagnosis engine is the most complex module. It accepts structured patient input: age, medical history, symptom details with timeline, and additional context like family history and lifestyle factors. The system compares this data against a medical database, producing a prioritized list of candidate conditions ranked by likelihood. Each suggestion is cross-referenced for accuracy, so clinicians can rule conditions out in order." },
      { type: "image", src: "/projects/caremate/differential-diagnosis.jpg", caption: "Differential diagnosis: structured patient input with medical history, symptoms, and timeline" },

      { type: "heading", value: "RAG Pipeline Architecture" },
      { type: "text", value: "CareMate runs two RAG (Retrieval-Augmented Generation) pipelines, one per domain. The symptom evaluation pipeline ingests medical disease and diagnosis documents through semantic chunking, embeds them using OpenAI's text-embedding-3-small model, and stores the vectors in a MongoDB-backed vector database. At query time, the patient's input is transformed using HyDE (Hypothetical Document Embedding): the system first generates a hypothetical ideal document that would answer the query, then embeds that document. This retrieves more relevant evidence than embedding the raw query." },
      { type: "text", value: "The medical codes pipeline follows a similar architecture but uses sentence-level splitting instead of semantic chunking, which suits the structured ICD-11, CPT, and HCPCS documentation. Both pipelines pass retrieved evidence through a DBRX Reranker with Long Context Reorder, re-scoring and reordering retrieved chunks by relevance before concatenating them with the original query for final generation by DBRX via Together.ai." },
      { type: "image", src: "/projects/caremate/rag-architecture.jpg", caption: "RAG architecture: evidence-based symptom evaluation pipeline with HyDE, vector retrieval, and DBRX reranking" },

      { type: "heading", value: "Pipeline Optimization with TruLens" },
      { type: "text", value: "We did not guess which RAG configuration works best. We measured it with TruLens, an evaluation framework that scores every response across three metrics: Answer Relevance (does the output address the query?), Context Relevance (are the retrieved documents actually useful?), and Groundedness (is the response factually supported by the retrieved context?). We tuned the retrieval stack's hyperparameters against these metrics." },
      { type: "text", value: "The optimization sweep tested multiple configurations across three pipeline components. For query transformation: HyDE, Step Decompose, Retry Query, FLARE Instruct, and no transformation. For reranking: Colbert Rerank, RankGPT Rerank, Cohere Rerank, ms-marco-MiniLM, and mMiniLM. For prompt compression: LongLLMLingua versus no compression. Each combination was evaluated against the TruLens metrics to pick the pipeline configuration." },
      { type: "image", src: "/projects/caremate/trulens-optimization.jpg", caption: "TruLens hyperparameter tuning: sweep across query transforms, rerankers, and prompt compression" },

      { type: "heading", value: "Frontend & Deployment" },
      { type: "text", value: "The frontend is built with Streamlit, which gives clinicians a web interface they can open on any device with nothing to install." },
      { type: "text", value: "The tuned RAG pipeline scored high on groundedness in the TruLens evaluations, meaning its responses were supported by the retrieved medical literature. The team reused the same retrieval and classification techniques for its 2nd Runner Up finish at the MEDCHIC Health Data Hackathon 2024, applied there to kidney disease diagnosis on the MIMIC-IV clinical dataset." },
    ],
    stack: ["Python", "DBRX", "LlamaIndex", "MongoDB", "Together.ai", "OpenAI Embeddings", "TruLens", "Streamlit"],
    role: "Backend / ML Engineer",
    timeline: "2024",
    links: [],
    highlights: [
      "Automated medical code suggestion across ICD-11, CPT, and HCPCS coding systems",
      "Differential diagnosis engine with prioritized candidate conditions from structured patient input",
      "Two specialized RAG pipelines: semantic chunking for symptoms, sentence splitting for medical codes",
      "HyDE (Hypothetical Document Embedding) for query transformation",
      "DBRX Reranker with Long Context Reorder after retrieval",
      "TruLens pipeline evaluation: Answer Relevance, Context Relevance, and Groundedness scoring",
      "Hyperparameter sweep across query transforms (HyDE, FLARE Instruct), rerankers (Colbert, RankGPT, Cohere), and prompt compression (LongLLMLingua)",
      "text-embedding-3-small for vector embeddings stored in MongoDB",
      "DBRX via Together.ai for inference",
    ],
    image: "/projects/caremate/cover.jpg",
    categories: ["AI / ML"],
  },
  {
    slug: "portfolio",
    title: "Portfolio Website",
    tagline:
      "A portfolio built on Next.js 15 and self-hosted on a hybrid Kubernetes cluster with Cloudflare edge caching, with sub-15ms image loads from 300+ global PoPs.",
    description: [
      "I built this site from scratch and deploy it through the same hybrid Kubernetes infrastructure that hosts my other applications.",
    ],
    content: [
      { type: "heading", value: "Why Build From Scratch" },
      { type: "text", value: "I built this site without a template so that it shows the engineering decisions behind it: a typed content system with no CMS, measured performance work, and a deployment pipeline that runs on infrastructure I built and maintain." },

      { type: "heading", value: "Performance Engineering" },
      { type: "image", src: "/projects/portfolio/lighthouse.jpg", caption: "Lighthouse audit: 100 Performance, 96 Accessibility, 96 Best Practices, 100 SEO. FCP 0.3s, LCP 0.6s, TBT 0ms, CLS 0." },
      { type: "text", value: "Performance shaped the architecture from the start. I went through the stack layer by layer: image pipeline, rendering strategy, font loading, animation, and CDN caching." },
      { type: "text", value: "The image pipeline made the largest difference. The site first shipped raw multi-megabyte PNGs to browsers. With Next.js image optimization and sharp, images are converted to WebP on demand and served at responsive breakpoints. I re-processed the source images from 47 MB of raw PNGs to 25 MB of JPGs at q95. The quality is set high on purpose, because the two lossy passes (source to sharp to WebP) compound quality loss." },
      { type: "text", value: "Three custom device sizes (640, 1080, 1920) replace the 8 defaults. Fewer cache variants means the CDN warms faster and more visitors get cache hits. With a 30-day minimumCacheTTL, images load in under 15ms from Cloudflare's edge after the first request." },
      { type: "gallery", title: "Cloudflare CDN Configuration", images: [
        { src: "/projects/portfolio/cdn1.jpg", caption: "Cache Rule: custom filter expression matching /_next/image* requests" },
        { src: "/projects/portfolio/cdn2.jpg", caption: "Cache eligibility & TTL: respecting origin Cache-Control headers for 30-day edge caching" },
      ]},

      { type: "heading", value: "Motion Without Re-Renders" },
      { type: "text", value: "The signal trace under my name is an SVG path redrawn with requestAnimationFrame. Each frame writes the path straight to the DOM through a ref, so React does not re-render per frame. The trace follows the pointer (left to right changes frequency, up and down changes amplitude), and the loop stops a few seconds after the pointer goes still, so nothing moves beside text being read." },
      { type: "text", value: "Section reveals use scroll-driven CSS animations (animation-timeline) and need no JavaScript. The rules sit behind an @supports check, so in browsers without the feature the content is simply visible. All motion is turned off under prefers-reduced-motion." },

      { type: "heading", value: "Personas and View Transitions" },
      { type: "text", value: "A persona switch re-skins the whole site as Datasheet, Night shift, or Blueprint. Every colour comes from CSS variables set per persona on the root element, so a switch changes one attribute. The View Transitions API animates the change: the new theme spreads out from the point that was clicked. The choice is stored locally and applied before first paint." },

      { type: "heading", value: "Content Architecture" },
      { type: "text", value: "All content lives in typed TypeScript arrays. There is no CMS, database, or API layer. A ContentBlock discriminated union renders headings, paragraphs, captioned images with a lightbox, photo galleries, and attachment lists. Projects, awards, experience, and education all use it, and cross-references between them are resolved by slug at render time." },
      { type: "text", value: "Content is version-controlled, type-checked at compile time, and statically generated, so the site builds to static HTML with no runtime data fetching. Adding a project means adding an object to an array. The same arrays also generate llms.txt, llms-full.txt, and schema.org data, so crawlers and AI tools read the same facts as the page." },

      { type: "heading", value: "Deployment Pipeline" },
      { type: "text", value: "The site deploys through the hybrid Kubernetes cluster described in the Homelab project. A three-stage Docker build produces an Alpine image (~50MB) that runs as a non-root user. ArgoCD watches the repository, and a change to the Kubernetes manifest triggers a rolling update with health checks. The image is published to GitHub Container Registry, and the git commit SHA is shown in the footer for traceability." },
      { type: "text", value: "Traffic flows through Cloudflare's edge (DDoS protection, WAF, SSL termination), into a Cloudflare Tunnel (outbound-only, no open ports), through Traefik on the cloud node, over the Tailscale mesh, and into the pod on the Proxmox home node. Every request to this site passes through each layer of that infrastructure." },
      { type: "heading", value: "Design Details" },
      { type: "text", value: "The design uses three colours: black, paper, and vermilion. One geometry rule applies everywhere: shapes lean 7 degrees. Components are built from layered slabs with hard edges, such as a title slab stacked on an offset vermilion slab. Archivo is the only typeface. Its width axis gives wide heavy capitals for titles and tags, a condensed cut for labels, and the normal width for reading." },
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "sharp",
      "Docker",
      "K3s",
      "ArgoCD",
      "Cloudflare",
      "Traefik",
    ],
    role: "Design & Engineering",
    timeline: "2025",
    links: [
      { label: "Live Site", href: "https://sakchote.com" },
      { label: "GitHub", href: "https://github.com/34RTHY/sakchote-portfolio" },
    ],
    highlights: [
      "Lighthouse 100/96/96/100: FCP 0.3s, LCP 0.6s, TBT 0ms, CLS 0",
      "Sub-15ms image loads via Cloudflare edge caching with custom cache rules for /_next/image*",
      "47 MB to 25 MB source images, converted to WebP with fewer breakpoints for faster CDN warming",
      "Signal trace drawn with requestAnimationFrame and direct DOM writes, with no React re-render per frame",
      "Persona switch (Datasheet, Night shift, Blueprint) driven by CSS variables and the View Transitions API",
      "ContentBlock discriminated union for typed rich content without a CMS; llms.txt, llms-full.txt and schema.org data generated from the same arrays",
      "Three-stage Docker build producing a ~50MB Alpine image running as non-root",
      "GitOps deployment via ArgoCD with commit SHA traceability in the footer",
      "Full traffic path: Cloudflare Edge, Tunnel, Traefik, Tailscale, K3s pod (zero open ports)",
      "Scroll-driven CSS section reveals with content visible when unsupported, and all motion off under prefers-reduced-motion",
      "Three colours, one 7-degree slant, layered slabs with hard edges, and Archivo as the only typeface",
    ],
    image: "/projects/portfolio/cover.jpg",
    categories: ["Full-Stack", "Infrastructure"],
  },
];
