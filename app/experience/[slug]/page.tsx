import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { experience } from "@/data/experience";
import { siteConfig } from "@/data/config";
import DetailNav from "@/components/DetailNav";
import RelatedLinks from "@/components/RelatedLinks";
import ContentRenderer from "@/components/ContentRenderer";
import BackLink from "@/components/BackLink";
import DetailHero from "@/components/DetailHero";

export function generateStaticParams() {
  return experience.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = experience.find((e) => e.slug === slug);
  if (!entry) return {};
  return {
    title: `${entry.role} at ${entry.company} | ${siteConfig.fullName}`,
    alternates: { canonical: `/experience/${slug}` },
    description: entry.content.find((b) => b.type === "text")?.value,
  };
}

const firstText = (blocks: { type: string; value?: string }[]) => blocks.find((b) => b.type === "text")?.value;

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const index = experience.findIndex((e) => e.slug === slug);
  if (index === -1) notFound();

  const entry = experience[index];
  const prev = index > 0 ? experience[index - 1] : null;
  const next = index < experience.length - 1 ? experience[index + 1] : null;

  return (
    <article>
      <DetailHero
        crumbs={[
          { label: siteConfig.partNumber, href: "/" },
          { label: "Experience", href: `/#role-${slug}` },
        ]}
        title={entry.role}
        lead={firstText(entry.content)}
        facts={[
          { label: "Organisation", value: entry.company },
          { label: "Period", value: <span className="num">{entry.period}</span> },
          ...(entry.technologies.length > 0
            ? [{ label: "Technologies", value: entry.technologies.join(", "), wide: true }]
            : []),
        ]}
      />
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-2 pb-16">
      {entry.image && (
        <figure className="mt-12">
          <div className="plate relative h-64 md:h-96 overflow-hidden">
            <Image
              src={entry.image}
              alt={`${entry.role} at ${entry.company}`}
              fill
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="object-contain p-3"
              priority
            />
          </div>
          <figcaption className="mt-2 text-sm text-ink-2">
            <span className="font-semibold text-ink">Figure 1.</span> {entry.role} at {entry.company}
          </figcaption>
        </figure>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,68ch)_1fr]">
        <div className="min-w-0">
          {/* The first paragraph is the header's lead */}
          <ContentRenderer
            content={entry.content.filter((b, i) => i !== entry.content.findIndex((c) => c.type === "text"))}
            figureStart={entry.image ? 2 : 1}
          />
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

      <RelatedLinks relatedProjects={entry.relatedProjects} relatedAwards={entry.relatedAwards} />

      <DetailNav
        prev={prev ? { slug: prev.slug, title: `${prev.role} at ${prev.company}` } : null}
        next={next ? { slug: next.slug, title: `${next.role} at ${next.company}` } : null}
        basePath="/experience"
      />
      </div>
    </article>
  );
}
