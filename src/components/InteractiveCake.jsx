import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, RotateCcw, Heart } from "lucide-react";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "../animations/motionVariants";

const CANDLE_COUNT = 4;

const InteractiveCake = React.memo(function InteractiveCake() {
  const [litCandles, setLitCandles] = useState([true, true, true, true]);
  const allBlown = litCandles.every((lit) => !lit);

  const fireWishConfetti = () => {
    confetti({
      particleCount: 85,
      spread: 76,
      origin: { y: 0.58 },
      colors: ["#9e2638", "#d66d84", "#c69b61", "#f6e7d4", "#ffffff"],
    });
  };

  const toggleSingleCandle = (idx) => {
    if (!litCandles[idx]) return;
    const next = litCandles.map((lit, i) => (i === idx ? false : lit));
    setLitCandles(next);
    if (next.every((lit) => !lit)) {
      setTimeout(fireWishConfetti, 220);
    }
  };

  const handleBlowAll = () => {
    if (allBlown) return;
    // Blow candles out in a quick romantic wave from left to right
    litCandles.forEach((_, idx) => {
      setTimeout(() => {
        setLitCandles((prev) => prev.map((lit, i) => (i === idx ? false : lit)));
      }, idx * 110);
    });
    setTimeout(fireWishConfetti, CANDLE_COUNT * 110 + 140);
  };

  const handleRelight = () => {
    setLitCandles([true, true, true, true]);
  };

  return (
    <m.div
      className="stationery-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      style={{
        padding: "2.6rem clamp(1.5rem, 4vw, 2.75rem)",
        textAlign: "center",
        maxWidth: "580px",
        margin: "0 auto",
        overflow: "hidden",
      }}
    >
      {/* Pre-made soft candlelight halo (opacity & scale only, zero blur filter) */}
      <m.div
        aria-hidden="true"
        animate={{
          opacity: allBlown ? 0.1 : 0.65,
          scale: allBlown ? 0.85 : 1,
        }}
        transition={{ duration: 0.7 }}
        style={{
          position: "absolute",
          top: "8%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "300px",
          height: "210px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(246, 206, 134, 0.36) 0%, rgba(232, 165, 178, 0.14) 48%, transparent 72%)",
          pointerEvents: "none",
        }}
      />

      <div className="romantic-badge" style={{ marginBottom: "1.4rem", position: "relative" }}>
        <Sparkles size={13} />
        <span>Birthday Wish Maker</span>
      </div>

      {/* Artisan Winter-Blush Cake Illustration */}
      <div
        style={{
          position: "relative",
          width: "240px",
          height: "190px",
          margin: "0 auto 1.4rem auto",
        }}
      >
        {/* Individually interactive candles */}
        <div
          style={{
            position: "absolute",
            top: "10px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "20px",
            zIndex: 10,
          }}
        >
          {litCandles.map((isLit, idx) => (
            <m.button
              key={idx}
              type="button"
              onClick={() => toggleSingleCandle(idx)}
              whileHover={isLit ? { scale: 1.12 } : undefined}
              whileTap={isLit ? { scale: 0.94 } : undefined}
              aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
              title={isLit ? "Tap to blow out this candle" : "Wish made"}
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                background: "transparent",
                border: "none",
                cursor: isLit ? "pointer" : "default",
                padding: "0 2px",
              }}
            >
              {/* Flame or Smoke */}
              <div style={{ height: "24px", display: "flex", alignItems: "flex-end" }}>
                {isLit ? (
                  <div
                    style={{
                      width: "12px",
                      height: "19px",
                      background:
                        "radial-gradient(ellipse at 50% 82%, #fffbe6 0%, #ffd166 48%, #f27405 100%)",
                      borderRadius: "50% 50% 35% 35% / 62% 62% 38% 38%",
                      animation: `flameFlicker ${0.78 + idx * 0.14}s ease-in-out infinite alternate`,
                      marginBottom: "2px",
                      transformOrigin: "center bottom",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "50%",
                      backgroundColor: "rgba(155, 133, 138, 0.55)",
                      animation: "smokeRise 1.5s ease-out forwards",
                      marginBottom: "4px",
                    }}
                  />
                )}
              </div>

              {/* Wick */}
              <div
                style={{
                  width: "2px",
                  height: "5px",
                  backgroundColor: "#3b2c2e",
                }}
              />

              {/* Taper Candle */}
              <div
                style={{
                  width: "9px",
                  height: "38px",
                  borderRadius: "3px 3px 1px 1px",
                  background:
                    idx % 2 === 0
                      ? "linear-gradient(180deg, #fffdf9 0%, #f5e2c4 100%)"
                      : "linear-gradient(180deg, #fae2e8 0%, #c94c6a 100%)",
                  boxShadow: "inset 0 0 3px rgba(42, 29, 32, 0.14)",
                }}
              />
            </m.button>
          ))}
        </div>

        {/* Top Cream Tier */}
        <div
          style={{
            position: "absolute",
            top: "64px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "144px",
            height: "46px",
            background: "linear-gradient(180deg, #fffdfa 0%, #f9ecee 100%)",
            borderRadius: "16px 16px 6px 6px",
            border: "1.5px solid #ffffff",
            boxShadow: "0 6px 16px rgba(94, 24, 38, 0.1)",
            zIndex: 4,
            overflow: "hidden",
          }}
        >
          {/* Thin crimson satin ribbon around top tier */}
          <div
            style={{
              position: "absolute",
              bottom: "6px",
              left: 0,
              right: 0,
              height: "5px",
              background: "linear-gradient(90deg, #881e2f, #b53046, #881e2f)",
              opacity: 0.9,
            }}
          />
        </div>

        {/* Bottom Blush-Ivory Tier */}
        <div
          style={{
            position: "absolute",
            top: "102px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "198px",
            height: "58px",
            background: "linear-gradient(180deg, #f8dde3 0%, #e7b5c1 100%)",
            borderRadius: "16px 16px 10px 10px",
            border: "1.5px solid rgba(255, 255, 255, 0.92)",
            boxShadow: "0 12px 24px -6px rgba(94, 24, 38, 0.2)",
            zIndex: 2,
          }}
        >
          {/* Sugar pearl trim */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              padding: "8px 14px 0 14px",
            }}
          >
            {[...Array(7)].map((_, i) => (
              <span
                key={i}
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  backgroundColor: "#fffdf9",
                  boxShadow: "0 1px 3px rgba(94, 24, 38, 0.16)",
                }}
              />
            ))}
          </div>

          {/* Subtle pine sprig & winter berries on bottom right corner of cake */}
          <svg
            width="38"
            height="22"
            viewBox="0 0 38 22"
            fill="none"
            style={{ position: "absolute", bottom: "5px", right: "10px", opacity: 0.9 }}
          >
            <path
              d="M4 16C11 15 17 11 23 6M10 18C16 16 22 14 29 12"
              stroke="#5e7261"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="17" cy="13" r="2.4" fill="#9e2638" />
            <circle cx="22" cy="15" r="2" fill="#b83249" />
            <circle cx="21" cy="10.5" r="1.7" fill="#c69b61" />
          </svg>
        </div>

        {/* Champagne-Gold Marble Cake Stand */}
        <div
          style={{
            position: "absolute",
            top: "156px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "234px",
            height: "12px",
            background: "linear-gradient(90deg, #ead7ba, #fffdf9 50%, #ead7ba)",
            borderRadius: "999px",
            border: "1px solid rgba(198, 155, 97, 0.4)",
            boxShadow: "0 8px 20px rgba(42, 29, 32, 0.1)",
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "167px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "54px",
            height: "14px",
            background: "linear-gradient(180deg, #e5cfa9, #f7efe2)",
            borderRadius: "0 0 12px 12px",
            opacity: 0.85,
          }}
        />
      </div>

      {/* Prompt / Wish Reveal */}
      <AnimatePresence mode="wait">
        {!allBlown ? (
          <m.div
            key="cake-lit"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <p
              style={{
                fontSize: "var(--fs-base)",
                color: "var(--text-body)",
                marginBottom: "1.35rem",
                lineHeight: 1.65,
              }}
            >
              Close your eyes, make a quiet wish, and tap any candle — or blow them all out together.
            </p>
            <m.button
              onClick={handleBlowAll}
              id="blow-candles-btn"
              className="btn-romantic"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <Sparkles size={17} />
              <span>Blow Out The Candles ✨</span>
            </m.button>
          </m.div>
        ) : (
          <m.div
            key="cake-blown"
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                color: "var(--gold)",
                fontFamily: "var(--font-serif)",
                fontSize: "var(--fs-md)",
                fontWeight: 600,
                marginBottom: "0.65rem",
              }}
            >
              <Heart size={20} fill="var(--rose-accent)" color="var(--rose-accent)" />
              <span>Your Wish Is In The Stars ✨</span>
            </div>
            <p
              style={{
                fontSize: "var(--fs-base)",
                color: "var(--text-body)",
                lineHeight: 1.65,
                marginBottom: "1.4rem",
              }}
            >
              May every quiet hope you carry in your heart bloom warmly through this winter and all the year ahead.
            </p>
            <m.button
              onClick={handleRelight}
              id="relight-candles-btn"
              className="btn-secondary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <RotateCcw size={16} />
              <span>Relight Candles</span>
            </m.button>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  );
});

export default InteractiveCake;
