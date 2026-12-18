import React from "react";
import { m } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../data/config";
import InteractiveCake from "../components/InteractiveCake";
import { WinterDivider, HangingStarOrnament } from "../components/WinterDecorations";
import { ArrowRight, Gift } from "lucide-react";
import {
  staggerContainer,
  fadeUpItem,
  scaleRevealItem,
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
} from "../animations/motionVariants";

const ROMAN = ["I", "II", "III", "IV", "V"];

export default function BirthdayPage({ onNext }) {
  const section = BIRTHDAY_CONFIG.BIRTHDAY_SECTION;

  return (
    <div className="page-shell">
      <HangingStarOrnament side="right" stringHeight={78} delay="0.6s" />

      <m.div
        className="container"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{ maxWidth: "900px", textAlign: "center" }}
      >
        {/* Header */}
        <div className="section-header" style={{ marginBottom: "2.5rem" }}>
          <m.div variants={fadeUpItem} style={{ marginBottom: "1.1rem" }}>
            <span className="romantic-badge">
              <Gift size={13} />
              <span>{section.badge}</span>
            </span>
          </m.div>

          <m.h2 variants={fadeUpItem} className="section-title">
            {section.title}
          </m.h2>

          <m.div variants={fadeUpItem}>
            <WinterDivider width="200px" margin="1.15rem auto" />
          </m.div>

          <m.p variants={fadeUpItem} className="section-lead">
            {section.description}
          </m.p>
        </div>

        {/* Interactive Birthday Cake */}
        <m.div variants={scaleRevealItem} style={{ marginBottom: "3.75rem" }}>
          <InteractiveCake />
        </m.div>

        {/* Birthday Wishes Keepsake Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 275px), 1fr))",
            gap: "1.75rem",
            marginBottom: "3.75rem",
            textAlign: "left",
          }}
        >
          {section.wishes.map((wish, index) => (
            <m.div
              key={index}
              className="stationery-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, delay: index * 0.08, ease: EDITORIAL_EASE }}
              whileHover={{ y: -6 }}
              style={{
                padding: "2.2rem 2rem",
                borderRadius: "24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.1rem",
                }}
              >
                <span style={{ fontSize: "1.8rem" }}>{wish.icon}</span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontSize: "var(--fs-sm)",
                    color: "var(--gold)",
                    letterSpacing: "0.08em",
                  }}
                >
                  Wish {ROMAN[index] || index + 1}
                </span>
              </div>
              <h3
                style={{
                  fontSize: "var(--fs-md)",
                  color: "var(--text-main)",
                  marginBottom: "0.65rem",
                }}
              >
                {wish.title}
              </h3>
              <p
                style={{
                  fontSize: "var(--fs-base)",
                  color: "var(--text-body)",
                  lineHeight: 1.65,
                }}
              >
                {wish.text}
              </p>
            </m.div>
          ))}
        </div>

        {/* Next Section Button */}
        <m.button
          onClick={onNext}
          id="goto-memories-btn"
          className="btn-romantic"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>All About Her</span>
          <ArrowRight size={17} />
        </m.button>
      </m.div>
    </div>
  );
}
