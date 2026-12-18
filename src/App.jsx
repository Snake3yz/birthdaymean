import React, { useState, useCallback, useEffect, Suspense, lazy } from "react";
import { LazyMotion, domAnimation, m, AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import SnowToggleButton from "./components/SnowToggleButton";
import AmbientBackground from "./components/AmbientBackground";
import ChristmasLeftDecor from "./components/ChristmasLeftDecor";
import ChristmasRightTree from "./components/ChristmasRightTree";
import OpeningReveal from "./components/OpeningReveal";
import PerformanceMonitor from "./components/PerformanceMonitor";
import { FairyLights, MiniEvergreenTree } from "./components/WinterDecorations";
import { BIRTHDAY_CONFIG, isChristmasSeasonEnabled, isSantaEnabled } from "./data/config";
import { romanticAudio } from "./utils/audio";
import { pageTransition } from "./animations/motionVariants";

// Keep Home hero eager for instant first paint; lazy-load secondary sections
import LandingPage from "./pages/LandingPage";

const BirthdayPage = lazy(() => import("./pages/BirthdayPage"));
const MemoriesPage = lazy(() => import("./pages/MemoriesPage"));
const ReasonsPage = lazy(() => import("./pages/ReasonsPage"));
const LetterPage = lazy(() => import("./pages/LetterPage"));
const ChristmasPage = lazy(() => import("./pages/ChristmasPage"));
const SurprisePage = lazy(() => import("./pages/SurprisePage"));

function PageFallback() {
  return (
    <div
      className="page-shell"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--gold)",
        fontFamily: "var(--font-display)",
        fontStyle: "italic",
        fontSize: "var(--fs-md)",
      }}
    >
      Preparing your keepsake…
    </div>
  );
}

export default function App() {
  const christmasEnabled = isChristmasSeasonEnabled();
  const santaEnabled = isSantaEnabled();
  const [activePage, setActivePage] = useState("home");
  const [showOpening, setShowOpening] = useState(true);
  const [qualityTier, setQualityTier] = useState(0);
  const [holidayEffectsOn, setHolidayEffectsOn] = useState(() => {
    if (!christmasEnabled) return false;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return false;
    }
    return true;
  });

  const handlePageChange = useCallback((newPage) => {
    setActivePage((prev) => (prev === newPage ? prev : newPage));
  }, []);

  const handleToggleHoliday = useCallback(() => {
    setHolidayEffectsOn((prev) => !prev);
  }, []);

  const handleCompleteOpening = useCallback(() => {
    setShowOpening(false);
  }, []);

  // Auto-play Sia - Snowman smoothly on open and loop continuously until site closes
  useEffect(() => {
    romanticAudio.startAutoPlay(BIRTHDAY_CONFIG.BACKGROUND_MUSIC.src);
    return () => romanticAudio.cleanup();
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div
          style={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Adaptive Quality Controller + Dev-only ?debug FPS HUD */}
          <PerformanceMonitor onQualityTierChange={setQualityTier} />

          {/* Opening Keepsake Curtain */}
          <OpeningReveal show={showOpening} onComplete={handleCompleteOpening} />

          {/* Soft Full-Viewport Edge Vignette (z-index: 1, own compositor layer) */}
          <div className="page-vignette" aria-hidden="true" />

          {/* Background Christmas Decorations (z-index: 2, memoized, fixed GPU layers) */}
          {christmasEnabled && <ChristmasLeftDecor lightsEnabled={holidayEffectsOn} />}
          {christmasEnabled && activePage !== "home" && (
            <ChristmasRightTree lightsEnabled={holidayEffectsOn} />
          )}

          {/* Main Content Area (z-index: 4) */}
          <main
            style={{
              flex: 1,
              position: "relative",
              zIndex: 4,
            }}
          >
            <AnimatePresence
              mode="wait"
              onExitComplete={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              <m.div
                key={activePage}
                initial={pageTransition.initial}
                animate={pageTransition.animate}
                exit={pageTransition.exit}
              >
                <Suspense fallback={<PageFallback />}>
                  {activePage === "home" && (
                    <LandingPage
                      showChristmas={christmasEnabled}
                      showSanta={santaEnabled}
                      holidayEffectsOn={holidayEffectsOn}
                      onOpenGift={() => handlePageChange("birthday")}
                    />
                  )}
                  {activePage === "birthday" && (
                    <BirthdayPage onNext={() => handlePageChange("memories")} />
                  )}
                  {activePage === "memories" && (
                    <MemoriesPage
                      qualityTier={qualityTier}
                      onNext={() => handlePageChange("reasons")}
                    />
                  )}
                  {activePage === "reasons" && (
                    <ReasonsPage onNext={() => handlePageChange("letter")} />
                  )}
                  {activePage === "letter" && (
                    <LetterPage
                      onNext={() =>
                        handlePageChange(christmasEnabled ? "christmas" : "surprise")
                      }
                    />
                  )}
                  {christmasEnabled && activePage === "christmas" && (
                    <ChristmasPage
                      lightsEnabled={holidayEffectsOn}
                      showSanta={santaEnabled}
                      onNext={() => handlePageChange("surprise")}
                    />
                  )}
                  {activePage === "surprise" && (
                    <SurprisePage
                      showSanta={santaEnabled}
                      onRestart={() => handlePageChange("home")}
                    />
                  )}
                </Suspense>
              </m.div>
            </AnimatePresence>
          </main>

          {/* Refined Keepsake Footer (z-index: 4; seamlessly continues snow floor on Home) */}
          <footer
            className={
              activePage === "home" && christmasEnabled
                ? "site-footer site-footer--snow"
                : "site-footer"
            }
          >
            {christmasEnabled && <MiniEvergreenTree size={16} />}
            <span>Made with warmth for your special day • 19/Dec/2009</span>
            {christmasEnabled && <MiniEvergreenTree size={16} />}
          </footer>

          {/* Full-Screen Snowfall Canvas (DPR <= 1.5, adaptive flake count) */}
          <AmbientBackground
            snowEnabled={christmasEnabled && holidayEffectsOn}
            qualityTier={qualityTier}
          />

          {/* Top Twinkling Fairy-Light Garland (opacity-only twinkle) */}
          {christmasEnabled && holidayEffectsOn && <FairyLights />}

          {/* Top-Left Snow & Lights Toggle */}
          {christmasEnabled && (
            <SnowToggleButton
              enabled={holidayEffectsOn}
              onToggle={handleToggleHoliday}
            />
          )}

          {/* Frosted Editorial Navigation Bar */}
          <Navbar
            activePage={activePage}
            setActivePage={handlePageChange}
            showChristmas={christmasEnabled}
          />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
