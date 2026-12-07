"use client";

import { useEffect, useState } from "react";
import { themes, defaultTheme } from "@/data/themes";

/** Re-skins the whole document. Themes are listed in data/themes.ts. */
export default function PersonaSwitch({ compact = false }: { compact?: boolean }) {
  const [current, setCurrent] = useState(defaultTheme);

  useEffect(() => {
    setCurrent(document.documentElement.dataset.theme || defaultTheme);
  }, []);

  function choose(id: string) {
    const apply = () => {
      document.documentElement.dataset.theme = id;
      setCurrent(id);
      try {
        localStorage.setItem("persona", id);
      } catch {}
      const band = document.getElementById("doc-band");
      if (band) {
        band.classList.remove("reprint");
        void band.offsetWidth;
        band.classList.add("reprint");
      }
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduce) doc.startViewTransition(apply);
    else apply();
  }

  return (
    <fieldset className={compact ? "" : "border-[1.5px] border-rule"}>
      <legend className={compact ? "sr-only" : "px-2 ml-3 text-xs font-semibold uppercase tracking-[0.08em]"}>
        Persona
      </legend>
      <div className={`flex flex-wrap ${compact ? "gap-2" : "gap-3 p-4 pt-2"}`}>
        {themes.map((t) => {
          const on = t.id === current;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => choose(t.id)}
              aria-pressed={on}
              className={`text-left border-2 px-3 py-2 transition-colors ${
                on
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-rule hover:border-accent hover:text-accent"
              }`}
            >
              <span className="block font-bold semi uppercase text-sm tracking-wide">{t.label}</span>
              {!compact && <span className={`block text-xs ${on ? "" : "text-ink-2"}`}>{t.note}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
