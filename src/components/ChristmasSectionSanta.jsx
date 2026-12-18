import React from "react";
import { m, AnimatePresence } from "framer-motion";

const GOLD_SPARKLES = [
  { x: -34, y: -38, scale: 1.15, delay: 0 },
  { x: 24, y: -48, scale: 0.9, delay: 0.06 },
  { x: 44, y: -16, scale: 1.05, delay: 0.1 },
  { x: -16, y: -56, scale: 0.8, delay: 0.14 },
  { x: 34, y: 12, scale: 0.75, delay: 0.18 },
];

const SACK_SPARKLES = [
  { x: -24, y: -34, scale: 1.0, delay: 0.04 },
  { x: 22, y: -42, scale: 0.85, delay: 0.09 },
  { x: 0, y: -50, scale: 1.1, delay: 0.02 },
  { x: 32, y: -18, scale: 0.75, delay: 0.14 },
];

/**
 * Flat-illustrated inline SVG Santa standing beside the center Christmas tree:
 * - Burgundy/red suit, cream beard & fur trim, gold belt buckle, black boots,
 *   sack of gifts beside him, snow mound underfoot, and soft warm glow behind.
 * - Gentle idle animations: slow breathing/bobbing, natural blinking, and subtle sack jiggle.
 * - Interactive reactions:
 *     - "nod"  → friendly head & hat nod
 *     - "wink" → playful eye wink + rosy blush glow
 *     - "wave" → cheerful arm wave
 *     - "star" → celebratory raised arm + golden sparkle burst
 *     - "hop"  → joyful little hop + mini gift pops out of his sack with sparkles
 * - pointer-events: none on outer positioning wrapper; pointer-events: auto ONLY on Santa himself.
 */
