import React from "react";
import { m, useScroll, useTransform } from "framer-motion";

const FAIRY_BULBS = [
  { x: 6, y: 18, delay: "0s", cls: "twinkle-1", warm: true },
  { x: 14, y: 27, delay: "0.9s", cls: "twinkle-2", warm: false },
  { x: 23, y: 22, delay: "1.6s", cls: "twinkle-3", warm: true },
  { x: 33, y: 15, delay: "0.4s", cls: "twinkle-4", warm: true },
  { x: 44, y: 21, delay: "2.1s", cls: "twinkle-1", warm: false },
  { x: 56, y: 20, delay: "1.1s", cls: "twinkle-2", warm: true },
  { x: 67, y: 15, delay: "0.6s", cls: "twinkle-3", warm: false },
  { x: 77, y: 22, delay: "1.8s", cls: "twinkle-4", warm: true },
  { x: 86, y: 26, delay: "0.3s", cls: "twinkle-1", warm: true },
  { x: 94, y: 17, delay: "1.4s", cls: "twinkle-2", warm: false },
];

/**
 * Delicate warm fairy-light garland along the top edge (compositor layer, opacity-only twinkle).
 */
export const FairyLights = React.memo(function FairyLights() {
  return (
    <div aria-hidden="true" className="fairy-lights-bar">
      <svg
        viewBox="0 0 100 36"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "38px", display: "block" }}
      >
        <path
          d="M 0,10 Q 15,30 33,14 Q 50,26 67,14 Q 85,30 100,10"
          fill="none"
          stroke="rgba(201, 164, 92, 0.4)"
          strokeWidth="0.22"
        />
      </svg>
      {FAIRY_BULBS.map((b, idx) => (
        <span
          key={idx}
          className={`fairy-bulb ${b.warm ? "is-warm" : "is-blush"} ${b.cls}`}
          style={{
            left: `${b.x}%`,
            top: `${b.y}px`,
            animationDelay: b.delay,
          }}
        />
      ))}
    </div>
  );
});

export const WinterDivider = React.memo(function WinterDivider({
  width = "220px",
  margin = "1.75rem auto",
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.75rem",
        width,
        margin,
        opacity: 0.9,
      }}
    >
      <span
        style={{
          flex: 1,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(201, 164, 92, 0.55))",
        }}
      />
      <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
        <path
          d="M2 8.5C4.5 8.5 6.8 7.5 8.5 6.3M3.8 10.6C5.6 9.6 7.2 8.8 8.5 8"
          stroke="#1f4d3a"
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M26 8.5C23.5 8.5 21.2 7.5 19.5 6.3M24.2 10.6C22.4 9.6 20.8 8.8 19.5 8"
          stroke="#1f4d3a"
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M14 1.4L15.3 6.3L20.2 7.8L15.3 9.3L14 14.3L12.7 9.3L7.8 7.8L12.7 6.3L14 1.4Z"
          fill="#c9a45c"
        />
        <circle cx="14" cy="7.8" r="1.25" fill="#9e2638" />
      </svg>
      <span
        style={{
          flex: 1,
          height: "1px",
          background:
            "linear-gradient(90deg, rgba(201, 164, 92, 0.55), transparent)",
        }}
      />
    </div>
  );
});

export const CrimsonRibbonBow = React.memo(function CrimsonRibbonBow({ size = 56 }) {
  return (
    <svg
      width={size}
      height={size * 0.68}
      viewBox="0 0 80 54"
      fill="none"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      <path d="M36 25L20 50L31 46L39 28" fill="url(#ribbonTailL)" />
      <path d="M44 25L60 50L49 46L41 28" fill="url(#ribbonTailR)" />
      <path d="M39 24C28 9 10 8 9 20C8 31 24 33 39 26Z" fill="url(#ribbonLoop)" />
      <path d="M41 24C52 9 70 8 71 20C72 31 56 33 41 26Z" fill="url(#ribbonLoop)" />
      <path d="M37 24C29 14 16 14 15 21" stroke="rgba(255,235,235,0.35)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M43 24C51 14 64 14 65 21" stroke="rgba(255,235,235,0.35)" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="35" y="19" width="10" height="11" rx="4" fill="#7c1928" />
      <rect x="36.5" y="20.5" width="7" height="8" rx="3" fill="#b32d43" />
      <defs>
        <linearGradient id="ribbonLoop" x1="10" y1="10" x2="70" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c53a51" />
          <stop offset="0.5" stopColor="#9e2638" />
          <stop offset="1" stopColor="#771928" />
        </linearGradient>
        <linearGradient id="ribbonTailL" x1="38" y1="25" x2="22" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8d1f30" />
          <stop offset="1" stopColor="#b83248" />
        </linearGradient>
        <linearGradient id="ribbonTailR" x1="42" y1="25" x2="58" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8d1f30" />
          <stop offset="1" stopColor="#b83248" />
        </linearGradient>
      </defs>
    </svg>
  );
});

