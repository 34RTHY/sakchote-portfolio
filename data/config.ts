export const siteConfig = {
  name: "Sakchote",
  fullName: "Sakchote Khemmarach",
  title: "Software Engineering Intern",
  tagline:
    "Building production systems, from AI pipelines grading thousands of exams to a self-hosted Kubernetes platform with zero open ports.",
  location: "Based in Thailand",
  keywords: "Go / TypeScript / React / K8s",
  resumePath: "/resume.pdf",
  siteUrl: "https://sakchote.com",
  /** Datasheet identity: the document number and revision date shown in the header band. */
  partNumber: "SK-2026",
  revisionDate: "Dec 2026",
  /** One-line description under the title, as a datasheet's subtitle. */
  summary:
    "Software engineer: backend systems, AI pipelines and production infrastructure.",
  availability: "Open to internship and work opportunities",
};

export const navSections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
] as const;
