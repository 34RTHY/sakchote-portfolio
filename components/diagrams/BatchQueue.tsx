"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A small simulation of the delete worker's queue from the Agoda case study: a dispatcher inserts
 * batch rows, worker loops on two pods claim them with SKIP LOCKED, a rate-limited downstream
 * answers 429, the rate controller backs off, a pod dies and the sweeper fails its stuck rows.
 * It is a model of the design described in the text, not live data.
 */

const N = 48;
const TICK_MS = 230;

type CellState = "none" | "pending" | "run" | "done" | "rej" | "swept";
type Cell = { s: CellState; by?: "A" | "B" };
type Loop = { id: string; pod: "A" | "B"; batch: number | null; left: number };
type Sim = {
  t: number;
  inserted: number;
  cells: Cell[];
  loops: Loop[];
  podB: "up" | "dead" | "new";
  deadFor: number;
  throttle: boolean;
  throttleLeft: number;
  tokens: number;
  pace: number;
  clean: number;
  flash: boolean;
  note: string;
  autoThrottled: boolean;
  autoKilled: boolean;
  done: boolean;
};

const fresh = (): Sim => ({
  t: 0,
  inserted: 0,
  cells: Array.from({ length: N }, () => ({ s: "none" as CellState })),
  loops: [
    { id: "A1", pod: "A", batch: null, left: 0 },
    { id: "A2", pod: "A", batch: null, left: 0 },
    { id: "B1", pod: "B", batch: null, left: 0 },
    { id: "B2", pod: "B", batch: null, left: 0 },
  ],
  podB: "up",
  deadFor: 0,
  throttle: false,
  throttleLeft: 0,
  tokens: 2,
  pace: 4,
  clean: 0,
  flash: false,
  note: "A job arrives. The dispatcher inserts its batch rows in a fixed order.",
  autoThrottled: false,
  autoKilled: false,
  done: false,
});

const resolved = (s: Sim) => s.cells.filter((c) => c.s === "done" || c.s === "rej" || c.s === "swept").length;

function kill(s: Sim): Sim {
  if (s.done || s.podB === "dead") return s;
  return { ...s, podB: "dead", deadFor: 0, note: "Pod B is killed mid-batch. Its rows are left RUNNING." };
}

function step(prev: Sim): Sim {
  if (prev.done) return prev;
  let s: Sim = { ...prev, t: prev.t + 1, cells: prev.cells.map((c) => ({ ...c })), loops: prev.loops.map((l) => ({ ...l })), flash: false };

  // The scripted story, for a visitor who only watches
  const r = resolved(s);
  if (!s.autoThrottled && r >= 10) {
    s = { ...s, autoThrottled: true, throttle: true, throttleLeft: 16, tokens: 1 };
  }
  if (!s.autoKilled && r >= 30 && !s.throttle) s = { ...kill(s), autoKilled: true };

  // 1. Dispatcher: idempotent inserts, always in the same order
  if (s.inserted < N) {
    const upTo = Math.min(N, s.inserted + 6);
    for (let i = s.inserted; i < upTo; i++) s.cells[i].s = "pending";
    s.inserted = upTo;
  }

  // 2. Downstream rate limit
  if (s.throttle) {
    s.tokens = Math.min(2, s.tokens + 0.34);
    if (s.throttleLeft > 0 && --s.throttleLeft === 0) {
      s.throttle = false;
      s.note = "Downstream recovers. Clean answers let the claim rate climb back.";
    }
  }

  // 3. Running batches finish
  let saw429 = false;
  for (const l of s.loops) {
    if (l.batch === null || (l.pod === "B" && s.podB === "dead")) continue;
    if (--l.left > 0) continue;
    if (s.throttle && s.tokens < 1) {
      s.cells[l.batch].s = "rej";
      saw429 = true;
    } else {
      if (s.throttle) s.tokens -= 1;
      s.cells[l.batch].s = "done";
    }
    l.batch = null;
  }

  // 4. Rate controller: halve on a 429, add one after a run of clean ticks
  if (saw429) {
    s.flash = true;
    s.clean = 0;
    if (s.pace > 1) s.pace = Math.max(1, Math.floor(s.pace / 2));
    s.note = "Downstream answers 429. The rate controller halves the claim rate.";
  } else if (++s.clean >= 4 && s.pace < 4) {
    s.pace += 1;
    s.clean = 0;
  }

  // 5. A dead pod: the sweeper fails its stuck rows, then a new pod starts
  if (s.podB === "dead") {
    s.deadFor += 1;
    if (s.deadFor === 9) {
      for (const l of s.loops) {
        if (l.pod === "B" && l.batch !== null) {
          s.cells[l.batch].s = "swept";
          l.batch = null;
        }
      }
      s.note = "The sweeper fails rows stuck RUNNING past the timeout.";
    }
    if (s.deadFor === 15) {
      s.podB = "new";
      s.note = "A new pod starts and claims the next rows. Nothing was sent twice.";
    }
  }

  // 6. Claims: each idle loop takes the lowest pending row; SKIP LOCKED means never the same one
  let allowed = s.pace;
  for (const l of s.loops) {
    if (allowed === 0) break;
    if (l.batch !== null || (l.pod === "B" && s.podB === "dead")) continue;
    const next = s.cells.findIndex((c) => c.s === "pending");
    if (next === -1) break;
    s.cells[next] = { s: "run", by: l.pod };
    l.batch = next;
    l.left = 3 + ((next * 7) % 3);
    allowed -= 1;
  }
  if (s.t === 4) s.note = "Loops on both pods claim different rows: SELECT ... FOR UPDATE SKIP LOCKED.";

  if (s.inserted === N && resolved(s) === N) {
    const count = (k: CellState) => s.cells.filter((c) => c.s === k).length;
    s.done = true;
    s.note = `Job finished: ${count("done")} sent, ${count("rej")} rejected with 429, ${count("swept")} swept. None sent twice.`;
  }
  return s;
}

