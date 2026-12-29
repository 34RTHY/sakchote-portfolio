import { siteConfig } from "@/data/config";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { projects } from "@/data/projects";
import { awards } from "@/data/awards";
import { certifications } from "@/data/certifications";
import { skillCategories } from "@/data/skills";
import { socialLinks } from "@/data/social";
import type { ContentBlock } from "@/data/content";

const url = (path: string) => `${siteConfig.siteUrl}${path}`;

/** Plain-text rendering of blog-style content blocks; images and galleries are skipped. */
function blocksToText(blocks: ContentBlock[] = []): string {
  return blocks
    .map((b) => {
      if (b.type === "heading") return `### ${b.value}`;
      if (b.type === "text") return b.value;
      if (b.type === "diagram")
        return [`[Interactive figure] ${b.caption}`, ...(b.steps ?? []).map((t, i) => `${i + 1}. ${t}`)].join("\n");
      if (b.type === "attachments")
        return b.items.map((i) => `- [${i.label}](${i.href})`).join("\n");
      return "";
    })
    .filter(Boolean)
    .join("\n\n");
}

const firstText = (blocks: ContentBlock[]) =>
  blocks.find((b) => b.type === "text")?.value ?? "";

const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

function header(): string {
  return [
    `# ${siteConfig.fullName}`,
    "",
    `> ${siteConfig.title}. ${siteConfig.tagline} ${siteConfig.location}.`,
    "",
    "## Contact",
    "",
    ...socialLinks.map((s) => `- [${s.label}](${s.href})`),
    `- [Resume (PDF)](${url(siteConfig.resumePath)})`,
  ].join("\n");
}

/** Short index following the llms.txt convention: one link and one line per page. */
export function buildLlmsIndex(): string {
  return [
    header(),
    "",
    "## Experience",
    "",
    ...experience.map(
      (e) =>
        `- [${e.role} at ${e.company}](${url(`/experience/${e.slug}`)}): ${e.period}. ${firstText(e.content)}`
    ),
    "",
    "## Education",
    "",
    ...education.map(
      (e) => `- [${e.degree}, ${e.school}](${url(`/education/${e.slug}`)}): ${e.period}.`
    ),
    "",
    "## Projects",
    "",
    ...projects.map(
      (p) => `- [${p.title}](${url(`/projects/${p.slug}`)}): ${p.tagline}`
    ),
    "",
    "## Awards",
    "",
    ...awards.map(
      (a) => `- [${a.title}](${url(`/awards/${a.slug}`)}): ${a.event}, ${a.date}. ${a.detail}`
    ),
    "",
    "## Optional",
    "",
    `- [Full text of every page](${url("/llms-full.txt")}): all experience, projects, awards and education in one file.`,
    `- [Sitemap](${url("/sitemap.xml")})`,
    "",
  ].join("\n");
}

/** Everything on the site as one plain-text document. */
export function buildLlmsFull(): string {
  const parts: string[] = [header(), "", "## Skills", ""];
  parts.push(...skillCategories.map((c) => `- ${c.name}: ${c.skills.join(", ")}`));

  parts.push("", "## Experience");
  for (const e of experience) {
    parts.push(
      "",
      `### ${e.role} at ${e.company} (${e.period})`,
      url(`/experience/${e.slug}`),
      "",
      blocksToText(e.content).replace(/^### /gm, "#### "),
      "",
      "Highlights:",
      list(e.highlights),
      "",
      `Technologies: ${e.technologies.join(", ")}`
    );
  }

  parts.push("", "## Education");
  for (const e of education) {
    parts.push(
      "",
      `### ${e.degree}, ${e.school} (${e.period})`,
      url(`/education/${e.slug}`),
      "",
      blocksToText(e.content).replace(/^### /gm, "#### "),
      "",
      list(e.highlights)
    );
  }

  parts.push("", "## Projects");
  for (const p of projects) {
    parts.push(
      "",
      `### ${p.title}`,
      url(`/projects/${p.slug}`),
      "",
      p.tagline,
      "",
      `Role: ${p.role}. Timeline: ${p.timeline}. Stack: ${p.stack.join(", ")}.`,
      "",
      (p.content?.length ? blocksToText(p.content) : p.description.join("\n\n")).replace(
        /^### /gm,
        "#### "
      ),
      "",
      "Highlights:",
      list(p.highlights),
      ...(p.links.length ? ["", ...p.links.map((l) => `- [${l.label}](${l.href})`)] : [])
    );
  }

  parts.push("", "## Awards");
  for (const a of awards) {
    parts.push(
      "",
      `### ${a.title} (${a.event}, ${a.date})`,
      url(`/awards/${a.slug}`),
      "",
      a.detail,
      "",
      blocksToText(a.content).replace(/^### /gm, "#### ")
    );
  }

  if (certifications.length > 0) {
    parts.push("", "## Certifications", "");
    parts.push(...certifications.map((c) => `- ${c.name}, ${c.issuer}, ${c.date}`));
  }

  return parts.join("\n") + "\n";
}
