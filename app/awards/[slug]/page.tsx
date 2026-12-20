import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { awards } from "@/data/awards";
import { siteConfig } from "@/data/config";
import DetailNav from "@/components/DetailNav";
import RelatedLinks from "@/components/RelatedLinks";
import ContentRenderer from "@/components/ContentRenderer";
import BackLink from "@/components/BackLink";
import DetailHero from "@/components/DetailHero";

export function generateStaticParams() {
  return awards.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const award = awards.find((a) => a.slug === slug);
  if (!award) return {};
  return {
    title: `${award.title} | ${siteConfig.fullName}`,
    alternates: { canonical: `/awards/${slug}` },
    description: award.detail,
  };
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function AwardPage({ params }: Props) {
  const { slug } = await params;
  const index = awards.findIndex((a) => a.slug === slug);
  if (index === -1) notFound();

  const award = awards[index];
  const prev = index > 0 ? awards[index - 1] : null;
  const next = index < awards.length - 1 ? awards[index + 1] : null;

  return (
    <article>
      <DetailHero
        crumbs={[
          { label: siteConfig.partNumber, href: "/" },
          { label: "Awards", href: `/#award-${slug}` },
        ]}
        title={award.title}
        lead={award.detail}
        facts={[
          { label: "Organiser", value: award.event },
          { label: "Date", value: <span className="num">{award.date}</span> },
        ]}
      />
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-2 pb-16">
      {award.image && (
        <figure className="mt-12">
          <div className="plate relative h-64 md:h-96 overflow-hidden">
            <Image
              src={award.image}
              alt={award.title}
              fill
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="object-contain p-3"
              priority
            />
          </div>
          <figcaption className="mt-2 text-sm text-ink-2">
            <span className="font-semibold text-ink">Figure 1.</span> {award.title}
          </figcaption>
        </figure>
      )}

      <div className="mt-12 measure">
        <ContentRenderer content={award.content} figureStart={award.image ? 2 : 1} />
      </div>

      <RelatedLinks relatedProjects={award.relatedProjects} relatedExperience={award.relatedExperience} />

      <DetailNav
        prev={prev ? { slug: prev.slug, title: prev.title } : null}
        next={next ? { slug: next.slug, title: next.title } : null}
        basePath="/awards"
      />
      </div>
    </article>
  );
}
