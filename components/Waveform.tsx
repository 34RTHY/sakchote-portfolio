"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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

const ROUNDS = 3;
const HOLD_MS = 900;
/** How close the trace must be to the target, per round: frequency in Hz, amplitude in volts. */
const TOLERANCE = [
  { f: 0.3, a: 0.09 },
  { f: 0.22, a: 0.07 },
  { f: 0.16, a: 0.05 },
];

type Game = { status: "off" | "play" | "done"; round: number; hold: number; seconds: number };

/**
 * The hero's signal trace. It plays on load and settles still after a few idle seconds; moving the
 * pointer across the hero wakes it: left to right sets the frequency, top to bottom the amplitude.
 *
 * Clicking the readout starts "signal lock": a ghost wave appears, and the player steers the trace
 * onto it and holds. Three locks end the round. It never starts on its own.
 */
export default function Waveform() {
  const pathRef = useRef<SVGPathElement>(null);
  const ghostRef = useRef<SVGPathElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [readout, setReadout] = useState({ f: 2, a: 0.45 });
  const [canPlay, setCanPlay] = useState(false);
  const [game, setGame] = useState<Game>({ status: "off", round: 0, hold: 0, seconds: 0 });
  const [flash, setFlash] = useState<string | null>(null);
  // Live game state for the animation loop, which must not wait for React renders
  const live = useRef({ on: false, round: 0, goal: { f: 2, a: 0.45 }, holdStart: 0, startedAt: 0 });
  const wakeRef = useRef<() => void>(() => {});

  function newGoal(from: { f: number; a: number }) {
    for (;;) {
      const goal = { f: 1.2 + Math.random() * 3.4, a: 0.25 + Math.random() * 0.65 };
      if (Math.abs(goal.f - from.f) > 0.8 || Math.abs(goal.a - from.a) > 0.2) return goal;
    }
  }

  function start() {
    live.current = { on: true, round: 0, goal: newGoal(readout), holdStart: 0, startedAt: performance.now() };
    setGame({ status: "play", round: 0, hold: 0, seconds: 0 });
    wakeRef.current();
  }

  function stop() {
    live.current.on = false;
    ghostRef.current?.setAttribute("d", "");
    setGame({ status: "off", round: 0, hold: 0, seconds: 0 });
  }

  useEffect(() => {
    const box = boxRef.current;
    const area = box?.closest("section") as HTMLElement | null;
    if (!box || !area) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The game is steered with a mouse, so it is only offered where one exists
    setCanPlay(window.matchMedia("(hover: hover) and (pointer: fine)").matches);

    const target = { f: 2, a: 0.45 };
    const cur = { ...target };
    let phase = 0;
    let raf = 0;
    let frame = 0;
    let speed = 0.05;
    // Motion settles a few seconds after the last pointer activity, so nothing moves beside text being read.
    let lastActive = performance.now();
    let visible = false;

    const loop = () => {
      const g = live.current;
      const now = performance.now();
      if (g.on) lastActive = now;
      cur.f += (target.f - cur.f) * 0.07;
      cur.a += (target.a - cur.a) * 0.07;
      const idle = now - lastActive > 4000;
      speed += ((idle ? 0 : 0.05) - speed) * 0.04;
      phase -= speed;
      const shape = currentShape();
      pathRef.current?.setAttribute("d", trace(cur.f, cur.a, phase, shape));

      if (g.on) {
        ghostRef.current?.setAttribute("d", trace(g.goal.f, g.goal.a, phase, shape));
        const tol = TOLERANCE[g.round];
        const matched = Math.abs(cur.f - g.goal.f) < tol.f && Math.abs(cur.a - g.goal.a) < tol.a;
        if (!matched) g.holdStart = 0;
        else if (!g.holdStart) g.holdStart = now;
        const hold = g.holdStart ? Math.min(1, (now - g.holdStart) / HOLD_MS) : 0;
        if (hold >= 1) {
          g.round += 1;
          g.holdStart = 0;
          if (g.round >= ROUNDS) {
            g.on = false;
            ghostRef.current?.setAttribute("d", "");
            const seconds = (now - g.startedAt) / 1000;
            setGame({ status: "done", round: ROUNDS, hold: 0, seconds });
            setFlash(`All ${ROUNDS} locked in ${seconds.toFixed(1)} s`);
          } else {
            g.goal = newGoal(cur);
            setGame({ status: "play", round: g.round, hold: 0, seconds: 0 });
            setFlash(`Signal locked ${g.round}/${ROUNDS}`);
          }
          window.setTimeout(() => setFlash(null), 1900);
        } else if (frame % 4 === 0) {
          setGame((s) => (s.status === "play" ? { ...s, hold } : s));
        }
      }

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
    const wake = () => {
      lastActive = performance.now();
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };
    wakeRef.current = wake;

    // A persona change redraws the trace in its new shape, even when settled
    const themeWatch = new MutationObserver(() => {
      if (!raf && visible) wake();
      else pathRef.current?.setAttribute("d", trace(cur.f, cur.a, phase, currentShape()));
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const onMove = (e: PointerEvent) => {
      wake();
      const r = area.getBoundingClientRect();
      target.f = 0.8 + ((e.clientX - r.left) / r.width) * 4.2;
      target.a = 0.95 - ((e.clientY - r.top) / r.height) * 0.8;
    };
    const onLeave = () => {
      wake();
      if (live.current.on) return; // keep the player's last position during a game
      target.f = 2;
      target.a = 0.45;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && live.current.on) stop();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      raf = visible ? requestAnimationFrame(loop) : 0;
      if (!visible && live.current.on) stop(); // scrolling away ends the game
    });
    io.observe(box);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      themeWatch.disconnect();
      io.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playing = game.status === "play";

  return (
    <div ref={boxRef} className="relative mt-4">
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="block w-full h-14 md:h-[4.5rem] overflow-visible"
      >
        <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="var(--hair)" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="4 6" />
        <path
          ref={ghostRef}
          fill="none"
          stroke="var(--ink)"
          strokeOpacity={0.35 + game.hold * 0.5}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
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

      <div className="absolute right-0 -top-1 flex items-center gap-3 label num !text-[0.7rem]">
        {playing ? (
          <>
            <span className="text-ink">
              Lock {game.round + 1}/{ROUNDS} · match the ghost wave and hold
            </span>
            <span aria-hidden="true" className="block w-16 h-1.5 bg-hair">
              <span className="block h-full bg-accent" style={{ width: `${game.hold * 100}%` }} />
            </span>
            <button type="button" onClick={stop} className="readout-btn">
              Quit
            </button>
          </>
        ) : (
          <>
            <span aria-hidden="true">
              <span className="only-datasheet">
                CH1 · {readout.f.toFixed(1)} Hz · {readout.a.toFixed(2)} V
              </span>
              <span className="only-night-shift">Pager · {Math.round(readout.f * 30)} bpm · all quiet</span>
              <span className="only-blueprint">CLK · {readout.f.toFixed(1)} Hz · 5.00 V</span>
            </span>
            {canPlay && (
              <button type="button" onClick={start} className="readout-btn" aria-label="Play signal lock, a short mouse game">
                {game.status === "done" ? `${game.seconds.toFixed(1)} s · again` : "Play"}
              </button>
            )}
          </>
        )}
      </div>

      <span aria-live="polite" className="sr-only">
        {flash ?? ""}
      </span>
      {flash &&
        createPortal(
          <div aria-hidden="true" className="toast">
            <span className="label !text-current opacity-80 block">Signal lock</span>
            <span className="cond text-2xl">{flash}</span>
          </div>,
          document.body
        )}
    </div>
  );
}
