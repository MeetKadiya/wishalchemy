"use client";

import { MUSIC_TRACKS } from "@/config/site";

/**
 * Lightweight Web Audio synthesizer for gentle music-box ambience.
 * Always starts only after an explicit user gesture to satisfy autoplay policies.
 */
class WishAudioEngine {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private gainNode: GainNode | null = null;
  private activeTrackId: string | null = null;

  start(trackId: string) {
    if (typeof window === "undefined" || trackId === "none") {
      this.stop();
      return;
    }
    if (this.activeTrackId === trackId && this.timer !== null) return;

    this.stop();
    const track = MUSIC_TRACKS.find((t) => t.id === trackId) ?? MUSIC_TRACKS[1];
    if (!track || track.frequency <= 0) return;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = 0.06;
      this.gainNode.connect(this.ctx.destination);
      this.activeTrackId = trackId;

      const scale = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 3 / 2, 5 / 4];
      let step = 0;

      const playNote = () => {
        if (!this.ctx || !this.gainNode) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        const freq = track.frequency * scale[step % scale.length];
        osc.type = trackId === "warm-piano-glow" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        noteGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(0.8, this.ctx.currentTime + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.4);

        osc.connect(noteGain);
        noteGain.connect(this.gainNode);
        osc.start();
        osc.stop(this.ctx.currentTime + 1.45);
        step += 1;
      };

      playNote();
      this.timer = window.setInterval(playNote, 900);
    } catch {
      this.stop();
    }
  }

  stop() {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.gainNode = null;
    this.activeTrackId = null;
  }
}

export const wishAudio = new WishAudioEngine();
