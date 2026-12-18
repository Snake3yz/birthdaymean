import React from "react";

const GARLAND_LIGHTS = [
  { x: 34, y: 122, color: "#ffe29e", delay: "0.0s", cls: "twinkle-1" },
  { x: 74, y: 108, color: "#e8445f", delay: "0.6s", cls: "twinkle-2" },
  { x: 118, y: 92, color: "#fffdf8", delay: "1.2s", cls: "twinkle-3" },
  { x: 168, y: 76, color: "#ffe29e", delay: "0.3s", cls: "twinkle-4" },
  { x: 222, y: 60, color: "#e8445f", delay: "1.5s", cls: "twinkle-1" },
  { x: 278, y: 46, color: "#fffdf8", delay: "0.9s", cls: "twinkle-2" },
  { x: 336, y: 32, color: "#ffe29e", delay: "1.8s", cls: "twinkle-3" },
  { x: 392, y: 20, color: "#e8445f", delay: "0.4s", cls: "twinkle-4" },
  { x: 24, y: 168, color: "#fffdf8", delay: "1.1s", cls: "twinkle-1" },
  { x: 52, y: 196, color: "#ffe29e", delay: "1.6s", cls: "twinkle-2" },
  { x: 22, y: 230, color: "#e8445f", delay: "0.2s", cls: "twinkle-3" },
];

/**
 * Memoized desktop-only top-left pine garland on its own fixed GPU compositor layer.
 * Uses baked static glow circles + 4 shared opacity-only CSS twinkle classes.
 */
