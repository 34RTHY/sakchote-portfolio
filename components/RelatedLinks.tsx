import Link from "next/link";
import { projects } from "@/data/projects";
import { awards } from "@/data/awards";
import { experience } from "@/data/experience";
import { education } from "@/data/education";

interface RelatedLinksProps {
  relatedProjects?: string[];
  relatedAwards?: string[];
  relatedExperience?: string[];
  relatedEducation?: string[];
}

interface Row {
  type: string;
  title: string;
  href: string;
}

export default function RelatedLinks({
  relatedProjects,
  relatedAwards,
  relatedExperience,
  relatedEducation,
}: RelatedLinksProps) {
  const rows: Row[] = [
    ...(relatedExperience ?? []).flatMap((slug) => {
      const e = experience.find((x) => x.slug === slug);
      return e ? [{ type: "Work", title: `${e.role} at ${e.company}`, href: `/experience/${e.slug}` }] : [];
    }),
    ...(relatedProjects ?? []).flatMap((slug) => {
      const p = projects.find((x) => x.slug === slug);
      return p ? [{ type: "Project", title: p.title, href: `/projects/${p.slug}` }] : [];
    }),
    ...(relatedAwards ?? []).flatMap((slug) => {
      const a = awards.find((x) => x.slug === slug);
      return a ? [{ type: "Award", title: a.title, href: `/awards/${a.slug}` }] : [];
    }),
    ...(relatedEducation ?? []).flatMap((slug) => {
      const e = education.find((x) => x.slug === slug);
      return e ? [{ type: "Education", title: `${e.degree}, ${e.school}`, href: `/education/${e.slug}` }] : [];
    }),
  ];

  if (rows.length === 0) return null;

  return (
    <section aria-labelledby="related-h" className="mt-16">
      <h2 id="related-h" className="sheet-h3 semi font-bold text-lg uppercase tracking-wide">
        Related
      </h2>
      <table className="spec">
        <thead>
          <tr>
            <th scope="col" className="w-24 sm:w-32">Type</th>
            <th scope="col">Title</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.href} className="go">
              <td className="text-sm font-semibold">{r.type}</td>
              <td className="[overflow-wrap:anywhere]">
                <Link href={r.href}>{r.title}</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
