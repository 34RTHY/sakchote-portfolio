"use client";

import { useEffect, useState } from "react";

/** Night shift only: the current time in Bangkok, where the pager would ring. */
export default function NightClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="night-clock num text-xs font-semibold shrink-0">
      <span className="text-accent">{time}</span> BKK · on call
    </span>
  );
}