const ChristmasLeftDecor = React.memo(function ChristmasLeftDecor({
  lightsEnabled = true,
}) {
  return (
    <aside
      aria-hidden="true"
      className={`christmas-left-decor ${lightsEnabled ? "lights-on" : "lights-off"}`}
    >
      <svg
        viewBox="0 0 440 280"
        fill="none"
        preserveAspectRatio="xMinYMin meet"
        className="left-garland-svg"
      >
        <defs>
          <linearGradient id="leftPineWide" x1="0" y1="0" x2="380" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#143325" />
            <stop offset="48%" stopColor="#1f4d3a" />
            <stop offset="100%" stopColor="#2e674f" />
          </linearGradient>
          <radialGradient id="leftGoldBauble" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff5d2" />
            <stop offset="48%" stopColor="#d8b062" />
            <stop offset="100%" stopColor="#946e2b" />
          </radialGradient>
          <radialGradient id="leftRedBauble" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f06e83" />
            <stop offset="50%" stopColor="#b0243a" />
            <stop offset="100%" stopColor="#6e1322" />
          </radialGradient>
        </defs>

        <path
          d="M-10,-10 L432,-10 C372,26 300,56 218,80 C148,100 94,126 68,174 C52,204 40,238 20,268 C6,240 0,206 -10,174 Z"
          fill="url(#leftPineWide)"
          opacity="0.94"
        />

        <g stroke="#347056" strokeWidth="4.2" strokeLinecap="round" opacity="0.88">
          <path d="M398,6 L372,28 M348,20 L320,46 M294,36 L266,64 M238,54 L210,84 M182,72 L154,104 M126,94 L98,128" />
          <path d="M76,128 L50,162 M60,168 L34,204 M44,206 L18,242" />
        </g>
        <g stroke="#123023" strokeWidth="3" strokeLinecap="round" opacity="0.72">
          <path d="M372,2 L348,22 M318,18 L292,42 M262,36 L236,62 M206,54 L180,82 M148,74 L122,104" />
          <path d="M88,112 L62,144 M64,154 L38,188 M44,194 L20,226" />
        </g>

        <path
          d="M362,24 Q332,38 302,44 M246,62 Q212,74 178,84 M120,104 Q92,120 74,144"
          stroke="rgba(255, 253, 250, 0.42)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        <path
          d="M408,14 Q314,46 216,66 Q120,88 54,132 Q26,162 24,238"
          stroke="rgba(201, 164, 92, 0.62)"
          strokeWidth="1.5"
          fill="none"
        />

        <g className="left-bauble-sway" style={{ transformOrigin: "316px 46px", animationDelay: "0.2s" }}>
          <line x1="316" y1="46" x2="316" y2="86" stroke="#c9a45c" strokeWidth="1.4" />
          <rect x="311.5" y="84" width="9" height="5.5" rx="1.8" fill="#c9a45c" />
          <circle cx="316" cy="102" r="14" fill="url(#leftGoldBauble)" stroke="rgba(255,248,230,0.6)" strokeWidth="0.9" />
          <ellipse cx="311.5" cy="97.5" rx="4" ry="2.6" transform="rotate(-25 311.5 97.5)" fill="rgba(255,255,255,0.75)" />
        </g>

        <g className="left-bauble-sway" style={{ transformOrigin: "204px 82px", animationDelay: "1.1s" }}>
          <line x1="204" y1="82" x2="204" y2="128" stroke="#c9a45c" strokeWidth="1.4" />
          <rect x="199.5" y="126" width="9" height="5.5" rx="1.8" fill="#c9a45c" />
          <circle cx="204" cy="145" r="15" fill="url(#leftRedBauble)" stroke="rgba(255,248,230,0.55)" strokeWidth="0.9" />
          <ellipse cx="199" cy="140" rx="4.2" ry="2.7" transform="rotate(-25 199 140)" fill="rgba(255,255,255,0.72)" />
        </g>

        <g className="left-bauble-sway" style={{ transformOrigin: "102px 124px", animationDelay: "1.8s" }}>
          <line x1="102" y1="124" x2="102" y2="168" stroke="#c9a45c" strokeWidth="1.4" />
          <rect x="98" y="166" width="8" height="5" rx="1.6" fill="#c9a45c" />
          <circle cx="102" cy="183" r="13.5" fill="url(#leftGoldBauble)" stroke="rgba(255,248,230,0.6)" strokeWidth="0.9" />
          <ellipse cx="97.8" cy="178.5" rx="3.8" ry="2.4" transform="rotate(-25 97.8 178.5)" fill="rgba(255,255,255,0.75)" />
        </g>

        <g transform="translate(246, 28) rotate(-14)">
          <path d="M22,18 L9,42 L19,38 L26,21" fill="#8b1e30" />
          <path d="M28,18 L41,42 L31,38 L24,21" fill="#8b1e30" />
          <path d="M24,17 C13,3 -2,5 1,17 C3,28 16,27 24,20 Z" fill="#bd3047" />
          <path d="M26,17 C37,3 52,5 49,17 C47,28 34,27 26,20 Z" fill="#9e2638" />
          <rect x="21" y="13.5" width="8" height="8.5" rx="3" fill="#771828" />
        </g>

        <g transform="translate(36, 152) rotate(12)">
          <path d="M18,15 L8,34 L16,30 L21,18" fill="#8b1e30" />
          <path d="M22,15 L32,34 L24,30 L19,18" fill="#8b1e30" />
          <path d="M19,14 C11,4 -1,5 1,14 C3,23 13,22 19,16 Z" fill="#bd3047" />
          <path d="M21,14 C29,4 41,5 39,14 C37,23 27,22 21,16 Z" fill="#9e2638" />
          <rect x="16.5" y="11" width="7" height="7" rx="2.5" fill="#771828" />
        </g>

        {GARLAND_LIGHTS.map((b, i) => (
          <g key={i}>
            {lightsEnabled && (
              <circle cx={b.x} cy={b.y} r="9.5" fill={b.color} opacity="0.22" />
            )}
            <circle
              cx={b.x}
              cy={b.y}
              r="3.8"
              fill={lightsEnabled ? b.color : "rgba(255,250,244,0.35)"}
              className={lightsEnabled ? `tree-light-bulb ${b.cls}` : undefined}
              style={{ animationDelay: b.delay }}
            />
          </g>
        ))}
      </svg>
    </aside>
  );
});

export default ChristmasLeftDecor;
