import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProjectFigure from "@/components/ProjectFigure";
import { projects } from "@/data/projects";
import Arrow from "@/components/Arrow";

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" aria-labelledby="projects-h" className="ground-2">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pb-14 md:pb-20">
        <SectionHeading n={4} id="projects-h">Projects</SectionHeading>
        <div>
          {featured.map((project, i) => (
            <ProjectFigure key={project.slug} project={project} label={`Figure ${i + 1}`} flip={i % 2 === 1} />
          ))}
        </div>
        <div className="reveal mt-10 card p-5 md:p-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-ink-2">
            <span className="num font-semibold text-ink">{projects.length}</span> projects in total, including{" "}
            {projects
              .filter((p) => !p.featured)
              .map((p) => p.title)
              .join(", ")}
            .
          </p>
          <Link href="/projects" className="btn btn-primary">
            All projects <Arrow dir="right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
