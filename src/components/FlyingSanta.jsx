import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { m, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { X, Sparkles, Gift } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../data/config";
import { EDITORIAL_EASE } from "../animations/motionVariants";

const FIRST_FLIGHT_DELAY_MS = 6000;
const DESKTOP_INTERVAL_MS = 45000;
const MOBILE_INTERVAL_MS = 60000;
const DESKTOP_DURATION_MS = 12500;
const MOBILE_DURATION_MS = 11000;

/**
 * Cute flat-style inline SVG: Santa in a burgundy & gold sleigh pulled by 2 reindeer,
 * with a twinkling gold sparkle trail behind the sleigh.
 */
function SantaSleighSvg({ isStatic = false }) {
  return (
    <svg
      viewBox="0 0 420 124"
      fill="none"
      aria-hidden="true"
      className="flying-santa-svg"
    >
      {/* Trailing Gold Sparkle Dust (behind sleigh) */}
      <g className={isStatic ? undefined : "santa-sparkle-trail"}>
        <path
          className="santa-trail-star santa-trail-1"
          d="M18 68 L20.2 73.8 L26 76 L20.2 78.2 L18 84 L15.8 78.2 L10 76 L15.8 73.8 Z"
          fill="#f2d497"
        />
        <circle className="santa-trail-star santa-trail-2" cx="38" cy="64" r="2.6" fill="#d9b36c" />
        <path
          className="santa-trail-star santa-trail-3"
          d="M52 74 L53.8 78.5 L58.4 80.2 L53.8 81.9 L52 86.4 L50.2 81.9 L45.6 80.2 L50.2 78.5 Z"
          fill="#fff5dc"
        />
        <circle className="santa-trail-star santa-trail-4" cx="68" cy="68" r="2.1" fill="#f2d497" />
        <circle className="santa-trail-star santa-trail-5" cx="28" cy="84" r="1.9" fill="#f0a1b3" />
        <path
          className="santa-trail-star santa-trail-6"
          d="M78 78 L79.4 81.2 L82.6 82.6 L79.4 84 L78 87.2 L76.6 84 L73.4 82.6 L76.6 81.2 Z"
          fill="#d9b36c"
        />
      </g>

      {/* Golden Reins connecting sleigh to both reindeer */}
      <path
        d="M178 62 Q222 72 264 56 M178 64 Q276 76 348 54"
        stroke="#d9b36c"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* ====== SLEIGH + GIFTS + SANTA ====== */}
      <g>
        {/* Gift Sack & Mini Wrapped Presents in Back of Sleigh */}
        <circle cx="116" cy="56" r="16" fill="#6f3f2d" />
        <rect x="103" y="45" width="14" height="14" rx="2.5" fill="#2d6a4f" transform="rotate(-12 103 45)" />
        <rect x="108.5" y="45" width="3" height="14" fill="#f2d497" transform="rotate(-12 103 45)" />
        <rect x="118" y="42" width="13" height="13" rx="2.5" fill="#d9b36c" transform="rotate(9 118 42)" />
        <rect x="123" y="42" width="2.8" height="13" fill="#9e2638" transform="rotate(9 118 42)" />

        {/* Santa Sitting in Sleigh */}
        {/* Coat Body */}
        <path
          d="M138 72 C138 52 164 52 166 72 Z"
          fill="#9e2638"
        />
        {/* Cream Fur Collar & Center Trim */}
        <rect x="150" y="55" width="5" height="18" rx="2.5" fill="#f8efe2" />
        {/* Waving Burgundy Arm + Cream Cuff + Gold Mitten */}
        <g className={isStatic ? undefined : "santa-sleigh-arm"}>
          <path
            d="M158 58 Q172 48 176 38"
            stroke="#9e2638"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="174.5" cy="40.5" r="4.2" fill="#f8efe2" />
          <circle cx="177.5" cy="35" r="4.5" fill="#d9b36c" />
        </g>

        {/* Santa Head */}
        <circle cx="151" cy="42" r="12.5" fill="#f5d0bc" />
        {/* Rosy Cheeks */}
        <circle cx="146" cy="44" r="2.6" fill="#f0a1b3" opacity="0.72" />
        <circle cx="157" cy="44" r="2.6" fill="#f0a1b3" opacity="0.72" />
        {/* Cheerful Eyes */}
        <circle cx="148.5" cy="40" r="1.4" fill="#2a1510" />
        <circle cx="155.5" cy="40" r="1.4" fill="#2a1510" />
        {/* Cute Round Nose */}
        <circle cx="152.5" cy="42.5" r="2.1" fill="#e29886" />
        {/* Fluffy Cream Beard & Mustache */}
        <path
          d="M140 44 C139 56 146 61 152 61 C159 61 164 55 163 44 C159 48 145 48 140 44 Z"
          fill="#f8efe2"
        />
        <ellipse cx="148" cy="46.5" rx="4.6" ry="2.4" fill="#fffaf2" />
        <ellipse cx="156" cy="46.5" rx="4.6" ry="2.4" fill="#fffaf2" />

        {/* Santa Burgundy Hat + Cream Trim + Pom-Pom */}
        <path
          d="M138 35 C140 20 154 18 162 29 L164 35 Z"
          fill="#9e2638"
        />
        <path
          d="M142 23 C133 21 128 28 131 33"
          stroke="#9e2638"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="129.5" cy="34" r="4.4" fill="#f8efe2" />
        <rect x="137" y="32" width="28" height="6" rx="3" fill="#f8efe2" />

        {/* Sleigh Golden Runners */}
        <path
          d="M96 92 L182 92 C194 92 200 84 196 76 C193 72 187 74 188 79"
          stroke="#d9b36c"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M116 82 L116 92 M162 82 L162 92"
          stroke="#d9b36c"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Sleigh Burgundy Body + Gold Trim */}
        <path
          d="M95 54 C97 74 110 84 134 84 L172 84 C182 84 188 75 186 64 C184 58 176 58 174 64 C172 68 166 69 160 69 L126 69 C116 69 109 62 106 52 C104 47 95 48 95 54 Z"
          fill="#9e2638"
          stroke="#d9b36c"
          strokeWidth="2.2"
        />
        {/* Decorative Gold Swirl on Sleigh Side */}
        <path
          d="M114 76 Q142 81 174 75"
          stroke="#f2d497"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* ====== BACK REINDEER ====== */}
      <g transform="translate(218, 22)" className={isStatic ? undefined : "santa-reindeer-1"}>
        {/* Antlers */}
        <path
          d="M46 18 L43 6 M44 12 L38 9 M51 17 L55 6 M53 12 L59 9"
          stroke="#d9b36c"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Prancing Back Legs */}
        <path d="M18 52 L10 66 M26 52 L22 68" stroke="#6e4432" strokeWidth="4.2" strokeLinecap="round" />
        {/* Prancing Front Legs */}
        <path d="M44 50 L54 63 M50 48 L62 58" stroke="#7d4f3b" strokeWidth="4.2" strokeLinecap="round" />
        {/* Body */}
        <ellipse cx="32" cy="44" rx="20" ry="11" fill="#8a5a44" />
        {/* Cream Belly Accent */}
        <ellipse cx="33" cy="48" rx="12" ry="5" fill="#e9d3b8" opacity="0.72" />
        {/* Little Tail */}
        <circle cx="11" cy="40" r="3.4" fill="#f8efe2" />
        {/* Neck & Head */}
        <path d="M44 39 L50 24" stroke="#8a5a44" strokeWidth="9" strokeLinecap="round" />
        <ellipse cx="55" cy="24" rx="10" ry="7.5" fill="#8a5a44" />
        {/* Ear */}
        <ellipse cx="45" cy="20" rx="4.2" ry="2.2" fill="#6e4432" transform="rotate(-28 45 20)" />
        {/* Burgundy Harness Collar + Gold Bell */}
        <path d="M41 36 L52 33" stroke="#9e2638" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="49" cy="37" r="2.6" fill="#f2d497" />
        {/* Eye & Cute Dark Nose */}
        <circle cx="56" cy="22.5" r="1.5" fill="#1e100b" />
        <circle cx="64.5" cy="24.5" r="2.5" fill="#3b2118" />
      </g>

      {/* ====== FRONT LEAD REINDEER (Rudolph with Glowing Nose) ====== */}
      <g transform="translate(306, 16)" className={isStatic ? undefined : "santa-reindeer-2"}>
        {/* Antlers */}
        <path
          d="M46 18 L42 5 M44 12 L37 9 M51 17 L56 5 M53 12 L60 9"
          stroke="#f2d497"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Prancing Back Legs */}
        <path d="M18 52 L9 65 M26 52 L21 67" stroke="#6e4432" strokeWidth="4.2" strokeLinecap="round" />
        {/* Prancing Front Legs */}
        <path d="M44 50 L56 61 M50 48 L64 56" stroke="#7d4f3b" strokeWidth="4.2" strokeLinecap="round" />
        {/* Body */}
        <ellipse cx="32" cy="44" rx="20.5" ry="11.2" fill="#94624a" />
        {/* Cream Belly Accent */}
        <ellipse cx="33" cy="48" rx="12" ry="5" fill="#efe0c5" opacity="0.78" />
        {/* Tail */}
        <circle cx="11" cy="40" r="3.5" fill="#f8efe2" />
        {/* Neck & Head */}
        <path d="M44 39 L50 24" stroke="#94624a" strokeWidth="9.2" strokeLinecap="round" />
        <ellipse cx="55" cy="24" rx="10.2" ry="7.6" fill="#94624a" />
        {/* Ear */}
        <ellipse cx="45" cy="20" rx="4.2" ry="2.2" fill="#6e4432" transform="rotate(-28 45 20)" />
        {/* Burgundy Harness Collar + Gold Bell */}
        <path d="M41 36 L52 33" stroke="#9e2638" strokeWidth="4.4" strokeLinecap="round" />
        <circle cx="49" cy="37.5" r="2.8" fill="#f2d497" />
        {/* Eye & Soft Glowing Rudolph Nose */}
        <circle cx="56" cy="22.5" r="1.5" fill="#1e100b" />
        <circle cx="65.5" cy="24.5" r="6.5" fill="#e54b65" opacity="0.32" />
        <circle cx="65.5" cy="24.5" r="3.1" fill="#e54b65" />
        <circle cx="64.6" cy="23.6" r="1" fill="#fff5f7" />
      </g>
    </svg>
  );
}

