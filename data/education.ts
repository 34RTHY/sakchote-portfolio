import type { ContentBlock } from "./content";

export interface EducationEntry {
  slug: string;
  degree: string;
  school: string;
  period: string;
  content: ContentBlock[];
  highlights: string[];
  image?: string;
  relatedProjects?: string[];
}

export const education: EducationEntry[] = [
  {
    slug: "chulalongkorn-ee",
    degree: "B.Eng. Electrical Engineering (Communication Engineering)",
    school: "Chulalongkorn University",
    period: "2024 to present",
    content: [
      { type: "text", value: "Studying for a Bachelor of Engineering in Electrical Engineering, majoring in Communication Engineering, at Chulalongkorn University, Thailand's oldest university. The program covers signal processing, electromagnetic theory and digital communications, with laboratory work in telecommunications." },
      { type: "text", value: "Outside coursework I build software: production systems, hackathon projects, and research published at IEEE. Knowing how data moves at the physical layer helps when I design systems higher up, from network protocols to distributed infrastructure." },
    ],
    highlights: [
      "Co-authored and presented a peer-reviewed paper at IEEE TALE 2025 with Student Travel Grant",
      "Top 10 Finalist, Thailand Cyber Top Talent 2025 (national cybersecurity competition)",
      "1st Runner Up, AI Thailand Hackathon 2024 and NCSA CTF Boot Camp 2024",
      "Built a self-hosted Kubernetes platform at home, with no open inbound ports, that takes any number of hosts and apps",
      "Lead backend developer on CULI, an AI exam grading platform for Chulalongkorn University",
    ],
    relatedProjects: ["homelab-kubernetes", "ezzay-platform"],
  },
];
