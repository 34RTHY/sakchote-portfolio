import Link from "next/link";
import { siteConfig } from "@/data/config";
import { experience } from "@/data/experience";
import { orgName } from "@/lib/org";
import Arrow from "@/components/Arrow";

export default function HeroSection() {
  return (
    <section aria-labelledby="doc-title" className="max-w-6xl mx-auto px-5 md:px-8 pt-10 md:pt-14 pb-6 md:pb-8">
      <h1 id="doc-title" className="cond text-[clamp(3.25rem,10.5vw,6rem)]">
        {siteConfig.fullName}
      </h1>
      <div className="draw h-[3px] bg-rule mt-5" aria-hidden="true" />
      <p className="semi text-xl md:text-2xl font-semibold mt-4 max-w-3xl">{siteConfig.summary}</p>
      <p className="text-ink-2 mt-1">
        {siteConfig.location} · <span className="text-accent font-semibold">{siteConfig.availability}</span>
      </p>

      <div className="grid gap-10 md:grid-cols-[5fr_7fr] mt-10 md:mt-12">
        <div>
          <h2 className="sheet-h3 semi font-bold text-lg uppercase tracking-wide">Features</h2>
          <ul className="list-[square] marker:text-accent pl-5 space-y-2 text-[1.0625rem] leading-snug">
            {siteConfig.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href={siteConfig.resumePath} className="btn btn-primary">
              Resume (PDF) <Arrow dir="down" />
            </a>
            <Link href="/#contact" className="btn btn-ghost">
              Contact <Arrow dir="right" />
            </Link>
          </div>
        </div>

        <div>
          <table className="spec">
            <caption>Table 1. Revision history: each role is one revision of this datasheet. Select a row for the case study.</caption>
            <thead>
              <tr>
                <th scope="col" className="w-12">Rev</th>
                <th scope="col" className="w-[7.5rem] sm:w-auto">Period</th>
                <th scope="col">Organisation and role</th>
              </tr>
            </thead>
            <tbody>
              {experience.map((e, i) => {
                const org = orgName(e.company);
                return (
                  <tr key={e.slug} className="go">
                    <td className="cond text-3xl md:text-4xl text-accent">{String.fromCharCode(64 + experience.length - i)}</td>
                    <td className="num text-sm">{e.period.replace(" — ", "–")}</td>
                    <td>
                      <Link href={`/experience/${e.slug}`} className="cond text-3xl md:text-4xl block">
                        {org.short}
                      </Link>
                      <span className="block text-sm mt-1">
                        {e.role}
                        {org.short !== org.full && <span className="text-ink-2">, {org.full}</span>}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
