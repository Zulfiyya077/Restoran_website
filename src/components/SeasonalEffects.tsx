"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { seasonFromBakuDate, seasonFromSearch, seasonLabel, type Season } from "@/lib/season";
import { startSeasonalScene } from "@/lib/seasonal-scene";

const STORAGE_KEY = "quzetti-season-effect";
const TOGGLE_EVENT = "quzetti-season-toggle";

function currentSeason(): Season {
  return seasonFromSearch(window.location.search) ?? seasonFromBakuDate();
}

function subscribeSeason(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function subscribeEnabled(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(TOGGLE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(TOGGLE_EVENT, onChange);
  };
}

function readEnabled(): boolean {
  // The on-screen toggle is commented out: the scene always follows Baku time.
  return true;
}

function writeEnabled(enabled: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(TOGGLE_EVENT));
}

export default function SeasonalEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const season = useSyncExternalStore(subscribeSeason, currentSeason, (): Season => "qis");
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const enabled = useSyncExternalStore(subscribeEnabled, readEnabled, () => true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !mounted || reducedMotion) return;

    const scene = startSeasonalScene(canvas, season);
    scene.setEnabled(enabled);
    return () => scene.destroy();
  }, [season, reducedMotion, mounted, enabled]);

  if (!mounted) return null;

  return (
    <>
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-30 block h-full w-full max-w-[100vw] overflow-hidden"
          aria-hidden
        />
      )}
      {/* Fəsli düymə gizlədildi — fəsli Bakı vaxtına görə özü dəyişir. */}
      {false && (
        <button
          type="button"
          onClick={() => writeEnabled(!enabled)}
          aria-pressed={enabled && !reducedMotion}
          className="fixed bottom-24 right-5 z-40 rounded-full border border-quzetti-gold/40 bg-quzetti-green/85 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-quzetti-gold shadow-lg backdrop-blur-md hover:border-quzetti-gold hover:bg-quzetti-green"
        >
          {reducedMotion || !enabled
            ? `${seasonLabel(season)} animasiyasını aç`
            : `${seasonLabel(season)} animasiyasını söndür`}
        </button>
      )}
    </>
  );
}
