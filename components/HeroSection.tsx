import { Fragment } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/config";
import { experience } from "@/data/experience";
import { orgName } from "@/lib/org";
import Arrow from "@/components/Arrow";
import Waveform from "@/components/Waveform";
import StatHud from "@/components/StatHud";
import Ticker from "@/components/Ticker";

/** The name, set letter by letter so each one can drop into place. Reads as plain text to crawlers. */
function DroppedName({ text }: { text: string }) {
  let i = 0;
  return (
    <>
      {text.split(" ").map((word, w) => (
        <Fragment key={w}>
          {w > 0 && " "}
          <span aria-hidden="true" className="block whitespace-nowrap">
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
  const revision = (i: number) => String.fromCharCode(64 + experience.length - i);
  return (
    <section aria-labelledby="doc-title" className="flip relative overflow-hidden">
      {/* One small patch of halftone behind the seal; never a full-screen texture */}
      <div aria-hidden="true" className="halftone hidden md:block top-0 right-0 w-[22rem] h-[15rem]" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-12 md:pt-16 pb-14 md:pb-20">
        <div className="flex items-start justify-between gap-6">
          <h1
            id="doc-title"
            aria-label={siteConfig.fullName}
            className="title-slab slab stack wipe cond drop text-[clamp(2.3rem,9.2vw,6rem)]"
          >
            <DroppedName text={siteConfig.fullName} />
          </h1>
          <div aria-hidden="true" className="hidden md:block shrink-0 rise pt-2" style={{ "--d": "500ms" } as React.CSSProperties}>
            <div className="seal">
            <span className="only-datasheet stamp text-[0.7rem] leading-tight">
              Rev
              <span className="block text-4xl">{revision(0)}</span>
            </span>
            <span className="only-night-shift stamp text-[0.62rem] leading-tight">
              <span className="moon" />
              On call
            </span>
            <span className="only-blueprint stamp text-[0.62rem] leading-tight">
              Scale
              <span className="block text-3xl">1:1</span>
            </span>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="only-blueprint dim">
          <span className="label !text-current">Not to scale</span>
        </div>
        <Waveform />
        <p className="text-xl md:text-2xl font-semibold mt-5 max-w-3xl leading-snug rise" style={{ "--d": "150ms" } as React.CSSProperties}>
          {siteConfig.summary}
        </p>
        <p className="label mt-2 rise" style={{ "--d": "200ms" } as React.CSSProperties}>
          {siteConfig.location} <span aria-hidden="true" className="inline-block w-2.5 h-2.5 bg-accent mx-2 -skew-x-[7deg]" />{" "}
          <span className="text-ink">{siteConfig.availability}</span>
        </p>

        <div className="grid gap-12 md:grid-cols-[5fr_7fr] mt-10 md:mt-12">
          <div className="rise" style={{ "--d": "250ms" } as React.CSSProperties}>
            <h2 className="label mb-3">At a glance</h2>
            <ul className="space-y-3 text-[1.0625rem] leading-snug">
              {siteConfig.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.4em] w-2.5 h-2.5 bg-accent shrink-0 -skew-x-[7deg]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-5 mt-9 ml-1">
              <a href={siteConfig.resumePath} className="btn btn-primary">
                Resume (PDF) <Arrow dir="down" />
              </a>
              <Link href="/#contact" className="btn btn-ghost">
                Get in touch <Arrow dir="right" />
              </Link>
            </div>
          </div>

          <div className="rise md:pl-4" style={{ "--d": "300ms" } as React.CSSProperties}>
            <h2 className="label mb-3">Revision history</h2>
            <ol className="card-rows">
              {experience.map((e, i) => {
                const org = orgName(e.company);
                return (
                  <li key={e.slug}>
                    <Link
                      href={`/experience/${e.slug}`}
                      className={`card-row slam-in ${i === 0 ? "hero" : ""}`}
                      style={{ "--d": `${350 + i * 110}ms` } as React.CSSProperties}
                    >
                      <span className="tag">
                        <span className="upright stamp flip-letter text-4xl">{revision(i)}</span>
                      </span>
                      <span className="body">
                        <span className="upright">
                          <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                            <span className="cond text-2xl md:text-3xl">{org.short}</span>
                            <span className="meta semi num text-sm font-semibold uppercase tracking-wider">{e.period}</span>
                          </span>
                          <span className="block text-[0.95rem] mt-1 font-medium">
                            {e.role}
                            {org.short !== org.full && <span className="meta">, {org.full}</span>}
                          </span>
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            <p className="text-sm text-ink-2 mt-4">Each role is one revision of this datasheet. Pick a row for the story.</p>
          </div>
        </div>

        <div className="mt-12 md:mt-14">
          <StatHud />
        </div>
      </div>
      <Ticker
        items={[
          { text: siteConfig.availability },
          { text: "Backend systems" },
          { text: "AI pipelines" },
          { text: "Production infrastructure" },
          { text: siteConfig.location },
          { text: "No incidents tonight", only: "night-shift" },
          { text: "Measure twice, deploy once", only: "blueprint" },
        ]}
      />
    </section>
  );
}
