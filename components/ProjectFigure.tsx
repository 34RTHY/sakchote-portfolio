import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import Tilt from "@/components/Tilt";
import CardLink from "@/components/CardLink";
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

/** A project: a numbered image beside its result and summary, the two the same height. Role, timeline and stack live on the case-study page. */
export default function ProjectFigure({ project, label, priority, flip }: ProjectFigureProps) {
  const href = `/projects/${project.slug}`;
  const no = (label.match(/\d+/)?.[0] ?? "").padStart(2, "0");
  return (
    <CardLink href={href} id={`project-${project.slug}`} className="project-item reveal grid gap-6 md:grid-cols-2 md:gap-10 items-stretch py-8 md:py-10 first:pt-2 last:pb-2">
      <figure className={flip ? "md:order-2" : ""}>
        <div className="relative">
          {no && (
            <span aria-hidden="true" className="plate-no stamp text-2xl md:text-3xl num">
              {no}
            </span>
          )}
          <Tilt>
            <Link href={href} className="plate block relative aspect-[16/9] overflow-hidden" tabIndex={-1} aria-hidden="true">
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
      </figure>

      {/* The text column is as tall as the image: title at its top edge, link at its bottom edge */}
      <div className="flex flex-col justify-between gap-5">
        <div>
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
        </div>
        <Link href={href} className="more self-start">
          Read the case study <Arrow dir="right" />
        </Link>
      </div>
    </CardLink>
  );
}
