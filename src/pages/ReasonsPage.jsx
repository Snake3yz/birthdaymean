import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../data/config";
import { WinterDivider } from "../components/WinterDecorations";
import {
  Heart,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Shuffle,
} from "lucide-react";
import {
  staggerContainer,
  fadeUpItem,
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
} from "../animations/motionVariants";

export default function ReasonsPage({ onNext }) {
  const [expandedId, setExpandedId] = useState("01");
  const [likes, setLikes] = useState({});
  const [popHeartId, setPopHeartId] = useState(null);

  const toggleExpand = (number) => {
    setExpandedId(expandedId === number ? null : number);
  };

  const toggleLike = (e, number) => {
    e.stopPropagation();
    setLikes((prev) => ({
      ...prev,
      [number]: (prev[number] || 0) + 1,
    }));
    setPopHeartId(`${number}-${Date.now()}`);
  };

  const pickRandomReason = () => {
    const others = BIRTHDAY_CONFIG.REASONS.filter((r) => r.number !== expandedId);
    const chosen = others[Math.floor(Math.random() * others.length)];
    if (chosen) {
      setExpandedId(chosen.number);
      const el = document.getElementById(`reason-card-${chosen.number}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="page-shell">
      <m.div
        className="container"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{ maxWidth: "940px" }}
      >
        <div className="section-header" style={{ marginBottom: "2.4rem" }}>
          <m.div variants={fadeUpItem} style={{ marginBottom: "1rem" }}>
            <span className="romantic-badge">
              <Heart size={13} fill="var(--rose-accent)" color="var(--rose-accent)" />
              <span>Celebrating You</span>
            </span>
          </m.div>

          <m.h2 variants={fadeUpItem} className="section-title">
            Reasons You're <em>Special</em>
          </m.h2>

          <m.div variants={fadeUpItem}>
            <WinterDivider width="200px" margin="1.15rem auto" />
          </m.div>

          <m.p
            variants={fadeUpItem}
            className="section-lead"
            style={{ marginBottom: "1.6rem" }}
          >
            There are a million little things that make you wonderfully you. Tap any card to read a birthday note.
          </m.p>

          <m.div variants={fadeUpItem}>
            <m.button
              type="button"
              onClick={pickRandomReason}
              id="random-reason-btn"
              className="btn-secondary"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <Shuffle size={16} color="var(--gold)" />
              <span>Pick a Note for Me</span>
              <Sparkles size={16} color="var(--gold)" />
            </m.button>
          </m.div>
        </div>

        <div className="reasons-grid">
          {BIRTHDAY_CONFIG.REASONS.map((item, idx) => {
            const isExpanded = expandedId === item.number;
            const likeCount = likes[item.number] || 0;
            const showPop = popHeartId && popHeartId.startsWith(`${item.number}-`);

            return (
              <m.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.65,
                  delay: (idx % 3) * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={{ y: -5 }}
                className="glass-card"
                onClick={() => toggleExpand(item.number)}
                id={`reason-card-${item.number}`}
                style={{
                  padding: "2.15rem 1.95rem",
                  borderRadius: "24px",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  borderColor: isExpanded
                    ? "var(--gold)"
                    : "var(--glass-border)",
                }}
              >
                <m.div
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: isExpanded ? 1 : 0, opacity: isExpanded ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "24px",
                    right: "24px",
                    height: "2.5px",
                    borderRadius: "0 0 4px 4px",
                    background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
                    transformOrigin: "center",
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontStyle: "italic",
                      fontSize: "var(--fs-lg)",
                      fontWeight: 600,
                      color: isExpanded ? "var(--gold-bright)" : "var(--gold)",
                      lineHeight: 1,
                    }}
                  >
                    {item.number}
                  </span>
                  <span
                    style={{
                      fontSize: "var(--fs-xs)",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "0.32rem 0.85rem",
                      borderRadius: "999px",
                      backgroundColor: "var(--burgundy-soft)",
                      border: "1px solid var(--glass-border)",
                      color: "var(--gold-bright)",
                    }}
                  >
                    {item.badge}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "var(--fs-md)",
                    color: "var(--text)",
                    marginBottom: "0.65rem",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontSize: "var(--fs-base)",
                    color: "var(--text-body)",
                    lineHeight: 1.65,
                  }}
                >
                  "{item.short}"
                </p>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <m.div
                      key="detail"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    >
                      <div
                        style={{
                          paddingTop: "1.1rem",
                          marginTop: "1.1rem",
                          borderTop: "1px dashed var(--glass-border)",
                          fontSize: "var(--fs-base)",
                          color: "var(--text)",
                          lineHeight: 1.65,
                        }}
                      >
                        <p>{item.detail}</p>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>

                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: "1.35rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <m.button
                    type="button"
                    onClick={(e) => toggleLike(e, item.number)}
                    id={`like-reason-${item.number}`}
                    whileTap={{ scale: 0.88 }}
                    style={{
                      position: "relative",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.42rem",
                      minHeight: "44px",
                      background: likeCount > 0 ? "var(--burgundy-soft)" : "transparent",
                      border: "1px solid",
                      borderColor:
                        likeCount > 0 ? "var(--gold-border-strong)" : "transparent",
                      color: likeCount > 0 ? "var(--rose-accent)" : "var(--text-muted)",
                      fontSize: "var(--fs-sm)",
                      fontWeight: 500,
                      cursor: "pointer",
                      padding: "0.4rem 0.85rem",
                      borderRadius: "999px",
                      transition: "transform 0.2s ease, opacity 0.2s ease",
                    }}
                    title="Send a heart for this reason"
                  >
                    <Heart
                      size={17}
                      fill={likeCount > 0 ? "var(--rose-accent)" : "none"}
                    />
                    <span>{likeCount > 0 ? likeCount : "Love this"}</span>

                    {showPop && (
                      <m.span
                        key={popHeartId}
                        initial={{ opacity: 1, y: 0, scale: 0.7 }}
                        animate={{ opacity: 0, y: -22, scale: 1.25 }}
                        transition={{ duration: 0.65, ease: "easeOut" }}
                        style={{
                          position: "absolute",
                          top: "-6px",
                          left: "12px",
                          color: "var(--rose-accent)",
                          fontSize: "var(--fs-xs)",
                          pointerEvents: "none",
                        }}
                      >
                        ♥
                      </m.span>
                    )}
                  </m.button>

                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.28rem",
                      fontSize: "var(--fs-sm)",
                      color: "var(--gold)",
                      fontWeight: 600,
                    }}
                  >
                    <span>{isExpanded ? "Close" : "Read note"}</span>
                    <m.span
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.28 }}
                      style={{ display: "inline-flex" }}
                    >
                      <ChevronDown size={16} />
                    </m.span>
                  </span>
                </div>
              </m.div>
            );
          })}
        </div>

        <div style={{ textAlign: "center" }}>
          <m.button
            onClick={onNext}
            id="goto-letter-btn"
            className="btn-romantic"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Read Your Birthday Letter</span>
            <ArrowRight size={17} />
          </m.button>
        </div>
      </m.div>
    </div>
  );
}
