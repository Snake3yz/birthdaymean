/**
 * Seamless Auto-Play & Continuous Loop Background Music Manager:
 * - Plays automatically when the site opens with a gentle volume fade-in (0 → 0.55)
 * - If browser autoplay policy blocks initial audio, unlocks silently on the very
 *   first tap, click, or keypress anywhere on the site (no button required)
 * - Loops seamlessly and replays continuously until the tab/site is closed
 * - Gently pauses during video memories in Lightbox and fades back in on close
 */

const TARGET_VOLUME = 0.55;
const FADE_IN_MS = 1800;
const FADE_OUT_MS = 450;

class RomanticAudioManager {
  constructor() {
    this.audioElement = null;
    this.src = "";
    this.isPlaying = false;
    this.pausedForVideo = false;
    this.fadeRafId = null;
    this.unlockBound = null;
    this.listeners = new Set();
  }

  init(src) {
    this.src = src;
  }

  ensureAudioElement() {
    if (typeof window === "undefined" || this.audioElement || !this.src) return;
    const audio = new Audio();
    audio.src = this.src;
    audio.loop = true;
    audio.preload = "auto";
    audio.playsInline = true;
    audio.volume = 0;

    audio.addEventListener("play", () => {
      this.isPlaying = true;
      this.notify();
    });

    audio.addEventListener("pause", () => {
      this.isPlaying = false;
      this.notify();
    });

    // Safeguard replay loop in case a mobile browser skips native audio.loop
    audio.addEventListener("ended", () => {
      if (!this.pausedForVideo) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    });

    this.audioElement = audio;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying, false));
  }

  cancelFade() {
    if (this.fadeRafId !== null) {
      cancelAnimationFrame(this.fadeRafId);
      this.fadeRafId = null;
    }
  }

  fadeVolume(target, durationMs, onComplete) {
    if (!this.audioElement) return;
    this.cancelFade();

    const startVol = this.audioElement.volume;
    const startTime = performance.now();

    const step = (now) => {
      if (!this.audioElement) return;
      const t = Math.min((now - startTime) / Math.max(durationMs, 1), 1);
      // Smooth sine ease-in-out curve
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);
      this.audioElement.volume = Math.max(
        0,
        Math.min(1, startVol + (target - startVol) * eased)
      );

      if (t < 1) {
        this.fadeRafId = requestAnimationFrame(step);
      } else {
        this.fadeRafId = null;
        onComplete?.();
      }
    };

    this.fadeRafId = requestAnimationFrame(step);
  }

  removeUnlockListeners() {
    if (!this.unlockBound || typeof window === "undefined") return;
    window.removeEventListener("pointerdown", this.unlockBound, true);
    window.removeEventListener("touchstart", this.unlockBound, true);
    window.removeEventListener("click", this.unlockBound, true);
    window.removeEventListener("keydown", this.unlockBound, true);
    this.unlockBound = null;
  }

  attachUnlockListeners() {
    if (this.unlockBound || typeof window === "undefined") return;
    this.unlockBound = () => {
      this.removeUnlockListeners();
      if (!this.pausedForVideo) {
        this.play();
      }
    };
    window.addEventListener("pointerdown", this.unlockBound, {
      capture: true,
      passive: true,
    });
    window.addEventListener("touchstart", this.unlockBound, {
      capture: true,
      passive: true,
    });
    window.addEventListener("click", this.unlockBound, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", this.unlockBound, { capture: true });
  }

  async startAutoPlay(src) {
    if (src) this.src = src;
    this.ensureAudioElement();
    if (!this.audioElement) return;

    this.pausedForVideo = false;
    try {
      this.audioElement.volume = 0;
      await this.audioElement.play();
      this.removeUnlockListeners();
      this.fadeVolume(TARGET_VOLUME, FADE_IN_MS);
    } catch {
      // Browser blocked unmuted autoplay before first gesture — unlock seamlessly on first tap/click/key
      this.attachUnlockListeners();
    }
  }

  async play() {
    this.ensureAudioElement();
    if (!this.audioElement) return;
    this.pausedForVideo = false;
    try {
      if (this.audioElement.paused) {
        this.audioElement.volume = 0;
        await this.audioElement.play();
      }
      this.fadeVolume(TARGET_VOLUME, FADE_IN_MS);
    } catch {
      this.attachUnlockListeners();
    }
  }

  pause() {
    if (!this.audioElement || this.audioElement.paused) return;
    this.fadeVolume(0, FADE_OUT_MS, () => {
      this.audioElement?.pause();
    });
  }

  pauseForVideo() {
    if (!this.audioElement) return;
    this.pausedForVideo = true;
    if (!this.audioElement.paused) {
      this.fadeVolume(0, FADE_OUT_MS, () => {
        if (this.pausedForVideo) {
          this.audioElement?.pause();
        }
      });
    }
  }

  resumeAfterVideo() {
    if (!this.pausedForVideo) return;
    this.pausedForVideo = false;
    this.play();
  }

  cleanup() {
    this.cancelFade();
    this.removeUnlockListeners();
  }
}

export const romanticAudio = new RomanticAudioManager();
