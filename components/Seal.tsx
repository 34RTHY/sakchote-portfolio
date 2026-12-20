"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

/**
 * The page's one stamp, and a hidden button. What a click does depends on the persona:
 * Datasheet stamps APPROVED on the hero, Night shift acknowledges the page, Blueprint toggles rulers.
 */
export default function Seal({ revision }: { revision: string }) {
  const [stamped, setStamped] = useState(false);
  const [toast, setToast] = useState<{ title: string; note: string } | null>(null);

  function say(title: string, note: string) {
    setToast({ title, note });
    window.setTimeout(() => setToast(null), 1900);
  }

  function press() {
    const root = document.documentElement;
    const theme = root.dataset.theme;
    if (theme === "night-shift") {
      say("Acknowledged", "Page received");
    } else if (theme === "blueprint") {
      const on = root.dataset.rulers !== "on";
      if (on) root.dataset.rulers = "on";
      else delete root.dataset.rulers;
      say(on ? "Rulers on" : "Rulers off", "Drafting aid");
    } else {
      setStamped((s) => !s);
    }
  }

  return (
    <>
      <button type="button" onClick={press} className="seal" aria-label="Seal. Press it.">
        <span className="only-datasheet stamp text-[0.7rem] leading-tight">
          Rev
          <span className="block text-4xl">{revision}</span>
        </span>
        <span className="only-night-shift stamp text-[0.62rem] leading-tight">
          <span className="moon" />
          On call
        </span>
        <span className="only-blueprint stamp text-[0.62rem] leading-tight">
          Scale
          <span className="block text-3xl">1:1</span>
        </span>
      </button>
      {stamped && (
        <span aria-hidden="true" className="only-datasheet approved stamp">
          Approved
        </span>
      )}
      <span aria-live="polite" className="sr-only">
        {stamped ? "Approved" : ""}
        {toast ? `${toast.title}. ${toast.note}` : ""}
      </span>
      {toast &&
        createPortal(
          <div aria-hidden="true" className="toast">
            <span className="label !text-current opacity-80 block">{toast.note}</span>
            <span className="cond text-2xl">{toast.title}</span>
          </div>,
          document.body
        )}
    </>
  );
}
