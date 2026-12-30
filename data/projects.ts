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
      "A platform that drafts grades for handwritten language exams at Chulalongkorn University. A vision model reads each page, a language model scores it against the exam's rubric, and the teacher reviews every grade.",
    description: [
      "Grading hundreds of handwritten language proficiency exams by hand is slow and inconsistent. CULI turns scanned exam papers into draft scores with rubric-level reasoning, and gives teachers one place to review, correct and sign off each paper.",
    ],
    content: [
      // --- The Problem ---
      { type: "heading", value: "The Problem" },
      { type: "text", value: "Every exam window, Chulalongkorn University's language institute grades a large batch of handwritten proficiency exams. Instructors score each one by hand against a multi-dimensional rubric. It is slow work, and two graders do not always agree on the same paper." },
      { type: "text", value: "CULI produces a first-pass grade for every paper and shows the reasoning behind it. It does not replace the grader: the system never issues a grade on its own, and a paper has no final score until a teacher has rated it." },

      // --- Pipeline ---
      { type: "heading", value: "How a Paper Is Graded" },
      { type: "text", value: "A teacher uploads a PDF of scanned papers to a project. A worker renders each page to an image with pypdfium2 and stores it in S3. For every page, a second worker sends the image to a vision model, which reads the header fields and transcribes the handwritten answer. A language model then scores the transcript against the project's rubric, criterion by criterion, and writes a justification that quotes the student's own words." },
      { type: "text", value: "The result lands in a review queue. The teacher sees the scan or the transcript beside the AI's reasoning, enters their own scores, and signs the paper off." },

      // --- Dashboard ---
      { type: "heading", value: "Dashboard & Project Management" },
      { type: "text", value: "The dashboard shows how many papers are uploaded, processing, drafted, in review, signed off or failed, along with the review backlog, a score distribution and each project's average. On a project's paper list, status updates arrive live over a server-sent events stream while a batch is being graded." },
      { type: "image", src: "/projects/ezzay-platform/cover.jpg", caption: "Dashboard: real-time statistics, score distribution, and processing status" },

      { type: "text", value: "Work is organized into projects. A project belongs to a teacher, binds one grading task, and sets how papers are rated: one teacher with the AI as second rater, or two teachers, with the AI's draft either visible or hidden until the teacher has scored. The system splits uploaded PDFs into pages and tracks status for the project and for each paper." },
      { type: "image", src: "/projects/ezzay-platform/projects.jpg", caption: "Projects: each project groups exams by course, section, and grading rubric" },
      { type: "image", src: "/projects/ezzay-platform/inside_project.jpg", caption: "Project detail: exam list with processing status and score overview" },

      // --- Review ---
      { type: "heading", value: "Review: the Teacher Decides" },
      { type: "text", value: "Reviewing is built for speed. The queue is driven from the keyboard, the AI's reasoning is shown first, the scan zooms, and the passages the AI quoted are highlighted in the transcript. Teachers can re-run grading after a rubric change and export results as PDF or CSV." },
      { type: "image", src: "/projects/ezzay-platform/project_exam_details.jpg", caption: "Exam detail: scanned image with metadata, status, and total score" },

      { type: "text", value: "A teacher never edits the AI's score. They enter their own, and where one teacher rates with the AI as second rater, the final score is the mean of the two. If the two are far apart the paper is flagged. If the teacher judges the AI wrong on a criterion, they mark it with a reason, and that criterion counts at the teacher's score alone. The AI's original score stays on record so agreement can still be measured." },
      { type: "image", src: "/projects/ezzay-platform/score_dist.jpg", caption: "Score breakdown: four rubric dimensions with visual progress indicators" },

      // --- OCR & Text Processing ---
      { type: "heading", value: "OCR & Text Processing" },
      { type: "text", value: "The vision model also reads the header of the exam sheet: student name, student ID, section, seat number and exam room, all from the student's handwriting. Nobody types this in. Each page is matched to the class roster, including when the ID was read a digit or two off." },
      { type: "image", src: "/projects/ezzay-platform/student_info.jpg", caption: "Student information: OCR-extracted metadata from handwritten exam sheets" },

      { type: "text", value: "The teacher can check the transcript against the scan and correct the reading of difficult handwriting." },
      { type: "image", src: "/projects/ezzay-platform/text.jpg", caption: "Text: raw OCR extraction alongside the AI-improved version" },

      // --- Feedback ---
      { type: "heading", value: "AI Feedback & Student Reports" },
      { type: "text", value: "Each paper gets an overall comment on strengths and weaknesses, then a justification for each criterion that explains the score and quotes the student's writing." },
      { type: "image", src: "/projects/ezzay-platform/feedback.jpg", caption: "Feedback: AI-generated comment and per-criterion scoring justification" },

      { type: "text", value: "Once a teacher has rated a paper, the platform can produce a feedback report for the student as a PDF. It shows the teacher as Rater 1 and the AI as Rater 2, the final score per criterion, the AI's notes labelled as its own, and the scanned page." },

      // --- Rubric Configuration ---
      { type: "heading", value: "Rubrics as Data" },
      { type: "text", value: "The first version had four English writing criteria built into the database columns, the API, the prompt and the front end. When a second subject with a different rubric joined, the team moved the rubric into data. An assessment pack holds the criteria, their bands and weights, and the scale, and both the prompt's criteria table and the expected output shape are generated from it. Packs are versioned, and every graded paper keeps a snapshot of the pack it was graded against." },
      { type: "text", value: "A task holds the rest: the exam instructions, rubric notes and an example evaluation that calibrates the model. An administrator can paste a rubric as prose and have the platform compile it into a structured pack to edit. A new exam type is a new pack and task, with no code change." },
      { type: "image", src: "/projects/ezzay-platform/task.jpg", caption: "Tasks: rubric configuration that drives AI evaluation behavior" },

      // --- Access control ---
      { type: "heading", value: "Access Control & Administration" },
      { type: "text", value: "Authentication uses JWT with role-based access control. Administrators manage user accounts, while teachers are scoped to their own projects and papers. A finished project can be archived: it becomes read-only and is exported to object storage as plain files with checksums." },
      { type: "image", src: "/projects/ezzay-platform/users.jpg", caption: "User management: admin-only account registration and role assignment" },
      { type: "image", src: "/projects/ezzay-platform/settings.jpg", caption: "Settings: profile, notifications, and email preferences" },

      // --- Under the hood ---
      { type: "heading", value: "Under the Hood" },
      { type: "text", value: "The REST API is built with FastAPI on async SQLAlchemy, and the front end with React 19, Vite, TypeScript and Tailwind CSS. A typed schema for the front end is generated from the backend's OpenAPI spec, and CI fails when either side is out of date." },
      { type: "text", value: "Grading runs as jobs on a queue inside PostgreSQL, the AI models sit behind interfaces so they can be swapped per environment, and the whole stack runs on one server built with Terraform and Ansible, where each commit that passes CI is released automatically. Grading quality is measured in the app, as agreement between the AI and teachers on signed-off papers, and offline against a de-identified set of double-rated papers." },
      { type: "text", value: "How I built the queue, the model interfaces and the infrastructure is on the page for my role, linked below." },

      // --- Research & Publication ---
      { type: "heading", value: "Research & Publication" },
      { type: "text", value: "This project started from a research question: can AI grade essays as reliably as human assessors, and can it get better over time? The team co-authored a paper titled \"Adaptive Prompt-Based AES: A Teacher-AI Collaborative System for Improving Essay Scoring Accuracy over Time,\" which was presented at IEEE TALE (Teaching, Assessment, and Learning for Engineering) 2025. The paper proposes adaptive prompting: the system keeps every teacher-graded essay and retrieves the most similar ones as examples, so its scores align better with teachers as more essays are graded." },
      { type: "text", value: "In a pilot with real instructors, manual grading workload fell by 39%, with a 10% discrepancy between human and AI scores. The CULI platform grew out of that research." },
      { type: "text", value: "The platform was also presented at the \"AI for Smart Admincourt\" event at the Administrative Court of Thailand in May 2025. The Ezzay research team, alongside Asst. Prof. Dr. Chulaporn Kongkeo and Asst. Prof. Dr. Dittaya Wanvarie, demonstrated AI-assisted essay evaluation in a roadshow." },
      { type: "image", src: "/projects/ezzay-platform/admincourt-roadshow.png", caption: "Ezzay team presenting at the AI for Smart Admincourt roadshow, Administrative Court of Thailand" },
      { type: "attachments", title: "Publications & Coverage", items: [
        { label: "IEEE Xplore, DOI: 10.1109/TALE66047.2025.11346459", href: "https://doi.org/10.1109/TALE66047.2025.11346459", kind: "paper" },
        { label: "CULI News: AI for Smart Admincourt Roadshow", href: "https://www.culi.chula.ac.th/th/language-institute-news/view/187", kind: "website" },
      ]},

      // --- What is next ---
      { type: "heading", value: "What Is Next" },
      { type: "text", value: "So far the platform is a grading tool for teachers. The plan is to grow it into a platform that students use too, covering speaking assessment as well as writing." },
    ],
    stack: [
      "FastAPI",
      "Python",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Procrastinate",
      "AWS Bedrock",
      "AWS S3",
      "Docker",
      "Terraform",
      "Ansible",
      "Dokploy",
      "AWS Lightsail",
      "Cloudflare Tunnel",
      "OpenTelemetry",
      "Grafana",
      "GitHub Actions",
    ],
    role: "Backend Developer (Lead)",
    timeline: "2024 to present",
    links: [],
    highlights: [
      "39% less manual grading in a pilot with instructors; research presented at IEEE TALE 2025 in Macao",
      "From scanned PDF to reviewed score: page rendering, handwriting OCR, rubric scoring, teacher sign-off",
      "The teacher decides: the AI is a second rater and never issues a final grade alone",
      "Student details read from the handwritten header and matched to the class roster",
      "Rubrics stored as versioned data, so a new exam type needs no code change",
      "A feedback report for the student as a PDF, once a teacher has rated the paper",
      "Live progress while a batch is graded, and PDF and CSV exports",
      "Role-based access for administrators and teachers, and read-only archives of finished projects",
    ],
    image: "/projects/ezzay-platform/cover.jpg",
    categories: ["AI / ML", "Full-Stack", "Infrastructure"],
    featured: true,
    relatedExperience: ["ezzay-platform"],
    relatedAwards: ["ieee-tale-macau-2025", "ai-thailand-hackathon-2024"],
  },
  {
    slug: "homelab-kubernetes",
    title: "Homelab Kubernetes Platform",
    metric: "Zero open ports · built to add hosts",
    tagline:
      "A K3s platform on Proxmox at home, built from code so that adding a host, VM or app is a configuration change, serving public sites through a Cloudflare Tunnel with no open inbound ports.",
    description: [
      "A home platform built in layers: Ansible sets up the Proxmox hosts, Terraform creates the VMs, Ansible installs K3s, and Git with ArgoCD runs everything inside the cluster. Hosts, VMs and apps are each a list in a file, so the platform grows by editing a list, not by hand. Public sites come in through a Cloudflare Tunnel, private tools are reached over Tailscale, and the house has no open inbound ports.",
    ],
    content: [
      { type: "heading", value: "The Problem" },
      { type: "text", value: "Self-hosting gives me free compute and full control with no monthly cloud bill. Serving public traffic from a home network usually means exposing the home IP and opening firewall ports, and a dynamic IP behind ISP-level NAT makes it harder still. This platform serves public sites to the internet with every inbound port closed." },
      { type: "text", value: "The goal is production practice, not production availability. Everything is rebuilt from code, monitored, limited and documented. One internet line, one power source and consumer disks rule out real high availability at home, and the plan lists that as an accepted risk." },

      { type: "heading", value: "Where Everything Runs" },
      { type: "text", value: "The platform is a Proxmox cluster of any number of hosts, with VMs placed on them by Terraform. The code does not assume a number of hosts: hosts, VMs and apps are lists, and the rest follows from them. Today the list holds two hosts: pve1, a small PC that is always on, and pve2, an old laptop." },
      { type: "text", value: "Machines have roles, not fixed jobs. An always-on VM, k3s-server-1 on pve1, holds the control plane and everything that must stay up: both entrances, ArgoCD and monitoring. Worker VMs run the apps, and k3s-worker-1 on pve2 is the first of them. One more VM on pve1 runs always-on AI agents, kept outside the cluster with no cluster admin keys." },
      { type: "image", src: "/projects/homelab-kubernetes/platform-3.png", caption: "Where everything runs today. Visitors reach the cluster only through an outbound Cloudflare Tunnel, and my own devices reach the private tools over Tailscale. The host pve1 carries the K3s server VM (control plane, both entrances, ArgoCD, monitoring, certificates, the start page) and the agents VM, and pve2 carries the first worker VM, where public apps run. Dashed parts are planned: secrets and databases, on-demand sandbox VMs, the main PC as a part-time GPU node, and a link to a second cluster in Japan. The bottom rows show the layers the lab is built in, and the one entry that adds a host, a VM or an app." },

      { type: "heading", value: "Two Entrances, No Open Ports" },
      { type: "text", value: "Public traffic enters only through a Cloudflare Tunnel that the cluster opens outward, so Cloudflare's WAF sits in front and the home router forwards nothing. The public Traefik reads routes from one namespace only, so a route created anywhere else is never served to the internet, whatever it says. Node-to-node traffic stays on the home LAN." },
      { type: "text", value: "Private tools have a second entrance. Grafana, ArgoCD, the Proxmox page and a start page each have a name under my own domain. The names resolve to the Tailscale address of the always-on VM, which only my own devices can reach. A second Traefik listens there, and a network rule admits Tailscale addresses only. cert-manager gets one wildcard certificate from Let's Encrypt through a DNS challenge, so the browser shows a valid certificate and nothing has to be opened for the check." },
      { type: "image", src: "/projects/homelab-kubernetes/entrances-2.png", caption: "The two entrances, both on the always-on VM. Visitors reach Cloudflare, which is joined to the public Traefik by a tunnel that the cluster opens outward. That Traefik serves any app in the public namespace. A phone or laptop on my Tailscale network reaches the private Traefik, which admits Tailscale addresses only, holds a Let's Encrypt certificate from cert-manager and serves any tool in an internal namespace. Two tests are listed: the public entrance answers 404 for a private name, and the private entrance refuses a connection from the home LAN." },

      { type: "heading", value: "A Front Door for the Lab" },
      { type: "text", value: "The start page is the first thing I open: one tile per app and tool, with a lamp that shows whether each one answers. It is a small static page served by a stock Caddy image, and its tile list is a JSON file in Git. Every 30 seconds the page asks its own server to check each app from inside the cluster, and a lamp turns green only for a 200. The page holds only links: no login, no secret and no permission in the cluster." },
      { type: "text", value: "The checks refuse an internal route or a workload that has no tile, so the page cannot fall behind what the cluster runs." },
      { type: "image", src: "/projects/homelab-kubernetes/start-page.png", caption: "The lab's start page, reachable only over Tailscale. Private tools, public sites and outside accounts each have a tile, and each green lamp is a live check made from inside the cluster." },

      { type: "heading", value: "One Tool and One Contract per Layer" },
      { type: "text", value: "The lab is built in six layers: Proxmox hosts, VMs, VM system, Kubernetes, platform and apps. Each layer has one folder, one tool and a written contract with its neighbours. Terraform hands Ansible nothing but an inventory file, for example, so the hypervisor could be swapped without touching the layers above. Every layer can report what it would change before it changes anything (Ansible check mode, a saved Terraform plan, an ArgoCD diff), and a second run changes nothing." },
      { type: "text", value: "Mistakes become checks. My first VM sizes left Proxmox itself no memory, so the VM list now has a RAM-budget validation with tests, and a plan that would overfill a host is refused." },

      { type: "heading", value: "Growing by One Entry" },
      { type: "text", value: "A new Proxmox host is one entry in the Ansible inventory and one in the Terraform node list, then the same host playbook and a cluster join. A new VM is one entry in the VM list. Terraform refuses the plan if the VM names a host that is not in the list, reuses an id or an address, or would take more memory than that host's budget. A VM that joins Kubernetes is monitored with no further edit: it appears in the dashboards, the logs and every alert rule." },
      { type: "text", value: "A new app is one entry in a list of Git repositories that ArgoCD follows. The app chooses its entrance by the namespace it lives in, and the namespace gives it limits, a quota and network rules. Its logs are collected without any work in the app. This site is the first entry in that list, not a special case." },
      { type: "text", value: "The control plane was installed with embedded etcd so that two more servers can join it, and the Proxmox cluster gives the always-on host a second vote only until a third host exists." },

      { type: "heading", value: "Guardrails" },
      { type: "text", value: "One runaway app must not take the rest down. The apps namespace has default limits, a quota, pod security rules and deny-by-default network rules. Each node keeps memory back for the system, priority classes evict batch jobs before the entrances and monitoring, and the hosts do not overcommit RAM, so a VM can never starve Proxmox." },

      { type: "heading", value: "Monitoring and Alerts" },
      { type: "text", value: "Prometheus, Grafana, Alertmanager and Loki run on the always-on node and cover the cluster and every Proxmox host. The dashboards are files in Git, applied by ArgoCD. Grafana opens on a page built for diagnosis: status tiles first, then what changed and when, then every machine side by side, then a row for each Proxmox host. No query names a host, so a new host gets its row from one label and no dashboard is edited. The first version shipped false \"NO DATA\" tiles beside healthy numbers. The fix became a lint rule, and that rule fails on the version that shipped." },
      { type: "text", value: "Thirteen alert rules written for this lab go to Telegram: critical ones at once, warnings grouped and silent. The rules are tested with made-up measurements, and each case has a moment the alert must fire and a moment it must stay quiet. The routing and the message layout are tested too. For a real drill I unplugged the laptop's charger. The on-battery alert arrived 74 seconds later, and a fixed message followed when the power came back." },
      { type: "text", value: "In the first restart drill I rebooted each VM and touched nothing else. The worker VM had all pods ready again in 27 seconds and the control-plane VM in 88 seconds, and the public site was down for about a minute at worst." },

      { type: "heading", value: "From an AWS Edge to No Cloud at All" },
      { type: "text", value: "The first version, in 2024, was a hybrid: a Proxmox VM at home for compute and an AWS EC2 instance as the public edge, joined over a Tailscale mesh and built by one six-phase script. It later became a single home node behind a Cloudflare Tunnel. In December 2026 I rebuilt it with no cloud nodes, as a cluster of hosts that starts with two machines, and replaced the one script with the layers above." },

      { type: "heading", value: "What Comes Next" },
      { type: "text", value: "More machines are next. My main PC will join as a part-time worker for heavy CI and GPU jobs, tainted so that nothing that must stay up is scheduled on it. The pod and service ranges were chosen away from the K3s defaults so a second cluster in Japan can be linked later. The alerts are sent from the machines they watch, so a dead server or a power cut sends nothing today. An outside watcher that expects a regular signal is the next step. Still to build after that: Vault for secrets, a PostgreSQL operator, backups to a second place, and a third host with replicated storage and a three-server control plane." },
    ],
    stack: [
      "K3s",
      "Proxmox",
      "Terraform",
      "Ansible",
      "ArgoCD",
      "Cloudflare Tunnel",
      "Traefik",
      "Tailscale",
      "cert-manager",
      "Prometheus",
      "Grafana",
      "Loki",
    ],
    role: "Infrastructure Engineer",
    timeline: "2024 to present",
    links: [
      { label: "GitHub (Private)", href: "https://github.com/34RTHY/Homelab_Setup" },
    ],
    highlights: [
      "Zero open inbound ports: public traffic enters only through an outbound Cloudflare Tunnel",
      "A private entrance over Tailscale for internal tools, with a wildcard certificate from cert-manager",
      "Grows by one entry: a host in the inventory, a VM in one Terraform list, an app in one ArgoCD list",
      "Six layers, each with one tool and a written contract: Ansible, Terraform, K3s and ArgoCD",
      "Every layer can preview its changes, and a second run changes nothing",
      "Guardrails on the apps namespace: default limits, a quota, pod security and deny-by-default network rules",
      "Prometheus, Grafana, Alertmanager and Loki covering the cluster and every Proxmox host, with dashboards in Git that add a row per host by themselves",
      "Thirteen alert rules sent to Telegram, tested with made-up measurements and proven by unplugging a charger",
      "Restart drill: all pods ready 27 to 88 seconds after a VM reboot, with nothing done by hand",
      "A RAM-budget check in Terraform, with tests, refuses a plan that would overfill a host",
    ],
    image: "/projects/homelab-kubernetes/platform-3.png",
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
];
