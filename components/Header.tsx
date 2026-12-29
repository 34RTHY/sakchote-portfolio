"use client";

import { useState } from "react";
import Link from "next/link";
import { useActiveSection } from "@/hooks/useActiveSection";
import { siteConfig, navSections } from "@/data/config";
import { experience } from "@/data/experience";
import Arrow from "@/components/Arrow";
import NightClock from "@/components/NightClock";

const revision = String.fromCharCode(64 + experience.length);

/** Smooth scrolling for a deliberate jump to a section, and only for that jump. */
function smoothOnce() {
  const root = document.documentElement;
  root.classList.add("smooth-scroll");
  window.setTimeout(() => root.classList.remove("smooth-scroll"), 1200);
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();

  return (
    <header id="doc-band" className="flip sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-3 no-underline shrink-0">
          <span className="stamp slab slab-accent text-lg leading-none !py-1.5 !px-2.5 transition-transform duration-300 group-hover:scale-105">
            {siteConfig.partNumber}
          </span>
          <span className="hidden sm:inline text-sm font-semibold">{siteConfig.fullName}</span>
        </Link>

        <nav aria-label="Contents" className="hidden lg:flex items-center gap-1 text-sm font-semibold">
          {navSections.map((s) => (
            <Link
              key={s.id}
              href={`/#${s.id}`}
              onClick={smoothOnce}
              aria-current={active === s.id ? "true" : undefined}
              className={`no-underline -skew-x-[7deg] px-3 py-1.5 semi uppercase tracking-wider transition-colors ${
                active === s.id ? "bg-accent text-accent-ink" : "hover:bg-ink/15"
              }`}
            >
              {s.label}
            </Link>
          ))}
          <a
            href={siteConfig.resumePath}
            className="no-underline ml-2 -skew-x-[7deg] border-2 border-accent text-accent px-3 py-1 hover:bg-accent hover:text-accent-ink transition-colors inline-flex items-center gap-1.5"
          >
            Resume <Arrow dir="down" />
          </a>
        </nav>

        <NightClock />
        <span className="rev-mark hidden xl:inline num text-xs font-semibold opacity-90 shrink-0">
          Rev. {revision} · {siteConfig.revisionDate}
        </span>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden font-semibold text-sm -skew-x-[7deg] border-2 border-accent text-accent px-4 py-1"
          aria-expanded={menuOpen}
          aria-controls="mobile-contents"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Reading progress: fills as the page scrolls (browsers with scroll-driven animations) */}
      <div aria-hidden="true" className="scroll-progress absolute left-0 right-0 bottom-0 h-[3px] bg-pop" />

      {menuOpen && (
        <nav id="mobile-contents" aria-label="Contents" className="lg:hidden border-t border-ink/30 px-5 pb-4">
          <ol>
            {navSections.map((s, i) => (
              <li key={s.id} className="rise" style={{ "--d": `${i * 40}ms` } as React.CSSProperties}>
                <Link
                  href={`/#${s.id}`}
                  onClick={() => {
                    setMenuOpen(false);
                    smoothOnce();
                  }}
                  className="flex gap-3 py-3 font-semibold no-underline num border-b border-ink/20"
                >
                  <span className="w-5 opacity-70">{i + 1}</span>
                  {s.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={siteConfig.resumePath} className="flex gap-3 py-3 font-semibold no-underline">
                <span className="w-5"><Arrow dir="down" /></span>
                Resume (PDF)
              </a>
            </li>
          </ol>
        </nav>
      )}
    </header>
  );
}
