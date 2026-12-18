import React from "react";

// 26 staggered twinkling string lights sharing 4 pure-CSS opacity-only keyframe classes
const TREE_LIGHTS = [
  { x: 214, y: 122, color: "#ffe29e", delay: "0.0s", cls: "twinkle-1" },
  { x: 244, y: 128, color: "#e8445f", delay: "0.8s", cls: "twinkle-2" },
  { x: 186, y: 174, color: "#fffdf8", delay: "0.4s", cls: "twinkle-3" },
  { x: 218, y: 184, color: "#ffe29e", delay: "1.2s", cls: "twinkle-4" },
  { x: 252, y: 182, color: "#e8445f", delay: "0.2s", cls: "twinkle-1" },
  { x: 276, y: 172, color: "#fffdf8", delay: "1.6s", cls: "twinkle-2" },
  { x: 158, y: 238, color: "#e8445f", delay: "0.9s", cls: "twinkle-3" },
  { x: 192, y: 250, color: "#fffdf8", delay: "1.5s", cls: "twinkle-4" },
  { x: 230, y: 256, color: "#ffe29e", delay: "0.3s", cls: "twinkle-1" },
  { x: 268, y: 250, color: "#e8445f", delay: "1.1s", cls: "twinkle-2" },
  { x: 300, y: 238, color: "#ffe29e", delay: "0.6s", cls: "twinkle-3" },
  { x: 128, y: 312, color: "#ffe29e", delay: "1.3s", cls: "twinkle-4" },
  { x: 168, y: 326, color: "#e8445f", delay: "0.1s", cls: "twinkle-1" },
  { x: 208, y: 334, color: "#fffdf8", delay: "1.7s", cls: "twinkle-2" },
  { x: 250, y: 334, color: "#ffe29e", delay: "0.5s", cls: "twinkle-3" },
  { x: 290, y: 326, color: "#fffdf8", delay: "1.4s", cls: "twinkle-4" },
  { x: 328, y: 312, color: "#e8445f", delay: "0.7s", cls: "twinkle-1" },
  { x: 96, y: 392, color: "#fffdf8", delay: "0.4s", cls: "twinkle-2" },
  { x: 138, y: 408, color: "#ffe29e", delay: "1.2s", cls: "twinkle-3" },
  { x: 180, y: 418, color: "#e8445f", delay: "0.2s", cls: "twinkle-4" },
  { x: 226, y: 422, color: "#fffdf8", delay: "1.6s", cls: "twinkle-1" },
  { x: 270, y: 418, color: "#ffe29e", delay: "0.8s", cls: "twinkle-2" },
  { x: 314, y: 408, color: "#e8445f", delay: "1.5s", cls: "twinkle-3" },
  { x: 356, y: 394, color: "#ffe29e", delay: "0.3s", cls: "twinkle-4" },
  { x: 230, y: 148, color: "#fffdf8", delay: "1.0s", cls: "twinkle-1" },
  { x: 228, y: 294, color: "#e8445f", delay: "1.9s", cls: "twinkle-2" },
];

const TREE_BAUBLES = [
  { x: 204, y: 146, r: 8.5, fill: "url(#baubleRed)" },
  { x: 254, y: 152, r: 8, fill: "url(#baubleGold)" },
  { x: 176, y: 206, r: 9.5, fill: "url(#baubleGold)" },
  { x: 232, y: 214, r: 9, fill: "url(#baubleWhite)" },
  { x: 282, y: 208, r: 9.5, fill: "url(#baubleRed)" },
  { x: 148, y: 278, r: 10.5, fill: "url(#baubleRed)" },
  { x: 206, y: 288, r: 10, fill: "url(#baubleGold)" },
  { x: 266, y: 286, r: 10.5, fill: "url(#baubleRed)" },
  { x: 312, y: 274, r: 9.5, fill: "url(#baubleWhite)" },
  { x: 118, y: 354, r: 11, fill: "url(#baubleWhite)" },
  { x: 184, y: 368, r: 11.5, fill: "url(#baubleRed)" },
  { x: 244, y: 372, r: 11, fill: "url(#baubleGold)" },
  { x: 304, y: 364, r: 11.5, fill: "url(#baubleRed)" },
  { x: 344, y: 352, r: 10.5, fill: "url(#baubleGold)" },
  { x: 154, y: 432, r: 11, fill: "url(#baubleGold)" },
  { x: 296, y: 432, r: 11, fill: "url(#baubleWhite)" },
];

