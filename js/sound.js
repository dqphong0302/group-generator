/**
 * Group Generator Pro - Synthetic Web Audio Sound Engine (sound.js)
 * 100% Client-side synthetic audio synthesis using Web Audio API.
 * Zero external audio files, works offline, no network requests.
 */

(function (window) {
  'use strict';

  let audioCtx = null;
  let masterGain = null;

  let state = {
    enabled: true,
    volume: 75 // 0 to 100
  };

  function getContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.connect(audioCtx.destination);
        updateMasterVolume();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function updateMasterVolume() {
    if (masterGain && audioCtx) {
      const vol = (state.volume / 100) * (state.enabled ? 1 : 0);
      masterGain.gain.setValueAtTime(vol, audioCtx.currentTime);
    }
  }

  function save() {
    localStorage.setItem('pd_group_sound', JSON.stringify(state));
  }

  function load() {
    const saved = localStorage.getItem('pd_group_sound');
    if (saved) {
      try {
        state = Object.assign(state, JSON.parse(saved));
      } catch (e) {
        console.warn('Could not parse sound settings', e);
      }
    }
  }

  function init() {
    load();
  }

  function toggle() {
    state.enabled = !state.enabled;
    save();
    updateMasterVolume();
    return state.enabled;
  }

  function setVolume(val) {
    state.volume = Math.max(0, Math.min(100, val));
    save();
    updateMasterVolume();
  }

  // --- Sound Synthesizers ---

  // 1. Shuffling Whoosh & Multi-click Sound
  function playShuffle() {
    if (!state.enabled) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const clicks = 6;
    for (let i = 0; i < clicks; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const time = now + i * 0.05 + (Math.random() * 0.02);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300 + Math.random() * 400, time);
      osc.frequency.exponentialRampToValueAtTime(150, time + 0.04);

      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(time);
      osc.stop(time + 0.05);
    }
  }

  // 2. Pin / Lock Tone
  function playPin() {
    if (!state.enabled) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(880, now);
    osc1.frequency.exponentialRampToValueAtTime(1760, now + 0.08);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(1320, now);
    osc2.frequency.exponentialRampToValueAtTime(2640, now + 0.08);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.13);
    osc2.stop(now + 0.13);
  }

  // 3. Unpin / Unlock Tone
  function playUnpin() {
    if (!state.enabled) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc.stop(now + 0.11);
  }

  // 4. Card Drop / Move Tone
  function playDrop() {
    if (!state.enabled) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.06);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc.stop(now + 0.09);
  }

  // 5. Success / Generation Complete Fanfare
  function playSuccess() {
    if (!state.enabled) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const time = now + idx * 0.07;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.25, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(time);
      osc.stop(time + 0.28);
    });
  }

  // 6. UI Click
  function playClick() {
    if (!state.enabled) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 0.03);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc.stop(now + 0.05);
  }

  const SoundEngine = {
    init,
    toggle,
    setVolume,
    isEnabled: () => state.enabled,
    getVolume: () => state.volume,
    playShuffle,
    playPin,
    playUnpin,
    playDrop,
    playSuccess,
    playClick
  };

  window.SoundEngine = SoundEngine;
})(window);
