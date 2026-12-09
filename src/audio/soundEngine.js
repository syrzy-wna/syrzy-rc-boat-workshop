const MUTE_KEY = 'syrzy_sound_muted_v1';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.muted = this._loadMute();
    this.raceNodes = null;
    this.noiseBuffer = null;
  }

  _loadMute() {
    try {
      return window.localStorage.getItem(MUTE_KEY) === '1';
    } catch {
      return false;
    }
  }

  isMuted() {
    return this.muted;
  }

  setMuted(val) {
    this.muted = Boolean(val);
    try {
      window.localStorage.setItem(MUTE_KEY, this.muted ? '1' : '0');
    } catch {
      // ignore
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.03);
    }
  }

  toggleMuted() {
    this.setMuted(!this.muted);
    if (!this.muted) this.playClick();
    return this.muted;
  }

  _ensureCtx() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.72;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    this._ensureCtx();
  }

  _getNoiseBuffer(ctx) {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
    return buf;
  }

  _playTone({ freq = 440, endFreq = null, type = 'sine', duration = 0.12, gain = 0.16, delay = 0 }) {
    const ctx = this._ensureCtx();
    if (!ctx || this.muted) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + duration);
    }
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  playClick() {
    this._playTone({ freq: 780, endFreq: 420, type: 'triangle', duration: 0.055, gain: 0.09 });
  }

  playSuccess() {
    this._playTone({ freq: 523.25, type: 'triangle', duration: 0.11, gain: 0.14, delay: 0 });
    this._playTone({ freq: 783.99, type: 'triangle', duration: 0.18, gain: 0.15, delay: 0.075 });
  }

  playMotorDyno(motorId) {
    const ctx = this._ensureCtx();
    if (!ctx || this.muted) return;

    const isRace = motorId === 'motor-c';
    const isSport = motorId === 'motor-b';
    const base = isRace ? 110 : isSport ? 85 : 58;
    const peak = isRace ? 520 : isSport ? 360 : 195;

    const t0 = ctx.currentTime;
    const dur = 1.35;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc1.type = isRace ? 'sawtooth' : 'triangle';
    osc2.type = 'sawtooth';

    osc1.frequency.setValueAtTime(base, t0);
    osc1.frequency.exponentialRampToValueAtTime(peak, t0 + 0.68);
    osc1.frequency.exponentialRampToValueAtTime(base * 1.15, t0 + dur);

    osc2.frequency.setValueAtTime(base * 2.02, t0);
    osc2.frequency.exponentialRampToValueAtTime(peak * 2.04, t0 + 0.68);
    osc2.frequency.exponentialRampToValueAtTime(base * 2.2, t0 + dur);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isRace ? 1900 : 950, t0);

    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(0.18, t0 + 0.12);
    g.gain.setValueAtTime(0.18, t0 + 0.72);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);

    osc1.start(t0);
    osc2.start(t0);
    osc1.stop(t0 + dur + 0.04);
    osc2.stop(t0 + dur + 0.04);
  }

  playCountdownBeep(isGo = false) {
    if (isGo) {
      // Twin-tone marine start horn
      this._playTone({ freq: 440, type: 'sawtooth', duration: 0.42, gain: 0.18, delay: 0 });
      this._playTone({ freq: 554.37, type: 'sawtooth', duration: 0.42, gain: 0.15, delay: 0 });
    } else {
      this._playTone({ freq: 660, type: 'sine', duration: 0.14, gain: 0.16, delay: 0 });
    }
  }

  playCheckpoint() {
    this._playTone({ freq: 659.25, type: 'triangle', duration: 0.10, gain: 0.15, delay: 0 });
    this._playTone({ freq: 987.77, type: 'triangle', duration: 0.18, gain: 0.16, delay: 0.06 });
  }

  playBoost() {
    const ctx = this._ensureCtx();
    if (!ctx || this.muted) return;
    this._playTone({ freq: 240, endFreq: 760, type: 'sawtooth', duration: 0.34, gain: 0.14 });
    const t0 = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this._getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(450, t0);
    bp.frequency.exponentialRampToValueAtTime(2200, t0 + 0.36);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(0.22, t0 + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.4);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    src.start(t0);
    src.stop(t0 + 0.42);
  }

  playSplashHit() {
    const ctx = this._ensureCtx();
    if (!ctx || this.muted) return;
    this._playTone({ freq: 145, endFreq: 48, type: 'sine', duration: 0.22, gain: 0.28 });
    const t0 = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this._getNoiseBuffer(ctx);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1100, t0);
    lp.frequency.exponentialRampToValueAtTime(240, t0 + 0.28);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.28, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.3);
    src.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    src.start(t0);
    src.stop(t0 + 0.32);
  }

  playLapComplete() {
    this._playTone({ freq: 523.25, type: 'triangle', duration: 0.12, gain: 0.16, delay: 0 });
    this._playTone({ freq: 659.25, type: 'triangle', duration: 0.12, gain: 0.16, delay: 0.09 });
    this._playTone({ freq: 783.99, type: 'triangle', duration: 0.24, gain: 0.18, delay: 0.18 });
  }

  playVictory(rank = 1) {
    const notes = rank === 1 ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) => {
      this._playTone({
        freq: n,
        type: 'triangle',
        duration: idx === notes.length - 1 ? 0.44 : 0.14,
        gain: 0.18,
        delay: idx * 0.11
      });
    });
  }

  startRaceAudio(boatId) {
    this.stopRaceAudio();
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const isLiberty = boatId === 'liberty';
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const engFilter = ctx.createBiquadFilter();
    const engGain = ctx.createGain();

    osc1.type = isLiberty ? 'sawtooth' : 'triangle';
    osc2.type = 'sawtooth';
    osc1.frequency.value = isLiberty ? 78 : 54;
    osc2.frequency.value = isLiberty ? 156 : 108;

    engFilter.type = 'lowpass';
    engFilter.frequency.value = isLiberty ? 650 : 420;
    engGain.gain.value = 0.03;

    osc1.connect(engFilter);
    osc2.connect(engFilter);
    engFilter.connect(engGain);
    engGain.connect(this.masterGain);

    // Continuous water wake/spray noise
    const wakeSrc = ctx.createBufferSource();
    wakeSrc.buffer = this._getNoiseBuffer(ctx);
    wakeSrc.loop = true;
    const wakeFilter = ctx.createBiquadFilter();
    wakeFilter.type = 'bandpass';
    wakeFilter.frequency.value = 500;
    wakeFilter.Q.value = 1.1;
    const wakeGain = ctx.createGain();
    wakeGain.gain.value = 0.002;

    wakeSrc.connect(wakeFilter);
    wakeFilter.connect(wakeGain);
    wakeGain.connect(this.masterGain);

    osc1.start();
    osc2.start();
    wakeSrc.start();

    this.raceNodes = {
      isLiberty,
      osc1,
      osc2,
      engFilter,
      engGain,
      wakeSrc,
      wakeFilter,
      wakeGain
    };
  }

  updateRaceAudio({ speedRatio = 0, throttle = 0, steerAbs = 0, boosting = false }) {
    if (!this.raceNodes || !this.ctx) return;
    const t = this.ctx.currentTime;
    const n = this.raceNodes;
    const sr = Math.max(0, Math.min(1.4, speedRatio));

    const baseF = n.isLiberty ? 74 : 52;
    const spanF = n.isLiberty ? 260 : 128;
    const boostAdd = boosting ? 55 : 0;
    const targetF = baseF + sr * spanF + Math.max(0, throttle) * 28 + boostAdd;

    n.osc1.frequency.setTargetAtTime(targetF, t, 0.05);
    n.osc2.frequency.setTargetAtTime(targetF * (n.isLiberty ? 2.02 : 1.5), t, 0.05);
    n.engFilter.frequency.setTargetAtTime((n.isLiberty ? 550 : 340) + sr * 1100 + (boosting ? 500 : 0), t, 0.06);
    n.engGain.gain.setTargetAtTime(0.03 + sr * 0.07 + Math.max(0, throttle) * 0.035, t, 0.05);

    const wakeLevel = sr * 0.065 + steerAbs * sr * 0.045 + (boosting ? 0.04 : 0);
    n.wakeGain.gain.setTargetAtTime(wakeLevel, t, 0.07);
    n.wakeFilter.frequency.setTargetAtTime(420 + sr * 1350 + steerAbs * 320, t, 0.07);
  }

  stopRaceAudio() {
    if (!this.raceNodes) return;
    const n = this.raceNodes;
    this.raceNodes = null;
    try { n.osc1.stop(); n.osc1.disconnect(); } catch { /* ignore */ }
    try { n.osc2.stop(); n.osc2.disconnect(); } catch { /* ignore */ }
    try { n.wakeSrc.stop(); n.wakeSrc.disconnect(); } catch { /* ignore */ }
    try { n.engGain.disconnect(); n.wakeGain.disconnect(); } catch { /* ignore */ }
  }
}

export const soundEngine = new SoundEngine();
