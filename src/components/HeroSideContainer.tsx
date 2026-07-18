"use client";

import { useEffect, useRef, useState } from "react";

// ---------------------------------------------------------------------------
// Small helper: ping-pongs a number between 0 and `max` at a given speed.
// Returns the live value so a component can just consume it.
// ---------------------------------------------------------------------------
function usePingPong(max: number, speedPerSecond: number, startAt = 0) {
  const [value, setValue] = useState(startAt);
  const directionRef = useRef<1 | -1>(1);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);

  useEffect(() => {
    const tick = (ts: number) => {
      if (lastTsRef.current == null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;

      setValue((prev) => {
        let next = prev + directionRef.current * speedPerSecond * dt;

        if (next >= max) {
          next = max;
          directionRef.current = -1;
        } else if (next <= 0) {
          next = 0;
          directionRef.current = 1;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [max, speedPerSecond]);

  return value;
}

// ---------------------------------------------------------------------------
// Container 1 — Live Queue
// ---------------------------------------------------------------------------
function LiveQueueCard() {
  const people = usePingPong(12, 2.4); // 0 -> 12 -> 0, ~5s each way
  const waitMinutes = usePingPong(18, 3.6); // 0 -> 18 -> 0, tracks people roughly
  const [liveOn, setLiveOn] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setLiveOn((prev) => !prev), 700);
    return () => clearInterval(id);
  }, []);

  const peopleRounded = Math.round(people);
  const waitRounded = Math.round(waitMinutes);
  const progressPct = (people / 12) * 100;

  return (
    <div className="relative w-[280px] rounded-2xl bg-white px-6 py-5 shadow-[0_20px_45px_-15px_rgba(30,41,59,0.25)]">
      <div className="flex items-center gap-2">
        <span
          className="h-2 w-2 rounded-full bg-[#00C950] transition-opacity duration-300"
          style={{ opacity: liveOn ? 1 : 0.15 }}
        />
        <span className="text-[11px] font-semibold tracking-wide text-slate-500">
          LIVE QUEUE
        </span>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-4xl font-extrabold leading-none text-slate-900 tabular-nums">
          {peopleRounded}
        </span>
        <span className="text-base text-slate-400">people</span>
      </div>

      <div className="mt-2 text-lg font-semibold text-primary tabular-nums">
        +{waitRounded} min wait
      </div>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-150 ease-linear"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Container 2 — Occupancy
// ---------------------------------------------------------------------------
function OccupancyCard() {
  const occupancy = usePingPong(76, 9); // 0 -> 76 -> 0
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let raf: number;
    const spin = () => {
      setRotation((prev) => (prev + 1.2) % 360);
      raf = requestAnimationFrame(spin);
    };
    raf = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(raf);
  }, []);

  const occupancyRounded = Math.round(occupancy);
  const progressPct = (occupancy / 76) * 100;

  // dashed ring geometry
  const size = 56;
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative w-[280px] rounded-2xl bg-white px-6 py-5 shadow-[0_20px_45px_-15px_rgba(30,41,59,0.25)]">
      <span className="text-[11px] font-semibold tracking-wide text-slate-500">
        OCCUPANCY
      </span>

      <div className="mt-3 flex items-center justify-between">
        <div>
          <div className="text-2xl font-extrabold leading-none text-slate-900">
            Busy
          </div>
          <div className="mt-2 text-3xl font-extrabold text-primary tabular-nums">
            {occupancyRounded}%
          </div>
        </div>

        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#75B3FF"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference * 0.62} ${circumference * 0.38}`}
          />
        </svg>
      </div>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-[#FF8904] transition-[width] duration-150 ease-linear"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Wrapper — stacks both cards vertically, centered
// ---------------------------------------------------------------------------
export default function HeroSideContainer() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden py-16">
      <div className="flex flex-col gap-5">
        <LiveQueueCard />
        <OccupancyCard />
      </div>
    </div>
  );
}
