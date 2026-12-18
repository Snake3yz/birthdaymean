import React, { useRef, useState, useEffect, useCallback } from "react";
import { useMotionValue, useAnimationFrame } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Heart,
  Play,
} from "lucide-react";
import MemoryMedia from "./MemoryMedia";

const SPEED_DEG_PER_SEC = 8;
const DRAG_THRESHOLD_PX = 8;
const VELOCITY_DECAY_RATE = 4.5;

/**
 * 60fps 3D CSS Cylinder Memory Carousel:
 * - Single useMotionValue rotation updated in useAnimationFrame (dt clamped <= 50ms)
 * - Written directly to rotatorRef.style.transform (zero per-frame React state updates)
 * - will-change / translateZ(0) applied ONLY on the carousel container, not every card
 * - Pauses automatically when lightbox is open, tab is hidden (visibilitychange), or off-screen (IntersectionObserver)
 * - In low qualityTier (PerformanceMonitor), culls far back-facing cards and removes heavy shadows
 */
function computeCylinderLayout(w, n) {
  const isMobile = w < 900;
  const isLargeRing = n > 8;
  const cardWidth = isMobile
    ? isLargeRing
      ? Math.min(Math.max(w * 0.56, 204), 256)
      : Math.min(Math.max(w * 0.74, 248), 320)
    : isLargeRing
      ? Math.min(Math.max(w * 0.175, 224), 285)
      : Math.min(Math.max(w * 0.23, 260), 380);
  const gap = isMobile ? (isLargeRing ? 22 : 26) : isLargeRing ? 34 : 64;
  const radius =
    n > 2 ? cardWidth / 2 / Math.tan(Math.PI / n) + gap : cardWidth * 0.85;
  return { isMobile, cardWidth, radius };
}

