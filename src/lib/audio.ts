export type SfxName =
  | "pen"
  | "erase"
  | "brush"
  | "fall-in"
  | "whoosh"
  | "land"
  | "bubble-pop"
  | "boing";

/**
 * Pure Web Audio API engine for Raunak's portfolio.
 * Provides a soothing low-beat ambient chord loop + soft synthesized UI SFX
 * with zero external audio downloads needed.
 */
const MUSIC_VOLUME_BOOST = 10 ** (3.75 / 20);
const SFX_VOLUME_BOOST = 10 ** (3 / 20);

class PortfolioAudioEngine {
  private ctx: AudioContext | null = null;
  private soundsEnabled = true;
  private musicEnabled = false;
  private musicTimer: number | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      if (window.navigator.userActivation?.hasBeenActive === false) return null;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    return this.ctx;
  }

  public setSoundsEnabled(enabled: boolean) {
    this.soundsEnabled = enabled;
    if (enabled) this.playSfx("bubble-pop");
  }

  public isSoundsEnabled() {
    return this.soundsEnabled;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (!enabled) {
      this.stopMusic();
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "running") {
      this.startMusic(ctx);
    } else {
      void ctx.resume().then(() => {
        if (this.musicEnabled && ctx.state === "running") this.startMusic(ctx);
      }).catch(() => undefined);
    }
  }

  public isMusicEnabled() {
    return this.musicEnabled;
  }

  private startMusic(ctx: AudioContext) {
    if (this.musicTimer !== null) return;

    if (!this.musicGain) {
      this.musicGain = ctx.createGain();
      this.musicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      this.musicGain.connect(ctx.destination);
    }

    const musicGain = this.musicGain;
    musicGain.gain.setTargetAtTime(0.18 * MUSIC_VOLUME_BOOST, ctx.currentTime, 0.35);

    // Dreamy warm maj7 lo-fi chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)
    const chords = [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [164.81, 196.0, 246.94, 293.66], // Em7
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [130.81, 164.81, 196.0, 246.94], // Cmaj7
    ];
    const melody = [523.25, 659.25, 587.33, 440.0, 523.25, 392.0, 440.0, 329.63];
    let step = 0;

    const playTick = () => {
      if (!this.musicEnabled || ctx.state !== "running") return;
      const t = ctx.currentTime;
      const beatInBar = step % 4;
      const chordIndex = Math.floor(step / 4) % chords.length;

      // Soft warm pad every bar
      if (beatInBar === 0) {
        const chord = chords[chordIndex];
        chord.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.setValueAtTime(freq, t);

          filter.type = "lowpass";
          filter.frequency.setValueAtTime(620, t);

          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.09, t + 0.65);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(musicGain);
          osc.start(t);
          osc.stop(t + 3.5);
        });
      }

      // Gentle low pulse kick on beats 0 and 2
      if (beatInBar === 0 || beatInBar === 2) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(88, t);
        osc.frequency.exponentialRampToValueAtTime(42, t + 0.22);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.16, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
        osc.connect(gain);
        gain.connect(musicGain);
        osc.start(t);
        osc.stop(t + 0.32);
      }

      // Subtle pentatonic Rhodes-like sparkle on beats 1 and 3
      if (beatInBar === 1 || beatInBar === 3) {
        const freq = melody[Math.floor(step / 2) % melody.length];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.055, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        osc.connect(gain);
        gain.connect(musicGain);
        osc.start(t);
        osc.stop(t + 0.95);
      }

      step += 1;
    };

    playTick();
    this.musicTimer = window.setInterval(playTick, 820);
  }

  private stopMusic() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.ctx && this.musicGain) {
      this.musicGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.09);
    }
  }

  public playSfx(name: SfxName) {
    if (!this.soundsEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "running") {
      this.synthesizeSfx(name, ctx);
    } else if (window.navigator.userActivation?.isActive !== false) {
      void ctx.resume().then(() => {
        if (this.soundsEnabled && ctx.state === "running") this.synthesizeSfx(name, ctx);
      }).catch(() => undefined);
    }
  }

  private synthesizeSfx(name: SfxName, ctx: AudioContext) {
    const now = ctx.currentTime;
    if (!this.sfxGain) {
      this.sfxGain = ctx.createGain();
      this.sfxGain.gain.setValueAtTime(SFX_VOLUME_BOOST, now);
      this.sfxGain.connect(ctx.destination);
    }
    const output = this.sfxGain;

    switch (name) {
      case "bubble-pop": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.065);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.connect(gain);
        gain.connect(output);
        osc.start(now);
        osc.stop(now + 0.1);
        break;
      }
      case "boing": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.22);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        osc.connect(gain);
        gain.connect(output);
        osc.start(now);
        osc.stop(now + 0.25);
        break;
      }
      case "whoosh": {
        const bufferSize = Math.floor(ctx.sampleRate * 0.28);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i += 1) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(320, now);
        filter.frequency.exponentialRampToValueAtTime(1400, now + 0.18);
        filter.Q.value = 1.6;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.075, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.27);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(output);
        noise.start(now);
        break;
      }
      case "land": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(125, now + 0.14);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.07, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        osc.connect(gain);
        gain.connect(output);
        osc.start(now);
        osc.stop(now + 0.18);
        break;
      }
      case "pen":
      case "brush":
      case "erase": {
        const duration = name === "brush" ? 0.24 : 0.14;
        const bufferSize = Math.floor(ctx.sampleRate * duration);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i += 1) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.setValueAtTime(name === "erase" ? 1100 : 1900, now);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.028, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(output);
        noise.start(now);
        break;
      }
      case "fall-in": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.22);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.055, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
        osc.connect(gain);
        gain.connect(output);
        osc.start(now);
        osc.stop(now + 0.26);
        break;
      }
    }
  }
}

export const audioEngine = new PortfolioAudioEngine();