/**
 * Flying Santa & Sleigh for the Home Hero:
 * - Flies left-to-right across the top 25% of the screen every 45s desktop / 60s mobile
 *   (first flight 6s after load), behind hero text and below nav & music button.
 * - pointer-events: none on sky layer; pointer-events: auto ONLY on Santa himself.
 * - Click Santa: drops a mini gift box, fires a small confetti burst, and opens a random
 *   romantic message from BIRTHDAY_CONFIG.CHRISTMAS.santaMessages.
 * - Under prefers-reduced-motion: sits peacefully in the upper corner (still clickable).
 * - Cleans up all timers, RAFs, and listeners on unmount.
 */
const FlyingSanta = React.memo(function FlyingSanta() {
  const messages = BIRTHDAY_CONFIG.CHRISTMAS?.santaMessages || [];

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 900 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [isFlying, setIsFlying] = useState(false);
  const [droppingGift, setDroppingGift] = useState(null); // { id, x, y }
  const [popupMessage, setPopupMessage] = useState(null);

  const sleighRef = useRef(null);
  const lastMsgIdxRef = useRef(-1);
  const giftTimerRef = useRef(null);

  // Responsive check (< 900px = 60% size & 60s flight interval)
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Track prefers-reduced-motion live
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Flight scheduler & smooth requestAnimationFrame loop (cleaned up on unmount)
  useEffect(() => {
    if (reducedMotion) {
      setIsFlying(false);
      return undefined;
    }

    let firstTimerId = null;
    let nextTimerId = null;
    let rafId = null;
    let cancelled = false;

    const intervalMs = isMobile ? MOBILE_INTERVAL_MS : DESKTOP_INTERVAL_MS;
    const durationMs = isMobile ? MOBILE_DURATION_MS : DESKTOP_DURATION_MS;

    const launchFlight = () => {
      if (cancelled) return;
      setIsFlying(true);

      const startTime = performance.now();
      const startX = isMobile ? -230 : -360;

      const step = (now) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);

        const endX = window.innerWidth + 80;
        const x = startX + (endX - startX) * progress;
        const bobY = Math.sin(progress * Math.PI * 6) * (isMobile ? 7 : 12);
        const tilt = Math.cos(progress * Math.PI * 6) * 2.4;

        if (sleighRef.current) {
          sleighRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${bobY.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
        }

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setIsFlying(false);
          nextTimerId = setTimeout(launchFlight, intervalMs);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    firstTimerId = setTimeout(launchFlight, FIRST_FLIGHT_DELAY_MS);

    return () => {
      cancelled = true;
      if (firstTimerId) clearTimeout(firstTimerId);
      if (nextTimerId) clearTimeout(nextTimerId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMobile, reducedMotion]);

  // Clean up gift drop timeout on unmount
  useEffect(() => {
    return () => {
      if (giftTimerRef.current) clearTimeout(giftTimerRef.current);
    };
  }, []);

  // Escape key closes Santa message popup
  useEffect(() => {
    if (!popupMessage) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPopupMessage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [popupMessage]);

  const pickRandomMessage = useCallback(() => {
    if (!messages.length) return "Ho ho ho! Wishing you the sweetest holiday magic!";
    if (messages.length === 1) return messages[0];
    let idx = Math.floor(Math.random() * messages.length);
    if (idx === lastMsgIdxRef.current) {
      idx = (idx + 1) % messages.length;
    }
    lastMsgIdxRef.current = idx;
    return messages[idx];
  }, [messages]);

  const handleSantaClick = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = rect.left + rect.width * 0.42;
    const originY = rect.top + rect.height * 0.65;

    const nextMsg = pickRandomMessage();

    if (giftTimerRef.current) clearTimeout(giftTimerRef.current);

    if (reducedMotion) {
      setPopupMessage(nextMsg);
      return;
    }

    setDroppingGift({ id: Date.now(), x: originX, y: originY });

    // Small festive confetti burst at Santa's position
    const normX = Math.max(0.1, Math.min(0.9, originX / window.innerWidth));
    const normY = Math.max(0.12, Math.min(0.75, originY / window.innerHeight));
    confetti({
      particleCount: 38,
      spread: 60,
      startVelocity: 24,
      scalar: 0.85,
      origin: { x: normX, y: normY },
      colors: ["#9e2638", "#d9b36c", "#f8efe2", "#f0a1b3", "#f2d497"],
    });

    giftTimerRef.current = setTimeout(() => {
      setDroppingGift(null);
      setPopupMessage(nextMsg);
    }, 520);
  };

  return (
    <>
      {/* Sky Track Layer: behind hero text (z-index: 0 inside page-shell), below nav & music */}
      <div className="flying-santa-sky" aria-hidden={false}>
        {reducedMotion ? (
          /* Reduced Motion: Santa sits peacefully in upper-right sky corner */
          <button
            type="button"
            id="flying-santa-btn"
            onClick={handleSantaClick}
            className="flying-santa-btn flying-santa-static"
            aria-label="Tap Santa for a special holiday gift message"
            title="Tap Santa for a special holiday message ✨"
          >
            <SantaSleighSvg isStatic />
          </button>
        ) : (
          isFlying && (
            <button
              ref={sleighRef}
              type="button"
              id="flying-santa-btn"
              onClick={handleSantaClick}
              className="flying-santa-btn"
              aria-label="Catch flying Santa for a special holiday gift message"
              title="Tap Santa for a special holiday gift ✨"
            >
              <SantaSleighSvg />
            </button>
          )
        )}
      </div>

      {/* Dropping Gift Animation + Message Popup (portaled to document.body so it never clips) */}
      {typeof document !== "undefined" &&
        createPortal(
          <>
            <AnimatePresence>
              {droppingGift && (
                <m.div
                  key={droppingGift.id}
                  aria-hidden="true"
                  initial={{
                    x: droppingGift.x - 22,
                    y: droppingGift.y - 22,
                    scale: 0.6,
                    rotate: -14,
                    opacity: 1,
                  }}
                  animate={{
                    y: droppingGift.y + 130,
                    scale: [0.6, 1.15, 1.05],
                    rotate: [0, 12, -8],
                    opacity: [1, 1, 0],
                  }}
                  exit={{ opacity: 0, scale: 1.35 }}
                  transition={{ duration: 0.52, ease: "easeIn" }}
                  style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    zIndex: 990,
                    pointerEvents: "none",
                  }}
                >
                  <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
                    <rect
                      x="7"
                      y="15"
                      width="32"
                      height="25"
                      rx="5"
                      fill="#9e2638"
                      stroke="#f2d497"
                      strokeWidth="1.6"
                    />
                    <rect
                      x="5"
                      y="10"
                      width="36"
                      height="8"
                      rx="3"
                      fill="#b52d43"
                      stroke="#f2d497"
                      strokeWidth="1.4"
                    />
                    <rect x="20" y="10" width="6" height="30" fill="#d9b36c" />
                    <path d="M23 11 C17 3 9 7 15 12 Z" fill="#f2d497" />
                    <path d="M23 11 C29 3 37 7 31 12 Z" fill="#f2d497" />
                  </svg>
                </m.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {popupMessage && (
                <m.div
                  key="santa-popup-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setPopupMessage(null)}
                  className="santa-popup-backdrop"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Special gift from Santa"
                >
                  <m.div
                    initial={{ opacity: 0, scale: 0.9, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: 12 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    onClick={(e) => e.stopPropagation()}
                    className="santa-popup-card"
                  >
                    <button
                      type="button"
                      onClick={() => setPopupMessage(null)}
                      aria-label="Close Santa message"
                      className="santa-popup-close"
                    >
                      <X size={19} />
                    </button>

                    <div className="santa-popup-badge">
                      <Gift size={14} color="var(--gold)" />
                      <span>Special Gift From Santa</span>
                    </div>

                    <h3 className="santa-popup-title">Ho Ho Ho! ✨</h3>

                    <p className="santa-popup-text">"{popupMessage}"</p>

                    <button
                      type="button"
                      onClick={() => setPopupMessage(null)}
                      className="btn-romantic"
                      style={{ marginTop: "1.4rem" }}
                    >
                      <Sparkles size={16} />
                      <span>Keep This Wish ❤️</span>
                    </button>
                  </m.div>
                </m.div>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </>
  );
});

export default FlyingSanta;