export const ChristmasWreathBow = React.memo(function ChristmasWreathBow({
  size = 84,
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      <circle cx="50" cy="54" r="31" stroke="#1f4d3a" strokeWidth="12" strokeDasharray="6 3" />
      <circle cx="50" cy="54" r="29" stroke="#2d654d" strokeWidth="7.5" strokeDasharray="4 4" strokeDashoffset="2" />
      <circle cx="50" cy="54" r="23" stroke="rgba(201, 164, 92, 0.72)" strokeWidth="1.2" />
      <circle cx="24" cy="48" r="2.6" fill="#9e2638" />
      <circle cx="21" cy="53" r="2.2" fill="#c0364c" />
      <circle cx="76" cy="48" r="2.6" fill="#9e2638" />
      <circle cx="79" cy="53" r="2.2" fill="#c0364c" />
      <circle cx="34" cy="78" r="2.5" fill="#9e2638" />
      <circle cx="66" cy="78" r="2.5" fill="#9e2638" />
      <circle cx="50" cy="85" r="2.7" fill="#c9a45c" />
      <circle cx="28" cy="36" r="1.9" fill="#e6c47a" />
      <circle cx="72" cy="36" r="1.9" fill="#e6c47a" />
      <circle cx="26" cy="68" r="1.9" fill="#e6c47a" />
      <circle cx="74" cy="68" r="1.9" fill="#e6c47a" />
      <g transform="translate(22, 6)">
        <path d="M25 18 L14 35 L21 32 L27 20" fill="#8b1e30" />
        <path d="M31 18 L42 35 L35 32 L29 20" fill="#8b1e30" />
        <path d="M27 17 C18 6 4 6 4 15 C4 24 17 24 27 19 Z" fill="#b83249" />
        <path d="M29 17 C38 6 52 6 52 15 C52 24 39 24 29 19 Z" fill="#9e2638" />
        <path d="M25 17 C19 10 10 10 9 15" stroke="rgba(255,235,235,0.4)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M31 17 C37 10 46 10 47 15" stroke="rgba(255,235,235,0.4)" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="24" y="13.5" width="8" height="8.5" rx="3" fill="#771828" />
      </g>
    </svg>
  );
});

export const HollyCorner = React.memo(function HollyCorner({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size * 0.72}
      viewBox="0 0 34 24"
      fill="none"
      aria-hidden="true"
      className="holly-corner"
    >
      <path d="M17 12 C12 6 5 6 2 10 C6 12 6 15 3 18 C9 18 13 16 17 12 Z" fill="#1f4d3a" />
      <path d="M17 12 C22 6 29 6 32 10 C28 12 28 15 31 18 C25 18 21 16 17 12 Z" fill="#2c634b" />
      <path d="M16 12 L6 12.5 M18 12 L28 12.5" stroke="rgba(201,164,92,0.55)" strokeWidth="0.7" />
      <circle cx="17" cy="11.5" r="2.5" fill="#9e2638" />
      <circle cx="14.5" cy="14.2" r="2.2" fill="#b83249" />
      <circle cx="19.5" cy="14.2" r="2.2" fill="#891e2f" />
      <circle cx="16.5" cy="10.8" r="0.7" fill="rgba(255,240,240,0.75)" />
    </svg>
  );
});

export const HangingStarOrnament = React.memo(function HangingStarOrnament({
  side = "left",
  stringHeight = 72,
  delay = "0s",
}) {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, 38]);

  return (
    <m.div
      className="desktop-ornament"
      aria-hidden="true"
      style={{
        y: parallaxY,
        position: "absolute",
        top: "3.2rem",
        [side]: "clamp(1.25rem, 4vw, 4rem)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transformOrigin: "top center",
        animation: `ornamentSway 5.5s ease-in-out ${delay} infinite`,
        pointerEvents: "none",
        opacity: 0.72,
      }}
    >
      <span
        style={{
          width: "1px",
          height: `${stringHeight}px`,
          background:
            "linear-gradient(180deg, rgba(201, 164, 92, 0.12), rgba(201, 164, 92, 0.6))",
        }}
      />
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
          d="M14 2L16.2 10.2L24.5 12.5L16.2 14.8L14 23L11.8 14.8L3.5 12.5L11.8 10.2L14 2Z"
          fill="url(#starGold)"
          stroke="rgba(255, 250, 240, 0.7)"
          strokeWidth="0.6"
        />
        <circle cx="14" cy="12.5" r="2" fill="#9e2638" opacity="0.85" />
        <defs>
          <linearGradient id="starGold" x1="4" y1="2" x2="24" y2="23" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ebd3a7" />
            <stop offset="1" stopColor="#c9a45c" />
          </linearGradient>
        </defs>
      </svg>
    </m.div>
  );
});

export const MiniEvergreenTree = React.memo(function MiniEvergreenTree({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <path d="M12 2.5L12.7 4.4L14.6 5.1L12.7 5.8L12 7.7L11.3 5.8L9.4 5.1L11.3 4.4L12 2.5Z" fill="#c9a45c" />
      <path d="M12 7.2L7.5 13H10L6 18.5H18L14 13H16.5L12 7.2Z" stroke="#1f4d3a" strokeWidth="1.3" strokeLinejoin="round" fill="rgba(31, 77, 58, 0.14)" />
      <path d="M12 18.5V21.5" stroke="#8f7254" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="10.5" cy="15.5" r="0.95" fill="#9e2638" />
      <circle cx="13.8" cy="16.5" r="0.9" fill="#c9a45c" />
    </svg>
  );
});
