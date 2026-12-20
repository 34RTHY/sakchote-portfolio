"use client";

import { useEffect, useState } from "react";

/**
 * TEMPORARY, development only: flips between candidate type pairings so they can be compared on
 * the real pages. Remove this file, the extra fonts in app/layout.tsx and the unused
 * [data-type] blocks in app/globals.css once a pairing is chosen.
 */
const options = [
  { id: "archivo", name: "A", note: "Current: Archivo only" },
  { id: "manga", name: "B", note: "Dela Gothic One + Barlow" },
  { id: "racing", name: "C", note: "Saira, three widths" },
  { id: "thai", name: "D", note: "Kanit + Sarabun" },
];

export default function TypePicker() {
  const [current, setCurrent] = useState("archivo");

  useEffect(() => {
    setCurrent(document.documentElement.dataset.type || "archivo");
  }, []);

  function choose(id: string) {
    document.documentElement.dataset.type = id;
    setCurrent(id);
    try {
      localStorage.setItem("type-test", id);
    } catch {}
  }

  return (
    <div className="type-picker" role="group" aria-label="Type pairing test">
      <span className="type-picker-title">Type test</span>
      {options.map((o) => (
        <button key={o.id} type="button" onClick={() => choose(o.id)} aria-pressed={o.id === current} title={o.note}>
          <b>{o.name}</b> {o.note}
        </button>
      ))}
    </div>
  );
}
