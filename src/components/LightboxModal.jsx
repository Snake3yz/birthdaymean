import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { m, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import MemoryMedia from "./MemoryMedia";
import { romanticAudio } from "../utils/audio";
import { EDITORIAL_EASE } from "../animations/motionVariants";

const LightboxModal = React.memo(function LightboxModal({ memory, memories, onClose, onSelect }) {
  const currentIndex = memory ? memories.findIndex((m) => m.id === memory.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < memories.length - 1;

  useEffect(() => {
    if (!memory) {
      romanticAudio.resumeAfterVideo();
      return undefined;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onSelect(memories[currentIndex - 1]);
      if (e.key === "ArrowRight" && hasNext) onSelect(memories[currentIndex + 1]);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [memory, currentIndex, hasPrev, hasNext, memories, onClose, onSelect]);

  return createPortal(
    <AnimatePresence>
      {memory && (
        <m.div
          key="lightbox-backdrop"
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <m.div
            key="lightbox-card"
            className="lightbox-card"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <m.button
              onClick={onClose}
              id="close-lightbox-btn"
              aria-label="Close photo preview"
              whileHover={{ scale: 1.08, rotate: 90 }}
              whileTap={{ scale: 0.94 }}
              style={{
                position: "absolute",
                top: "1.05rem",
                right: "1.05rem",
                zIndex: 20,
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                backgroundColor: "rgba(30, 16, 11, 0.85)",
                border: "1px solid var(--gold-border-strong)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "var(--text)",
                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.45)",
              }}
            >
              <X size={21} />
            </m.button>

            <div className="lightbox-grid">
              <div className="lightbox-media">
                <AnimatePresence mode="wait">
                  <m.div
                    key={memory.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    <MemoryMedia
                      memory={memory}
                      variant="full"
                      onPlay={() => romanticAudio.pauseForVideo()}
                    />
                  </m.div>
                </AnimatePresence>

                {hasPrev && (
                  <m.button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(memories[currentIndex - 1]);
                    }}
                    id="prev-lightbox-btn"
                    aria-label="Previous photo"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    style={{
                      position: "absolute",
                      left: "1rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      backgroundColor: "rgba(30, 16, 11, 0.82)",
                      border: "1px solid var(--gold-border-strong)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 14px rgba(0, 0, 0, 0.45)",
                    }}
                  >
                    <ChevronLeft size={23} color="var(--text)" />
                  </m.button>
                )}

                {hasNext && (
                  <m.button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(memories[currentIndex + 1]);
                    }}
                    id="next-lightbox-btn"
                    aria-label="Next photo"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    style={{
                      position: "absolute",
                      right: "1rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      backgroundColor: "rgba(30, 16, 11, 0.82)",
                      border: "1px solid var(--gold-border-strong)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 14px rgba(0, 0, 0, 0.45)",
                    }}
                  >
                    <ChevronRight size={23} color="var(--text)" />
                  </m.button>
                )}
              </div>

              <div className="lightbox-details">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <span className="romantic-badge">{memory.tag}</span>
                  <span
                    style={{
                      fontSize: "var(--fs-xs)",
                      color: "var(--gold)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {String(currentIndex + 1).padStart(2, "0")} /{" "}
                    {String(memories.length).padStart(2, "0")}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "var(--fs-lg)",
                    color: "var(--text)",
                    marginBottom: "1rem",
                  }}
                >
                  {memory.title}
                </h3>

                {(memory.date || memory.location) && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "1rem",
                      color: "var(--text-muted)",
                      fontSize: "var(--fs-sm)",
                      marginBottom: "1.35rem",
                    }}
                  >
                    {memory.date && (
                      <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                        <Calendar size={16} color="var(--gold)" />
                        {memory.date}
                      </span>
                    )}
                    {memory.location && (
                      <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                        <MapPin size={16} color="var(--gold)" />
                        {memory.location}
                      </span>
                    )}
                  </div>
                )}

                <p
                  style={{
                    fontSize: "var(--fs-base)",
                    lineHeight: 1.65,
                    color: "var(--text-body)",
                    marginBottom: "1.85rem",
                  }}
                >
                  {memory.caption}
                </p>

                {memory.quote && (
                  <div
                    style={{
                      padding: "1.2rem 1.45rem",
                      background: "var(--glass-bg)",
                      borderRadius: "16px",
                      border: "1px solid var(--glass-border)",
                      borderLeft: "3px solid var(--gold)",
                      display: "flex",
                      gap: "0.75rem",
                      alignItems: "flex-start",
                    }}
                  >
                    <Quote
                      size={20}
                      color="var(--gold)"
                      style={{ flexShrink: 0, marginTop: "3px" }}
                    />
                    <p
                      style={{
                        fontFamily: "var(--font-script)",
                        fontSize: "var(--fs-md)",
                        color: "var(--gold-bright)",
                        lineHeight: 1.35,
                      }}
                    >
                      "{memory.quote}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body
  );
});

export default LightboxModal;
