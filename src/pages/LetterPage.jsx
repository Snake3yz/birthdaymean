import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../data/config";
import {
  CrimsonRibbonBow,
  WinterDivider,
  HangingStarOrnament,
} from "../components/WinterDecorations";
import { Mail, Heart, Sparkles, ArrowRight, RotateCcw } from "lucide-react";
import {
  staggerContainer,
  fadeUpItem,
  EDITORIAL_EASE,
} from "../animations/motionVariants";

export default function LetterPage({ onNext }) {
  const [stage, setStage] = useState("sealed"); // "sealed" | "opening" | "open"
  const letter = BIRTHDAY_CONFIG.LOVE_LETTER;

  const handleOpenLetter = () => {
    if (stage !== "sealed") return;
    setStage("opening");
    setTimeout(() => setStage("open"), 520);
  };

  const handleCloseLetter = () => {
    setStage("sealed");
  };

  return (
    <div className="page-shell">
      <HangingStarOrnament side="right" stringHeight={70} delay="0.8s" />

      <m.div
        className="container"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{ maxWidth: "820px", textAlign: "center" }}
      >
        <div className="section-header" style={{ marginBottom: "2.8rem" }}>
          <m.div variants={fadeUpItem} style={{ marginBottom: "1rem" }}>
            <span className="romantic-badge">
              <Mail size={13} />
              <span>A Birthday Note</span>
            </span>
          </m.div>

          <m.h2 variants={fadeUpItem} className="section-title">
            A Birthday <em>Letter For You</em>
          </m.h2>

          <m.div variants={fadeUpItem}>
            <WinterDivider width="200px" margin="1.15rem auto" />
          </m.div>

          <m.p variants={fadeUpItem} className="section-lead">
            Some birthday wishes deserve to be written down and kept. Open the envelope to read yours.
          </m.p>
        </div>

        <AnimatePresence mode="wait">
          {stage !== "open" ? (
            <m.div
              key="closed-envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginBottom: "3rem",
              }}
            >
              {/* Warm Parchment Envelope with Crimson Ribbon & Wax Seal */}
              <m.div
                onClick={handleOpenLetter}
                id="envelope-container"
                whileHover={stage === "sealed" ? { y: -6, scale: 1.02 } : undefined}
                whileTap={stage === "sealed" ? { scale: 0.99 } : undefined}
                style={{
                  position: "relative",
                  width: "min(90vw, 390px)",
                  height: "256px",
                  background: "linear-gradient(180deg, #f9f0e0 0%, #ebd9bc 100%)",
                  borderRadius: "20px",
                  boxShadow:
                    "0 28px 60px -14px rgba(0, 0, 0, 0.65), 0 0 32px rgba(217, 179, 108, 0.16), inset 0 0 0 1px rgba(217, 179, 108, 0.6)",
                  cursor: "pointer",
                  margin: "0 auto 2.2rem auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  perspective: "900px",
                  overflow: "visible",
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "22px",
                    background:
                      "linear-gradient(90deg, #7a1929, var(--burgundy) 50%, #7a1929)",
                    opacity: 0.92,
                    zIndex: 1,
                  }}
                />

                <m.div
                  aria-hidden="true"
                  animate={{ y: stage === "opening" ? -38 : 0 }}
                  transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                  style={{
                    position: "absolute",
                    top: "14px",
                    left: "20px",
                    right: "20px",
                    height: "150px",
                    background: "var(--parchment-bg-1)",
                    borderRadius: "10px",
                    border: "1px solid rgba(180, 140, 82, 0.35)",
                    boxShadow: "0 4px 14px rgba(42, 29, 32, 0.12)",
                    zIndex: 2,
                  }}
                />

                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "20px",
                    background:
                      "linear-gradient(180deg, transparent 42%, #f4e6cf 42%, #e8d4b5 100%)",
                    zIndex: 3,
                    pointerEvents: "none",
                  }}
                />

                <m.div
                  aria-hidden="true"
                  animate={{ rotateX: stage === "opening" ? -165 : 0 }}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "136px",
                    transformOrigin: "top center",
                    zIndex: stage === "opening" ? 1 : 5,
                    pointerEvents: "none",
                  }}
                >
                  <svg
                    viewBox="0 0 390 136"
                    preserveAspectRatio="none"
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "block",
                      filter: "drop-shadow(0 6px 10px rgba(42, 20, 12, 0.18))",
                    }}
                  >
                    <path
                      d="M0,18 Q0,0 18,0 L372,0 Q390,0 390,18 L195,134 Z"
                      fill="#f2e2c7"
                      stroke="rgba(180, 140, 82, 0.48)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </m.div>

                <m.div
                  animate={{
                    scale: stage === "opening" ? 0.6 : 1,
                    opacity: stage === "opening" ? 0 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  style={{
                    position: "absolute",
                    top: "98px",
                    zIndex: 10,
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle at 35% 30%, #c83e56 0%, var(--burgundy) 55%, #651422 100%)",
                    boxShadow:
                      "0 8px 20px rgba(70, 14, 24, 0.55), inset 0 2px 5px rgba(255, 230, 230, 0.38)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text)",
                    border: "2px solid rgba(217, 179, 108, 0.85)",
                  }}
                >
                  <Heart size={24} fill="var(--text)" />
                </m.div>

                <div
                  style={{
                    position: "absolute",
                    bottom: "1.45rem",
                    fontFamily: "var(--font-script)",
                    fontSize: "var(--fs-lg)",
                    color: "var(--parchment-ink)",
                    zIndex: 6,
                    background: "rgba(249, 240, 224, 0.94)",
                    padding: "0.08rem 1.05rem",
                    borderRadius: "999px",
                  }}
                >
                  Happy Birthday ✨
                </div>
              </m.div>

              <m.button
                onClick={handleOpenLetter}
                id="open-letter-btn"
                className="btn-romantic"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                style={{ fontSize: "var(--fs-sm)", minHeight: "52px", padding: "1rem 2.7rem" }}
              >
                <span>Open Letter 💌</span>
                <Sparkles size={18} />
              </m.button>
            </m.div>
          ) : (
            /* Warm Candlelit Parchment Letter with Dark Brown Ink */
            <m.div
              key="opened-letter"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              style={{ marginBottom: "3rem" }}
            >
              <div
                className="parchment-letter"
                style={{
                  padding: "clamp(2rem, 5.5vw, 4.2rem)",
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "1rem",
                    marginBottom: "2rem",
                    paddingBottom: "1.25rem",
                    borderBottom: "1px solid rgba(158, 114, 58, 0.3)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "var(--fs-xs)",
                      fontWeight: 600,
                      color: "var(--burgundy)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                    }}
                  >
                    Birthday Keepsake • {letter.date}
                  </div>
                  <CrimsonRibbonBow size={46} />
                </div>

                <m.h3
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.5 }}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--fs-lg)",
                    fontStyle: "italic",
                    fontWeight: 600,
                    color: "var(--parchment-ink)",
                    marginBottom: "1.9rem",
                  }}
                >
                  {letter.recipient}
                </m.h3>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.55rem",
                    marginBottom: "2.6rem",
                  }}
                >
                  {letter.paragraphs.map((para, index) => (
                    <m.p
                      key={index}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.2 + index * 0.12,
                        duration: 0.55,
                        ease: EDITORIAL_EASE,
                      }}
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "var(--fs-md)",
                        lineHeight: 1.8,
                        color: "var(--parchment-ink)",
                      }}
                    >
                      {para}
                    </m.p>
                  ))}
                </div>

                <m.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.65, duration: 0.6 }}
                  style={{
                    marginTop: "2.2rem",
                    borderTop: "1px dashed rgba(158, 114, 58, 0.42)",
                    paddingTop: "1.75rem",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--fs-md)",
                        fontStyle: "italic",
                        color: "var(--parchment-muted)",
                        marginBottom: "0.4rem",
                      }}
                    >
                      {letter.closing}
                    </p>
                    <div
                      style={{
                        fontFamily: "var(--font-script)",
                        fontSize: "var(--fs-lg)",
                        color: "var(--burgundy)",
                        lineHeight: 1.15,
                      }}
                    >
                      {letter.sender}
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "50%",
                      background:
                        "radial-gradient(circle at 35% 30%, #c83e56, var(--burgundy) 65%, #6a1624)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text)",
                      boxShadow: "0 4px 12px rgba(70, 14, 24, 0.35)",
                      border: "2px solid rgba(217, 179, 108, 0.8)",
                    }}
                  >
                    <Heart size={20} fill="var(--text)" />
                  </div>
                </m.div>

                {letter.postscript && (
                  <div
                    style={{
                      marginTop: "1.75rem",
                      padding: "1.15rem 1.4rem",
                      borderRadius: "14px",
                      background: "rgba(158, 38, 56, 0.08)",
                      borderLeft: "2.5px solid var(--burgundy)",
                      fontSize: "var(--fs-base)",
                      color: "var(--parchment-muted)",
                      fontStyle: "italic",
                      lineHeight: 1.65,
                    }}
                  >
                    {letter.postscript}
                  </div>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1rem",
                  marginTop: "2.25rem",
                }}
              >
                <m.button
                  onClick={handleCloseLetter}
                  id="refold-letter-btn"
                  className="btn-secondary"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <RotateCcw size={15} />
                  <span>Fold Letter Again</span>
                </m.button>

                <m.button
                  onClick={onNext}
                  id="goto-surprise-btn"
                  className="btn-romantic"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span>Continue ✨</span>
                  <ArrowRight size={17} />
                </m.button>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
