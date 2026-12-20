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
      <section id="experience" aria-labelledby="experience-h" className="ground-2">
        <div className="max-w-6xl mx-auto px-5 md:px-8 pb-14 md:pb-20">
          <SectionHeading n={2} id="experience-h">Experience</SectionHeading>
          <ol>
            {experience.map((job, i) => {
              const org = orgName(job.company);
              return (
                <li
                  key={job.slug}
                  className={`reveal grid gap-5 md:gap-12 md:grid-cols-[17rem_1fr] py-10 ${i ? "border-t-[3px] border-rule" : "pt-2"}`}
                >
                  <div>
                    {/* The role's tag: its revision letter beside the organisation, as on the hero card */}
                    <p className="flex items-stretch gap-1.5 ml-1.5">
                      <span aria-hidden="true" className="slab slab-accent stamp text-2xl md:text-3xl grid place-items-center !px-3">
                        {String.fromCharCode(64 + experience.length - i)}
                      </span>
                      <span className={`slab cond text-3xl md:text-4xl ${i === 0 ? "stack" : ""}`}>{org.short}</span>
                    </p>
                    <p className="label num mt-5">{job.period}</p>
                    {org.short !== org.full && <p className="text-sm text-ink-2 mt-1">{org.full}</p>}
                  </div>
                  <article className="measure">
                    <h3 className="semi text-2xl md:text-[1.75rem] font-bold leading-tight">
                      <Link href={`/experience/${job.slug}`} className="no-underline hover:underline hover:text-accent">
                        {job.role}
                        <span className="sr-only">, {job.company}</span>
                      </Link>
                    </h3>
                    <p className="mt-3 leading-relaxed">{firstText(job.content)}</p>
                    <ul className="tags mt-4" aria-label="Technologies">
                      {job.technologies.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <Link href={`/experience/${job.slug}`} className="more mt-5">
                      Read the case study <Arrow dir="right" />
                    </Link>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="education" aria-labelledby="education-h" className="max-w-6xl mx-auto px-5 md:px-8 pb-14 md:pb-20">
        <SectionHeading n={3} id="education-h">Education</SectionHeading>
        {education.map((e) => (
          <div key={e.slug} className="reveal grid gap-5 md:gap-12 md:grid-cols-[17rem_1fr] pt-2">
            <div>
              <p className="ml-1.5">
                <span className="slab stack cond text-xl md:text-2xl leading-tight">{e.school}</span>
              </p>
              <p className="label num mt-5">{e.period}</p>
            </div>
            <div className="measure">
              <h3 className="semi text-2xl md:text-[1.75rem] font-bold leading-tight">
                <Link href={`/education/${e.slug}`} className="no-underline hover:underline hover:text-accent">
                  {e.degree}
                </Link>
              </h3>
              <p className="mt-3 leading-relaxed">{firstText(e.content)}</p>
              <Link href={`/education/${e.slug}`} className="more mt-5">
                More about the programme <Arrow dir="right" />
              </Link>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
