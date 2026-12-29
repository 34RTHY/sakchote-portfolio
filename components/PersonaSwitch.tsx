"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { themes, defaultTheme } from "@/data/themes";

/** Re-skins the whole document; the new theme spreads out from the click. Themes live in data/themes.ts. */
export default function PersonaSwitch({ compact = false }: { compact?: boolean }) {
  const [current, setCurrent] = useState(defaultTheme);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setCurrent(document.documentElement.dataset.theme || defaultTheme);
  }, []);

  function choose(id: string, e: React.MouseEvent<HTMLButtonElement>) {
    if (id === current) return;
    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${e.clientX || window.innerWidth / 2}px`);
    root.style.setProperty("--vt-y", `${e.clientY || window.innerHeight / 2}px`);
    root.dataset.vt = "persona";
    const label = themes.find((t) => t.id === id)?.label ?? id;
    setToast(label);
    window.setTimeout(() => setToast(null), 1900);
    window.setTimeout(() => delete root.dataset.vt, 900);
    const apply = () => {
      root.dataset.theme = id;
      setCurrent(id);
      try {
        localStorage.setItem("persona", id);
      } catch {}
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduce) doc.startViewTransition(apply);
    else apply();
  }

  return (
    <fieldset className={compact ? "" : "card p-5"}>
      <legend className={compact ? "sr-only" : "label px-2 -ml-2"}>Pick a persona</legend>
      {!compact && <p className="text-sm text-ink-2 mb-3">Same facts, different sheet. Try one.</p>}
      <div className="flex flex-wrap gap-2">
        {themes.map((t) => {
          const on = t.id === current;
          return (
            <button
              key={t.id}
              type="button"
              onClick={(e) => choose(t.id, e)}
              aria-pressed={on}
              title={t.note}
              className={`group inline-flex items-center gap-2 border-2 px-3 py-1.5 text-sm font-bold transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 active:scale-95 ${
                on ? "border-accent bg-accent text-accent-ink" : "border-hair hover:border-accent"
              }`}
            >
              <span
                aria-hidden="true"
                className="relative w-4 h-4 overflow-hidden ring-1 ring-black/15 transition-transform duration-500 group-hover:rotate-180"
                style={{ background: `conic-gradient(${t.swatch[0]} 0 50%, ${t.swatch[1]} 50% 75%, ${t.swatch[2]} 75%)` }}
              />
              {t.label}
            </button>
          );
        })}
      </div>
      {!compact && (
        <div aria-live="polite" className="sr-only">
          {toast ? `Persona equipped: ${toast}` : ""}
        </div>
      )}
      {toast &&
        createPortal(
          <div aria-hidden="true" className="toast">
            <span className="label !text-current opacity-80 block">Persona equipped</span>
            <span className="cond text-2xl">{toast}</span>
          </div>,
          document.body
        )}
    </fieldset>
  );
}
