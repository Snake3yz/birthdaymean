import React, { useState, useRef, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../data/config";
import confetti from "canvas-confetti";
import {
  CrimsonRibbonBow,
  WinterDivider,
  HangingStarOrnament,
  MiniEvergreenTree,
} from "../components/WinterDecorations";
import DeliverySanta from "../components/DeliverySanta";
import { Gift, Heart, Sparkles, RotateCcw, Check } from "lucide-react";
import {
  staggerContainer,
  fadeUpItem,
  EDITORIAL_EASE,
} from "../animations/motionVariants";

export default function SurprisePage({ onRestart, showSanta = true }) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isSantaWaving, setIsSantaWaving] = useState(false);
  const [sealedPromises, setSealedPromises] = useState({});
  const waveTimerRef = useRef(null);
  const surprise = BIRTHDAY_CONFIG.SURPRISE;

  useEffect(() => {
    return () => {
      if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    };
  }, []);

  const triggerGrandConfetti = () => {
    const palette = ["#9e2638", "#f0a1b3", "#d9b36c", "#f8efe2", "#ffffff"];

    confetti({
      particleCount: 75,
      angle: 60,
      spread: 68,
      origin: { x: 0, y: 0.72 },
      colors: palette,
    });

    confetti({
      particleCount: 75,
      angle: 120,
      spread: 68,
      origin: { x: 1, y: 0.72 },
      colors: palette,
    });

    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 110,
        origin: { y: 0.45 },
        colors: palette,
      });
    }, 320);
  };

  const handleOpenSurprise = () => {
    if (isRevealed || isSantaWaving) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (showSanta && !prefersReduced) {
      setIsSantaWaving(true);
      waveTimerRef.current = setTimeout(() => {
        setIsRevealed(true);
        triggerGrandConfetti();
      }, 720);
      return;
    }

    setIsRevealed(true);
    triggerGrandConfetti();
  };

  const togglePromise = (index) => {
    setSealedPromises((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div
      className="page-shell"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <HangingStarOrnament side="right" stringHeight={86} delay="1.4s" />

      {/* Pre-made soft radial aura (opacity & scale only, zero filter: blur) */}
      <m.div
        aria-hidden="true"
        animate={{
          opacity: isRevealed ? 0.9 : 0.4,
          scale: isRevealed ? 1.15 : 0.9,
        }}
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        style={{
          position: "absolute",
          top: "42%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(92vw, 680px)",
          height: "min(92vw, 680px)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(217, 179, 108, 0.2) 0%, rgba(158, 38, 56, 0.12) 42%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <m.div
        className="container"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{ maxWidth: "820px", position: "relative", zIndex: 1 }}
      >
        <m.div variants={fadeUpItem} style={{ marginBottom: "1.2rem" }}>
          <span className="romantic-badge">
            <Gift size={13} />
            <span>{surprise.sectionBadge}</span>
          </span>
        </m.div>

        <AnimatePresence mode="wait">
          {!isRevealed ? (
            <m.div
              key="gift-mystery"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
                Just One More <em>Birthday Surprise</em>
              </h2>

              <WinterDivider width="190px" margin="0.9rem auto 1.3rem auto" />

              <p
                className="section-lead"
                style={{ maxWidth: "560px", margin: "0 auto 3.2rem auto" }}
              >
                One last wrapped birthday keepsake waiting just for you. Tap the ribbon box to open your surprise.
              </p>

              {/* Gift Box + Standing Delivery Santa Side-by-Side */}
              <div className="surprise-gift-stage">
                {/* Interactive Gift Box */}
                <m.div
                  onClick={handleOpenSurprise}
                  id="gift-box-trigger"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{
                    scale: 1.06,
                    rotate: [-1.5, 1.5, -1.5, 0],
                    transition: { duration: 0.45 },
                  }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    position: "relative",
                    width: "178px",
                    height: "184px",
                    flexShrink: 0,
                    cursor: "pointer",
                  }}
                  title="Click to unwrap your surprise"
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "-10px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 6,
                    }}
                  >
                    <CrimsonRibbonBow size={74} />
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      top: "26px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "176px",
                      height: "36px",
                      background: "linear-gradient(135deg, #f8efe2 0%, #e5d2b5 100%)",
                      borderRadius: "12px",
                      border: "1px solid var(--gold)",
                      boxShadow: "0 10px 24px -6px rgba(0, 0, 0, 0.55)",
                      zIndex: 4,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "26px",
                        height: "100%",
                        background:
                          "linear-gradient(90deg, #7a1929, var(--burgundy) 50%, #7a1929)",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "156px",
                      height: "126px",
                      background: "linear-gradient(180deg, #f3e4cb 0%, #dfc9a6 100%)",
                      borderRadius: "0 0 18px 18px",
                      border: "1px solid var(--gold)",
                      borderTop: "none",
                      boxShadow: "0 26px 50px -10px rgba(0, 0, 0, 0.65)",
                      zIndex: 2,
                      display: "flex",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: "26px",
                        height: "100%",
                        background:
                          "linear-gradient(90deg, #7a1929, var(--burgundy) 50%, #7a1929)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "52%",
                        left: 0,
                        right: 0,
                        height: "2px",
                        background: "rgba(217, 179, 108, 0.5)",
                      }}
                    />
                  </div>
                </m.div>

                {showSanta && <DeliverySanta isWaving={isSantaWaving} />}
              </div>

              <m.button
                onClick={handleOpenSurprise}
                id="open-surprise-btn"
                className="btn-romantic"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                style={{ fontSize: "var(--fs-sm)", minHeight: "52px", padding: "1.05rem 2.85rem" }}
              >
                <Sparkles size={19} />
                <span>{surprise.buttonText}</span>
              </m.button>
            </m.div>
          ) : (
            <m.div
              key="gift-revealed"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            >
              <m.h2
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.65, ease: EDITORIAL_EASE }}
                style={{
                  fontSize: "var(--fs-hero)",
                  fontWeight: 600,
                  color: "var(--text)",
                  marginBottom: "0.85rem",
                  lineHeight: 1.1,
                  textShadow: "0 4px 28px rgba(217, 179, 108, 0.25)",
                }}
              >
                {surprise.cardTitle}
              </m.h2>

              <WinterDivider width="220px" margin="1.2rem auto 1.6rem auto" />

              <m.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.6 }}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--fs-lg)",
                  fontStyle: "italic",
                  fontWeight: 500,
                  color: "var(--gold-bright)",
                  lineHeight: 1.42,
                  maxWidth: "700px",
                  margin: "0 auto 1.35rem auto",
                }}
              >
                "{surprise.finalMessage}"
              </m.p>

              <m.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                style={{
                  fontSize: "var(--fs-base)",
                  color: "var(--text-body)",
                  maxWidth: "620px",
                  margin: "0 auto 2.9rem auto",
                  lineHeight: 1.65,
                }}
              >
                {surprise.subMessage}
              </m.p>

              {/* Dark Glass Forever Promises Card */}
              <m.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.65, ease: EDITORIAL_EASE }}
                className="glass-card"
                style={{
                  padding: "clamp(1.9rem, 4vw, 2.75rem)",
                  borderRadius: "28px",
                  maxWidth: "680px",
                  margin: "0 auto 2.9rem auto",
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.5rem",
                    marginBottom: "1.5rem",
                    paddingBottom: "1rem",
                    borderBottom: "1px solid var(--glass-border)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.55rem",
                      color: "var(--gold)",
                      fontFamily: "var(--font-serif)",
                      fontWeight: 600,
                      fontSize: "var(--fs-md)",
                    }}
                  >
                    <Heart size={20} fill="var(--rose-accent)" color="var(--rose-accent)" />
                    <span>{surprise.promiseBadge}</span>
                  </div>
                  <MiniEvergreenTree size={22} />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
                  {surprise.promises.map((promise, index) => {
                    const isSealed = !!sealedPromises[index];
                    return (
                      <m.button
                        key={index}
                        type="button"
                        onClick={() => togglePromise(index)}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.95rem",
                          minHeight: "48px",
                          padding: "0.9rem 1.15rem",
                          borderRadius: "16px",
                          background: isSealed
                            ? "var(--burgundy-soft)"
                            : "var(--glass-bg-cell)",
                          border: "1px solid",
                          borderColor: isSealed
                            ? "var(--gold)"
                            : "var(--glass-border)",
                          fontSize: "var(--fs-base)",
                          color: "var(--text)",
                          lineHeight: 1.65,
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "transform 0.2s ease, opacity 0.2s ease",
                        }}
                      >
                        <span
                          style={{
                            width: "26px",
                            height: "26px",
                            borderRadius: "50%",
                            backgroundColor: isSealed
                              ? "var(--burgundy)"
                              : "var(--gold-soft)",
                            border: "1px solid var(--gold-border)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: isSealed ? "var(--text)" : "var(--gold)",
                            flexShrink: 0,
                            marginTop: "3px",
                            transition: "transform 0.2s ease, opacity 0.2s ease",
                          }}
                        >
                          <Check size={14} strokeWidth={3} />
                        </span>
                        <span>{promise}</span>
                      </m.button>
                    );
                  })}
                </div>
              </m.div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1rem",
                }}
              >
                <m.button
                  onClick={triggerGrandConfetti}
                  id="more-confetti-btn"
                  className="btn-romantic"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Sparkles size={16} />
                  <span>Celebrate Again ✨</span>
                </m.button>

                <m.button
                  onClick={onRestart}
                  id="restart-journey-btn"
                  className="btn-secondary"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <RotateCcw size={15} />
                  <span>Revisit From The Start</span>
                </m.button>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
