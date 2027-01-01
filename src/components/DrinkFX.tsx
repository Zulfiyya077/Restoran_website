"use client";

import { useReducedMotion } from "framer-motion";

export type DrinkFXKind = "tea" | "cola" | "maxito" | "sparkle" | "foam";

function MintLeaf({ className, delay }: { className?: string; delay: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      style={{ animationDelay: delay }}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M10 32c3-14 14-24 32-28-8 11-6 22-10 34-5-11-10-8-22-6z"
      />
      <path
        d="M40 6c-9 9-13 18-16 32"
        fill="none"
        stroke="#14532d"
        strokeWidth="1.6"
        opacity="0.5"
      />
    </svg>
  );
}

export default function DrinkFX({ kind }: { kind?: DrinkFXKind }) {
  const reduced = useReducedMotion();
  if (!kind) return null;

  if (kind === "maxito") {
    return (
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden>
        <span className="quzetti-maxito-shimmer absolute inset-x-[22%] top-[12%] h-[72%] rounded-[2.5rem]" />
        {!reduced &&
          Array.from({ length: 18 }, (_, i) => (
            <span
              key={i}
              className="quzetti-maxito-bubble absolute rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.7)]"
              style={{
                left: `${32 + ((i * 11) % 36)}%`,
                bottom: `${10 + (i % 5) * 6}%`,
                width: 5 + (i % 5) * 2,
                height: 5 + (i % 5) * 2,
                animationDuration: `${2.1 + (i % 6) * 0.28}s`,
                animationDelay: `${i * 0.12}s`,
              }}
            />
          ))}
        {!reduced && (
          <>
            <MintLeaf
              delay="0s"
              className="quzetti-maxito-mint absolute left-[12%] top-[14%] h-14 w-14 text-emerald-400/95"
            />
            <MintLeaf
              delay="1.1s"
              className="quzetti-maxito-mint absolute right-[10%] top-[24%] h-11 w-11 text-lime-300/95"
            />
            <MintLeaf
              delay="2s"
              className="quzetti-maxito-mint absolute left-[22%] bottom-[18%] h-10 w-10 text-emerald-300/90"
            />
          </>
        )}
        {!reduced &&
          [0, 1, 2, 3].map((i) => (
            <span
              key={`glint-${i}`}
              className="quzetti-maxito-glint absolute h-2 w-2 rounded-full bg-quzetti-gold"
              style={{
                left: `${30 + i * 14}%`,
                top: `${22 + (i % 2) * 18}%`,
                animationDelay: `${i * 0.7}s`,
              }}
            />
          ))}
      </div>
    );
  }

  if (reduced) return null;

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
