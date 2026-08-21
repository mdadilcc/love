import React, { useState, useEffect } from "react";
import { Sparkles, Clock, Flame } from "lucide-react";

export default function DropCountdown() {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 22, seconds: 48 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-canvas-surface border-y border-line-hairline py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent-primary text-canvas-base rounded-full">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono uppercase font-bold text-accent-primary">
                Limited Release Window
              </span>
              <span className="text-xs font-mono bg-accent-secondary/20 text-ink-primary px-2 py-0.5 rounded-full">
                84% Reserved
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-bold text-ink-primary">
              Capsule 01: "The Avant-Garde Velvet Hound" closes soon
            </h4>
          </div>
        </div>

        {/* Ticker Timer */}
        <div className="flex items-center space-x-3 font-mono text-ink-primary">
          <div className="bg-canvas-base border border-line-hairline px-3 py-2 rounded-xl text-center shadow-warm-sm">
            <span className="block text-lg sm:text-xl font-bold">{String(timeLeft.hours).padStart(2, "0")}</span>
            <span className="text-[10px] text-ink-muted uppercase">Hours</span>
          </div>
          <span className="text-lg font-bold text-ink-muted">:</span>
          <div className="bg-canvas-base border border-line-hairline px-3 py-2 rounded-xl text-center shadow-warm-sm">
            <span className="block text-lg sm:text-xl font-bold">{String(timeLeft.minutes).padStart(2, "0")}</span>
            <span className="text-[10px] text-ink-muted uppercase">Mins</span>
          </div>
          <span className="text-lg font-bold text-ink-muted">:</span>
          <div className="bg-canvas-base border border-line-hairline px-3 py-2 rounded-xl text-center shadow-warm-sm">
            <span className="block text-lg sm:text-xl font-bold text-accent-primary">{String(timeLeft.seconds).padStart(2, "0")}</span>
            <span className="text-[10px] text-ink-muted uppercase">Secs</span>
          </div>
        </div>
      </div>
    </div>
  );
}