const MemoriesCylinderCarousel = React.memo(function MemoriesCylinderCarousel({
  memories,
  onSelectMemory,
  paused = false,
  qualityTier = 0,
}) {
  const n = memories.length;
  const stepAngle = 360 / Math.max(n, 1);
  const autoSpeedDegPerSec = n > 8 ? 5.5 : SPEED_DEG_PER_SEC;

  const sectionRef = useRef(null);
  const rotatorRef = useRef(null);
  const slotRefs = useRef([]);
  const cardRefs = useRef([]);
  const cosBufferRef = useRef(new Float32Array(n));
  const lastOpacityRef = useRef([]);
  const lastZRef = useRef([]);
  const lastVisibilityRef = useRef([]);
  const lastFrontIdxRef = useRef(-1);
  const lastAppliedRotRef = useRef(Number.NaN);

  // Single Framer Motion value for rotation (zero React state updates per frame)
  const rotationMV = useMotionValue(0);
  const extraVelocityRef = useRef(0);
  const isPointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const pointerStartXRef = useRef(0);
  const pointerLastXRef = useRef(0);
  const pointerLastTimeRef = useRef(0);
  const dragDistanceRef = useRef(0);

  const isInViewRef = useRef(true);
  const isDocHiddenRef = useRef(
    typeof document !== "undefined" ? document.hidden : false
  );
  const pausedRef = useRef(paused);
  const qualityTierRef = useRef(qualityTier);
  const reducedMotionRef = useRef(false);

  const [layout, setLayout] = useState(() => {
    const w = typeof window !== "undefined" ? window.innerWidth : 1280;
    return computeCylinderLayout(w, n);
  });

  const layoutRef = useRef(layout);

  useEffect(() => {
    pausedRef.current = paused;
    if (paused) {
      extraVelocityRef.current = 0;
      isPointerDownRef.current = false;
      isDraggingRef.current = false;
    }
  }, [paused]);

  useEffect(() => {
    qualityTierRef.current = qualityTier;
    lastAppliedRotRef.current = Number.NaN;
  }, [qualityTier]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Explicitly pause & clear velocity when tab becomes hidden
  useEffect(() => {
    const onVisibilityChange = () => {
      const hidden = document.hidden;
      isDocHiddenRef.current = hidden;
      if (hidden) {
        extraVelocityRef.current = 0;
        isPointerDownRef.current = false;
        isDraggingRef.current = false;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    const updateLayout = () => {
      const next = computeCylinderLayout(window.innerWidth, n);
      layoutRef.current = next;
      lastAppliedRotRef.current = Number.NaN;
      setLayout(next);
    };

    updateLayout();
    window.addEventListener("resize", updateLayout, { passive: true });
    return () => window.removeEventListener("resize", updateLayout);
  }, [n]);

  // Pause animation loop when off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Direct DOM transform & cached opacity/visibility updates (zero per-frame React state)
  const applyTransforms = useCallback(
    (force = false) => {
      const { radius } = layoutRef.current;
      const rot = rotationMV.get();
      if (!force && Math.abs(rot - lastAppliedRotRef.current) < 0.002) {
        return;
      }
      lastAppliedRotRef.current = rot;

      if (rotatorRef.current) {
        rotatorRef.current.style.transform = `translate3d(0, 0, ${-radius}px) rotateY(${rot.toFixed(2)}deg)`;
      }

      if (cosBufferRef.current.length !== n) {
        cosBufferRef.current = new Float32Array(n);
      }
      const cosArr = cosBufferRef.current;

      let bestFrontIdx = 0;
      let bestCos = -2;
      const degToRad = Math.PI / 180;

      for (let i = 0; i < n; i++) {
        const cos = Math.cos((i * stepAngle + rot) * degToRad);
        cosArr[i] = cos;
        if (cos > bestCos) {
          bestCos = cos;
          bestFrontIdx = i;
        }
      }

      const activeFrontIdx = bestCos > 0.72 ? bestFrontIdx : -1;
      if (activeFrontIdx !== lastFrontIdxRef.current) {
        if (lastFrontIdxRef.current >= 0) {
          cardRefs.current[lastFrontIdxRef.current]?.classList.remove("is-front");
        }
        if (activeFrontIdx >= 0) {
          cardRefs.current[activeFrontIdx]?.classList.add("is-front");
        }
        lastFrontIdxRef.current = activeFrontIdx;
      }

      const tier = qualityTierRef.current;
      const cullThreshold = tier >= 2 ? 0.05 : tier === 1 ? -0.15 : -2;

      for (let i = 0; i < n; i++) {
        const slotEl = slotRefs.current[i];
        const cardEl = cardRefs.current[i];
        if (!slotEl || !cardEl) continue;

        const cos = cosArr[i];
        const nextVis = cos < cullThreshold ? "hidden" : "";
        if (lastVisibilityRef.current[i] !== nextVis) {
          lastVisibilityRef.current[i] = nextVis;
          slotEl.style.visibility = nextVis;
        }
        if (nextVis === "hidden") continue;

        const facing = (cos + 1) * 0.5;
        const zVal = Math.round(facing * 50) + 1;
        if (lastZRef.current[i] !== zVal) {
          lastZRef.current[i] = zVal;
          slotEl.style.zIndex = String(zVal);
        }

        const opacity = 0.4 + Math.pow(facing, 1.3) * 0.6;
        const prevOp = lastOpacityRef.current[i] ?? -1;
        if (Math.abs(opacity - prevOp) > 0.01) {
          lastOpacityRef.current[i] = opacity;
          cardEl.style.opacity = opacity.toFixed(3);
        }
      }
    },
    [n, stepAngle, rotationMV]
  );

  useEffect(() => {
    applyTransforms(true);
  }, [applyTransforms, layout, qualityTier]);

  const nudgeByCard = useCallback(
    (direction) => {
      extraVelocityRef.current += direction * stepAngle * VELOCITY_DECAY_RATE;
    },
    [stepAngle]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (pausedRef.current || !isInViewRef.current || isDocHiddenRef.current) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        nudgeByCard(1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nudgeByCard(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nudgeByCard]);

  useAnimationFrame((_time, delta) => {
    if (
      isDocHiddenRef.current ||
      document.hidden ||
      !isInViewRef.current ||
      pausedRef.current
    ) {
      return;
    }

    const dt = Math.min(delta, 50);
    const dtSec = dt / 1000;
    let nextRot = rotationMV.get();
    let changed = false;

    if (!isDraggingRef.current) {
      if (!reducedMotionRef.current) {
        nextRot += autoSpeedDegPerSec * dtSec;
        changed = true;
      }

      if (Math.abs(extraVelocityRef.current) > 0.05) {
        nextRot += extraVelocityRef.current * dtSec;
        extraVelocityRef.current *= Math.exp(-VELOCITY_DECAY_RATE * dtSec);
        changed = true;
      } else {
        extraVelocityRef.current = 0;
      }

      if (changed) {
        rotationMV.set(nextRot);
      }
    }

    if (changed) {
      applyTransforms();
    }
  });

  const handlePointerDown = (e) => {
    if (e.target.closest("button[data-carousel-ctrl]")) return;
    isPointerDownRef.current = true;
    isDraggingRef.current = false;
    pointerStartXRef.current = e.clientX;
    pointerLastXRef.current = e.clientX;
    pointerLastTimeRef.current = performance.now();
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!isPointerDownRef.current) return;

    const now = performance.now();
    const dx = e.clientX - pointerLastXRef.current;
    const totalMoved = Math.abs(e.clientX - pointerStartXRef.current);
    dragDistanceRef.current = Math.max(dragDistanceRef.current, totalMoved);

    if (!isDraggingRef.current && totalMoved > DRAG_THRESHOLD_PX) {
      isDraggingRef.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    if (isDraggingRef.current) {
      const sensitivity = layoutRef.current.isMobile ? 0.34 : 0.24;
      const deltaDeg = dx * sensitivity;
      rotationMV.set(rotationMV.get() + deltaDeg);

      const dtSec = Math.max((now - pointerLastTimeRef.current) / 1000, 0.008);
      const instantVel = Math.max(Math.min(deltaDeg / dtSec, 360), -360);
      const baseSpeed = reducedMotionRef.current ? 0 : autoSpeedDegPerSec;
      extraVelocityRef.current = instantVel - baseSpeed;
      applyTransforms();
    }

    pointerLastXRef.current = e.clientX;
    pointerLastTimeRef.current = now;
  };

  const handlePointerUp = () => {
    isPointerDownRef.current = false;
    isDraggingRef.current = false;
  };

  const handleCardClick = (mem) => {
    if (dragDistanceRef.current > DRAG_THRESHOLD_PX) return;
    onSelectMemory(mem);
  };

  return (
    <div
      ref={sectionRef}
      className={`cylinder-section ${qualityTier >= 1 ? "is-low-quality" : ""}`}
    >
      <div
        className="cylinder-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div ref={rotatorRef} className="cylinder-rotator">
          {memories.map((mem, idx) => {
            const baseAngle = idx * stepAngle;

            return (
              <div
                key={mem.id}
                ref={(el) => {
                  slotRefs.current[idx] = el;
                }}
                id={`memory-card-${mem.id}`}
                role="button"
                tabIndex={0}
                aria-label={`View memory: ${mem.title}`}
                className="cylinder-slot"
                onClick={() => handleCardClick(mem)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectMemory(mem);
                  }
                }}
                style={{
                  width: `${layout.cardWidth}px`,
                  left: `${-layout.cardWidth / 2}px`,
                  transform: `rotateY(${baseAngle}deg) translateZ(${layout.radius}px) translateY(-50%)`,
                }}
              >
                <div className="cylinder-card-inner">
                  <article
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="cylinder-card"
                  >
                    <svg
                      className="cylinder-corner-sparkle"
                      width="18"
                      height="18"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5L8 1Z"
                        fill="#f2d497"
                      />
                    </svg>

                    <div className="cylinder-media-wrap">
                      <MemoryMedia memory={mem} eager={false} />
                      <div className="cylinder-tag-pill">{mem.tag}</div>
                      {mem.video && (
                        <div className="cylinder-video-pill">
                          <Play size={10} fill="var(--gold)" color="var(--gold)" />
                          <span>Video</span>
                        </div>
                      )}
                    </div>

                    <div className="cylinder-card-body">
                      <h4 className="cylinder-card-title">{mem.title}</h4>

                      {(mem.date || mem.location) && (
                        <div className="cylinder-card-meta">
                          {mem.date && (
                            <span>
                              <Calendar size={13} color="var(--gold)" />
                              {mem.date}
                            </span>
                          )}
                          {mem.location && (
                            <span>
                              <MapPin size={13} color="var(--gold)" />
                              {mem.location}
                            </span>
                          )}
                        </div>
                      )}

                      <p className="cylinder-card-caption">{mem.caption}</p>

                      <div className="cylinder-card-footer">
                        <span className="cylinder-card-quote">"{mem.quote}"</span>
                        <span className="cylinder-heart-wrap" aria-hidden="true">
                          <Heart size={17} color="var(--rose-accent)" />
                        </span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="cylinder-shadow-ellipse" aria-hidden="true" />

      <div className="cylinder-controls">
        <button
          type="button"
          data-carousel-ctrl="prev"
          onClick={() => nudgeByCard(1)}
          aria-label="Spin memories left"
          className="cylinder-arrow-btn"
        >
          <ChevronLeft size={19} />
        </button>

        <span className="cylinder-hint-text">
          {layout.isMobile
            ? "Swipe to spin · Tap any memory to view"
            : "Drag or use arrows to spin · Click any memory to view"}
        </span>

        <button
          type="button"
          data-carousel-ctrl="next"
          onClick={() => nudgeByCard(-1)}
          aria-label="Spin memories right"
          className="cylinder-arrow-btn"
        >
          <ChevronRight size={19} />
        </button>
      </div>
    </div>
  );
});

export default MemoriesCylinderCarousel;
