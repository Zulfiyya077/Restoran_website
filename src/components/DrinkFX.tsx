"use client";

import { useReducedMotion } from "framer-motion";

export type DrinkFXKind = "tea" | "cola" | "maxito" | "sparkle" | "foam";

export default function DrinkFX({ kind }: { kind?: DrinkFXKind }) {
  const reduced = useReducedMotion();
  if (!kind || reduced) return null;

  if (kind === "tea") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute bottom-[42%] left-1/2 h-16 w-8 rounded-full bg-white/20 blur-md"
            style={{
              animation: `quzetti-steam 3.4s ${i * 0.7}s ease-out infinite`,
              marginLeft: `${(i - 1) * 18}px`,
            }}
          />
        ))}
      </div>
    );
  }

  const bubbles = kind === "foam" ? 8 : 14;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: bubbles }, (_, i) => (
        <span
          key={i}
          className="absolute bottom-6 rounded-full bg-white/50"
          style={{
            left: `${8 + ((i * 17) % 84)}%`,
            width: kind === "foam" ? 10 : 5 + (i % 4),
            height: kind === "foam" ? 10 : 5 + (i % 4),
            animation: `quzetti-bubble ${2.4 + (i % 5) * 0.35}s ${i * 0.18}s ease-in infinite`,
          }}
        />
      ))}
    </div>
  );
}
