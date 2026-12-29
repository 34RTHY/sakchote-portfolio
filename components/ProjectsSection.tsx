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
        {/* One clear way on to the rest */}
        <div className="reveal mt-10 md:mt-12 flex justify-center">
          <Link href="/projects" className="btn btn-primary btn-lg">
            View all {projects.length} projects <Arrow dir="right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
