import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { orgName } from "@/lib/org";
import Arrow from "@/components/Arrow";

const firstText = (blocks: { type: string; value?: string }[]) =>
  blocks.find((b) => b.type === "text")?.value;

export default function ExperienceSection() {
  return (
    <>
      <section id="experience" aria-labelledby="experience-h">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
          <SectionHeading n={2} id="experience-h">Experience</SectionHeading>
          <ol className="space-y-0">
            {experience.map((job, i) => (
              <li key={job.slug} className={`reveal grid gap-4 md:gap-10 md:grid-cols-[14rem_1fr] py-9 ${i ? "border-t border-hair" : ""}`}>
                <div>
                  <p className="num text-sm font-semibold text-accent">{job.period}</p>
                  <p className="cond text-4xl md:text-5xl mt-1">{orgName(job.company).short}</p>
                  {orgName(job.company).short !== job.company && (
                    <p className="text-sm text-ink-2 mt-1">{orgName(job.company).full}</p>
                  )}
                </div>
                <article className="measure">
                  <h3 className="semi text-xl md:text-2xl font-bold leading-tight">
                    <Link href={`/experience/${job.slug}`} className="no-underline hover:underline hover:text-accent">
                      {job.role}
                      <span className="sr-only">, {job.company}</span>
                    </Link>
                  </h3>
                  <p className="mt-3 leading-relaxed">{firstText(job.content)}</p>
                  <p className="mt-3 text-[0.95rem] text-ink-2">
                    <span className="font-semibold text-ink">Technologies:</span> {job.technologies.join(", ")}
                  </p>
                  <Link href={`/experience/${job.slug}`} className="more mt-4">
                    Read the case study <Arrow dir="right" />
                  </Link>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="education" aria-labelledby="education-h" className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
        <SectionHeading n={3} id="education-h">Education</SectionHeading>
        {education.map((e) => (
          <div key={e.slug} className="reveal grid gap-4 md:gap-10 md:grid-cols-[14rem_1fr]">
            <div>
              <p className="num text-sm font-semibold text-accent">{e.period}</p>
              <p className="cond text-[clamp(1.2rem,1.75vw,1.45rem)] mt-1">{e.school}</p>
            </div>
            <div className="measure">
              <h3 className="semi text-xl md:text-2xl font-bold leading-tight">
                <Link href={`/education/${e.slug}`} className="no-underline hover:underline hover:text-accent">
                  {e.degree}
                </Link>
              </h3>
              <p className="mt-3 leading-relaxed">{firstText(e.content)}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
