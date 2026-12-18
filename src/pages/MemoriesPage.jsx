import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../data/config";
import LightboxModal from "../components/LightboxModal";
import MemoryMedia from "../components/MemoryMedia";
import MemoriesCylinderCarousel from "../components/MemoriesCylinderCarousel";
import { WinterDivider } from "../components/WinterDecorations";
import {
  Image,
  Calendar,
  MapPin,
  Sparkles,
  ArrowRight,
  Eye,
  Heart,
  Play,
} from "lucide-react";
import {
  staggerContainer,
  fadeUpItem,
  springSnappy,
  EDITORIAL_EASE,
} from "../animations/motionVariants";

const ALL_TAG = "All About Her";
const MEMORIES = BIRTHDAY_CONFIG.MEMORIES;
const ORDERED_CATEGORIES = [
  "Cutest Moments",
  "Her Smile",
  "Little Things",
  "Her Favorites",
  "Beautiful Memories",
];
const TAGS = [
  ALL_TAG,
  ...ORDERED_CATEGORIES.filter((cat) => MEMORIES.some((m) => m.tag === cat)),
  ...new Set(
    MEMORIES.map((m) => m.tag).filter(
      (t) => t && !ORDERED_CATEGORIES.includes(t)
    )
  ),
];

function MemoryMeta({ memory, size = 14, style }) {
  if (!memory.date && !memory.location) return null;
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0.4rem 1rem",
        ...style,
      }}
    >
      {memory.date && (
        <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
          <Calendar size={size} color="var(--gold)" />
          {memory.date}
        </span>
      )}
      {memory.location && (
        <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
          <MapPin size={size} color="var(--gold)" />
          {memory.location}
        </span>
      )}
    </div>
  );
}

function VideoBadge() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "0.85rem",
        left: "0.85rem",
        display: "flex",
        alignItems: "center",
        gap: "0.35rem",
        padding: "0.35rem 0.85rem",
        borderRadius: "999px",
        backgroundColor: "rgba(30, 16, 11, 0.92)",
        border: "1px solid var(--glass-border)",
        color: "var(--text)",
        fontSize: "var(--fs-xs)",
        fontWeight: 600,
      }}
    >
      <Play size={12} fill="var(--gold)" color="var(--gold)" />
      <span>Video</span>
    </div>
  );
}

