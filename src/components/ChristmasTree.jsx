import React, { useState, useEffect, useRef, useCallback } from "react";
import { m, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, X, Heart, Star, Gift } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../data/config";
import ChristmasSectionSanta from "./ChristmasSectionSanta";

const ORNAMENT_REACTIONS = ["nod", "wink", "wave"];

const BUBBLE_SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 24,
  mass: 0.8,
};

// Positions for up to 6 hanging ornaments across the 4 pine tiers
const ORNAMENT_POSITIONS = [
  { x: 186, y: 174, r: 12.5, delay: "0s", dur: "4.2s" },
  { x: 242, y: 190, r: 12, delay: "0.9s", dur: "4.8s" },
  { x: 158, y: 246, r: 13.5, delay: "1.6s", dur: "4.5s" },
  { x: 256, y: 262, r: 13.5, delay: "0.4s", dur: "5.1s" },
  { x: 132, y: 332, r: 14.5, delay: "1.2s", dur: "4.6s" },
  { x: 274, y: 344, r: 14, delay: "2.0s", dur: "4.9s" },
];

// Twinkling string lights sharing 4 pure-CSS opacity-only twinkle classes
const STRING_LIGHTS = [
  { x: 184, y: 142, color: "#ffe19c", delay: "0.0s", cls: "twinkle-1" },
  { x: 212, y: 150, color: "#fffdf7", delay: "0.6s", cls: "twinkle-2" },
  { x: 236, y: 146, color: "#e54b65", delay: "1.2s", cls: "twinkle-3" },
  { x: 162, y: 205, color: "#fffdf7", delay: "0.4s", cls: "twinkle-4" },
  { x: 196, y: 216, color: "#e54b65", delay: "1.5s", cls: "twinkle-1" },
  { x: 226, y: 218, color: "#ffe19c", delay: "0.9s", cls: "twinkle-2" },
  { x: 258, y: 210, color: "#fffdf7", delay: "1.8s", cls: "twinkle-3" },
  { x: 140, y: 280, color: "#ffe19c", delay: "0.3s", cls: "twinkle-4" },
  { x: 176, y: 294, color: "#fffdf7", delay: "1.1s", cls: "twinkle-1" },
  { x: 214, y: 298, color: "#e54b65", delay: "0.7s", cls: "twinkle-2" },
  { x: 248, y: 292, color: "#ffe19c", delay: "1.6s", cls: "twinkle-3" },
  { x: 280, y: 282, color: "#e54b65", delay: "0.2s", cls: "twinkle-4" },
  { x: 112, y: 364, color: "#e54b65", delay: "1.3s", cls: "twinkle-1" },
  { x: 156, y: 378, color: "#ffe19c", delay: "0.5s", cls: "twinkle-2" },
  { x: 198, y: 384, color: "#fffdf7", delay: "1.9s", cls: "twinkle-3" },
  { x: 240, y: 382, color: "#e54b65", delay: "0.8s", cls: "twinkle-4" },
  { x: 282, y: 374, color: "#ffe19c", delay: "1.4s", cls: "twinkle-1" },
  { x: 312, y: 362, color: "#fffdf7", delay: "0.1s", cls: "twinkle-2" },
];

