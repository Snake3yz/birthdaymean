import React from "react";
import { m } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../data/config";
import { Sparkles, Calendar, ArrowRight } from "lucide-react";
import {
  CrimsonRibbonBow,
  ChristmasWreathBow,
  HangingStarOrnament,
  WinterDivider,
} from "../components/WinterDecorations";
import FlyingSanta from "../components/FlyingSanta";
import HeroCountdowns from "../components/HeroCountdowns";
import WinterWonderlandSimulator from "../components/WinterWonderlandSimulator";
import {
  staggerContainer,
  fadeUpItem,
  SPRING_HOVER,
} from "../animations/motionVariants";

/**
 * Landing Hero Page:
 * - Zero 1-second state re-renders (countdowns live in isolated ref-driven HeroCountdowns)
 * - Uses LazyMotion `m` and pure radial-gradient hero glow (zero filter: blur)
 */
const LandingPage = React.memo(function LandingPage({
  onOpenGift,
  showChristmas = true,
  showSanta = true,
  holidayEffectsOn = true,
}) {
  const christmas = BIRTHDAY_CONFIG.CHRISTMAS;

  return (
    <div
      className={`page-shell ${showChristmas ? "landing-page-shell" : ""}`}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: showChristmas ? "space-between" : "center",
        textAlign: "center",
      }}
    >
      <HangingStarOrnament side="right" stringHeight={70} delay="1.4s" />

      {/* Flying Santa & Reindeer Across Top Sky (behind hero text, below nav & music) */}
      {showChristmas && showSanta && <FlyingSanta />}

      {/* Soft Warm Radial Gold Glow Behind Hero (pure radial-gradient, zero blur filter) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "36%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(96vw, 780px)",
          height: "min(96vw, 620px)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201, 164, 92, 0.14) 0%, rgba(158, 38, 56, 0.08) 42%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <m.div
        className="container"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "980px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <m.div variants={fadeUpItem} style={{ marginBottom: "0.75rem" }}>
          {showChristmas ? (
            <ChristmasWreathBow size={86} />
          ) : (
            <CrimsonRibbonBow size={54} />
          )}
        </m.div>

        <m.div variants={fadeUpItem} style={{ marginBottom: "1.2rem" }}>
          <span className="romantic-badge">
            <Sparkles size={13} color="var(--gold)" />
            <span>A Personal Birthday Keepsake</span>
          </span>
        </m.div>

        <m.div
          variants={fadeUpItem}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            fontSize: "var(--fs-sm)",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--gold)",
            marginBottom: "0.95rem",
          }}
        >
          <Calendar size={17} color="var(--gold)" />
          <span>{BIRTHDAY_CONFIG.LANDING_SUBTITLE}</span>
        </m.div>

        <m.h1
          variants={fadeUpItem}
          style={{
            fontSize: "var(--fs-hero)",
            fontWeight: 600,
            lineHeight: 1.1,
            color: "var(--text)",
            marginBottom: showChristmas ? "0.4rem" : "0.55rem",
            textShadow: "0 4px 24px rgba(0, 0, 0, 0.4)",
          }}
        >
          {BIRTHDAY_CONFIG.LANDING_TITLE}
        </m.h1>

        {showChristmas && (
          <m.div
            variants={fadeUpItem}
            style={{
              fontFamily: "var(--font-script)",
              fontSize: "var(--fs-lg)",
              fontWeight: 600,
              color: "var(--gold)",
              lineHeight: 1.18,
              marginBottom: "0.25rem",
            }}
          >
            &amp; {christmas.heroGreeting} ✨
          </m.div>
        )}

        <m.div variants={fadeUpItem} style={{ width: "100%" }}>
          <WinterDivider width="220px" margin="1.35rem auto" />
        </m.div>

        <m.p
          variants={fadeUpItem}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--fs-base)",
            fontStyle: "italic",
            fontWeight: 500,
            color: "var(--text-body)",
            lineHeight: 1.65,
            maxWidth: "700px",
            marginBottom: "1.85rem",
          }}
        >
          "{BIRTHDAY_CONFIG.LANDING_QUOTE}"
        </m.p>

        <m.div variants={fadeUpItem} style={{ marginBottom: "2.25rem" }}>
          <m.button
            onClick={onOpenGift}
            id="open-gift-btn"
            className="btn-romantic"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_HOVER}
            style={{
              fontSize: "var(--fs-sm)",
              minHeight: "52px",
              padding: "1.05rem 2.75rem",
            }}
          >
            <Sparkles size={19} />
            <span>{BIRTHDAY_CONFIG.LANDING_CTA}</span>
            <ArrowRight size={19} />
          </m.button>
        </m.div>

        {/* Ref-Driven Countdowns (Zero React Re-Renders Per Second) */}
        <m.div variants={fadeUpItem} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <HeroCountdowns showChristmas={showChristmas} showSanta={showSanta} />
        </m.div>
      </m.div>

      {/* Full-Width Interactive Winter Wonderland Simulator — Mean & Yuth (Bottom 35–45% of Homepage) */}
      {showChristmas && (
        <WinterWonderlandSimulator
          lightsEnabled={holidayEffectsOn}
          snowEnabled={holidayEffectsOn}
        />
      )}
    </div>
  );
});

export default LandingPage;
