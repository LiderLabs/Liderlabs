class SpatialAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.filter = null;
    this.enabled = false;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);

    // Subtle deep atmospheric pad
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.value = 180;
    this.filter.Q.value = 2.5;
    this.filter.connect(this.masterGain);

    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc1.type = "sine";
    this.droneOsc1.frequency.value = 55; // Deep A1

    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc2.type = "triangle";
    this.droneOsc2.frequency.value = 82.41; // Harmonic E2

    const subGain1 = this.ctx.createGain();
    subGain1.gain.value = 0.28;
    const subGain2 = this.ctx.createGain();
    subGain2.gain.value = 0.08;

    this.droneOsc1.connect(subGain1);
    this.droneOsc2.connect(subGain2);
    subGain1.connect(this.filter);
    subGain2.connect(this.filter);

    this.droneOsc1.start();
    this.droneOsc2.start();
  }

  async setEnabled(shouldEnable) {
    this.enabled = shouldEnable;
    if (shouldEnable) {
      this.init();
      if (this.ctx?.state === "suspended") {
        await this.ctx.resume();
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.18, this.ctx.currentTime + 0.8);
      }
      this.playPulse(440, 0.08);
    } else if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.4);
    }
  }

  modulateRealm(realmIndex) {
    if (!this.enabled || !this.filter || !this.ctx) return;
    const freqs = [180, 260, 320, 220, 290];
    const target = freqs[realmIndex % freqs.length] || 180;
    this.filter.frequency.linearRampToValueAtTime(target, this.ctx.currentTime + 0.9);
  }

  playPulse(freq = 520, duration = 0.06) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.4, this.ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration + 0.01);
    } catch {
      // Ignore audio scheduling errors
    }
  }
}

export const spatialAudio = new SpatialAudioEngine();