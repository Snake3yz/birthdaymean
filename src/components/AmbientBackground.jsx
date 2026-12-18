import React, { useEffect, useRef } from "react";

const SPRITE_SIZE = 36;
const SPRITE_HALF = SPRITE_SIZE / 2;

/**
 * Pre-renders each flake type (round, 6-point snowflake, gold sparkle) ONCE onto
 * tiny offscreen canvases so the RAF loop uses only drawImage (zero per-frame
 * shadowBlur, gradients, or path building).
 */
function createSnowSprites() {
  const roundCanvas = document.createElement("canvas");
  roundCanvas.width = SPRITE_SIZE;
  roundCanvas.height = SPRITE_SIZE;
  const rCtx = roundCanvas.getContext("2d");
  if (rCtx) {
    rCtx.shadowColor = "rgba(255, 255, 255, 0.92)";
    rCtx.shadowBlur = 7;
    rCtx.fillStyle = "rgba(255, 255, 255, 0.96)";
    rCtx.beginPath();
    rCtx.arc(SPRITE_HALF, SPRITE_HALF, 6.5, 0, Math.PI * 2);
    rCtx.fill();
  }

  const crystalCanvas = document.createElement("canvas");
  crystalCanvas.width = SPRITE_SIZE;
  crystalCanvas.height = SPRITE_SIZE;
  const cCtx = crystalCanvas.getContext("2d");
  if (cCtx) {
    cCtx.translate(SPRITE_HALF, SPRITE_HALF);
    cCtx.shadowColor = "rgba(255, 255, 255, 0.9)";
    cCtx.shadowBlur = 7;
    cCtx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    cCtx.lineWidth = 1.6;
    cCtx.lineCap = "round";
    const arm = 9.5;
    for (let i = 0; i < 6; i++) {
      cCtx.rotate(Math.PI / 3);
      cCtx.beginPath();
      cCtx.moveTo(0, 0);
      cCtx.lineTo(0, -arm);
      const by = -arm * 0.6;
      const bl = arm * 0.36;
      cCtx.moveTo(0, by);
      cCtx.lineTo(-bl * 0.72, by - bl * 0.72);
      cCtx.moveTo(0, by);
      cCtx.lineTo(bl * 0.72, by - bl * 0.72);
      cCtx.stroke();
    }
  }

  const sparkleCanvas = document.createElement("canvas");
  sparkleCanvas.width = SPRITE_SIZE;
  sparkleCanvas.height = SPRITE_SIZE;
  const sCtx = sparkleCanvas.getContext("2d");
  if (sCtx) {
    sCtx.translate(SPRITE_HALF, SPRITE_HALF);
    sCtx.shadowColor = "rgba(242, 212, 151, 0.92)";
    sCtx.shadowBlur = 8;
    sCtx.fillStyle = "#f2d497";
    const s = 9;
    const inner = s * 0.24;
    sCtx.beginPath();
    sCtx.moveTo(0, -s);
    sCtx.quadraticCurveTo(inner, -inner, s, 0);
    sCtx.quadraticCurveTo(inner, inner, 0, s);
    sCtx.quadraticCurveTo(-inner, inner, -s, 0);
    sCtx.quadraticCurveTo(-inner, -inner, 0, -s);
    sCtx.closePath();
    sCtx.fill();
  }

  return { roundCanvas, crystalCanvas, sparkleCanvas };
}

/** Mutates a flake object in place so zero objects are allocated inside the RAF loop. */
function resetFlake(f, width, height, randomY) {
  const layerRoll = Math.random();
  const layer = layerRoll < 0.44 ? 0 : layerRoll < 0.8 ? 1 : 2;

  f.x = Math.random() * width;
  f.y = randomY ? Math.random() * height : -18 - Math.random() * 36;
  f.layer = layer;
  f.size =
    layer === 0
      ? 2.2 + Math.random() * 1.4
      : layer === 1
        ? 3.8 + Math.random() * 1.7
        : 5.6 + Math.random() * 2.1;
  f.speedY =
    layer === 0
      ? 0.36 + Math.random() * 0.26
      : layer === 1
        ? 0.74 + Math.random() * 0.36
        : 1.24 + Math.random() * 0.5;
  f.windX = 0.1 + layer * 0.09 + Math.random() * 0.11;
  f.swayPhase = Math.random() * Math.PI * 2;
  f.swaySpeed = 0.008 + Math.random() * 0.011;
  f.swayAmp = 0.26 + layer * 0.18 + Math.random() * 0.22;
  f.rotation = Math.random() * Math.PI * 2;
  f.rotSpeed = (Math.random() - 0.5) * 0.014;
  f.twinklePhase = Math.random() * Math.PI * 2;
  f.twinkleSpeed = 0.03 + Math.random() * 0.022;
  f.baseAlpha =
    layer === 0
      ? 0.5 + Math.random() * 0.18
      : layer === 1
        ? 0.72 + Math.random() * 0.15
        : 0.86 + Math.random() * 0.12;

  const typeRoll = Math.random();
  f.type = typeRoll < 0.74 ? 0 : typeRoll < 0.91 ? 1 : 2; // 0=round, 1=crystal, 2=sparkle
  return f;
}

