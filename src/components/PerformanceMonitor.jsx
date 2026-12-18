import React, { useEffect, useRef } from "react";

const TIER_LABELS = ["Full", "Reduced (Snow 50%)", "Minimal (No Twinkle)"];

/**
 * Adaptive Quality Controller & Optional ?debug FPS Counter:
 * - Samples 60-frame windows via requestAnimationFrame (skips hidden tabs & tab-switch spikes).
 * - If avg frame time > 24ms:
 *     Tier 1 (.perf-low): halves snow count, disables sparkle trail & glow pulses
 *     Tier 2 (.perf-ultra-low): also pauses tree/garland light twinkle
 * - Renders a tiny live FPS readout ONLY when `?debug` is in the URL (DOM refs, zero React re-renders).
 */
const PerformanceMonitor = React.memo(function PerformanceMonitor({
  onQualityTierChange,
}) {
  const showDebug =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).has("debug");

  const fpsRef = useRef(null);
  const msRef = useRef(null);
  const tierRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches && !showDebug) return undefined;

    let rafId = null;
    let lastTime = performance.now();
    let frameCount = 0;
    let totalMs = 0;
    let tier = 0;
    let warmupFrames = 30; // Let initial mount settle before judging

    const applyTier = (nextTier) => {
      tier = nextTier;
      const root = document.documentElement;
      root.classList.toggle("perf-low", tier >= 1);
      root.classList.toggle("perf-ultra-low", tier >= 2);
      onQualityTierChange?.(tier);
      if (tierRef.current) {
        tierRef.current.textContent = TIER_LABELS[tier] || "Full";
      }
    };

    const tick = (now) => {
      const rawDt = now - lastTime;
      lastTime = now;

      if (!document.hidden && rawDt > 0 && rawDt < 120) {
        if (warmupFrames > 0) {
          warmupFrames--;
        } else {
          frameCount++;
          totalMs += rawDt;

          if (frameCount >= 60) {
            const avgMs = totalMs / frameCount;
            const fps = Math.min(120, Math.round(1000 / Math.max(avgMs, 1)));

            if (fpsRef.current) fpsRef.current.textContent = `${fps} fps`;
            if (msRef.current) msRef.current.textContent = `${avgMs.toFixed(1)} ms`;

            if (avgMs > 24 && tier < 2 && !mq.matches) {
              applyTier(tier + 1);
            }

            frameCount = 0;
            totalMs = 0;
          }
        }
      }

      // If we hit max degradation and debug HUD is off, stop polling to save CPU
      if (tier >= 2 && !showDebug) {
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("perf-low", "perf-ultra-low");
    };
  }, [onQualityTierChange, showDebug]);

  if (!showDebug) return null;

  return (
    <div className="fps-debug-hud" role="status" aria-live="off">
      <strong ref={fpsRef}>60 fps</strong>
      <span ref={msRef}>16.7 ms</span>
      <span ref={tierRef}>{TIER_LABELS[0]}</span>
    </div>
  );
});

export default PerformanceMonitor;
