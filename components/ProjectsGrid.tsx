"use client";

import { useState, useMemo } from "react";
import ProjectFigure from "@/components/ProjectFigure";
import type { Project } from "@/data/projects";

interface ProjectsGridProps {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.categories.forEach((c) => set.add(c)));
    return ["All", ...Array.from(set).sort()];
  }, [projects]);

  const filtered = useMemo(() => {
    const list =
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.categories.includes(activeCategory));
    // Featured first, then the rest, keeping data order within each group.
    return [...list.filter((p) => p.featured), ...list.filter((p) => !p.featured)];
  }, [projects, activeCategory]);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => {
          const isActive = cat === activeCategory;
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.categories.includes(cat)).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={isActive}
              className={` border-2 px-4 py-1.5 text-sm font-bold transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:scale-95 ${
                isActive
                  ? "bg-accent text-accent-ink border-accent"
                  : "border-rule hover:text-accent hover:border-accent"
              }`}
            >
              {cat}
              <span className="num ml-2 font-normal">{count}</span>
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div>
          {filtered.map((project, i) => (
            <ProjectFigure
              key={project.slug}
              project={project}
              label={`Figure ${i + 1}`}
              priority={i === 0}
              flip={i % 2 === 1}
            />
          ))}
        </div>
      ) : (
        <div className="card p-6 flex flex-wrap items-center justify-between gap-4">
          <p>No projects in this category.</p>
          <button type="button" className="btn btn-ghost" onClick={() => setActiveCategory("All")}>
            Show all projects
          </button>
        </div>
      )}
    </>
  );
}