const ChristmasSectionSanta = React.memo(function ChristmasSectionSanta({
  reaction = "idle",
  reactionKey = 0,
  sackPopKey = 0,
  starBurstKey = 0,
  reducedMotion = false,
  onTapSanta,
}) {
  const isWinking = reaction === "wink";
  const isNodding = reaction === "nod" && !reducedMotion;
  const isWaving = reaction === "wave" && !reducedMotion;
  const isStarLift = reaction === "star" && !reducedMotion;
  const isHopping = reaction === "hop" && !reducedMotion;

  return (
    <div className="xmas-santa-anchor">
      {/* Soft Warm Radial Glow Behind Santa */}
      <div className="xmas-santa-glow" aria-hidden="true" />

      {/* Interactive Santa Button — ONLY element with pointer-events: auto */}
      <m.button
        type="button"
        id="christmas-section-santa-btn"
        onClick={onTapSanta}
        aria-label="Tap Santa Claus for a secret gift message"
        title="Tap Santa for a holiday surprise ✨"
        className={`xmas-santa-button ${reducedMotion ? "reduced-motion" : ""}`}
        key={`hop-${isHopping ? reactionKey : "rest"}`}
        animate={
          isHopping
            ? { y: [0, -18, 2, -9, 0], scale: [1, 1.04, 0.98, 1.02, 1] }
            : { y: 0, scale: 1 }
        }
        transition={{ duration: 0.62, ease: "easeOut" }}
        whileHover={reducedMotion ? undefined : { scale: 1.03 }}
        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      >
        <svg
          viewBox="0 0 240 278"
          fill="none"
          aria-hidden="true"
          className="xmas-santa-svg"
        >
          <defs>
            <linearGradient id="xmasSantaSuit" x1="100" y1="110" x2="100" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#b52d43" />
              <stop offset="100%" stopColor="#861d2e" />
            </linearGradient>
            <linearGradient id="xmasSackGrad" x1="178" y1="150" x2="195" y2="242" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8f573d" />
              <stop offset="100%" stopColor="#5c3322" />
            </linearGradient>
            <linearGradient id="xmasSnowMound" x1="120" y1="238" x2="120" y2="268" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(248, 239, 226, 0.28)" />
              <stop offset="100%" stopColor="rgba(248, 239, 226, 0.08)" />
            </linearGradient>
          </defs>

          {/* Small Snow Mound Under Santa's Boots & Sack */}
          <ellipse
            cx="120"
            cy="253"
            rx="104"
            ry="17"
            fill="url(#xmasSnowMound)"
            stroke="rgba(217, 179, 108, 0.28)"
            strokeWidth="1.2"
          />
          <ellipse cx="102" cy="252" rx="52" ry="8" fill="rgba(0, 0, 0, 0.28)" />
          <ellipse cx="184" cy="250" rx="34" ry="7" fill="rgba(0, 0, 0, 0.24)" />

          {/* ====== GIFT SACK BESIDE SANTA (Right Side of Santa) ====== */}
          <g className={reducedMotion ? undefined : "xmas-santa-sack"}>
            {/* Peeking Mini Presents Inside Sack Opening */}
            <rect
              x="166"
              y="148"
              width="20"
              height="20"
              rx="3.5"
              fill="#2d6a4f"
              stroke="#d9b36c"
              strokeWidth="1.2"
              transform="rotate(-14 166 148)"
            />
            <rect
              x="174"
              y="148"
              width="4"
              height="20"
              fill="#f2d497"
              transform="rotate(-14 166 148)"
            />
            <rect
              x="185"
              y="146"
              width="19"
              height="19"
              rx="3.5"
              fill="#d9b36c"
              stroke="#f8efe2"
              strokeWidth="1.1"
              transform="rotate(11 185 146)"
            />
            <rect
              x="192.5"
              y="146"
              width="4"
              height="19"
              fill="#9e2638"
              transform="rotate(11 185 146)"
            />

            {/* Plump Sack Body */}
            <path
              d="M161 168 C148 188 148 232 162 246 C174 252 198 252 210 246 C224 232 222 186 205 168 C197 161 169 161 161 168 Z"
              fill="url(#xmasSackGrad)"
              stroke="rgba(217, 179, 108, 0.35)"
              strokeWidth="1.4"
            />
            {/* Sack Neck & Gold Rope Tie */}
            <path
              d="M167 162 Q183 171 199 162"
              stroke="#d9b36c"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="183" cy="167" r="3.4" fill="#f2d497" />
            <path
              d="M183 169 L176 180 M183 169 L190 181"
              stroke="#d9b36c"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Decorative Gold Patch Star on Sack */}
            <path
              d="M184 202 L186.6 209 L194 211.5 L186.6 214 L184 221 L181.4 214 L174 211.5 L181.4 209 Z"
              fill="#f2d497"
              opacity="0.72"
            />
          </g>

          {/* Popping Mini Gift + Sparkles When Santa Is Tapped */}
          <AnimatePresence>
            {sackPopKey > 0 && (
              <m.g
                key={`sack-gift-${sackPopKey}`}
                initial={{ opacity: 0, y: 12, scale: 0.35, rotate: -16 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: [12, -46, -54, -64],
                  scale: [0.35, 1.12, 1.02, 0.75],
                  rotate: [-16, 10, -4, 6],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.05, ease: "easeOut" }}
                style={{ transformOrigin: "184px 148px" }}
              >
                <rect
                  x="169"
                  y="134"
                  width="30"
                  height="25"
                  rx="4.5"
                  fill="#9e2638"
                  stroke="#f2d497"
                  strokeWidth="1.5"
                />
                <rect x="167" y="129" width="34" height="7" rx="3" fill="#b52d43" stroke="#f2d497" strokeWidth="1.2" />
                <rect x="181.5" y="129" width="5" height="30" fill="#d9b36c" />
                <path d="M184 130 C178 122 170 126 176 131 Z" fill="#f2d497" />
                <path d="M184 130 C190 122 198 126 192 131 Z" fill="#f2d497" />
                {SACK_SPARKLES.map((sp, idx) => (
                  <m.path
                    key={idx}
                    d="M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5 Z"
                    fill="#f2d497"
                    initial={{ opacity: 0, x: 184, y: 140, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      x: 184 + sp.x,
                      y: 140 + sp.y,
                      scale: [0, sp.scale, 0.2],
                    }}
                    transition={{ duration: 0.8, delay: sp.delay, ease: "easeOut" }}
                  />
                ))}
              </m.g>
            )}
          </AnimatePresence>

          {/* ====== SANTA FIGURE ====== */}
          {/* Black Boots (Stationary on Snow Mound) */}
          <g>
            <rect x="64" y="232" width="30" height="19" rx="9" fill="#180f0c" />
            <rect x="108" y="232" width="30" height="19" rx="9" fill="#180f0c" />
            <rect x="64" y="245" width="30" height="5" rx="2.5" fill="#2d1d17" />
            <rect x="108" y="245" width="30" height="5" rx="2.5" fill="#2d1d17" />
            {/* Cream Boot Cuffs */}
            <rect x="64" y="226" width="28" height="8" rx="4" fill="#f8efe2" />
            <rect x="108" y="226" width="28" height="8" rx="4" fill="#f8efe2" />
          </g>

          {/* Breathing / Bobbing Upper Body Group */}
          <g className={reducedMotion ? undefined : "xmas-santa-breathe"}>
            {/* Left Arm Resting Cozy by Side */}
            <path
              d="M64 138 Q40 162 46 186"
              stroke="#9e2638"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <circle cx="46" cy="181" r="10.5" fill="#f8efe2" />
            <circle cx="47" cy="191" r="9.5" fill="#221410" />

            {/* Right Arm — Reacts with Wave (ornaments) or Celebratory Lift (star) */}
            <m.g
              key={`arm-${isWaving || isStarLift ? reactionKey : "idle"}`}
              style={{ transformOrigin: "136px 138px" }}
              animate={
                isStarLift
                  ? { rotate: [0, -68, -56, -70, -60, 0] }
                  : isWaving
                    ? { rotate: [0, -52, -18, -54, -20, -44, 0] }
                    : { rotate: 0 }
              }
              transition={
                isStarLift
                  ? { duration: 1.15, ease: "easeInOut" }
                  : isWaving
                    ? { duration: 0.95, ease: "easeInOut" }
                    : { duration: 0.3 }
              }
            >
              <path
                d="M136 138 Q160 124 170 100"
                stroke="#9e2638"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <circle cx="166" cy="107" r="10.5" fill="#f8efe2" />
              <circle cx="172" cy="96" r="10" fill="#d9b36c" />
            </m.g>

            {/* Plump Burgundy Coat Body */}
            <path
              d="M52 224 C49 162 64 124 100 124 C136 124 151 162 148 224 Z"
              fill="url(#xmasSantaSuit)"
            />
            {/* Fluffy Cream Coat Hem & Center Placket */}
            <rect x="48" y="213" width="104" height="15" rx="7.5" fill="#f8efe2" />
            <rect x="92" y="130" width="16" height="86" rx="7" fill="#f8efe2" />

            {/* Black Belt & Gold Belt Buckle */}
            <rect x="54" y="176" width="92" height="14" rx="5" fill="#1d120e" />
            <rect
              x="88"
              y="172"
              width="24"
              height="22"
              rx="5"
              fill="none"
              stroke="#d9b36c"
              strokeWidth="4.2"
            />
            <rect x="97" y="178" width="6" height="10" rx="2" fill="#f2d497" />

            {/* ====== SANTA HEAD + HAT (Reacts with Nod or Wink) ====== */}
            <m.g
              key={`head-${isNodding ? reactionKey : "idle"}`}
              style={{ transformOrigin: "100px 116px" }}
              animate={
                isNodding
                  ? { rotate: [0, 9, -4, 8, 0], y: [0, 4, -1, 3, 0] }
                  : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.78, ease: "easeInOut" }}
            >
              {/* Face */}
              <circle cx="100" cy="86" r="34" fill="#f5d0bc" />
              {/* Rosy Cheeks */}
              <circle
                cx="81"
                cy="92"
                r="6.5"
                fill="#f0a1b3"
                opacity={isWinking ? 0.92 : 0.7}
              />
              <circle
                cx="119"
                cy="92"
                r="6.5"
                fill="#f0a1b3"
                opacity={isWinking ? 0.92 : 0.7}
              />

              {/* Eyes (Natural Blinking Idle OR Playful Wink) */}
              {isWinking ? (
                <>
                  {/* Left Eye: Playful Wink Curve */}
                  <path
                    d="M82 82 Q88.5 76 95 82"
                    stroke="#2a1510"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  {/* Right Eye: Twinkling Open */}
                  <circle cx="111.5" cy="81" r="3.6" fill="#2a1510" />
                  <circle cx="112.8" cy="79.8" r="1.2" fill="#fffaf2" />
                </>
              ) : (
                <g className={reducedMotion ? undefined : "xmas-santa-eyes"}>
                  <circle cx="88.5" cy="81" r="3.6" fill="#2a1510" />
                  <circle cx="111.5" cy="81" r="3.6" fill="#2a1510" />
                  <circle cx="89.8" cy="79.8" r="1.2" fill="#fffaf2" />
                  <circle cx="112.8" cy="79.8" r="1.2" fill="#fffaf2" />
                </g>
              )}

              {/* Cute Round Nose */}
              <circle cx="100" cy="89" r="5.5" fill="#e29886" />

              {/* Fluffy White/Cream Beard & Mustache */}
              <path
                d="M66 93 C66 128 81 146 100 146 C119 146 134 128 134 93 C120 104 80 104 66 93 Z"
                fill="#f8efe2"
              />
              <ellipse cx="88" cy="99" rx="13" ry="6.5" fill="#fffaf2" />
              <ellipse cx="112" cy="99" rx="13" ry="6.5" fill="#fffaf2" />

              {/* Cheerful Warm Smile */}
              <path
                d="M93 108 Q100 116 107 108"
                stroke="#9e2638"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Burgundy Santa Hat + Drooping Tail + Cream Trim + Pom-Pom */}
              <path
                d="M64 63 C68 28 108 18 132 51 L136 63 Z"
                fill="#9e2638"
              />
              <path
                d="M124 38 C146 40 156 56 149 71"
                stroke="#9e2638"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <circle cx="149" cy="73" r="10.5" fill="#f8efe2" />
              <rect x="61" y="54" width="78" height="15" rx="7.5" fill="#f8efe2" />
            </m.g>
          </g>

          {/* Celebratory Gold Sparkle Burst Around Santa When Star Is Tapped */}
          <AnimatePresence>
            {starBurstKey > 0 && !reducedMotion && (
              <g key={`star-sparkle-${starBurstKey}`}>
                {GOLD_SPARKLES.map((sp, i) => (
                  <m.path
                    key={i}
                    d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z"
                    fill="#f2d497"
                    initial={{ opacity: 0, x: 158, y: 74, scale: 0, rotate: -20 }}
                    animate={{
                      opacity: [0, 1, 0.9, 0],
                      x: 158 + sp.x,
                      y: 74 + sp.y,
                      scale: [0, sp.scale, 0.3],
                      rotate: 45,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, delay: sp.delay, ease: "easeOut" }}
                  />
                ))}
              </g>
            )}
          </AnimatePresence>
        </svg>
      </m.button>
    </div>
  );
});

export default ChristmasSectionSanta;
