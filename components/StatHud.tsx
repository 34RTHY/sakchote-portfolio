import CountUp from "@/components/CountUp";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { awards } from "@/data/awards";
import { skillCategories } from "@/data/skills";

const SEGMENTS = 10;

/** Counts taken straight from the data files, shown as a game-style status bar. */
export default function StatHud() {
  const stats = [
    { label: "Roles", value: experience.length, href: "/#experience" },
    { label: "Projects", value: projects.length, href: "/#projects" },
    { label: "Awards", value: awards.length, href: "/#awards" },
    { label: "Tools", value: skillCategories.reduce((n, c) => n + c.skills.length, 0), href: "/#about" },
  ];
  return (
    <ul className="hud">
      {stats.map((s, i) => (
        <li key={s.label}>
          <a href={s.href} className="hud-cell" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
            <span className="upright">
              <span className="flex items-baseline justify-between gap-3">
                <span className="label !text-current opacity-80 !text-[0.75rem] sm:!text-[0.875rem]">{s.label}</span>
                <span className="cond text-3xl sm:text-4xl lg:text-5xl">
                  <CountUp value={s.value} />
                </span>
              </span>
              <span className="meter" aria-hidden="true">
                {Array.from({ length: SEGMENTS }, (_, k) => (
                  <i key={k} className={k < Math.min(SEGMENTS, s.value) ? "on" : ""} style={{ "--k": k } as React.CSSProperties} />
                ))}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
