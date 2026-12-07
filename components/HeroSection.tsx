import { Fragment } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/config";
import { experience } from "@/data/experience";
import { orgName } from "@/lib/org";
import Arrow from "@/components/Arrow";
import Waveform from "@/components/Waveform";

/** The name, set letter by letter so each one can drop into place. Reads as plain text to crawlers. */
function DroppedName({ text }: { text: string }) {
  let i = 0;
  return (
    <>
      {text.split(" ").map((word, w) => (
        <Fragment key={w}>
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {[...word].map((ch) => (
              <span key={i} style={{ "--i": i++ } as React.CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </>
  );
}

export default function HeroSection() {
  return (
    <section aria-labelledby="doc-title" className="max-w-6xl mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-6 md:pb-10">
      <p className="status rise" style={{ "--d": "0ms" } as React.CSSProperties}>
        <span className="dot" aria-hidden="true" />
        {siteConfig.availability}
      </p>
      <h1 id="doc-title" className="cond drop text-[clamp(3rem,9vw,5.75rem)] mt-5">
        <DroppedName text={siteConfig.fullName} />
      </h1>
      <Waveform />
      <p className="text-xl md:text-2xl font-semibold mt-5 max-w-3xl leading-snug rise" style={{ "--d": "500ms" } as React.CSSProperties}>
        {siteConfig.summary}
      </p>
      <p className="text-ink-2 mt-1 rise" style={{ "--d": "560ms" } as React.CSSProperties}>{siteConfig.location}</p>

      <div className="grid gap-10 md:grid-cols-[5fr_7fr] mt-10 md:mt-12">
        <div className="rise" style={{ "--d": "650ms" } as React.CSSProperties}>
          <h2 className="label mb-3">At a glance</h2>
          <ul className="space-y-3 text-[1.0625rem] leading-snug">
            {siteConfig.features.map((f) => (
              <li key={f} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.45em] w-2 h-2 rounded-full bg-accent shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href={siteConfig.resumePath} className="btn btn-primary">
              Resume (PDF) <Arrow dir="down" />
            </a>
            <Link href="/#contact" className="btn btn-ghost">
              Get in touch <Arrow dir="right" />
            </Link>
          </div>
        </div>

        <div className="rise" style={{ "--d": "750ms" } as React.CSSProperties}>
          <table className="spec">
            <caption>Table 1. Revision history: each role is one revision of this datasheet. Select a row for the story.</caption>
            <thead>
              <tr>
                <th scope="col" className="w-12">Rev</th>
                <th scope="col" className="w-[7.5rem] md:w-[9.5rem]">When</th>
                <th scope="col">Where and what</th>
              </tr>
            </thead>
            <tbody>
              {experience.map((e, i) => {
                const org = orgName(e.company);
                return (
                  <tr key={e.slug} className="go">
                    <td>
                      <span className="stamp flip text-3xl md:text-4xl text-accent">
                        {String.fromCharCode(64 + experience.length - i)}
                      </span>
                    </td>
                    <td className="num text-sm text-ink-2 md:whitespace-nowrap">{e.period.replace(" — ", " – ")}</td>
                    <td>
                      <Link href={`/experience/${e.slug}`} className="cond text-2xl md:text-3xl block">
                        {org.short}
                      </Link>
                      <span className="block text-[0.95rem] mt-1">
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
