import React from "react";

/**
 * Tiny flat-style inline SVG Santa head perched on the "Days Until Christmas" card:
 * - Before Dec 25: peacefully sleeping with floating animated "z z Z" letters
 * - On Dec 25 or after: smiling & waving mitten with a "Merry Christmas!" badge
 */
const CountdownSanta = React.memo(function CountdownSanta({
  isChristmasOrAfter = false,
}) {
  return (
    <div
      className={`countdown-santa-wrap ${
        isChristmasOrAfter ? "is-awake" : "is-sleeping"
      }`}
      aria-hidden="true"
    >
      <svg
        width="54"
        height="54"
        viewBox="0 0 64 64"
        fill="none"
        className="countdown-santa-svg"
      >
        {/* Soft Warm Glow Behind Head */}
        <circle cx="30" cy="36" r="20" fill="rgba(217, 179, 108, 0.14)" />

        {/* Burgundy Santa Hat */}
        <path
          d="M14 27 C16 11 34 8 44 21 L46 27 Z"
          fill="#9e2638"
        />
        {/* Drooping Hat Tail + Cream Pom-Pom */}
        <path
          d="M40 16 C49 16 54 22 52 28"
          stroke="#9e2638"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="52.5" cy="29.5" r="4.8" fill="#f8efe2" />
        {/* Fluffy Cream Hat Trim */}
        <rect x="13" y="23" width="34" height="7" rx="3.5" fill="#f8efe2" />

        {/* Face */}
        <circle cx="30" cy="37" r="14" fill="#f5d0bc" />
        {/* Rosy Cheeks */}
        <circle cx="22" cy="39" r="3" fill="#f0a1b3" opacity="0.72" />
        <circle cx="38" cy="39" r="3" fill="#f0a1b3" opacity="0.72" />

        {/* Eyes: Sleeping (closed peaceful arcs) vs Awake (happy twinkling dots) */}
        {isChristmasOrAfter ? (
          <>
            <circle cx="25.5" cy="35" r="1.8" fill="#2a1510" />
            <circle cx="34.5" cy="35" r="1.8" fill="#2a1510" />
            <circle cx="26.1" cy="34.4" r="0.6" fill="#fffaf2" />
            <circle cx="35.1" cy="34.4" r="0.6" fill="#fffaf2" />
          </>
        ) : (
          <>
            <path
              d="M22.5 35.5 Q25.5 38 28.2 35.5"
              stroke="#2a1510"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M31.8 35.5 Q34.5 38 37.5 35.5"
              stroke="#2a1510"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Cute Nose */}
        <circle cx="30" cy="38.2" r="2.5" fill="#e29886" />

        {/* Fluffy Beard & Mustache */}
        <path
          d="M16 40 C16 54 23 60 30 60 C37 60 44 54 44 40 C39 45 21 45 16 40 Z"
          fill="#f8efe2"
        />
        <ellipse cx="25.5" cy="42.5" rx="5.5" ry="2.8" fill="#fffaf2" />
        <ellipse cx="34.5" cy="42.5" rx="5.5" ry="2.8" fill="#fffaf2" />

        {/* Happy Smile on Dec 25+ */}
        {isChristmasOrAfter && (
          <path
            d="M27.2 46.2 Q30 49.2 32.8 46.2"
            stroke="#9e2638"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        )}

        {/* Waving Mitten Hand on Dec 25+ */}
        {isChristmasOrAfter && (
          <g className="countdown-santa-wave">
            <path
              d="M46 47 L54 38"
              stroke="#9e2638"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="51" cy="41.5" r="3.8" fill="#f8efe2" />
            <circle cx="55.5" cy="36.5" r="4.4" fill="#d9b36c" />
          </g>
        )}
      </svg>

      {/* Sleeping "zzz" Animation Before Dec 25, or "Merry Christmas!" Pill On/After Dec 25 */}
      {isChristmasOrAfter ? (
        <span className="countdown-santa-bubble">Merry Christmas!</span>
      ) : (
        <div className="countdown-santa-zzz">
          <span className="santa-z santa-z-1">z</span>
          <span className="santa-z santa-z-2">z</span>
          <span className="santa-z santa-z-3">Z</span>
        </div>
      )}
    </div>
  );
});

export default CountdownSanta;
