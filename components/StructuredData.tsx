import { siteConfig } from "@/data/config";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { awards } from "@/data/awards";
import { skillCategories } from "@/data/skills";
import { socialLinks } from "@/data/social";

/** schema.org Person record, generated from the data files, for crawlers and LLM tools. */
export default function StructuredData() {
  const email = socialLinks.find((s) => s.icon === "email");
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    url: siteConfig.siteUrl,
    jobTitle: "Software Engineer",
    description: siteConfig.tagline,
    address: { "@type": "PostalAddress", addressCountry: "TH" },
    ...(email ? { email: email.href.replace("mailto:", "") } : {}),
    sameAs: socialLinks.filter((s) => s.href.startsWith("http")).map((s) => s.href),
    alumniOf: education.map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.school,
    })),
    hasOccupation: experience.map((e) => ({
      "@type": "Role",
      roleName: e.role,
      description: `${e.company}, ${e.period}`,
      url: `${siteConfig.siteUrl}/experience/${e.slug}`,
    })),
    award: awards.map((a) => `${a.title} (${a.event}, ${a.date})`),
    knowsAbout: skillCategories.flatMap((c) => c.skills),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
