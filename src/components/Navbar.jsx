import React, { useRef, useState, useLayoutEffect, useEffect, useCallback, useMemo } from "react";
import { m } from "framer-motion";
import {
  Sparkles,
  Heart,
  Image,
  Mail,
  Gift,
  Home,
  TreePine,
} from "lucide-react";
import { BIRTHDAY_CONFIG } from "../data/config";

const PILL_SPRING = {
  type: "spring",
  stiffness: 360,
  damping: 32,
  mass: 0.75,
};

const Navbar = React.memo(function Navbar({
  activePage,
  setActivePage,
  showChristmas = false,
}) {
  const navItems = useMemo(
    () => [
      { id: "home", label: "Home", mobileLabel: "Home", icon: Home },
      { id: "birthday", label: "Birthday", mobileLabel: "Wish", icon: Sparkles },
      { id: "memories", label: "All About Her", mobileLabel: "Her", icon: Image },
      { id: "reasons", label: "Reasons You're Special", mobileLabel: "Special", icon: Heart },
      { id: "letter", label: "A Letter", mobileLabel: "Letter", icon: Mail },
      ...(showChristmas
        ? [
            {
              id: "christmas",
              label: BIRTHDAY_CONFIG.CHRISTMAS.navLabel || "Christmas Magic",
              mobileLabel: BIRTHDAY_CONFIG.CHRISTMAS.mobileNavLabel || "Xmas",
              icon: TreePine,
            },
          ]
        : []),
      { id: "surprise", label: "Final Surprise", mobileLabel: "Gift", icon: Gift },
    ],
    [showChristmas]
  );

  // Refs & measured geometry for zero-jitter GPU-accelerated sliding indicator
  const desktopNavRef = useRef(null);
  const desktopBtnRefs = useRef({});
  const mobileNavRef = useRef(null);
  const mobileBtnRefs = useRef({});

  const [desktopPill, setDesktopPill] = useState({ x: 0, width: 0, ready: false });
  const [hoverPill, setHoverPill] = useState({ x: 0, width: 0, visible: false });
  const [mobilePill, setMobilePill] = useState({ x: 0, width: 0, ready: false });

  const measurePills = useCallback(() => {
    const activeDesktopBtn = desktopBtnRefs.current[activePage];
    if (activeDesktopBtn && activeDesktopBtn.offsetWidth > 0) {
      setDesktopPill({
        x: activeDesktopBtn.offsetLeft,
        width: activeDesktopBtn.offsetWidth,
        ready: true,
      });
    }

    const activeMobileBtn = mobileBtnRefs.current[activePage];
    if (activeMobileBtn && activeMobileBtn.offsetWidth > 0) {
      setMobilePill({
        x: activeMobileBtn.offsetLeft,
        width: activeMobileBtn.offsetWidth,
        ready: true,
      });
    }
  }, [activePage]);

  useLayoutEffect(() => {
    measurePills();
  }, [measurePills, showChristmas]);

  useEffect(() => {
    window.addEventListener("resize", measurePills);
    // Re-measure once web fonts finish loading so pill width is pixel-exact
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measurePills);
    }
    return () => window.removeEventListener("resize", measurePills);
  }, [measurePills]);

  const handleDesktopHover = (id) => {
    if (id === activePage) {
      setHoverPill((prev) => ({ ...prev, visible: false }));
      return;
    }
    const btn = desktopBtnRefs.current[id];
    if (btn) {
      setHoverPill({ x: btn.offsetLeft, width: btn.offsetWidth, visible: true });
    }
  };

  return (
    <>
      {/* Desktop Frosted Pill Navbar — Single Persistent GPU-Accelerated Sliding Indicator */}
      <nav
        ref={desktopNavRef}
        className="desktop-navbar"
        aria-label="Main Navigation"
        onMouseLeave={() => setHoverPill((prev) => ({ ...prev, visible: false }))}
      >
        {/* Subtle hover glide highlight */}
        <m.span
          aria-hidden="true"
          initial={false}
          animate={{
            x: hoverPill.x,
            scaleX: hoverPill.width > 0 ? hoverPill.width / 100 : 0,
            opacity: hoverPill.visible ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 460, damping: 38, mass: 0.55 }}
          style={{
            position: "absolute",
            left: 0,
            top: "0.44rem",
            bottom: "0.44rem",
            width: "100px",
            transformOrigin: "left center",
            borderRadius: "var(--radius-full)",
            background: "rgba(255, 248, 235, 0.08)",
            pointerEvents: "none",
            willChange: "transform, opacity",
            zIndex: 0,
          }}
        />

        {/* Active Burgundy + Gold Glow Sliding Pill (transform-only GPU animation) */}
        {desktopPill.ready && (
          <m.span
            aria-hidden="true"
            initial={false}
            animate={{
              x: desktopPill.x,
              scaleX: desktopPill.width / 100,
            }}
            transition={PILL_SPRING}
            style={{
              position: "absolute",
              left: 0,
              top: "0.44rem",
              bottom: "0.44rem",
              width: "100px",
              transformOrigin: "left center",
              borderRadius: "var(--radius-full)",
              background:
                "linear-gradient(135deg, #b52d43 0%, var(--burgundy) 60%, var(--burgundy-deep) 100%)",
              border: "1px solid rgba(217, 179, 108, 0.48)",
              pointerEvents: "none",
              willChange: "transform",
              zIndex: 1,
            }}
          />
        )}

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                desktopBtnRefs.current[item.id] = el;
              }}
              id={`nav-btn-${item.id}`}
              type="button"
              onClick={() => setActivePage(item.id)}
              onMouseEnter={() => handleDesktopHover(item.id)}
              style={{
                position: "relative",
                zIndex: 2,
                display: "flex",
                alignItems: "center",
                gap: "0.48rem",
                minHeight: "44px",
                padding: "0.58rem 1.05rem",
                borderRadius: "var(--radius-full)",
                border: "none",
                fontSize: "var(--fs-sm)",
                fontWeight: 500, // Constant weight prevents layout width shift on click!
                cursor: "pointer",
                background: "transparent",
                color: isActive ? "var(--text)" : "var(--text-muted)",
                textShadow: isActive ? "0 0 10px rgba(248, 239, 226, 0.25)" : "none",
                transition: "color 0.22s ease, transform 0.18s ease",
                whiteSpace: "nowrap",
              }}
            >
              <Icon
                size={16}
                strokeWidth={2.1}
                style={{
                  color: isActive ? "var(--gold-bright)" : "inherit",
                  transition: "color 0.22s ease",
                }}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Floating Bottom Dock — Single Persistent GPU-Accelerated Sliding Indicator */}
      <nav
        ref={mobileNavRef}
        className="mobile-navbar"
        aria-label="Mobile Navigation"
      >
        {mobilePill.ready && (
          <m.span
            aria-hidden="true"
            initial={false}
            animate={{
              x: mobilePill.x,
              scaleX: mobilePill.width / 100,
            }}
            transition={PILL_SPRING}
            style={{
              position: "absolute",
              left: 0,
              top: "0.4rem",
              bottom: "0.4rem",
              width: "100px",
              transformOrigin: "left center",
              borderRadius: "14px",
              background: "var(--burgundy)",
              border: "1px solid rgba(217, 179, 108, 0.45)",
              pointerEvents: "none",
              willChange: "transform",
              zIndex: 0,
            }}
          />
        )}

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                mobileBtnRefs.current[item.id] = el;
              }}
              id={`mobile-nav-btn-${item.id}`}
              type="button"
              onClick={() => setActivePage(item.id)}
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.22rem",
                minHeight: "48px",
                padding: "0.44rem 0.14rem",
                borderRadius: "14px",
                border: "none",
                fontSize: "var(--fs-xs)",
                letterSpacing: "-0.02em",
                fontWeight: 500, // Constant weight prevents mobile dock jitter
                cursor: "pointer",
                background: "transparent",
                color: isActive ? "var(--text)" : "var(--text-muted)",
                flex: 1,
                minWidth: 0,
                transition: "color 0.2s ease",
              }}
            >
              <Icon
                size={19}
                strokeWidth={2.1}
                style={{
                  color: isActive ? "var(--gold-bright)" : "inherit",
                  transition: "color 0.2s ease",
                }}
              />
              <span
                style={{
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
});

export default Navbar;
