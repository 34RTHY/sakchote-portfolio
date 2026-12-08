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
}

/** A project shown as a datasheet figure: a plate with caption beside a short spec. */
export default function ProjectFigure({ project, label, priority }: ProjectFigureProps) {
  const href = `/projects/${project.slug}`;
  return (
    <article className="lift reveal grid gap-6 md:grid-cols-[7fr_5fr] md:gap-10 py-9 border-t border-hair first:border-t-0 first:pt-0">
      <figure>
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
        <figcaption className="mt-2 text-sm text-ink-2">
          <span className="font-semibold text-ink">{label}.</span> {project.title}
        </figcaption>
      </figure>

      <div>
        <h3 className="semi text-2xl font-bold leading-tight">
          <Link href={href} className="no-underline hover:underline hover:text-accent">
            {project.title}
          </Link>
        </h3>
        {project.metric && <p className="mt-2 font-semibold text-accent">{project.metric}</p>}
        <p className="mt-3 leading-relaxed">{project.tagline}</p>
        <dl className="mt-4 grid grid-cols-[6.5rem_1fr] border-t border-hair text-[0.95rem]">
          <dt className="py-2 font-semibold border-b border-hair">Role</dt>
          <dd className="py-2 border-b border-hair">{project.role}</dd>
          <dt className="py-2 font-semibold border-b border-hair">Timeline</dt>
          <dd className="py-2 border-b border-hair num">{project.timeline}</dd>
          <dt className="py-2 font-semibold">Stack</dt>
          <dd className="py-2">{project.stack.slice(0, 6).join(", ")}</dd>
        </dl>
        <Link href={href} className="more mt-4">
          Read the case study <Arrow dir="right" />
        </Link>
      </div>
    </article>
  );
}
