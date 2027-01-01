"use client";

import { useReducedMotion } from "framer-motion";

export type DrinkFXKind = "tea" | "cola" | "sparkle" | "foam";

export default function DrinkFX({ kind }: { kind?: DrinkFXKind }) {
  const reduced = useReducedMotion();
  if (!kind || reduced) return null;

  if (kind === "tea") {
    return (
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="absolute bottom-[38%] left-1/2 h-20 w-10 rounded-full bg-white/25 blur-md"
            style={{
              animation: `quzetti-steam 3.2s ${i * 0.55}s ease-out infinite`,
              marginLeft: `${(i - 1.5) * 16}px`,
            }}
          />
        ))}
      </div>
    );
  }

  const bubbles = kind === "foam" ? 10 : 16;
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden>
      {Array.from({ length: bubbles }, (_, i) => (
        <span
          key={i}
          className="absolute bottom-5 rounded-full bg-white/70"
          style={{
            left: `${10 + ((i * 13) % 78)}%`,
            width: kind === "foam" ? 11 : 6 + (i % 4),
            height: kind === "foam" ? 11 : 6 + (i % 4),
            animation: `quzetti-bubble ${2.2 + (i % 5) * 0.3}s ${i * 0.14}s ease-in infinite`,
          }}
        />
      ))}
    </div>
  );
}