/**
 * Memoized bottom-right background Christmas tree & 7 wiggling gift boxes:
 * - Fixed GPU compositor layer (transform: translateZ(0))
 * - Static baked radial-gradient glows + pure CSS opacity-only twinkle classes
 * - Zero SVG blur filters
 */
const ChristmasRightTree = React.memo(function ChristmasRightTree({
  lightsEnabled = true,
}) {
  return (
    <div
      aria-hidden="true"
      className={`christmas-right-tree ${lightsEnabled ? "lights-on" : "lights-off"}`}
    >
      {/* Pre-made soft radial glow behind the tree (opacity-only transition) */}
      <div className="right-tree-warm-glow" />

      <svg
        viewBox="0 0 460 560"
        fill="none"
        className="right-tree-svg"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id="rtTier1" x1="230" y1="78" x2="230" y2="164" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3c7357" />
            <stop offset="100%" stopColor="#214d38" />
          </linearGradient>
          <linearGradient id="rtTier2" x1="230" y1="132" x2="230" y2="232" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34674d" />
            <stop offset="100%" stopColor="#1b4331" />
          </linearGradient>
          <linearGradient id="rtTier3" x1="230" y1="196" x2="230" y2="306" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2d5e46" />
            <stop offset="100%" stopColor="#173a2a" />
          </linearGradient>
          <linearGradient id="rtTier4" x1="230" y1="268" x2="230" y2="386" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#26543e" />
            <stop offset="100%" stopColor="#133224" />
          </linearGradient>
          <linearGradient id="rtTier5" x1="230" y1="344" x2="230" y2="466" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#214c37" />
            <stop offset="100%" stopColor="#0f291d" />
          </linearGradient>
          <linearGradient id="rtTrunk" x1="206" y1="452" x2="254" y2="522" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#77513d" />
            <stop offset="55%" stopColor="#5a3b2c" />
            <stop offset="100%" stopColor="#3e271d" />
          </linearGradient>
          <linearGradient id="rtSnowMound" x1="230" y1="484" x2="230" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f5ede4" />
            <stop offset="55%" stopColor="#d8c6b8" />
            <stop offset="100%" stopColor="#8d7265" />
          </linearGradient>
          <linearGradient id="rtStarGold" x1="200" y1="22" x2="260" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fffbe4" />
            <stop offset="45%" stopColor="#f7d584" />
            <stop offset="100%" stopColor="#d49e46" />
          </linearGradient>
          <radialGradient id="rtStarAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 240, 178, 1)" />
            <stop offset="48%" stopColor="rgba(235, 192, 110, 0.58)" />
            <stop offset="100%" stopColor="rgba(235, 192, 110, 0)" />
          </radialGradient>
          <radialGradient id="rtLightGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 230, 160, 0.85)" />
            <stop offset="100%" stopColor="rgba(255, 230, 160, 0)" />
          </radialGradient>
          <radialGradient id="rtLightRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(240, 82, 108, 0.82)" />
            <stop offset="100%" stopColor="rgba(240, 82, 108, 0)" />
          </radialGradient>
          <radialGradient id="rtLightWhite" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 253, 248, 0.84)" />
            <stop offset="100%" stopColor="rgba(255, 253, 248, 0)" />
          </radialGradient>
          <radialGradient id="baubleRed" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f06e83" />
            <stop offset="50%" stopColor="#b0243a" />
            <stop offset="100%" stopColor="#6e1322" />
          </radialGradient>
          <radialGradient id="baubleGold" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff5d2" />
            <stop offset="50%" stopColor="#d7ad5c" />
            <stop offset="100%" stopColor="#946e2b" />
          </radialGradient>
          <radialGradient id="baubleWhite" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f3e9ec" />
            <stop offset="100%" stopColor="#d5c2c9" />
          </radialGradient>
          <linearGradient id="redGarland" x1="90" y1="140" x2="370" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c9364e" />
            <stop offset="50%" stopColor="#9e2236" />
            <stop offset="100%" stopColor="#7a1828" />
          </linearGradient>
        </defs>

        {/* Snow Mound at Base */}
        <path
          d="M12,534 Q78,494 156,502 Q230,486 308,500 Q386,494 452,536 L458,560 L4,560 Z"
          fill="url(#rtSnowMound)"
          stroke="rgba(165, 190, 218, 0.35)"
          strokeWidth="1.4"
        />
        <ellipse cx="230" cy="522" rx="146" ry="16" fill="rgba(42, 29, 32, 0.09)" />

        {/* Tree Trunk */}
        <rect x="208" y="452" width="44" height="72" rx="8" fill="url(#rtTrunk)" />
        <path
          d="M220,462 V516 M238,466 V514"
          stroke="rgba(255, 240, 224, 0.16)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Gently Swaying Tree Crown */}
        <g className="right-tree-sway-group">
          <path d="M230,336 L392,456 Q358,468 326,458 Q282,472 230,462 Q178,472 134,458 Q102,468 68,456 Z" fill="url(#rtTier5)" />
          <path d="M84,452 Q110,462 136,454 M324,454 Q350,462 376,452" stroke="rgba(255, 253, 250, 0.42)" strokeWidth="2.8" strokeLinecap="round" />

          <path d="M230,262 L364,376 Q334,388 304,378 Q268,392 230,382 Q192,392 156,378 Q126,388 96,376 Z" fill="url(#rtTier4)" />
          <path d="M112,372 Q134,382 156,374 M304,374 Q326,382 348,372" stroke="rgba(255, 253, 250, 0.44)" strokeWidth="2.6" strokeLinecap="round" />

          <path d="M230,192 L334,298 Q308,308 282,300 Q256,312 230,304 Q204,312 178,300 Q152,308 126,298 Z" fill="url(#rtTier3)" />
          <path d="M140,294 Q160,303 178,296 M282,296 Q300,303 320,294" stroke="rgba(255, 253, 250, 0.46)" strokeWidth="2.4" strokeLinecap="round" />

          <path d="M230,130 L304,226 Q282,235 262,228 Q246,238 230,231 Q214,238 198,228 Q178,235 156,226 Z" fill="url(#rtTier2)" />
          <path d="M168,222 Q184,230 198,224 M262,224 Q276,230 292,222" stroke="rgba(255, 253, 250, 0.48)" strokeWidth="2.2" strokeLinecap="round" />

          <path d="M230,74 L276,160 Q260,167 246,162 Q238,168 230,164 Q222,168 214,162 Q200,167 184,160 Z" fill="url(#rtTier1)" />
          <path d="M194,156 Q205,162 214,158 M246,158 Q255,162 266,156" stroke="rgba(255, 253, 250, 0.5)" strokeWidth="2" strokeLinecap="round" />

          {/* Red Velvet Ribbon Garland */}
          <g fill="none" stroke="url(#redGarland)" strokeLinecap="round">
            <path d="M198,136 Q230,156 264,132" strokeWidth="6" />
            <path d="M172,196 Q230,226 290,192" strokeWidth="7" />
            <path d="M144,268 Q230,304 318,262" strokeWidth="8" />
            <path d="M114,344 Q230,388 348,338" strokeWidth="8.5" />
            <path d="M84,424 Q230,472 376,418" strokeWidth="9" />
          </g>
          <g fill="none" stroke="rgba(243, 214, 152, 0.65)" strokeLinecap="round" strokeWidth="1.2">
            <path d="M198,136 Q230,156 264,132" />
            <path d="M172,196 Q230,226 290,192" />
            <path d="M144,268 Q230,304 318,262" />
            <path d="M114,344 Q230,388 348,338" />
            <path d="M84,424 Q230,472 376,418" />
          </g>

          {/* Baked Static Halos + Shared Pure-CSS Opacity-Only Twinkling Bulbs */}
          <g>
            {TREE_LIGHTS.map((b, i) => {
              const haloFill =
                b.color === "#ffe29e"
                  ? "url(#rtLightGold)"
                  : b.color === "#e8445f"
                    ? "url(#rtLightRed)"
                    : "url(#rtLightWhite)";
              return (
                <g key={i}>
                  {lightsEnabled && (
                    <circle
                      cx={b.x}
                      cy={b.y}
                      r="13"
                      fill={haloFill}
                      opacity="0.42"
                    />
                  )}
                  <circle
                    cx={b.x}
                    cy={b.y}
                    r="3.8"
                    fill={lightsEnabled ? b.color : "rgba(255, 250, 244, 0.3)"}
                    className={lightsEnabled ? `tree-light-bulb ${b.cls}` : undefined}
                    style={{ animationDelay: b.delay }}
                  />
                </g>
              );
            })}
          </g>

          {/* Baubles */}
          <g>
            {TREE_BAUBLES.map((b, i) => (
              <g key={i}>
                <rect x={b.x - 2.6} y={b.y - b.r - 2.5} width="5.2" height="3.8" rx="1" fill="#d8b062" />
                <circle cx={b.x} cy={b.y} r={b.r} fill={b.fill} stroke="rgba(255, 250, 240, 0.45)" strokeWidth="0.8" />
                <ellipse
                  cx={b.x - b.r * 0.3}
                  cy={b.y - b.r * 0.28}
                  rx={b.r * 0.28}
                  ry={b.r * 0.18}
                  transform={`rotate(-28 ${b.x - b.r * 0.3} ${b.y - b.r * 0.28})`}
                  fill="rgba(255, 255, 255, 0.72)"
                />
              </g>
            ))}
          </g>

          {/* Star on Top */}
          <g>
            <circle
              cx="230"
              cy="56"
              r={lightsEnabled ? 58 : 26}
              fill="url(#rtStarAura)"
              className={lightsEnabled ? "right-star-halo glow-pulse-el" : undefined}
            />
            <path
              d="M230,22 L239,44 L263,46 L244.5,61.5 L250.5,84.5 L230,72 L209.5,84.5 L215.5,61.5 L197,46 L221,44 Z"
              fill="url(#rtStarGold)"
              stroke="#fffce8"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="230" cy="56" r="4" fill="#ffffff" opacity="0.95" />
          </g>
        </g>

        {/* 7 Wrapped Gift Boxes */}
        <g className="tree-gift-box" style={{ transformOrigin: "82px 516px" }}>
          <g transform="translate(50, 476)">
            <rect x="0" y="9" width="64" height="52" rx="6" fill="#1f4d3a" stroke="rgba(243,228,200,0.35)" strokeWidth="1" />
            <rect x="-3" y="4" width="70" height="12" rx="4" fill="#2a624b" />
            <rect x="27" y="4" width="10" height="57" fill="#dfc084" />
            <rect x="0" y="31" width="64" height="8" fill="#dfc084" opacity="0.9" />
            <path d="M32,5 C23,-6 12,1 20,7 Z M32,5 C41,-6 52,1 44,7 Z" fill="#f0d69f" />
          </g>
        </g>

        <g className="tree-gift-box" style={{ transformOrigin: "134px 528px" }}>
          <g transform="translate(102, 488)">
            <rect x="0" y="10" width="64" height="52" rx="6" fill="#b5283d" />
            <rect x="-3" y="4" width="70" height="12" rx="4" fill="#cc354d" />
            <rect x="27" y="4" width="10" height="58" fill="#f0d394" />
            <rect x="0" y="32" width="64" height="8" fill="#f0d394" opacity="0.92" />
            <path d="M32,5 C22,-6 12,1 20,7 Z M32,5 C42,-6 52,1 44,7 Z" fill="#f6e0b0" />
            {lightsEnabled && (
              <path
                d="M52,18 L54,23 L59,25 L54,27 L52,32 L50,27 L45,25 L50,23 Z"
                fill="#fff5cf"
                className="gift-sparkle-star glow-pulse-el"
              />
            )}
          </g>
        </g>

        <g className="tree-gift-box" style={{ transformOrigin: "194px 536px" }}>
          <g transform="translate(168, 506)">
            <rect x="0" y="7" width="52" height="39" rx="5" fill="#fffdf9" stroke="rgba(201,164,92,0.55)" strokeWidth="1.1" />
            <rect x="-2" y="3" width="56" height="10" rx="3.5" fill="#ffffff" stroke="rgba(201,164,92,0.45)" strokeWidth="1" />
            <rect x="22" y="3" width="8" height="43" fill="#8f2033" />
            <rect x="0" y="23" width="52" height="7" fill="#8f2033" opacity="0.9" />
            <path d="M26,4 C18,-5 10,0 16,6 Z M26,4 C34,-5 42,0 36,6 Z" fill="#b32a40" />
          </g>
        </g>

        <g className="tree-gift-box" style={{ transformOrigin: "260px 524px" }}>
          <g transform="translate(226, 474)">
            <rect x="0" y="10" width="68" height="62" rx="6" fill="#d6ae60" stroke="rgba(255,248,225,0.45)" strokeWidth="1" />
            <rect x="-3" y="4" width="74" height="13" rx="4" fill="#e5c075" />
            <rect x="29" y="4" width="10" height="68" fill="#9e2638" />
            <rect x="0" y="36" width="68" height="9" fill="#9e2638" opacity="0.92" />
            <path d="M34,5 C24,-7 13,1 22,7 Z M34,5 C44,-7 55,1 46,7 Z" fill="#bd3148" />
            {lightsEnabled && (
              <path
                d="M16,24 L18,29 L23,31 L18,33 L16,38 L14,33 L9,31 L14,29 Z"
                fill="#ffffff"
                className="gift-sparkle-star glow-pulse-el"
                style={{ animationDelay: "1.3s" }}
              />
            )}
          </g>
        </g>

        <g className="tree-gift-box" style={{ transformOrigin: "340px 516px" }}>
          <g transform="translate(304, 476)">
            <rect x="0" y="9" width="70" height="54" rx="6" fill="#781b2c" />
            <rect x="-3" y="4" width="76" height="12" rx="4" fill="#8f2134" />
            <rect x="30" y="4" width="10" height="59" fill="#e3c382" />
            <rect x="0" y="33" width="70" height="8" fill="#e3c382" opacity="0.9" />
            <path d="M35,5 C25,-6 15,1 23,7 Z M35,5 C45,-6 55,1 47,7 Z" fill="#f3d9a4" />
          </g>
        </g>

        <g className="tree-gift-box" style={{ transformOrigin: "320px 538px" }}>
          <g transform="translate(294, 512)">
            <rect x="0" y="6" width="50" height="36" rx="5" fill="#f6dce2" stroke="rgba(201,164,92,0.5)" strokeWidth="1" />
            <rect x="-2" y="2" width="54" height="9" rx="3" fill="#fcebef" />
            <rect x="21" y="2" width="8" height="40" fill="#1f4d3a" />
            <path d="M25,3 C18,-4 11,0 16,5 Z M25,3 C32,-4 39,0 34,5 Z" fill="#2d654d" />
          </g>
        </g>

        <g className="tree-gift-box" style={{ transformOrigin: "386px 536px" }}>
          <g transform="translate(362, 504)">
            <rect x="0" y="7" width="48" height="40" rx="5" fill="#fffdf9" stroke="rgba(201,164,92,0.5)" strokeWidth="1" />
            <rect x="-2" y="3" width="52" height="9" rx="3.5" fill="#ffffff" stroke="rgba(201,164,92,0.4)" strokeWidth="0.9" />
            <rect x="20" y="3" width="8" height="44" fill="#c23047" />
            <path d="M24,4 C17,-4 10,0 15,5 Z M24,4 C31,-4 38,0 33,5 Z" fill="#d6425a" />
          </g>
        </g>
      </svg>
    </div>
  );
});

export default ChristmasRightTree;