/**
 * 60–120fps Delta-Time Falling Snow Canvas:
 * - DPR capped at min(devicePixelRatio, 1.5) for Retina screens (2500px+)
 * - 90 flakes desktop / 40 mobile (automatically halved when qualityTier >= 1)
 * - Zero per-frame allocations (flake pool mutated in place)
 * - Pre-rendered offscreen glow sprites drawn via drawImage only
 * - Suspends RAF completely when document.hidden, snow is off, or reduced motion is enabled
 */
const AmbientBackground = React.memo(function AmbientBackground({
  snowEnabled = true,
  qualityTier = 0,
}) {
  const canvasRef = useRef(null);
  const qualityTierRef = useRef(qualityTier);

  useEffect(() => {
    qualityTierRef.current = qualityTier;
  }, [qualityTier]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!snowEnabled || motionQuery.matches) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return undefined;
    }

    const sprites = createSnowSprites();
    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const pool = [];

    const getTargetCount = () => {
      const base = width < 900 ? 40 : 90;
      return qualityTierRef.current >= 1 ? Math.max(16, Math.floor(base / 2)) : base;
    };

    const syncPool = () => {
      const target = getTargetCount();
      while (pool.length < target) {
        pool.push(resetFlake({}, width, height, true));
      }
      if (pool.length > target) {
        pool.length = target;
      }
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncPool();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    let lastTime = performance.now();

    const render = (now) => {
      const dtMs = Math.min(now - lastTime, 50);
      lastTime = now;
      const dt = dtMs / 16.6667;

      const targetCount = getTargetCount();
      if (pool.length !== targetCount) syncPool();

      ctx.clearRect(0, 0, width, height);
      const fadeStart = height - 72;

      for (let i = 0; i < pool.length; i++) {
        const f = pool[i];
        f.y += f.speedY * dt;
        f.swayPhase += f.swaySpeed * dt;
        f.x += (Math.sin(f.swayPhase) * f.swayAmp + f.windX) * dt;
        f.rotation += f.rotSpeed * dt;
        f.twinklePhase += f.twinkleSpeed * dt;

        if (f.y > height + 16) {
          resetFlake(f, width, height, false);
          continue;
        }
        if (f.x > width + 18) f.x = -14;
        if (f.x < -18) f.x = width + 14;

        const bottomFade =
          f.y > fadeStart ? Math.max(0, (height - f.y) / 72) : 1;
        const alpha = f.baseAlpha * bottomFade;
        if (alpha <= 0.02) continue;

        if (f.type === 0) {
          const drawSize = f.size * 2.85;
          ctx.globalAlpha = alpha;
          ctx.drawImage(
            sprites.roundCanvas,
            f.x - drawSize * 0.5,
            f.y - drawSize * 0.5,
            drawSize,
            drawSize
          );
        } else if (f.type === 1) {
          const drawSize = Math.max(f.size * 3.05, 14);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation);
          ctx.drawImage(
            sprites.crystalCanvas,
            -drawSize * 0.5,
            -drawSize * 0.5,
            drawSize,
            drawSize
          );
          ctx.restore();
        } else {
          const pulse = 0.62 + ((Math.sin(f.twinklePhase) + 1) * 0.5) * 0.38;
          const drawSize = Math.max(f.size * 2.95, 14) * pulse;
          ctx.save();
          ctx.globalAlpha = alpha * pulse;
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation * 0.5);
          ctx.drawImage(
            sprites.sparkleCanvas,
            -drawSize * 0.5,
            -drawSize * 0.5,
            drawSize,
            drawSize
          );
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (rafId !== null || document.hidden || motionQuery.matches) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(render);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleMotionChange = (e) => {
      if (e.matches) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      } else {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);
    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [snowEnabled]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 5,
        transform: "translateZ(0)",
      }}
      aria-hidden="true"
    />
  );
});

export default AmbientBackground;