const ChristmasTree = React.memo(function ChristmasTree({
  lightsEnabled = true,
  showSanta = true,
}) {
  const christmas = BIRTHDAY_CONFIG.CHRISTMAS;
  const ornaments = christmas.ornaments || [];
  const santaMessages = christmas.santaMessages || [];

  const [activeWish, setActiveWish] = useState(null);
  const [openedIds, setOpenedIds] = useState([]);
  const [bubbleCount, setBubbleCount] = useState(0);

  // Santa interactive reaction & burst states
  const [santaReaction, setSantaReaction] = useState("idle");
  const [reactionKey, setReactionKey] = useState(0);
  const [sackPopKey, setSackPopKey] = useState(0);
  const [starBurstKey, setStarBurstKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const stageRef = useRef(null);
  const reactionTimerRef = useRef(null);
  const lastReactionIdxRef = useRef(-1);
  const lastSantaMsgIdxRef = useRef(-1);
  const [isOffscreen, setIsOffscreen] = useState(false);

  // Pause CSS animations when tree scrolls off-screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsOffscreen(!entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    };
  }, []);

  const triggerSantaReaction = useCallback((nextReaction, durationMs = 1050) => {
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    setSantaReaction(nextReaction);
    setReactionKey((k) => k + 1);
    reactionTimerRef.current = setTimeout(() => {
      setSantaReaction("idle");
    }, durationMs);
  }, []);

  const fireSmallBurst = (event) => {
    if (reducedMotion) return;
    const x =
      event?.clientX && window.innerWidth
        ? event.clientX / window.innerWidth
        : 0.5;
    const y =
      event?.clientY && window.innerHeight
        ? event.clientY / window.innerHeight
        : 0.5;

    confetti({
      particleCount: 36,
      spread: 58,
      startVelocity: 26,
      scalar: 0.85,
      origin: { x, y },
      colors: ["#9e2638", "#d4a359", "#f6e7d4", "#e38da0", "#ffffff"],
    });
  };

  const fireStarCelebration = () => {
    if (reducedMotion) return;
    const colors = ["#f3d289", "#c69b61", "#9e2638", "#ffffff", "#f5c2cf"];

    confetti({
      particleCount: 70,
      spread: 85,
      origin: { x: 0.5, y: 0.34 },
      colors,
    });
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 60,
      origin: { x: 0.15, y: 0.55 },
      colors,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 60,
      origin: { x: 0.85, y: 0.55 },
      colors,
    });
  };

  const handleOrnamentClick = (ornament, event) => {
    setBubbleCount((c) => c + 1);
    setActiveWish({
      type: "ornament",
      id: ornament.id,
      badge: ornament.label,
      title: ornament.title,
      message: ornament.message,
      accent: ornament.color,
    });
    setOpenedIds((prev) =>
      prev.includes(ornament.id) ? prev : [...prev, ornament.id]
    );

    // Rotate randomly between nod, wink, and wave (avoiding back-to-back repeat)
    let rIdx = Math.floor(Math.random() * ORNAMENT_REACTIONS.length);
    if (rIdx === lastReactionIdxRef.current) {
      rIdx = (rIdx + 1) % ORNAMENT_REACTIONS.length;
    }
    lastReactionIdxRef.current = rIdx;
    triggerSantaReaction(ORNAMENT_REACTIONS[rIdx], 1050);

    fireSmallBurst(event);
  };

  const handleStarClick = () => {
    setBubbleCount((c) => c + 1);
    setStarBurstKey((k) => k + 1);
    setActiveWish({
      type: "star",
      id: "star-wish",
      badge: "Ho ho ho! ✨",
      title: christmas.starWishTitle,
      message: christmas.starWishMessage,
      accent: "#c69b61",
    });
    triggerSantaReaction("star", 1200);
    fireStarCelebration();
  };

  const handleSantaTap = (event) => {
    if (!santaMessages.length) return;
    let mIdx = Math.floor(Math.random() * santaMessages.length);
    if (santaMessages.length > 1 && mIdx === lastSantaMsgIdxRef.current) {
      mIdx = (mIdx + 1) % santaMessages.length;
    }
    lastSantaMsgIdxRef.current = mIdx;

    setBubbleCount((c) => c + 1);
    setSackPopKey((k) => k + 1);
    setActiveWish({
      type: "santa",
      id: `santa-msg-${mIdx}`,
      badge: "From Santa's Sack",
      title: "Ho Ho Ho! A Secret For You 🎁",
      message: santaMessages[mIdx],
      accent: "#d9b36c",
    });
    triggerSantaReaction("hop", 750);
    fireSmallBurst(event);
  };

  const handleKeyActivate = (callback) => (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      callback(e);
    }
  };

  return (
    <div
      ref={stageRef}
      className={`christmas-tree-stage ${lightsEnabled ? "lights-on" : "lights-off"} ${isOffscreen ? "is-offscreen" : ""}`}
    >
      {/* Center Tree + Left-Side Standing Santa Scene */}
      <div className="christmas-scene-stage">
        {/* Pre-made soft radial glow behind the tree (opacity-only, zero blur filter) */}
        <m.div
          aria-hidden="true"
          animate={{ opacity: lightsEnabled ? 0.8 : 0.15 }}
          transition={{ duration: 0.6 }}
          style={{
            position: "absolute",
            top: "44%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "min(86vw, 460px)",
            height: "min(86vw, 460px)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(244, 211, 148, 0.28) 0%, rgba(201, 76, 106, 0.12) 44%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Standing Santa Claus on the Left of the Tree */}
        {showSanta && (
          <ChristmasSectionSanta
            reaction={santaReaction}
            reactionKey={reactionKey}
            sackPopKey={sackPopKey}
            starBurstKey={starBurstKey}
            reducedMotion={reducedMotion}
            onTapSanta={handleSantaTap}
          />
        )}

        {/* Interactive SVG Christmas Tree (Centered) */}
        <div className="christmas-tree-center-wrap">
        <svg
          viewBox="0 0 420 505"
          role="img"
          aria-label="Interactive Christmas tree with glowing star, twinkling lights, hanging ornaments, and wrapped gifts"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            overflow: "visible",
          }}
        >
          <defs>
            {/* Layered deep winter-pine gradients */}
            <linearGradient id="pineTier1" x1="210" y1="92" x2="210" y2="188" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3c624d" />
              <stop offset="100%" stopColor="#264234" />
            </linearGradient>
            <linearGradient id="pineTier2" x1="210" y1="154" x2="210" y2="262" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#355846" />
              <stop offset="100%" stopColor="#213a2e" />
            </linearGradient>
            <linearGradient id="pineTier3" x1="210" y1="226" x2="210" y2="342" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2f503f" />
              <stop offset="100%" stopColor="#1b3227" />
            </linearGradient>
            <linearGradient id="pineTier4" x1="210" y1="304" x2="210" y2="416" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#294738" />
              <stop offset="100%" stopColor="#162920" />
            </linearGradient>
            <linearGradient id="barkGrad" x1="186" y1="406" x2="234" y2="466" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#775341" />
              <stop offset="55%" stopColor="#5d3f31" />
              <stop offset="100%" stopColor="#432c22" />
            </linearGradient>
            <linearGradient id="goldStarGrad" x1="184" y1="34" x2="236" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff4cf" />
              <stop offset="45%" stopColor="#ebc374" />
              <stop offset="100%" stopColor="#c18e42" />
            </linearGradient>
            <radialGradient id="starAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255, 232, 163, 0.92)" />
              <stop offset="55%" stopColor="rgba(235, 195, 116, 0.34)" />
              <stop offset="100%" stopColor="rgba(235, 195, 116, 0)" />
            </radialGradient>
          </defs>

          {/* Snow-dusted ground ellipse */}
          <ellipse
            cx="210"
            cy="468"
            rx="156"
            ry="20"
            fill="rgba(248, 239, 226, 0.14)"
            stroke="rgba(217, 179, 108, 0.32)"
            strokeWidth="1.2"
          />
          <ellipse
            cx="210"
            cy="466"
            rx="116"
            ry="12"
            fill="rgba(0, 0, 0, 0.28)"
          />

          {/* Tree Trunk */}
          <rect
            x="190"
            y="404"
            width="40"
            height="62"
            rx="7"
            fill="url(#barkGrad)"
          />
          <path
            d="M202 414V458M218 418V455"
            stroke="rgba(255, 240, 225, 0.14)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Tier 4 (Bottom widest pine layer) */}
          <path
            d="M210 296 L342 406 Q312 416 284 408 Q248 420 210 412 Q172 420 136 408 Q108 416 78 406 Z"
            fill="url(#pineTier4)"
          />
          {/* Subtle snow frost on bottom tier */}
          <path
            d="M92 402 Q114 410 136 404 M284 404 Q306 410 328 402"
            stroke="rgba(255, 253, 250, 0.35)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Tier 3 */}
          <path
            d="M210 218 L314 330 Q288 340 264 332 Q238 344 210 336 Q182 344 156 332 Q132 340 106 330 Z"
            fill="url(#pineTier3)"
          />
          <path
            d="M118 326 Q138 334 156 328 M264 328 Q282 334 302 326"
            stroke="rgba(255, 253, 250, 0.38)"
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Tier 2 */}
          <path
            d="M210 148 L286 254 Q264 264 244 256 Q226 266 210 260 Q194 266 176 256 Q156 264 134 254 Z"
            fill="url(#pineTier2)"
          />
          <path
            d="M144 250 Q160 257 176 252 M244 252 Q260 257 276 250"
            stroke="rgba(255, 253, 250, 0.42)"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />

          {/* Tier 1 (Top crown) */}
          <path
            d="M210 86 L260 180 Q242 188 228 182 Q218 189 210 185 Q202 189 192 182 Q178 188 160 180 Z"
            fill="url(#pineTier1)"
          />
          <path
            d="M170 176 Q182 182 192 178 M228 178 Q238 182 250 176"
            stroke="rgba(255, 253, 250, 0.45)"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Delicate Champagne Garland Curves */}
          <g fill="none" stroke="rgba(235, 198, 130, 0.48)" strokeWidth="1.5" strokeLinecap="round">
            <path d="M176 144 Q210 162 244 144" />
            <path d="M152 206 Q210 232 268 206" />
            <path d="M128 280 Q210 314 292 280" />
            <path d="M100 362 Q210 402 320 362" />
          </g>

          {/* Baked Static Halos + Shared Pure-CSS Opacity-Only Twinkling Bulbs */}
          <g aria-hidden="true">
            {STRING_LIGHTS.map((bulb, i) => (
              <g key={i}>
                {lightsEnabled && (
                  <circle
                    cx={bulb.x}
                    cy={bulb.y}
                    r="8"
                    fill={bulb.color}
                    opacity="0.22"
                  />
                )}
                <circle
                  cx={bulb.x}
                  cy={bulb.y}
                  r="3.2"
                  fill={lightsEnabled ? bulb.color : "rgba(255, 248, 240, 0.35)"}
                  className={lightsEnabled ? `tree-light-bulb ${bulb.cls}` : undefined}
                  style={{ animationDelay: bulb.delay }}
                />
              </g>
            ))}
          </g>

          {/* Interactive Hanging Ornaments */}
          {ornaments.slice(0, ORNAMENT_POSITIONS.length).map((ornament, idx) => {
            const pos = ORNAMENT_POSITIONS[idx];
            const isOpened = openedIds.includes(ornament.id);
            const isSelected = activeWish?.id === ornament.id;

            return (
              <g
                key={ornament.id}
                role="button"
                tabIndex={0}
                aria-label={`Open Christmas wish ornament: ${ornament.label}`}
                onClick={(e) => handleOrnamentClick(ornament, e)}
                onKeyDown={handleKeyActivate((e) => handleOrnamentClick(ornament, e))}
                className="tree-ornament-group"
                style={{
                  cursor: "pointer",
                  transformOrigin: `${pos.x}px ${pos.y - pos.r - 5}px`,
                  animationDelay: pos.delay,
                  animationDuration: pos.dur,
                }}
              >
                {/* Invisible touch-friendly target circle (min 36px hit area) */}
                <circle cx={pos.x} cy={pos.y} r={20} fill="transparent" />

                {/* Hanging gold string & ornament cap */}
                <line
                  x1={pos.x}
                  y1={pos.y - pos.r - 6}
                  x2={pos.x}
                  y2={pos.y - pos.r - 1}
                  stroke="#e3c07d"
                  strokeWidth="1.2"
                />
                <rect
                  x={pos.x - 3.5}
                  y={pos.y - pos.r - 3}
                  width="7"
                  height="4.5"
                  rx="1.5"
                  fill="#d8b06a"
                />

                {/* Soft glowing ring on active / glowing ornament */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={pos.r + (isSelected ? 6 : 4)}
                  fill={ornament.highlight || "#f6d899"}
                  opacity={isSelected ? 0.55 : lightsEnabled ? 0.28 : 0.12}
                />

                {/* Ornament glass sphere */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={pos.r}
                  fill={ornament.color || "#9e2638"}
                  stroke={isSelected || isOpened ? "#fff4cf" : "rgba(255, 250, 240, 0.45)"}
                  strokeWidth={isSelected ? 2 : 1}
                />

                {/* Specular glass reflection */}
                <ellipse
                  cx={pos.x - pos.r * 0.3}
                  cy={pos.y - pos.r * 0.28}
                  rx={pos.r * 0.28}
                  ry={pos.r * 0.18}
                  transform={`rotate(-28 ${pos.x - pos.r * 0.3} ${pos.y - pos.r * 0.28})`}
                  fill="rgba(255, 255, 255, 0.65)"
                />

                {/* Tiny sparkle star inside opened ornaments */}
                {isOpened && (
                  <circle
                    cx={pos.x + pos.r * 0.24}
                    cy={pos.y + pos.r * 0.24}
                    r="2.1"
                    fill="#fff7d6"
                  />
                )}
              </g>
            );
          })}

          {/* Interactive Glowing Golden Star on Top */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Tap the golden star for a big Christmas sparkle wish"
            onClick={handleStarClick}
            onKeyDown={handleKeyActivate(handleStarClick)}
            className="tree-star-button"
            style={{ cursor: "pointer", transformOrigin: "210px 64px" }}
          >
            {/* Large touch area */}
            <circle cx="210" cy="64" r="34" fill="transparent" />

            {/* Soft golden halo */}
            <circle
              cx="210"
              cy="64"
              r={lightsEnabled ? 36 : 24}
              fill="url(#starAura)"
              className={lightsEnabled ? "tree-star-halo glow-pulse-el" : undefined}
            />

            {/* 5-point Star */}
            <path
              d="M210 34 L217.8 53.5 L238.8 55.2 L222.8 68.8 L227.8 89.2 L210 78.2 L192.2 89.2 L197.2 68.8 L181.2 55.2 L202.2 53.5 Z"
              fill="url(#goldStarGrad)"
              stroke="#fff8e0"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <circle cx="210" cy="64" r="3" fill="#fffdf7" opacity="0.85" />
          </g>

          {/* Wrapped Gift Boxes Under the Tree */}
          <g aria-hidden="true">
            {/* Gift 1: Ivory & Velvet Crimson Ribbon (Left) */}
            <g transform="translate(106, 420)">
              <rect
                x="0"
                y="8"
                width="54"
                height="44"
                rx="6"
                fill="#fdf8f1"
                stroke="rgba(198, 155, 97, 0.45)"
                strokeWidth="1.1"
              />
              <rect x="-3" y="4" width="60" height="11" rx="4" fill="#fffdfa" stroke="rgba(198, 155, 97, 0.45)" strokeWidth="1" />
              <rect x="22" y="4" width="10" height="48" fill="#9e2638" />
              <rect x="0" y="26" width="54" height="8" fill="#9e2638" opacity="0.92" />
              {/* Bow */}
              <path d="M27 5 C19 -5 10 1 17 6 C21 8 25 6 27 5 Z" fill="#b83249" />
              <path d="M27 5 C35 -5 44 1 37 6 C33 8 29 6 27 5 Z" fill="#b83249" />
            </g>

            {/* Gift 2: Deep Burgundy & Champagne Gold Ribbon (Right) */}
            <g transform="translate(254, 416)">
              <rect
                x="0"
                y="10"
                width="60"
                height="48"
                rx="6"
                fill="#8f2134"
                stroke="rgba(255, 240, 230, 0.22)"
                strokeWidth="1"
              />
              <rect x="-3" y="5" width="66" height="12" rx="4" fill="#a82a40" />
              <rect x="25" y="5" width="10" height="53" fill="#dfc088" />
              <rect x="0" y="30" width="60" height="8" fill="#dfc088" opacity="0.92" />
              {/* Bow */}
              <path d="M30 6 C21 -5 11 1 19 7 C24 9 28 7 30 6 Z" fill="#ebd2a0" />
              <path d="M30 6 C39 -5 49 1 41 7 C36 9 32 7 30 6 Z" fill="#ebd2a0" />
            </g>

            {/* Gift 3: Soft Blush Mini Box (Center-Left Front) */}
            <g transform="translate(154, 440)">
              <rect
                x="0"
                y="6"
                width="40"
                height="32"
                rx="5"
                fill="#f6dce2"
                stroke="rgba(198, 155, 97, 0.35)"
                strokeWidth="1"
              />
              <rect x="-2" y="2" width="44" height="9" rx="3.5" fill="#fae8ec" stroke="rgba(198, 155, 97, 0.3)" strokeWidth="0.9" />
              <rect x="16.5" y="2" width="7" height="36" fill="#c69b61" />
              <path d="M20 3 C14 -4 8 0 13 4 Z" fill="#d8b06a" />
              <path d="M20 3 C26 -4 32 0 27 4 Z" fill="#d8b06a" />
            </g>
          </g>
        </svg>
        </div>
      </div>

      {/* Subtle Progress Hint */}
      <p className="christmas-tree-hint">
        <Sparkles size={17} color="var(--gold)" style={{ flexShrink: 0 }} />
        <span>
          {openedIds.length > 0
            ? `${openedIds.length} of ${ornaments.length} ornament wishes opened`
            : christmas.hint}
        </span>
      </p>

      {/* Santa's Interactive Speech Bubble (Below scene on desktop, above tree centered on mobile) */}
      <div className={`santa-wish-bubble-slot ${showSanta ? "has-santa" : ""}`}>
        <AnimatePresence mode="wait">
          {activeWish ? (
            <m.div
              key={`${activeWish.id}-${bubbleCount}`}
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 12 }
              }
              animate={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: -8 }
              }
              transition={reducedMotion ? { duration: 0.25 } : BUBBLE_SPRING}
              className={`santa-wish-bubble ${showSanta ? "with-tail" : ""}`}
              role="status"
              aria-live="polite"
            >
              <button
                type="button"
                onClick={() => setActiveWish(null)}
                aria-label="Close Christmas wish"
                className="santa-wish-close-btn"
              >
                <X size={17} />
              </button>

              <div className="santa-wish-badge">
                {activeWish.type === "star" ? (
                  <Star size={15} fill="var(--gold)" color="var(--gold)" />
                ) : activeWish.type === "santa" ? (
                  <Gift size={15} color="var(--gold)" />
                ) : (
                  <Heart size={15} fill="var(--rose-accent)" color="var(--rose-accent)" />
                )}
                <span>{activeWish.badge}</span>
              </div>

              <h3 className="santa-wish-title">{activeWish.title}</h3>

              <p className="santa-wish-text">"{activeWish.message}"</p>
            </m.div>
          ) : (
            <m.div
              key="santa-default-bubble"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={reducedMotion ? { duration: 0.22 } : BUBBLE_SPRING}
              className={`santa-wish-bubble santa-wish-bubble-default ${showSanta ? "with-tail" : ""}`}
            >
              <div className="santa-wish-badge">
                <Sparkles size={14} color="var(--gold)" />
                <span>Santa's Reading Corner</span>
              </div>
              <p className="santa-wish-text">
                "{christmas.santaDefaultBubble || "Tap any glowing ornament and I'll read you a secret wish!"}"
              </p>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
});

export default ChristmasTree;
