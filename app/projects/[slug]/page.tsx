import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/config";
import DetailNav from "@/components/DetailNav";
import ContentRenderer, { countFigures } from "@/components/ContentRenderer";
import ImageLightbox from "@/components/ImageLightbox";
import RelatedLinks from "@/components/RelatedLinks";
import Arrow from "@/components/Arrow";
import BackLink from "@/components/BackLink";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${siteConfig.fullName}`,
    alternates: { canonical: `/projects/${slug}` },
    description: project.tagline,
  };
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  const heroFigures = project.image ? 1 : 0;
  const contentStart = heroFigures + 1;
  const screenshotStart = contentStart + (project.content ? countFigures(project.content) : 0);

  return (
    <article className="max-w-6xl mx-auto px-5 md:px-8 pt-8 pb-16">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-2 mb-6">
        <BackLink href="/" className="hover:text-accent">{siteConfig.partNumber}</BackLink>
        <span aria-hidden="true"> / </span>
        <BackLink href="/projects" className="hover:text-accent">Projects</BackLink>
      </nav>

      <h1 className="cond text-[clamp(1.5rem,6.2vw,4.5rem)] [overflow-wrap:anywhere]" style={{ viewTransitionName: `project-title-${slug}` }}>
        {project.title}
      </h1>
      <div className="draw h-[3px] bg-rule mt-4" aria-hidden="true" />
      <p className="semi text-xl md:text-2xl font-semibold mt-3 max-w-4xl">{project.tagline}</p>
      {project.metric && <p className="mt-2 font-semibold text-accent">{project.metric}</p>}

      <table className="spec mt-8 max-w-4xl">
        <caption>Table 1. Project summary.</caption>
        <tbody>
          <tr>
            <th scope="row">Role</th>
            <td>{project.role}</td>
          </tr>
          <tr>
            <th scope="row">Timeline</th>
            <td className="num">{project.timeline}</td>
          </tr>
          {project.status && (
            <tr>
              <th scope="row">Status</th>
              <td className="font-semibold text-accent">{project.status}</td>
            </tr>
          )}
          <tr>
            <th scope="row">Stack</th>
            <td>{project.stack.join(", ")}</td>
          </tr>
          {project.links.length > 0 && (
            <tr>
              <th scope="row">Links</th>
              <td>
                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-accent"
                      >
                        {link.label} <Arrow dir="out" />
                      </a>
                    </li>
                  ))}
                </ul>
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {project.image && (
        <figure className="mt-10" style={{ viewTransitionName: `project-img-${slug}` }}>
          <div className="plate relative h-64 md:h-[26rem] overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="object-contain p-3"
              priority
            />
          </div>
          <figcaption className="mt-2 text-sm text-ink-2">
            <span className="font-semibold text-ink">Figure 1.</span> {project.title}
          </figcaption>
        </figure>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,68ch)_1fr]">
        <div className="min-w-0">
          {project.content ? (
            <ContentRenderer content={project.content} figureStart={contentStart} />
          ) : (
            <div className="space-y-6">
              {project.description.map((para, i) => (
                <p key={i} className="text-[1.0625rem] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>

        {project.highlights.length > 0 && (
          <aside aria-labelledby="highlights-h" className="lg:sticky lg:top-20 self-start">
            <h2 id="highlights-h" className="sheet-h3 cond text-2xl">
              Technical highlights
            </h2>
            <ol className="list-decimal marker:text-accent marker:font-bold pl-6 space-y-2.5 leading-snug">
              {project.highlights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          </aside>
        )}
      </div>

      {project.screenshots && project.screenshots.length > 0 && (
        <section aria-labelledby="screens-h" className="mt-16">
          <h2 id="screens-h" className="sheet-h3 cond text-2xl">
            Screenshots
          </h2>
          <div className="grid md:grid-cols-2 gap-x-4 gap-y-6">
            {project.screenshots.map((src, i) => {
              const n = screenshotStart + i;
              const alt = `${project.title}, screenshot ${i + 1}`;
              return (
                <figure key={src}>
                  <ImageLightbox src={src} alt={alt}>
                    <div className="plate relative h-48 md:h-64 overflow-hidden">
                      <Image src={src} alt={alt} fill sizes="(min-width: 768px) 540px, 100vw" className="object-contain p-3" />
                    </div>
                  </ImageLightbox>
                  <figcaption className="mt-2 text-sm text-ink-2">
                    <span className="font-semibold text-ink">Figure {n}.</span> Screenshot {i + 1}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}

      <RelatedLinks relatedExperience={project.relatedExperience} relatedAwards={project.relatedAwards} />

      <DetailNav
        prev={prev ? { slug: prev.slug, title: prev.title } : null}
        next={next ? { slug: next.slug, title: next.title } : null}
        basePath="/projects"
      />
    </article>
  );
}
