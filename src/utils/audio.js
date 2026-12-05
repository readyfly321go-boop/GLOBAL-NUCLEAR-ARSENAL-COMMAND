// Audio Identity System: 3-Track Context-Aware MP3 Crossfade Engine + Tactical SFX

export const AUDIO_TRACKS = [
  {
    id: 'command',
    num: '01',
    title: 'GLOBAL COMMAND',
    descZh: '3D 戰略地球與全球總覽',
    descEn: '3D Strategic Atlas & Overview',
    src: './audio/01-global-command.mp3',
  },
  {
    id: 'intel',
    num: '02',
    title: 'STRATEGIC INTELLIGENCE',
    descZh: '國家情報、庫存統計與載具展示',
    descEn: 'State Dossiers, Stats & Exhibition',
    src: './audio/02-strategic-intelligence.mp3',
  },
  {
    id: 'final',
    num: '03',
    title: 'THE FINAL HOUR',
    descZh: '核爆當量與效應科學模擬',
    descEn: 'Yield & Blast Effects Simulator',
    src: './audio/03-the-final-hour.mp3',
  },
];

const PREF_KEY = 'gnac_audio_pref';
const CROSSFADE_SEC = 1.4;
const DEFAULT_VOLUME = 0.18; // 18% (15–20% recommended)

function loadPref() {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (!raw) return { enabled: false, volume: DEFAULT_VOLUME, autoMode: true };
    const parsed = JSON.parse(raw);
    return {
      enabled: Boolean(parsed.enabled),
      volume:
        typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1
          ? parsed.volume
          : DEFAULT_VOLUME,
      autoMode: parsed.autoMode !== false,
    };
  } catch (e) {
    return { enabled: false, volume: DEFAULT_VOLUME, autoMode: true };
  }
}

