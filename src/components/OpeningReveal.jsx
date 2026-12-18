import React, { useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../data/config";
import { CrimsonRibbonBow, WinterDivider } from "./WinterDecorations";
import { EDITORIAL_EASE } from "../animations/motionVariants";

const OpeningReveal = React.memo(function OpeningReveal({ show, onComplete }) {
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onComplete, 2100);
    return () => clearTimeout(timer);
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <m.div
          key="opening-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -28,
            transition: { duration: 0.65, ease: EDITORIAL_EASE },
          }}
          onClick={onComplete}
          role="presentation"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1200,
            background:
              "radial-gradient(circle at 50% 42%, var(--bg-2) 0%, var(--bg-3) 56%, var(--bg-1) 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            cursor: "pointer",
            textAlign: "center",
          }}
        >
          <m.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            style={{
              position: "relative",
              padding: "3rem clamp(2rem, 6vw, 4.5rem)",
              borderRadius: "32px",
              border: "1px solid var(--glass-border)",
              background: "rgba(42, 23, 16, 0.92)",
              boxShadow: "var(--shadow-elevated)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              maxWidth: "460px",
              width: "100%",
            }}
          >
            <m.div
              initial={{ opacity: 0, y: -10, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
              style={{ marginBottom: "1.1rem" }}
            >
              <CrimsonRibbonBow size={62} />
            </m.div>

            <m.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
              style={{
                fontSize: "var(--fs-xs)",
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: "var(--gold)",
                textTransform: "uppercase",
              }}
            >
              {BIRTHDAY_CONFIG.BIRTHDAY_DISPLAY}
            </m.span>

            <WinterDivider width="160px" margin="1rem auto" />

            <m.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: "var(--fs-lg)",
                color: "var(--text)",
                marginBottom: "0.6rem",
              }}
            >
              A Birthday Keepsake
            </m.h1>

            <m.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.92 }}
              transition={{ duration: 0.55, delay: 0.55 }}
              style={{
                fontSize: "var(--fs-sm)",
                color: "var(--text-body)",
                letterSpacing: "0.03em",
              }}
            >
              Made just for {BIRTHDAY_CONFIG.HER_NAME}
            </m.p>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
});

export default OpeningReveal;
