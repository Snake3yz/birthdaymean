import React from "react";
import { m } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../data/config";

const DeliverySanta = React.memo(function DeliverySanta({ isWaving = false }) {
  const deliveryText =
    BIRTHDAY_CONFIG.CHRISTMAS?.santaDeliveryText || "Special delivery!";

  return (
    <div className="delivery-santa-wrap">
      {/* Speech Bubble */}
      <m.div
        animate={isWaving ? { scale: [1, 1.08, 1], y: [0, -3, 0] } : { scale: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="delivery-santa-bubble"
      >
        <span>{isWaving ? "Ho Ho Ho! ❤️" : deliveryText}</span>
      </m.div>

      {/* Cute Flat Standing Santa SVG */}
      <m.div
        animate={isWaving ? { y: [0, -7, 0] } : { y: 0 }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
        className="delivery-santa-figure"
      >
        <svg
          viewBox="0 0 156 196"
          fill="none"
          role="img"
          aria-label="Santa Claus standing beside your birthday gift box"
          style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
        >
          {/* Soft Ground Shadow */}
          <ellipse cx="76" cy="184" rx="44" ry="8" fill="rgba(0, 0, 0, 0.35)" />

          {/* Little Dark Cocoa Boots */}
          <rect x="48" y="166" width="22" height="15" rx="7" fill="#2a1510" />
          <rect x="82" y="166" width="22" height="15" rx="7" fill="#2a1510" />
          <rect x="46" y="162" width="24" height="6" rx="3" fill="#f8efe2" />
          <rect x="82" y="162" width="24" height="6" rx="3" fill="#f8efe2" />

          {/* Left Arm Resting Cozy by Side */}
          <path
            d="M48 106 Q32 122 36 138"
            stroke="#9e2638"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <circle cx="36" cy="134" r="8" fill="#f8efe2" />
          <circle cx="37" cy="141" r="7.5" fill="#d9b36c" />

          {/* Right Arm — Animated Waving Arm when Opening the Gift */}
          <m.g
            style={{ transformOrigin: "104px 104px" }}
            animate={
              isWaving
                ? { rotate: [0, -48, -14, -52, -16, -42, 0] }
                : { rotate: [0, -8, 0] }
            }
            transition={
              isWaving
                ? { duration: 0.85, ease: "easeInOut" }
                : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M104 106 Q124 94 132 76"
              stroke="#9e2638"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <circle cx="129" cy="82" r="8" fill="#f8efe2" />
            <circle cx="134" cy="73" r="8" fill="#d9b36c" />
          </m.g>

          {/* Plump Burgundy Coat Body */}
          <path
            d="M40 162 C38 116 50 92 76 92 C102 92 114 116 112 162 Z"
            fill="#9e2638"
          />
          {/* Cream Coat Bottom Hem & Center Stripe */}
          <rect x="38" y="154" width="76" height="12" rx="6" fill="#f8efe2" />
          <rect x="70" y="96" width="12" height="60" rx="5" fill="#f8efe2" />

          {/* Dark Brown Belt & Gold Buckle */}
          <rect x="42" y="128" width="68" height="11" rx="4" fill="#2a1510" />
          <rect
            x="67"
            y="125"
            width="18"
            height="17"
            rx="4"
            fill="none"
            stroke="#d9b36c"
            strokeWidth="3.5"
          />
          <circle cx="76" cy="133.5" r="2.2" fill="#f2d497" />

          {/* Santa Head */}
          <circle cx="76" cy="64" r="26" fill="#f5d0bc" />
          {/* Rosy Cheeks */}
          <circle cx="62" cy="68" r="5" fill="#f0a1b3" opacity="0.72" />
          <circle cx="90" cy="68" r="5" fill="#f0a1b3" opacity="0.72" />
          {/* Twinkling Eyes */}
          <circle cx="67.5" cy="61" r="2.8" fill="#2a1510" />
          <circle cx="84.5" cy="61" r="2.8" fill="#2a1510" />
          <circle cx="68.5" cy="60" r="0.9" fill="#fffaf2" />
          <circle cx="85.5" cy="60" r="0.9" fill="#fffaf2" />
          {/* Cute Round Nose */}
          <circle cx="76" cy="66.5" r="4.2" fill="#e29886" />

          {/* Fluffy Cream Beard & Mustache */}
          <path
            d="M50 69 C50 95 62 108 76 108 C90 108 102 95 102 69 C92 78 60 78 50 69 Z"
            fill="#f8efe2"
          />
          <ellipse cx="67" cy="73.5" rx="10" ry="5" fill="#fffaf2" />
          <ellipse cx="85" cy="73.5" rx="10" ry="5" fill="#fffaf2" />
          {/* Cheerful Smile */}
          <path
            d="M71 81 Q76 86.5 81 81"
            stroke="#9e2638"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Burgundy Hat + Drooping Tail + Cream Trim + Pom-Pom */}
          <path
            d="M49 47 C52 21 82 14 101 38 L104 47 Z"
            fill="#9e2638"
          />
          <path
            d="M95 28 C111 29 119 41 114 52"
            stroke="#9e2638"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle cx="114" cy="54" r="8.5" fill="#f8efe2" />
          <rect x="46" y="40" width="60" height="12" rx="6" fill="#f8efe2" />
        </svg>
      </m.div>
    </div>
  );
});

export default DeliverySanta;
