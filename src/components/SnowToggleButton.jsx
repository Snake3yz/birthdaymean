import React from "react";
import { m } from "framer-motion";
import { Snowflake } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../data/config";

const SnowToggleButton = React.memo(function SnowToggleButton({
  enabled,
  onToggle,
}) {
  const christmas = BIRTHDAY_CONFIG.CHRISTMAS;

  return (
    <div className="snow-toggle-wrap">
      <m.button
        type="button"
        onClick={onToggle}
        id="snow-toggle-btn"
        whileHover={{ scale: 1.05, y: -1 }}
        whileTap={{ scale: 0.95 }}
        aria-pressed={enabled}
        aria-label={enabled ? "Turn off snow and lights" : "Turn on snow and lights"}
        title={enabled ? "Turn off snow & twinkling lights" : "Turn on snow & twinkling lights"}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          minHeight: "46px",
          padding: "0.56rem 1.1rem",
          borderRadius: "var(--radius-full)",
          border: enabled
            ? "1px solid var(--gold)"
            : "1px solid var(--glass-border)",
          background: "rgba(34, 18, 13, 0.92)",
          color: enabled ? "var(--gold)" : "var(--text-muted)",
          fontSize: "var(--fs-sm)",
          fontWeight: 600,
          cursor: "pointer",
          boxShadow: "var(--shadow-soft)",
          transform: "translateZ(0)",
        }}
      >
        <Snowflake
          size={17}
          strokeWidth={2.2}
          style={{
            color: enabled ? "var(--gold)" : "var(--text-muted)",
            transition: "transform 0.3s ease",
            transform: enabled ? "rotate(45deg)" : "rotate(0deg)",
          }}
        />
        <span className="snow-toggle-label">
          {enabled ? christmas.toggleLabelOn : christmas.toggleLabelOff}
        </span>
      </m.button>
    </div>
  );
});

export default SnowToggleButton;