class AudioIdentityEngine {
  constructor() {
    const pref = loadPref();
    this.playing = false;
    this.wantsPlay = pref.enabled; // True if returning user left audio ON
    this.volume = pref.volume;
    this.autoMode = pref.autoMode;
    this.contextTrackId = 'command';
    this.activeTrackId = 'command';

    this.ctx = null;
    this.sfxGain = null;
    this.decks = {}; // id -> { audio, gainNode, useElementVol, fadeTimer }
    this.listeners = new Set();
    this.gestureHooked = false;

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!this.playing) return;
        if (document.hidden) {
          this.pauseAllDecks();
        } else {
          this.fadeToTrack(this.activeTrackId);
        }
      });

      if (this.wantsPlay) {
        this.hookFirstGesture();
      }
    }
  }

  hookFirstGesture() {
    if (this.gestureHooked || typeof window === 'undefined') return;
    this.gestureHooked = true;
    const resumeOnGesture = () => {
      window.removeEventListener('pointerdown', resumeOnGesture, true);
      window.removeEventListener('keydown', resumeOnGesture, true);
      if (this.wantsPlay && !this.playing) {
        this.start();
      }
    };
    window.addEventListener('pointerdown', resumeOnGesture, true);
    window.addEventListener('keydown', resumeOnGesture, true);
  }

  savePref() {
    try {
      localStorage.setItem(
        PREF_KEY,
        JSON.stringify({
          enabled: this.playing,
          volume: this.volume,
          autoMode: this.autoMode,
        })
      );
    } catch (e) {
      // ignore storage errors
    }
  }

  getState() {
    return {
      playing: this.playing,
      pendingResume: this.wantsPlay && !this.playing,
      volume: this.volume,
      autoMode: this.autoMode,
      activeTrackId: this.activeTrackId,
      contextTrackId: this.contextTrackId,
    };
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getState());
    return () => this.listeners.delete(fn);
  }

  notify() {
    const st = this.getState();
    this.listeners.forEach((fn) => fn(st));
  }

  ensureCtx() {
    if (typeof window === 'undefined') return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AC();
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.2;
      this.sfxGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  ensureDeck(trackId) {
    if (this.decks[trackId]) return this.decks[trackId];
    const track = AUDIO_TRACKS.find((t) => t.id === trackId) || AUDIO_TRACKS[0];
    const audio = new Audio(track.src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.crossOrigin = 'anonymous';

    const deck = { audio, gainNode: null, useElementVol: false, fadeRaf: 0 };
    const ctx = this.ensureCtx();
    if (ctx) {
      try {
        const srcNode = ctx.createMediaElementSource(audio);
        const gainNode = ctx.createGain();
        gainNode.gain.value = 0;
        srcNode.connect(gainNode);
        gainNode.connect(ctx.destination);
        deck.gainNode = gainNode;
      } catch (e) {
        deck.useElementVol = true;
        audio.volume = 0;
      }
    } else {
      deck.useElementVol = true;
      audio.volume = 0;
    }

    this.decks[trackId] = deck;
    return deck;
  }

  rampDeck(trackId, targetVol, durationSec, pauseOnZero = false) {
    const deck = this.decks[trackId];
    if (!deck) return;

    if (deck.gainNode && this.ctx) {
      const now = this.ctx.currentTime;
      const g = deck.gainNode.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(targetVol, now + durationSec);
      if (pauseOnZero && targetVol <= 0.0001) {
        clearTimeout(deck.pauseTimer);
        deck.pauseTimer = setTimeout(() => {
          if (!this.playing || this.activeTrackId !== trackId) {
            deck.audio.pause();
          }
        }, durationSec * 1000 + 60);
      }
    } else {
      cancelAnimationFrame(deck.fadeRaf);
      const startVol = deck.audio.volume;
      const startT = performance.now();
      const durMs = Math.max(50, durationSec * 1000);
      const step = (now) => {
        const p = Math.min(1, (now - startT) / durMs);
        deck.audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * p));
        if (p < 1) {
          deck.fadeRaf = requestAnimationFrame(step);
        } else if (pauseOnZero && targetVol <= 0.0001) {
          deck.audio.pause();
        }
      };
      deck.fadeRaf = requestAnimationFrame(step);
    }
  }

  fadeToTrack(targetId) {
    if (!this.playing) return;
    const nextDeck = this.ensureDeck(targetId);
    clearTimeout(nextDeck.pauseTimer);
    if (nextDeck.audio.paused) {
      nextDeck.audio.play().catch(() => {});
    }
    this.rampDeck(targetId, this.volume, CROSSFADE_SEC, false);

    Object.keys(this.decks).forEach((id) => {
      if (id !== targetId) {
        this.rampDeck(id, 0, CROSSFADE_SEC, true);
      }
    });
  }

  pauseAllDecks() {
    Object.keys(this.decks).forEach((id) => {
      const deck = this.decks[id];
      clearTimeout(deck.pauseTimer);
      cancelAnimationFrame(deck.fadeRaf);
      deck.audio.pause();
      if (deck.gainNode && this.ctx) {
        deck.gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
      } else {
        deck.audio.volume = 0;
      }
    });
  }

  start() {
    this.ensureCtx();
    this.playing = true;
    this.wantsPlay = true;
    this.fadeToTrack(this.activeTrackId);
    this.savePref();
    this.notify();
  }

  stop() {
    this.playing = false;
    this.wantsPlay = false;
    Object.keys(this.decks).forEach((id) => {
      this.rampDeck(id, 0, 0.45, true);
    });
    this.savePref();
    this.notify();
  }

  toggle() {
    if (this.playing) this.stop();
    else this.start();
  }

  setVolume(val) {
    const clamped = Math.max(0, Math.min(1, Number(val)));
    this.volume = clamped;
    if (this.playing) {
      this.rampDeck(this.activeTrackId, clamped, 0.12, false);
    }
    this.savePref();
    this.notify();
  }

  setContextTrack(trackId) {
    if (!AUDIO_TRACKS.some((t) => t.id === trackId)) return;
    this.contextTrackId = trackId;
    if (!this.autoMode) {
      this.notify();
      return;
    }
    if (this.activeTrackId === trackId) return;
    this.activeTrackId = trackId;
    if (this.playing) {
      this.fadeToTrack(trackId);
    }
    this.notify();
  }

  selectTrackManual(trackId) {
    if (!AUDIO_TRACKS.some((t) => t.id === trackId)) return;
    this.autoMode = false;
    if (this.activeTrackId !== trackId) {
      this.activeTrackId = trackId;
      if (this.playing) {
        this.fadeToTrack(trackId);
      }
    }
    if (!this.playing) {
      this.start();
    } else {
      this.savePref();
      this.notify();
    }
  }

  setAutoMode(enabled) {
    this.autoMode = Boolean(enabled);
    if (this.autoMode && this.activeTrackId !== this.contextTrackId) {
      this.activeTrackId = this.contextTrackId;
      if (this.playing) {
        this.fadeToTrack(this.activeTrackId);
      }
    }
    this.savePref();
    this.notify();
  }

  playSfx(type) {
    if (!this.playing || !this.ensureCtx() || !this.sfxGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    if (type === 'click') {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(720, now);
      o.frequency.exponentialRampToValueAtTime(420, now + 0.045);
      g.gain.setValueAtTime(0.05, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      o.connect(g);
      g.connect(this.sfxGain);
      o.start(now);
      o.stop(now + 0.06);
    } else if (type === 'load') {
      [660, 990].forEach((f, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, now + idx * 0.055);
        g.gain.setValueAtTime(0.065, now + idx * 0.055);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.14);
        o.connect(g);
        g.connect(this.sfxGain);
        o.start(now + idx * 0.055);
        o.stop(now + idx * 0.055 + 0.16);
      });
    } else if (type === 'pulse') {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(160, now);
      o.frequency.exponentialRampToValueAtTime(55, now + 0.22);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      o.connect(g);
      g.connect(this.sfxGain);
      o.start(now);
      o.stop(now + 0.25);
    }
  }
}

export const CommandAudio = new AudioIdentityEngine();