const LEGEND: [CellState, string][] = [
  ["pending", "Pending"],
  ["run", "Running"],
  ["done", "Sent"],
  ["rej", "Rejected (429)"],
  ["swept", "Swept"],
];

export default function BatchQueue() {
  const [sim, setSim] = useState<Sim>(fresh);
  const [running, setRunning] = useState(false);
  const [reduced, setReduced] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Runs while on screen; pauses when scrolled away. Visitors who prefer less motion step it by hand.
  useEffect(() => {
    const prefersLess = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(prefersLess);
    if (prefersLess || !box.current) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.35 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running || sim.done) return;
    const id = window.setInterval(() => setSim(step), TICK_MS);
    return () => window.clearInterval(id);
  }, [running, sim.done]);

  const count = (k: CellState) => sim.cells.filter((c) => c.s === k).length;
  const pods: ("A" | "B")[] = ["A", "B"];

  return (
    <div ref={box} className="qd flip">
      <div className="qd-bar">
        <span className="slab stamp text-sm md:text-base">Delete worker queue</span>
        <span className="qd-controls">
          {reduced && !sim.done && (
            <button type="button" className="qd-btn" onClick={() => setSim(step)}>
              Step
            </button>
          )}
          <button type="button" className="qd-btn" onClick={() => setSim(kill)} disabled={sim.done || sim.podB === "dead"}>
            Kill pod B
          </button>
          <button
            type="button"
            className="qd-btn"
            aria-pressed={sim.throttle}
            onClick={() => setSim((s) => (s.done ? s : { ...s, throttle: !s.throttle, throttleLeft: 0, tokens: 1, autoThrottled: true }))}
            disabled={sim.done}
          >
            {sim.throttle ? "Lift rate limit" : "Rate-limit downstream"}
          </button>
          <button type="button" className="qd-btn" onClick={() => setSim(fresh())}>
            Replay
          </button>
        </span>
      </div>

      <div className="qd-grid">
        {/* Dispatcher */}
        <div className="qd-col">
          <p className="label">1 Dispatcher</p>
          <p className="qd-big num">
            {sim.inserted}
            <span className="qd-of">/{N}</span>
          </p>
          <p className="text-sm leading-snug">batch rows inserted, 20 images each, always in the same order.</p>
        </div>

        {/* Batch table */}
        <div className="qd-col">
          <p className="label">2 Batch table in Postgres</p>
          <div className="qd-cells" role="img" aria-label={`${count("done")} sent, ${count("run")} running, ${count("pending")} pending, ${count("rej")} rejected, ${count("swept")} swept`}>
            {sim.cells.map((c, i) => (
              <span key={i} className={`qd-cell ${c.s} ${c.s === "run" && c.by === "B" && sim.podB === "dead" ? "stuck" : ""}`}>
                {c.s === "run" ? c.by : c.s === "swept" ? "×" : ""}
              </span>
            ))}
          </div>
          <ul className="qd-legend">
            {LEGEND.map(([k, label]) => (
              <li key={k}>
                <span className={`qd-cell ${k}`} aria-hidden="true">
                  {k === "swept" ? "×" : ""}
                </span>
                {label} <span className="num font-bold">{count(k)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Workers and downstream */}
        <div className="qd-col">
          <p className="label">3 Worker loops</p>
          <div className="qd-pods">
            {pods.map((pod) => {
              const dead = pod === "B" && sim.podB === "dead";
              return (
                <div key={pod} className={`qd-pod ${dead ? "dead" : ""}`}>
                  <p className="stamp text-[0.7rem]">
                    Pod {pod}
                    {pod === "B" && sim.podB !== "up" && <span className="qd-podstate">{dead ? "killed" : "new"}</span>}
                  </p>
                  {sim.loops
                    .filter((l) => l.pod === pod)
                    .map((l) => (
                      <p key={l.id} className="num text-sm">
                        {l.batch === null ? <span className="text-ink-2">idle</span> : <>row {String(l.batch + 1).padStart(2, "0")}</>}
                      </p>
                    ))}
                </div>
              );
            })}
          </div>
          <p className="label mt-4">4 Downstream service</p>
          <p className={`qd-down ${sim.flash ? "hit" : ""}`}>
            <span className="stamp text-sm">{sim.throttle ? "429 rate limited" : "200 ok"}</span>
          </p>
          <p className="text-sm mt-3 flex items-center gap-2">
            Claim rate
            <span className="qd-pace" aria-label={`${sim.pace} of 4`}>
              {[1, 2, 3, 4].map((k) => (
                <i key={k} className={k <= sim.pace ? "on" : ""} />
              ))}
            </span>
          </p>
        </div>
      </div>

      <p className="qd-note" aria-live="off">
        {sim.note}
      </p>
    </div>
  );
}
