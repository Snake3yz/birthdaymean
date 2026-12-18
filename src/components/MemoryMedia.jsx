import React from "react";
import { Play } from "lucide-react";

/**
 * Renders one memory's photo or video with explicit width/height (zero CLS):
 * - "thumb" variant (carousel & grid): always renders the WebP poster image
 *   (no autoplaying <video> inside 3D-transformed cards), plus a small play-icon
 *   overlay when the memory has a video clip.
 * - "full" variant (lightbox): mounts the real <video> with controls and
 *   preload="metadata" on demand when the user opens it.
 */
const MemoryMedia = React.memo(function MemoryMedia({
  memory,
  variant = "thumb",
  eager,
  onPlay,
  style,
}) {
  const isFull = variant === "full";
  const loadingAttr =
    eager === false
      ? "lazy"
      : isFull || eager || memory.featured
        ? "eager"
        : "lazy";

  const mediaStyle = isFull
    ? {
        objectPosition: memory.position || "center",
        ...style,
      }
    : {
        width: "100%",
        height: "100%",
        display: "block",
        objectFit: "cover",
        objectPosition: memory.position || "center 30%",
        ...style,
      };

  const className = isFull ? "lightbox-media-el" : "memory-media";

  if (memory.video && isFull) {
    return (
      <video
        key={`${memory.id}-full`}
        className={className}
        src={memory.video}
        poster={memory.image}
        width={memory.width}
        height={memory.height}
        style={mediaStyle}
        playsInline
        preload="metadata"
        controls
        autoPlay
        onPlay={onPlay}
        aria-label={memory.title}
      />
    );
  }

  const imgEl = (
    <img
      className={className}
      src={memory.image}
      alt={memory.title}
      width={memory.width}
      height={memory.height}
      loading={loadingAttr}
      decoding="async"
      style={mediaStyle}
    />
  );

  if (memory.video) {
    return (
      <>
        {imgEl}
        <span className="memory-video-play-overlay" aria-hidden="true">
          <Play size={20} fill="currentColor" style={{ marginLeft: "2px" }} />
        </span>
      </>
    );
  }

  return imgEl;
});

export default MemoryMedia;
