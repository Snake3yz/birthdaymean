import React from "react";
import { m } from "framer-motion";
import { TreePine, ArrowRight } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../data/config";
import ChristmasTree from "../components/ChristmasTree";
import {
  WinterDivider,
  HangingStarOrnament,
} from "../components/WinterDecorations";
import {
  staggerContainer,
  fadeUpItem,
  scaleRevealItem,
} from "../animations/motionVariants";

export default function ChristmasPage({
  lightsEnabled = true,
  showSanta = true,
  onNext,
}) {
  const christmas = BIRTHDAY_CONFIG.CHRISTMAS;

  return (
    <div className="page-shell">
      <HangingStarOrnament side="left" stringHeight={82} delay="0.2s" />
      <HangingStarOrnament side="right" stringHeight={64} delay="1.6s" />

      <m.div
        className="container"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{ maxWidth: "1120px", textAlign: "center" }}
      >
        {/* Header */}
        <div className="section-header" style={{ marginBottom: "2.25rem" }}>
          <m.div variants={fadeUpItem} style={{ marginBottom: "1rem" }}>
            <span className="romantic-badge">
              <TreePine size={15} />
              <span>{christmas.badge}</span>
            </span>
          </m.div>

          <m.h2 variants={fadeUpItem} className="section-title">
            {christmas.title}
          </m.h2>

          <m.div variants={fadeUpItem}>
            <WinterDivider width="200px" margin="1.15rem auto" />
          </m.div>

          <m.p
            variants={fadeUpItem}
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(1.15rem, 1rem + 0.5vw, 1.6rem)",
              color: "var(--text-body)",
              lineHeight: 1.7,
              maxWidth: "740px",
              margin: "0 auto",
              textWrap: "balance",
            }}
          >
            "{christmas.quote}"
          </m.p>
        </div>

        {/* Interactive SVG Christmas Tree + Standing Santa & Speech Bubble */}
        <m.div variants={scaleRevealItem} style={{ marginBottom: "2.75rem" }}>
          <ChristmasTree lightsEnabled={lightsEnabled} showSanta={showSanta} />
        </m.div>

        {/* Next Section CTA */}
        {onNext && (
          <m.div variants={fadeUpItem} style={{ textAlign: "center" }}>
            <m.button
              onClick={onNext}
              id="goto-surprise-from-xmas-btn"
              className="btn-romantic"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>{christmas.nextCta}</span>
              <ArrowRight size={17} />
            </m.button>
          </m.div>
        )}
      </m.div>
    </div>
  );
}
