"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  complete: boolean;
}

interface CountdownLabels {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  complete: string;
}

const defaultLabels: CountdownLabels = {
  days: "days",
  hours: "hours",
  minutes: "min",
  seconds: "sec",
  complete: "The eclipse has passed.",
};

function remainingUntil(target: number, now: number): Remaining {
  const difference = target - now;
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, complete: true };
  }
  const seconds = Math.floor(difference / 1000);
  return {
    days: Math.floor(seconds / 86_400),
    hours: Math.floor((seconds % 86_400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
    complete: false,
  };
}

const listeners = new Set<() => void>();
let currentTime = 0;
let timer: ReturnType<typeof setInterval> | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    currentTime = Date.now();
    timer = setInterval(() => {
      currentTime = Date.now();
      for (const subscriber of listeners) {
        subscriber();
      }
    }, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  };
}

function getSnapshot() {
  return currentTime;
}

function getServerSnapshot() {
  return 0;
}

/**
 * A live countdown to the instant of greatest eclipse.
 *
 * The target is fixed in UTC so the countdown reads the same everywhere.
 */
export function Countdown({
  target,
  className,
  labels = defaultLabels,
}: {
  target: string;
  className?: string;
  labels?: CountdownLabels;
}) {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const remaining =
    now === 0 ? null : remainingUntil(new Date(target).getTime(), now);

  if (!remaining) {
    return (
      <div className={cn(className, "countdown-skeleton")} aria-hidden>
        <div>
          <div className="skeleton-number" />
          <div className="skeleton-label" style={{ width: "32px" }} />
        </div>
        <div>
          <div className="skeleton-number" />
          <div className="skeleton-label" style={{ width: "36px" }} />
        </div>
        <div>
          <div className="skeleton-number" />
          <div className="skeleton-label" style={{ width: "40px" }} />
        </div>
        <div>
          <div className="skeleton-number" />
          <div className="skeleton-label" style={{ width: "40px" }} />
        </div>
      </div>
    );
  }

  if (remaining.complete) {
    return <p className={className}>{labels.complete}</p>;
  }

  const units: Array<{ key: keyof Omit<Remaining, "complete">; label: string }> = [
    { key: "days", label: labels.days },
    { key: "hours", label: labels.hours },
    { key: "minutes", label: labels.minutes },
    { key: "seconds", label: labels.seconds },
  ];

  return (
    <div className={className}>
      <div className="flex items-end gap-5 sm:gap-7">
        {units.map(({ key, label }) => (
          <div key={key} className="flex flex-col items-center">
            <span className="font-display text-4xl font-semibold tabular-nums tracking-tight text-ivory sm:text-5xl">
              {String(remaining[key]).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ivory/50">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
