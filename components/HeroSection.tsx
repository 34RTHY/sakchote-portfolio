import { Fragment } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/config";
import { experience } from "@/data/experience";
import { orgName } from "@/lib/org";
import Arrow from "@/components/Arrow";
import Waveform from "@/components/Waveform";
import Seal from "@/components/Seal";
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
    <section aria-labelledby="doc-title" className="first-screen flip overflow-hidden">
      {/* Background art. Decorative only; sits behind the content and stays put while the content recedes. */}
      <div aria-hidden="true" className="first-art">
        <svg className="art-chip" viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="70" y="70" width="260" height="260" />
          <rect x="92" y="92" width="216" height="216" strokeDasharray="3 7" />
          <circle cx="104" cy="104" r="7" />
          {Array.from({ length: 11 }, (_, i) => {
            const t = 88 + i * 22.4;
            return (
              <g key={i}>
                <path d={`M${t} 70V36M${t} 330v34M70 ${t}H36M330 ${t}h34`} />
                <path d={`M${t - 5} 36h10M${t - 5} 364h10M36 ${t - 5}v10M364 ${t - 5}v10`} strokeWidth="4" />
              </g>
            );
          })}
          <path d="M150 180h100M150 200h100M150 220h60" strokeWidth="6" />
        </svg>
        {/* The counterweight on the left of a wide screen: a filter and a buffer, drawn the same way */}
        <svg className="art-circuit" viewBox="-40 100 440 230" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-40 150H60l8-16 16 32 16-32 16 32 16-32 16 32 8-16H230" />
          <circle cx="190" cy="150" r="5" fill="currentColor" />
          <path d="M190 150v50M166 200h48M166 214h48M190 214v48M164 262h52M174 274h32M184 286h12" />
          <path d="M230 110v140l110-70Z" />
          <path d="M244 150h14M251 143v14M244 212h14" strokeWidth="3" />
          <path d="M340 180h60" />
          <path d="M230 212h-18v106h160V180" strokeDasharray="3 7" />
          <circle cx="372" cy="180" r="5" fill="currentColor" />
        </svg>
      </div>

      <div className="first-body relative w-full max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex items-start justify-between gap-6">
          <h1
            id="doc-title"
            aria-label={siteConfig.fullName}
            className="first-name title-slab slab stack wipe cond drop"
          >
            <DroppedName text={siteConfig.fullName} />
          </h1>
          <div className="relative hidden xl:block shrink-0 rise pt-2 pr-3" style={{ "--d": "500ms" } as React.CSSProperties}>
            <Seal revision={revision(0)} />
          </div>
        </div>

        <div aria-hidden="true" className="only-blueprint dim">
          <span className="label !text-current">Not to scale</span>
        </div>
        <Waveform />

        <div className="first-row grid gap-12 md:gap-16 md:grid-cols-[5fr_7fr] items-center">
          <div className="rise" style={{ "--d": "150ms" } as React.CSSProperties}>
            <p className="first-summary font-semibold leading-snug">{siteConfig.summary}</p>
            <p className="label mt-4">
              {siteConfig.location} <span aria-hidden="true" className="inline-block w-2.5 h-2.5 bg-accent mx-2 -skew-x-[7deg]" />{" "}
              <span className="text-ink">{siteConfig.availability}</span>
            </p>
            <div className="first-actions flex flex-wrap gap-5 ml-1">
              <a href={siteConfig.resumePath} className="btn btn-primary">
                Resume (PDF) <Arrow dir="down" />
              </a>
              <Link href="/#contact" className="btn btn-ghost">
                Get in touch <Arrow dir="right" />
              </Link>
            </div>
          </div>

          <div className="rise md:pl-4" style={{ "--d": "250ms" } as React.CSSProperties}>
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
          </div>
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
