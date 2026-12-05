/**
 * Procedural Web Audio synthesizer for UI clicks, hints, and case solved chimes.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  class SoundEngine {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    playTone(freq, durationSec, type = "sine", gainVal = 0.08, delaySec = 0) {
      if (!this.enabled) return;
      this.ensureContext();
      if (!this.ctx) return;

      const start = this.ctx.currentTime + delaySec;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(gainVal, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + durationSec);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + durationSec);
    }

    playSuccess() {
      this.playTone(523.25, 0.14, "triangle", 0.09, 0);
      this.playTone(659.25, 0.14, "triangle", 0.09, 0.1);
      this.playTone(783.99, 0.24, "triangle", 0.1, 0.2);
    }

    playError() {
      this.playTone(220, 0.18, "sawtooth", 0.05, 0);
      this.playTone(185, 0.22, "sawtooth", 0.05, 0.12);
    }

    playTick() {
      this.playTone(440, 0.04, "sine", 0.03, 0);
    }
  }

  ns.SoundEngine = SoundEngine;
})(window);
