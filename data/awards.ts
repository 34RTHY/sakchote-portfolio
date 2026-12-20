import type { ContentBlock } from "./content";

export interface Award {
  slug: string;
  title: string;
  /** Short placing for the result tag, when the part of the title before the comma is too long. */
  tag?: string;
  event: string;
  date: string;
  detail: string;
  image?: string;
  content: ContentBlock[];
  relatedProjects?: string[];
  relatedExperience?: string[];
}

export const awards: Award[] = [
  {
    slug: "ieee-tale-macau-2025",
    title: "Paper Presentation & Student Travel Grant, IEEE TALE 2025",
    tag: "Paper and travel grant",
    event: "IEEE TALE",
    date: "2025",
    detail: "Adaptive Prompt-Based AES: A Teacher-AI Collaborative System for Improving Essay Scoring Accuracy over Time",
    content: [
      { type: "text", value: "Co-authored and presented a peer-reviewed paper at the IEEE International Conference on Teaching, Assessment, and Learning for Engineering (TALE) 2025. The paper, titled \"Adaptive Prompt-Based AES: A Teacher-AI Collaborative System for Improving Essay Scoring Accuracy over Time,\" describes a framework for Automated Essay Scoring (AES) in which human assessors and an AI grade student essays together." },
      { type: "text", value: "The approach is adaptive prompting. Fixed few-shot examples and zero-shot rubric instructions stay the same however many essays have been graded. Our system adds every teacher-graded essay to a retrieval pool. For each ungraded essay it retrieves the most similar graded ones and gives them to the LLM as context, so its scores move closer to the teachers' as the pool grows." },
      { type: "text", value: "Simulations on seven essay tasks from the ASAP 2.0 dataset showed agreement with human raters improving as the retrieval database grew. In a pilot with real instructors, manual grading workload fell by 39%, with a 10% discrepancy rate between human and AI scores." },
      { type: "text", value: "The CULI platform is built on this research. Its adaptive retrieval pipeline, teacher-AI co-evaluation workflow and vector similarity search were designed and tested in the experiments the paper describes." },
      { type: "text", value: "Co-authored with Kasidech Aewsrisakul, Norasetha Somboon, Asst. Prof. Dr. Chulaporn Kongkeo (CULI), and Asst. Prof. Dr. Dittaya Wanvarie (Faculty of Science, Chulalongkorn University). Received an IEEE Student Award Travel Grant to present this work at the conference." },
      { type: "gallery", title: "Presentation & Award", images: [
        { src: "/awards/ieee-tale-macau-2025/presentation-podium.jpg", caption: "Presenting at IEEE TALE 2025" },
        { src: "/awards/ieee-tale-macau-2025/presentation-closeup.jpg" },
        { src: "/awards/ieee-tale-macau-2025/presentation-slides.jpg" },
        { src: "/awards/ieee-tale-macau-2025/presentation-wide.jpg" },
        { src: "/awards/ieee-tale-macau-2025/travel-grant-ceremony.jpg", caption: "Student Travel Grant award" },
        { src: "/awards/ieee-tale-macau-2025/travel-grant-certificate.jpg", caption: "Certificate" },
      ]},
      { type: "attachments", title: "Publication", items: [
        { label: "IEEE Xplore, DOI: 10.1109/TALE66047.2025.11346459", href: "https://doi.org/10.1109/TALE66047.2025.11346459", kind: "paper" },
      ]},
    ],
    image: "/awards/ieee-tale-macau-2025/cover.jpg",
    relatedProjects: ["ezzay-platform"],
    relatedExperience: ["ezzay-platform"],
  },
  {
    slug: "ai-thailand-hackathon-2024",
    title: "1st Runner Up, AI Thailand Hackathon 2024 EP2",
    event: "NECTEC",
    date: "Nov 2024",
    detail: "AI for Thai API on Shelf",
    content: [
      { type: "text", value: "Competed as Team Outlier in the AI Thailand Hackathon 2024 (AI for Thai API on Shelf), held at Sirindhorn Science Home. Out of 28 teams in the final round, our team placed 1st Runner Up with a 36-hour build." },
      { type: "text", value: "We developed an application that automates exam creation from uploaded course materials. Educators upload a PDF (lecture notes, textbooks, or syllabi) and the system generates structured exam questions in minutes. Writing them by hand usually takes weeks. The application used the AI for Thai API for Thai-language NLP processing." },
      { type: "text", value: "The system also adjusted difficulty with an Elo rating, the method used for chess rankings. Each answer updates the student's rating, and the next question is picked to be harder or easier to match it. Questions were classified by Bloom's Taxonomy level (Remember, Understand, Apply, Analyze, Evaluate, Create), so educators could check that an exam tested more than recall." },
      { type: "text", value: "This was my first project on AI-assisted assessment, and several of its ideas carried into the CULI platform." },
      { type: "gallery", images: [
        { src: "/awards/ai-thailand-hackathon-2024/examee-product.jpg" },
        { src: "/awards/ai-thailand-hackathon-2024/award-ceremony.jpg" },
        { src: "/awards/ai-thailand-hackathon-2024/award-photo.jpg" },
      ]},
      { type: "attachments", title: "Resources", items: [
        { label: "Presentation Slides", href: "/awards/ai-thailand-hackathon-2024/presentation-slides.pdf", kind: "slides" },
        { label: "The Story Thailand: AI Thailand Hackathon 2024", href: "https://www.thestorythailand.com/ai-thailand-hackathon-2024-2/", kind: "website" },
      ]},
    ],
    image: "/awards/ai-thailand-hackathon-2024/award-ceremony.jpg",
    relatedProjects: ["ezzay-platform"],
    relatedExperience: ["ezzay-platform"],
  },
  {
    slug: "cyber-top-talent-2025",
    title: "Top 10 Finalist, Thailand Cyber Top Talent 2025 Senior Qualifier",
    event: "NCSA",
    date: "Aug 2025",
    detail: "National cybersecurity competition",
    content: [
      { type: "text", value: "Qualified as a Top 10 Finalist in the Thailand Cyber Top Talent 2025 Senior Qualifier, a national cybersecurity competition organized by the National Cyber Security Agency (NCSA). It drew more participants and set harder challenges than the NCSA CTF Boot Camp." },
      { type: "text", value: "I worked mainly on web exploitation and cryptography: finding and exploiting vulnerabilities in web applications, and breaking cryptographic implementations to recover flags." },
    ],
    image: "/awards/cyber-top-talent-2025/cover.jpg",
  },
  {
    slug: "ncsa-ctf-bootcamp-2024",
    title: "1st Runner Up, NCSA CTF Boot Camp 2024",
    event: "NCSA",
    date: "Sep 2024",
    detail: "Capture the Flag competition",
    content: [
      { type: "text", value: "Competed in the NCSA CTF Boot Camp 2024, a national Capture the Flag cybersecurity competition organized by Thailand's National Cyber Security Agency (NCSA). The competition covered six tracks: Web Application, Digital Forensics, Pwnable & Reverse Engineering, Network Security, Mobile Security, and Programming." },
      { type: "text", value: "Our team placed 1st Runner Up across all categories. The work ranged from web and binary exploitation to forensic analysis and network traffic inspection." },
      { type: "gallery", images: [
        { src: "/awards/ncsa-ctf-bootcamp-2024/award-ceremony.jpg" },
        { src: "/awards/ncsa-ctf-bootcamp-2024/medal-ceremony.jpg" },
      ]},
    ],
    image: "/awards/ncsa-ctf-bootcamp-2024/award-ceremony.jpg",
  },
  {
    slug: "medchic-hackathon-2024",
    title: "2nd Runner Up, MEDCHIC Health Data Hackathon 2024",
    event: "Chiang Mai University",
    date: "Mar 2024",
    detail: "Healthcare data innovation",
    content: [
      { type: "text", value: "Competed in the MEDCHIC Health Data Hackathon 2024, a 36-hour coding marathon focused on kidney disease solutions, organized by ITSC and MEDCHIC at Chiang Mai University. Our team placed 2nd Runner Up." },
      { type: "text", value: "The challenge used real clinical data from the MIMIC-IV database on PhysioNet. Access is credentialed: before touching the data we completed CITI ethics training, obtained credentialed researcher status, and signed a Data Use Agreement covering patient de-identification and secure handling." },
      { type: "text", value: "We built a 50-class classification model for kidney disease diagnosis, achieving 95% top-5 accuracy. The model processed structured clinical data (lab results, patient demographics, and medical history) to predict specific kidney disease subtypes. We also built a RAG-based question answering system that lets clinicians ask about kidney diseases in natural language. Its answers are grounded in clinical literature to reduce hallucination." },
      { type: "gallery", images: [
        { src: "/awards/medchic-hackathon-2024/award-ceremony.jpg" },
        { src: "/awards/medchic-hackathon-2024/trophy.jpg" },
        { src: "/awards/medchic-hackathon-2024/team-photo.webp", caption: "Team photo at Chiang Mai" },
      ]},
    ],
    image: "/awards/medchic-hackathon-2024/award-ceremony.jpg",
    relatedProjects: ["caremate"],
  },
  {
    slug: "spu-ai-prompt-hackathon-2024",
    title: "2nd Runner Up, SPU AI Prompt Mini Hackathon 2024",
    event: "Sripatum University",
    date: "Jan 2024",
    detail: "AI prompt engineering competition",
    content: [
      { type: "text", value: "Competed in the SPU AI Prompt Mini Hackathon 2024 at Sripatum University. The competition was about prompt engineering, but our team did not use an LLM for the semantic analysis. We built a logistic classification model, and it outperformed the prompt-based solutions on the evaluation criteria." },
      { type: "text", value: "For a structured classification task, a traditional model with good feature engineering was more accurate, faster and cheaper than an LLM. Our team placed 2nd Runner Up." },
      { type: "gallery", images: [
        { src: "/awards/spu-ai-prompt-hackathon-2024/trophy.jpg" },
        { src: "/awards/spu-ai-prompt-hackathon-2024/award-ceremony.jpg" },
      ]},
    ],
    image: "/awards/spu-ai-prompt-hackathon-2024/trophy.jpg",
  },
  {
    slug: "grabspark-2024",
    title: "Finalist, GrabSpark 2024 Case Competition",
    event: "Grab",
    date: "Nov 2024",
    detail: "Business case competition",
    content: [
      { type: "text", value: "Competed as Team BossBaby Consulting in the GrabSpark 2024 Case Competition, on the question of how Grab Thailand can keep its market leadership and find its next S-curve of growth over the next 3 to 5 years." },
      { type: "text", value: "Our strategy had two parts. The first was expanding into new verticals: GrabHome, an on-demand home services marketplace for housekeeping, gardening, and handyman services using Grab's existing user base, mapping technology, and GrabFinance for provider equipment financing; and GrabHealth, a telemedicine layer built on top of Grab's existing pharmacy network under GrabMart, positioning Grab as the first super-app in Thailand to offer e-prescription consultation and delivery. We also proposed enhancements to GrabFood Dine Out with off-peak filling strategies, collaborative dining experiences, and interactive menus to drive the conversion rate from 27% to 35%." },
      { type: "text", value: "The second was retention and lifetime value, through GrabGPT, a personalized AI chatbot powered by RAG that uses each user's historical data to provide contextual recommendations across all Grab services; and GrabQuest, a gamified loyalty program with a tiered ranking system (Bronze through Emerald), cross-service quests, GreenPoints for eco-friendly behavior, and quarterly resets to sustain engagement." },
      { type: "text", value: "The proposal projected 12B THB incremental revenue by Year 5 (+4.4%), 35% home cleaning market share, 9% e-prescription penetration, 617K incremental GrabUnlimited subscribers, and 9.5M incremental transactions through GrabQuest, supported by a phased 5-year implementation roadmap." },
      { type: "gallery", images: [
        { src: "/awards/grabspark-2024/team-photo.jpg" },
        { src: "/awards/grabspark-2024/presentation.jpg", caption: "Presenting to Grab judges" },
      ]},
      { type: "attachments", title: "Resources", items: [
        { label: "Presentation Slides", href: "/awards/grabspark-2024/presentation-slides.pdf", kind: "slides" },
      ]},
    ],
    image: "/awards/grabspark-2024/team-photo.jpg",
  },
  {
    slug: "yumepro-2025",
    title: "Finalist, YumePro Thailand 2025",
    event: "YumePro",
    date: "Feb 2025",
    detail: "AI-powered workforce optimization ecosystem",
    content: [
      { type: "text", value: "Competed as Team Outliers in YumePro Thailand 2025, a national innovation competition. Our team developed Nightingale, a workforce health platform built on smartwatch monitoring and predictive analytics." },
      { type: "text", value: "Most corporate health programs are reactive: an annual check-up and the same initiatives for everyone. Nightingale collects biometric data continuously from employees' smartwatches (heart rate, heart rate variability, sleep quality, activity levels, SpO2, and skin temperature) and analyses it to flag workforce health problems early." },
      { type: "text", value: "The platform has two sides. Employees get a mobile app with personal health goals, sleep and stress trends, and team challenges with leaderboards and milestones. Employers get an HR dashboard of anonymized workforce metrics (department stress indices, fatigue risk scores, productivity correlations) to inform workload distribution, scheduling, and wellness spending." },
      { type: "text", value: "Privacy shaped the architecture. Everything sent to the employer dashboard is aggregated and anonymized, and the system is designed to comply with GDPR, HIPAA, and Thailand's PDPA. Individual biometric data stays with the employee. Employers see population-level trends only." },
      { type: "text", value: "The business model is a one-time setup fee plus a per-employee subscription, with tiers from basic health monitoring up to predictive analytics with custom integrations. The same smartwatch also handles contactless payment, employee identification, and access control." },
      { type: "gallery", images: [
        { src: "/awards/yumepro-2025/cover.jpg", caption: "YumePro Thailand 2025" },
        { src: "/awards/yumepro-2025/team-photo.webp", caption: "Team Outliers" },
      ]},
    ],
    image: "/awards/yumepro-2025/cover.jpg",
  },
];
