"use client";

import { useState } from "react";
import Link from "next/link";
import { useActiveSection } from "@/hooks/useActiveSection";
import { siteConfig, navSections } from "@/data/config";
import { experience } from "@/data/experience";
import Arrow from "@/components/Arrow";

const revision = String.fromCharCode(64 + experience.length);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();

  return (
    <header id="doc-band" className="sticky top-0 z-50 bg-accent text-accent-ink">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-3 no-underline shrink-0">
          <span className="cond text-2xl leading-none">{siteConfig.partNumber}</span>
          <span className="hidden sm:inline md:hidden lg:inline semi text-sm font-semibold">{siteConfig.fullName}</span>
        </Link>

        <nav aria-label="Contents" className="hidden md:flex items-center gap-5 text-sm font-semibold">
          {navSections.map((s, i) => (
            <Link
              key={s.id}
              href={`/#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              className={`no-underline hover:underline num ${active === s.id ? "underline decoration-2" : ""}`}
            >
              {i + 1} {s.label}
            </Link>
          ))}
          <a href={siteConfig.resumePath} className="no-underline border-l border-accent-ink/40 pl-6 hover:underline">
            Resume (PDF)
          </a>
        </nav>

        <span className="hidden xl:inline num text-xs font-semibold opacity-90 shrink-0">
          Rev. {revision} · {siteConfig.revisionDate}
        </span>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden font-semibold text-sm uppercase tracking-wide border-2 border-accent-ink px-3 py-1"
          aria-expanded={menuOpen}
          aria-controls="mobile-contents"
        >
          {menuOpen ? "Close" : "Contents"}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-contents" aria-label="Contents" className="md:hidden border-t border-accent-ink/40 px-5 pb-4">
          <ol className="divide-y divide-accent-ink/30">
            {navSections.map((s, i) => (
              <li key={s.id}>
                <Link
                  href={`/#${s.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex gap-3 py-3 font-semibold no-underline num"
                >
                  <span className="w-5">{i + 1}</span>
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
