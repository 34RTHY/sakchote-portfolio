import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { education } from "@/data/education";
import { siteConfig } from "@/data/config";
import DetailNav from "@/components/DetailNav";
import RelatedLinks from "@/components/RelatedLinks";
import ContentRenderer from "@/components/ContentRenderer";
import BackLink from "@/components/BackLink";

export function generateStaticParams() {
  return education.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = education.find((e) => e.slug === slug);
  if (!entry) return {};
  return {
    title: `${entry.degree} at ${entry.school} | ${siteConfig.fullName}`,
    alternates: { canonical: `/education/${slug}` },
    description: entry.content.find((b) => b.type === "text")?.value,
  };
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EducationPage({ params }: Props) {
  const { slug } = await params;
  const index = education.findIndex((e) => e.slug === slug);
  if (index === -1) notFound();

  const entry = education[index];
  const prev = index > 0 ? education[index - 1] : null;
  const next = index < education.length - 1 ? education[index + 1] : null;

  return (
    <article className="max-w-6xl mx-auto px-5 md:px-8 pt-8 pb-16">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-2 mb-6">
        <BackLink href="/" className="hover:text-accent">{siteConfig.partNumber}</BackLink>
        <span aria-hidden="true"> / </span>
        <BackLink href="/#education" className="hover:text-accent">Education</BackLink>
      </nav>

      <h1 className="cond text-[clamp(1.5rem,6.2vw,4.5rem)] [overflow-wrap:anywhere]">{entry.degree}</h1>
      <div className="draw h-[3px] bg-rule mt-4" aria-hidden="true" />
      <p className="semi text-xl md:text-2xl font-semibold mt-3">
        {entry.school} <span className="text-ink-2 font-normal">·</span>{" "}
        <span className="num">{entry.period}</span>
      </p>

      <table className="spec mt-8 max-w-4xl">
        <caption>Table 1. Programme summary.</caption>
        <tbody>
          <tr>
            <th scope="row">School</th>
            <td>{entry.school}</td>
          </tr>
          <tr>
            <th scope="row">Programme</th>
            <td>{entry.degree}</td>
          </tr>
          <tr>
            <th scope="row">Period</th>
            <td className="num">{entry.period}</td>
          </tr>
        </tbody>
      </table>

      {entry.image && (
        <figure className="mt-10">
          <div className="plate relative h-64 md:h-96 overflow-hidden">
            <Image
              src={entry.image}
              alt={`${entry.degree} at ${entry.school}`}
              fill
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="object-contain p-3"
              priority
            />
          </div>
          <figcaption className="mt-2 text-sm text-ink-2">
            <span className="font-semibold text-ink">Figure 1.</span> {entry.school}
          </figcaption>
        </figure>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,68ch)_1fr]">
        <div className="min-w-0">
          <ContentRenderer content={entry.content} figureStart={entry.image ? 2 : 1} />
        </div>

        {entry.highlights.length > 0 && (
          <aside aria-labelledby="highlights-h" className="lg:sticky lg:top-20 self-start">
            <h2 id="highlights-h" className="sheet-h3 cond text-2xl">
              Highlights
            </h2>
            <ol className="list-decimal marker:text-accent marker:font-bold pl-6 space-y-2.5 leading-snug">
              {entry.highlights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          </aside>
        )}
      </div>

      <RelatedLinks relatedProjects={entry.relatedProjects} />

      <DetailNav
        prev={prev ? { slug: prev.slug, title: `${prev.degree} at ${prev.school}` } : null}
        next={next ? { slug: next.slug, title: `${next.degree} at ${next.school}` } : null}
        basePath="/education"
      />
    </article>
  );
}
