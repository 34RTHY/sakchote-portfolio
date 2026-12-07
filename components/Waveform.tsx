"use client";

import { useEffect, useRef, useState } from "react";

const W = 1000;
const H = 72;

/** One trace of the scope: a tapered sine, so the ends meet the rule. */
function trace(freq: number, amp: number, phase: number): string {
  let d = "";
  for (let x = 0; x <= W; x += 5) {
    const t = x / W;
    const taper = Math.pow(Math.sin(Math.PI * t), 0.7);
    const y = H / 2 - Math.sin(t * Math.PI * 2 * freq * 3 + phase) * amp * (H / 2 - 6) * taper;
    d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return d;
}

/**
 * The hero's signal trace. It runs on its own; move the pointer across the hero to change it:
 * left to right sets the frequency, top to bottom the amplitude.
 */
export default function Waveform() {
  const pathRef = useRef<SVGPathElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [readout, setReadout] = useState({ f: 2, a: 0.45 });

  useEffect(() => {
    const box = boxRef.current;
    const area = box?.closest("section") as HTMLElement | null;
    if (!box || !area) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { f: 2, a: 0.45 };
    const cur = { ...target };
    let phase = 0;
    let raf = 0;
    let frame = 0;

    const loop = () => {
      cur.f += (target.f - cur.f) * 0.07;
      cur.a += (target.a - cur.a) * 0.07;
      phase -= 0.05;
      pathRef.current?.setAttribute("d", trace(cur.f, cur.a, phase));
      if (++frame % 8 === 0) setReadout({ f: cur.f, a: cur.a });
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      target.f = 0.8 + ((e.clientX - r.left) / r.width) * 4.2;
      target.a = 0.95 - ((e.clientY - r.top) / r.height) * 0.8;
    };
    const onLeave = () => {
      target.f = 2;
      target.a = 0.45;
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(box);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={boxRef} aria-hidden="true" className="relative mt-4">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block w-full h-14 md:h-[4.5rem] overflow-visible">
        <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="var(--hair)" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="4 6" />
        <path
          ref={pathRef}
          d={trace(2, 0.45, 0)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="h-[3px] bg-rule draw" />
      <p className="absolute right-0 -top-1 label num !text-[0.7rem]">
        CH1 · {readout.f.toFixed(1)} Hz · {readout.a.toFixed(2)} V
      </p>
    </div>
  );
}
