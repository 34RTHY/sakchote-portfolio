import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProjectFigure from "@/components/ProjectFigure";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" aria-labelledby="projects-h" className="bg-paper-2 border-y border-hair">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
        <SectionHeading n={4} id="projects-h">Projects</SectionHeading>
        <div>
          {featured.map((project, i) => (
            <ProjectFigure key={project.slug} project={project} label={`Figure ${i + 1}`} />
          ))}
        </div>
        <div className="mt-10 border-t-[3px] border-rule pt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-ink-2">
            <span className="num font-semibold text-ink">{projects.length}</span> projects in total, including{" "}
            {projects
              .filter((p) => !p.featured)
              .map((p) => p.title)
              .join(", ")}
            .
          </p>
          <Link href="/projects" className="btn btn-primary">
            All projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
