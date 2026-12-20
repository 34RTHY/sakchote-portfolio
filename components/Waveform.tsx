"use client";

import { useEffect, useRef, useState } from "react";

const W = 1000;
const H = 72;

type Shape = "sine" | "pulse" | "square";

/** Each persona draws its own signal: a sine, a pager heartbeat, or a clock's square wave. */
const shapes: Record<string, Shape> = { datasheet: "sine", "night-shift": "pulse", blueprint: "square" };

function wave(shape: Shape, a: number): number {
  if (shape === "square") return Math.sin(a) >= 0 ? 0.8 : -0.8;
  if (shape === "pulse") {
    // a flat line with one sharp beat per cycle
    const p = (((a / (Math.PI * 2)) % 1) + 1) % 1;
    if (p < 0.04) return -0.25;
    if (p < 0.09) return 1.5;
    if (p < 0.14) return -0.7;
    if (p < 0.19) return 0.3;
    return 0;
  }
  return Math.sin(a);
}

/** One trace of the scope, tapered so the ends meet the rule. */
function trace(freq: number, amp: number, phase: number, shape: Shape = "sine"): string {
  let d = "";
  const step = shape === "sine" ? 5 : 2;
  for (let x = 0; x <= W; x += step) {
    const t = x / W;
    const taper = Math.pow(Math.sin(Math.PI * t), 0.7);
    const y = H / 2 - wave(shape, t * Math.PI * 2 * freq * 3 + phase) * amp * (H / 2 - 6) * taper;
    d += `${x ? "L" : "M"}${x} ${Math.max(2, Math.min(H - 2, y)).toFixed(1)}`;
  }
  return d;
}

const currentShape = (): Shape => shapes[document.documentElement.dataset.theme ?? ""] ?? "sine";

/**
 * The hero's signal trace. It plays on load and settles still after a few idle seconds; moving the
 * pointer across the hero wakes it: left to right sets the frequency, top to bottom the amplitude.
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
    let speed = 0.05;
    // Motion settles a few seconds after the last pointer activity, so nothing moves beside text being read.
    let lastActive = performance.now();

    const loop = () => {
      cur.f += (target.f - cur.f) * 0.07;
      cur.a += (target.a - cur.a) * 0.07;
      const idle = performance.now() - lastActive > 4000;
      speed += ((idle ? 0 : 0.05) - speed) * 0.04;
      phase -= speed;
      pathRef.current?.setAttribute("d", trace(cur.f, cur.a, phase, currentShape()));
      if (++frame % 8 === 0) setReadout({ f: cur.f, a: cur.a });
      // Fully settled: stop the loop until the pointer wakes it.
      if (idle && speed < 0.0008 && Math.abs(target.f - cur.f) < 0.01 && Math.abs(target.a - cur.a) < 0.005) {
        speed = 0;
        setReadout({ f: target.f, a: target.a });
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    // A persona change redraws the trace in its new shape, even when settled
    const themeWatch = new MutationObserver(() => {
      lastActive = performance.now();
      if (!raf && visible) raf = requestAnimationFrame(loop);
      else pathRef.current?.setAttribute("d", trace(cur.f, cur.a, phase, currentShape()));
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const wake = () => {
      lastActive = performance.now();
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };
    let visible = false;

    const onMove = (e: PointerEvent) => {
      wake();
      const r = area.getBoundingClientRect();
      target.f = 0.8 + ((e.clientX - r.left) / r.width) * 4.2;
      target.a = 0.95 - ((e.clientY - r.top) / r.height) * 0.8;
    };
    const onLeave = () => {
      wake();
      target.f = 2;
      target.a = 0.45;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      raf = visible ? requestAnimationFrame(loop) : 0;
    });
    io.observe(box);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      themeWatch.disconnect();
      io.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={boxRef} aria-hidden="true" className="relative mt-4">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="wave block w-full h-14 md:h-[4.5rem] overflow-visible">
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
        <span className="only-datasheet">
          CH1 · {readout.f.toFixed(1)} Hz · {readout.a.toFixed(2)} V
        </span>
        <span className="only-night-shift">Pager · {Math.round(readout.f * 30)} bpm · all quiet</span>
        <span className="only-blueprint">CLK · {readout.f.toFixed(1)} Hz · 5.00 V</span>
      </p>
    </div>
  );
}