export default function MemoriesPage({ onNext, qualityTier = 0 }) {
  const [selectedTag, setSelectedTag] = useState(ALL_TAG);
  const [activeMemory, setActiveMemory] = useState(null);

  const featuredMemory = MEMORIES.find((m) => m.featured) || MEMORIES[0];

  const gridMemories =
    selectedTag === ALL_TAG
      ? MEMORIES.filter((m) => m !== featuredMemory)
      : MEMORIES.filter((m) => m.tag === selectedTag);

  // Use the 3D cylinder carousel when "All About Her" is active and there are > 3 memories;
  // use the grid for specific categories or whenever a set has 3 or fewer items.
  const useCarousel = selectedTag === ALL_TAG && MEMORIES.length > 3;

  const lightboxMemories = selectedTag === ALL_TAG ? MEMORIES : gridMemories;

  return (
    <div className="page-shell">
      <m.div
        className="container"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{ maxWidth: "1000px" }}
      >
        <div className="section-header" style={{ marginBottom: "2.4rem" }}>
          <m.div variants={fadeUpItem} style={{ marginBottom: "1rem" }}>
            <span className="romantic-badge">
              <Image size={13} />
              <span>All About Her</span>
            </span>
          </m.div>

          <m.h2 variants={fadeUpItem} className="section-title">
            Every Little Thing About You Is <em>Special</em>
          </m.h2>

          <m.div variants={fadeUpItem}>
            <WinterDivider width="200px" margin="1.15rem auto" />
          </m.div>

          <m.p variants={fadeUpItem} className="section-lead">
            A little collection of the things that make you wonderfully YOU.
          </m.p>
        </div>

        {/* Animated Dark-Glass Filter Tabs */}
        <m.div
          variants={fadeUpItem}
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginBottom: "3rem",
          }}
        >
          {TAGS.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                id={`filter-${tag.toLowerCase().replace(/\s+/g, "-")}`}
                aria-pressed={isActive}
                style={{
                  position: "relative",
                  minHeight: "44px",
                  padding: "0.55rem 1.3rem",
                  borderRadius: "var(--radius-full)",
                  border: isActive
                    ? "1px solid transparent"
                    : "1px solid var(--glass-border)",
                  background: isActive ? "transparent" : "rgba(42, 23, 16, 0.88)",
                  color: isActive ? "var(--text)" : "var(--text-muted)",
                  fontSize: "var(--fs-xs)",
                  letterSpacing: "0.04em",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "opacity 0.22s ease",
                }}
              >
                {isActive && (
                  <m.span
                    transition={springSnappy}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "var(--radius-full)",
                      background:
                        "linear-gradient(135deg, #b52d43 0%, var(--burgundy) 60%, var(--burgundy-deep) 100%)",
                      border: "1px solid rgba(217, 179, 108, 0.45)",
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: "relative", zIndex: 1 }}>{tag}</span>
              </button>
            );
          })}
        </m.div>

        {/* Featured Memory Showcase */}
        <AnimatePresence mode="wait">
          {selectedTag === ALL_TAG && featuredMemory && (
            <m.div
              key="featured-memory"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              whileHover={{ y: -4 }}
              className="glass-card memory-card"
              onClick={() => setActiveMemory(featuredMemory)}
              id="featured-memory-card"
              style={{
                overflow: "hidden",
                marginBottom: "2.5rem",
                borderRadius: "28px",
                cursor: "pointer",
              }}
            >
              <div className="featured-memory-grid">
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    minHeight: "clamp(360px, 46vw, 490px)",
                    backgroundColor: "#1a0e0a",
                  }}
                >
                  <MemoryMedia
                    memory={featuredMemory}
                    style={{ position: "absolute", inset: 0 }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "1.1rem",
                      left: "1.1rem",
                      backgroundColor: "rgba(30, 16, 11, 0.92)",
                      border: "1px solid var(--gold-border-strong)",
                      padding: "0.4rem 1rem",
                      borderRadius: "999px",
                      fontSize: "var(--fs-xs)",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                    }}
                  >
                    <Sparkles size={14} />
                    <span>Spotlight Moment</span>
                  </div>
                  {featuredMemory.video && <VideoBadge />}
                </div>

                <div
                  style={{
                    padding: "clamp(2rem, 4vw, 3.25rem)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ marginBottom: "0.9rem" }}>
                    <span className="romantic-badge">{featuredMemory.tag}</span>
                  </div>

                  <h3
                    style={{
                      fontSize: "var(--fs-lg)",
                      color: "var(--text)",
                      marginBottom: "0.9rem",
                    }}
                  >
                    {featuredMemory.title}
                  </h3>

                  <MemoryMeta
                    memory={featuredMemory}
                    size={16}
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "var(--fs-sm)",
                      marginBottom: "1.15rem",
                    }}
                  />

                  <p
                    style={{
                      fontSize: "var(--fs-base)",
                      color: "var(--text-body)",
                      lineHeight: 1.65,
                      marginBottom: "1.55rem",
                    }}
                  >
                    {featuredMemory.caption}
                  </p>

                  {featuredMemory.quote && (
                    <p
                      style={{
                        fontFamily: "var(--font-script)",
                        fontSize: "var(--fs-md)",
                        color: "var(--gold)",
                        marginBottom: "1.55rem",
                      }}
                    >
                      "{featuredMemory.quote}"
                    </p>
                  )}

                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--gold)",
                      fontSize: "var(--fs-sm)",
                      fontWeight: 600,
                    }}
                  >
                    <Eye size={17} />
                    <span>
                      {featuredMemory.video
                        ? "Tap to watch with sound"
                        : "Tap to see full photo"}
                    </span>
                  </div>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>

        {/* 3D Cylinder Carousel ("All" with > 3 items) vs Grid (other filters or <= 3 items) */}
        <AnimatePresence mode="wait">
          {useCarousel ? (
            <m.div
              key="memories-cylinder-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
              style={{ overflow: "visible" }}
            >
              <MemoriesCylinderCarousel
                memories={MEMORIES}
                onSelectMemory={setActiveMemory}
                paused={Boolean(activeMemory)}
                qualityTier={qualityTier}
              />
            </m.div>
          ) : (
            <m.div
              key={`memories-grid-view-${selectedTag}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              className="memories-grid"
            >
              {gridMemories.map((mem, idx) => (
                <m.article
                  key={mem.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: (idx % 2) * 0.07,
                    ease: EDITORIAL_EASE,
                  }}
                  whileHover={{ y: -6 }}
                  className="glass-card memory-card"
                  onClick={() => setActiveMemory(mem)}
                  id={`memory-card-${mem.id}`}
                  style={{
                    borderRadius: "24px",
                    overflow: "hidden",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    padding: "1.05rem",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "4 / 5",
                      borderRadius: "17px",
                      overflow: "hidden",
                      backgroundColor: "#1a0e0a",
                    }}
                  >
                    <MemoryMedia memory={mem} eager={false} />
                    <div
                      style={{
                        position: "absolute",
                        top: "0.75rem",
                        right: "0.75rem",
                        padding: "0.32rem 0.82rem",
                        borderRadius: "999px",
                        backgroundColor: "rgba(30, 16, 11, 0.92)",
                        border: "1px solid var(--glass-border)",
                        fontSize: "var(--fs-xs)",
                        fontWeight: 600,
                        color: "var(--gold)",
                      }}
                    >
                      {mem.tag}
                    </div>
                    {mem.video && <VideoBadge />}
                  </div>

                  <div
                    style={{
                      padding: "1.35rem 0.7rem 0.6rem 0.7rem",
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                    }}
                  >
                    <h4
                      style={{
                        fontSize: "var(--fs-md)",
                        color: "var(--text)",
                        marginBottom: "0.45rem",
                      }}
                    >
                      {mem.title}
                    </h4>

                    <MemoryMeta
                      memory={mem}
                      size={14}
                      style={{
                        fontSize: "var(--fs-xs)",
                        color: "var(--text-muted)",
                        marginBottom: "0.7rem",
                      }}
                    />

                    <p
                      style={{
                        fontSize: "var(--fs-base)",
                        color: "var(--text-body)",
                        lineHeight: 1.65,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        marginBottom: "1.1rem",
                      }}
                    >
                      {mem.caption}
                    </p>

                    <div
                      style={{
                        marginTop: "auto",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                        paddingTop: "0.9rem",
                        borderTop: "1px solid var(--glass-border)",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-script)",
                          fontSize: "var(--fs-md)",
                          color: "var(--gold)",
                        }}
                      >
                        "{mem.quote}"
                      </span>
                      <Heart
                        size={17}
                        color="var(--rose-accent)"
                        style={{ flexShrink: 0 }}
                      />
                    </div>
                  </div>
                </m.article>
              ))}
            </m.div>
          )}
        </AnimatePresence>

        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <m.button
            onClick={onNext}
            id="goto-reasons-btn"
            className="btn-romantic"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Reasons You're Special</span>
            <ArrowRight size={17} />
          </m.button>
        </div>
      </m.div>

      <LightboxModal
        memory={activeMemory}
        memories={lightboxMemories}
        onClose={() => setActiveMemory(null)}
        onSelect={(mem) => setActiveMemory(mem)}
      />
    </div>
  );
}
