import Link from "next/link";
import ProjectsGrid from "@/components/ProjectsGrid";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/config";
import Arrow from "@/components/Arrow";
import BackLink from "@/components/BackLink";
import DetailHero from "@/components/DetailHero";

export const metadata = {
  title: `Projects | ${siteConfig.fullName}`,
  alternates: { canonical: "/projects" },
  description: "All projects by Sakchote Khemmarach.",
};

export default function ProjectsPage() {
  return (
    <>
      <DetailHero
        crumbs={[
          { label: siteConfig.partNumber, href: "/" },
          { label: "Projects", href: "/#projects" },
        ]}
        title="All projects"
      />
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-16">

      <ProjectsGrid projects={projects} />
      </div>
    </>
  );
}
