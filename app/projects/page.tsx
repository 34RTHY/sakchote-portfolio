import Link from "next/link";
import ProjectsGrid from "@/components/ProjectsGrid";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/config";
import Arrow from "@/components/Arrow";
import BackLink from "@/components/BackLink";

export const metadata = {
  title: `Projects | ${siteConfig.fullName}`,
  alternates: { canonical: "/projects" },
  description: "All projects by Sakchote Khemmarach.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pt-8 pb-16">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-2">
        <BackLink href="/#projects" className="hover:text-accent">
          <Arrow dir="left" /> Datasheet {siteConfig.partNumber} / Projects
        </BackLink>
      </nav>

      <h1 className="cond text-[clamp(1.5rem,6.2vw,4.5rem)] [overflow-wrap:anywhere] mt-6">All projects</h1>
      <div className="draw h-[3px] bg-rule mt-4 mb-8" aria-hidden="true" />

      <ProjectsGrid projects={projects} />
    </div>
  );
}
