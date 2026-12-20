import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import Tilt from "@/components/Tilt";
import Arrow from "@/components/Arrow";

interface ProjectFigureProps {
  project: Project;
  /** Figure label, e.g. "Figure 4.1". */
  label: string;
  /** Load the image eagerly (first figure on a page). */
  priority?: boolean;
  /** Put the plate on the right, so a list of projects alternates sides. */
  flip?: boolean;
}

/** A project as a figure: a numbered plate beside its result, summary and stack. */
export default function ProjectFigure({ project, label, priority, flip }: ProjectFigureProps) {
  const href = `/projects/${project.slug}`;
  const no = (label.match(/\d+/)?.[0] ?? "").padStart(2, "0");
  return (
    <article className="lift reveal grid gap-8 md:grid-cols-12 md:gap-12 items-center py-12 border-t-[3px] border-rule first:border-t-0 first:pt-2">
      <figure className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        <div className="relative">
          {no && (
            <span aria-hidden="true" className="plate-no stamp text-2xl md:text-3xl num">
              {no}
            </span>
          )}
          <Tilt>
            <Link href={href} className="plate block relative aspect-[16/10] overflow-hidden" tabIndex={-1} aria-hidden="true">
              {project.image ? (
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 640px, 100vw"
                  className="object-contain p-3"
                  priority={priority}
                />
              ) : (
                <span className="absolute inset-0 grid place-items-center cond text-4xl text-ink-2 p-6 text-center">{project.title}</span>
              )}
            </Link>
          </Tilt>
        </div>
        <figcaption className="mt-3 text-sm text-ink-2">
          <span className="font-semibold text-ink">{label}.</span> {project.title}
        </figcaption>
      </figure>

      <div className="md:col-span-5">
        <h3 className="cond text-2xl md:text-3xl leading-[1.05] [overflow-wrap:anywhere]">
          <Link href={href} className="no-underline hover:text-accent">
            {project.title}
          </Link>
        </h3>
        {project.metric && (
          <p className="mt-4 ml-1">
            <span className="slab slab-accent semi font-bold uppercase tracking-wider text-[0.8rem] leading-snug">{project.metric}</span>
          </p>
        )}
        <p className="mt-4 leading-relaxed">{project.tagline}</p>
        <p className="label mt-5">
          {project.role} <span aria-hidden="true">/</span> <span className="num">{project.timeline}</span>
        </p>
        <ul className="tags mt-2" aria-label="Stack">
          {project.stack.slice(0, 6).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <Link href={href} className="more mt-5">
          Read the case study <Arrow dir="right" />
        </Link>
      </div>
    </article>
  );
}
