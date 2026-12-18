import React, { useState, useEffect } from "react";
import { m } from "framer-motion";
import { romanticAudio } from "../utils/audio";
import { BIRTHDAY_CONFIG } from "../data/config";
import { VolumeX, Music } from "lucide-react";

const EQUALIZER_DELAYS = [0, 0.22, 0.42];

const FloatingMusicPlayer = React.memo(function FloatingMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSynth, setIsSynth] = useState(false);
  const musicConfig = BIRTHDAY_CONFIG.BACKGROUND_MUSIC;

  useEffect(() => {
    romanticAudio.init(musicConfig.src);
    const unsubscribe = romanticAudio.subscribe((playing, synth) => {
      setIsPlaying(playing);
      setIsSynth(synth);
    });
    return () => unsubscribe();
  }, [musicConfig.src]);

  return (
    <div className="music-floating-wrap">
      <m.button
        onClick={() => romanticAudio.toggle()}
        id="music-toggle-btn"
        whileHover={{ scale: 1.04, y: -1 }}
        whileTap={{ scale: 0.96 }}
        title={isPlaying ? "Pause music" : "Play birthday melody"}
        aria-label="Toggle background music"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.68rem",
          minHeight: "46px",
          padding: "0.52rem 1.15rem 0.52rem 0.6rem",
          borderRadius: "var(--radius-full)",
          border: isPlaying
            ? "1px solid var(--gold)"
            : "1px solid var(--glass-border)",
          background: "rgba(34, 18, 13, 0.84)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          cursor: "pointer",
          boxShadow: "var(--shadow-soft)",
          transform: "translateZ(0)",
        }}
      >
        <div
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            background: isPlaying
              ? "radial-gradient(circle, var(--gold-bright) 18%, var(--burgundy) 24%, #351118 72%, #1a070b 100%)"
              : "rgba(255, 248, 235, 0.1)",
            border: "1px solid var(--glass-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text)",
            animation: isPlaying ? "rotateVinyl 4s linear infinite" : "none",
            flexShrink: 0,
          }}
        >
          {isPlaying ? (
            <Music size={14} color="var(--text)" strokeWidth={2.4} />
          ) : (
            <VolumeX size={15} color="var(--gold)" strokeWidth={2} />
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
          <span
            style={{
              fontSize: "var(--fs-sm)",
              fontWeight: 600,
              color: isPlaying ? "var(--gold)" : "var(--text)",
              lineHeight: 1.2,
            }}
          >
            {musicConfig.title}
          </span>
          <span
            style={{
              fontSize: "var(--fs-xs)",
              color: "var(--text-muted)",
              letterSpacing: "0.02em",
              lineHeight: 1.2,
            }}
          >
            {isPlaying ? (isSynth ? "Romantic Piano" : "Now Playing") : "Tap to Play"}
          </span>
        </div>

        {isPlaying && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: "2px",
              height: "14px",
              marginLeft: "0.15rem",
            }}
          >
            {EQUALIZER_DELAYS.map((delay, i) => (
              <span
                key={i}
                style={{
                  width: "2.5px",
                  height: "14px",
                  backgroundColor: "var(--gold)",
                  borderRadius: "2px",
                  transformOrigin: "bottom center",
                  animation: `equalizerWave ${0.65 + i * 0.14}s ease-in-out ${delay}s infinite`,
                }}
              />
            ))}
          </div>
        )}
      </m.button>
    </div>
  );
});

export default FloatingMusicPlayer;
