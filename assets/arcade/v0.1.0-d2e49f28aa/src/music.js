// Background music. HTMLAudioElement only; start() must be called from a user gesture. Never autoplays.
// Muted preference persists in localStorage (all storage access is try/catch: private mode, quota, disabled).
const KEY = 'cc-sidescroller:muted';

export function createMusic({
  url,
  volume = 0.5,
  createAudio = (u) => new Audio(u),
  storage = null,            // inject for tests; default resolved lazily from globalThis.localStorage
  setTimer = globalThis.setInterval,
  clearTimer = globalThis.clearInterval,
  now = Date.now,
} = {}) {
  const store = () => { try { return storage ?? globalThis.localStorage ?? null; } catch { return null; } };
  const load = () => { try { return store()?.getItem(KEY) === '1'; } catch { return false; } };
  const save = (m) => { try { store()?.setItem(KEY, m ? '1' : '0'); } catch { /* ignore */ } };

  let muted = load();
  let target = volume;
  let audio = null, started = false, fading = null, fadingOut = false, playRequest = 0;
  let state = 'idle'; // idle | playing | muted | blocked | paused

  const stopFade = () => { if (fading != null) { clearTimer(fading); fading = null; } fadingOut = false; };
  function ramp(to, ms, done) {
    stopFade();
    if (!audio) return;
    if (ms <= 0) { audio.volume = to; done?.(); return; }
    const from = audio.volume, t0 = now();
    const timer = setTimer(() => {
      if (fading !== timer) return;
      const f = Math.max(0, (now() - t0) / ms);
      audio.volume = f >= 1 ? to : from + (to - from) * f;
      if (f >= 1) { stopFade(); done?.(); }
    }, 40);
    fading = timer;
  }
  async function play(fadeMs = 0) {
    // pause() can reject an earlier play() after a newer gesture has succeeded.
    const request = ++playRequest;
    try {
      audio.volume = fadeMs > 0 ? 0 : target;
      await audio.play();
      if (request === playRequest) {
        state = 'playing';
        if (fading == null && audio.volume !== target) ramp(target, fadeMs);
      }
    } catch {
      if (request === playRequest) state = 'blocked';
    }
    return state;
  }
  function pause(next) {
    playRequest++;
    stopFade();
    audio.pause();
    state = next;
  }
  function ensure() {
    if (!audio) {
      audio = createAudio(url);
      audio.preload = 'none';
      audio.loop = true;
      audio.volume = target;
    }
  }

  const m = {
    get started() { return started; },
    get state() { return state; },
    get element() { return audio; },
    isMuted: () => muted,
    // Keep the mix independent of playback, including a muted or paused entrance.
    setDucked(enabled) {
      const next = enabled ? volume * 0.32 : volume;
      if (target === next) return;
      target = next;
      if (audio && !audio.paused && !muted && !fadingOut) ramp(target, enabled ? 160 : 400);
    },
    // Call ONLY from a user-gesture handler. Returns 'playing' | 'muted' | 'blocked'.
    start() {
      if (started) return Promise.resolve(state);
      started = true;
      ensure();
      if (muted) { state = 'muted'; return Promise.resolve(state); }
      return play();
    },
    // May be called from a gesture (the Sound button) to unmute and begin playback.
    setMuted(b,{resume=true}={}) {
      b = !!b;
      // Title and attract can unmute the preference while keeping the level track paused.
      if(!b&&!resume){
        if(muted){muted=false;save(false);}
        if(started)pause('paused');
        return Promise.resolve(state);
      }
      if (b === muted) return !b && started && audio?.paused && state === 'blocked' ? play() : Promise.resolve(state); // retry a blocked play()
      muted = b; save(b);
      if (!started) return Promise.resolve(state);
      if (b) { pause('muted'); return Promise.resolve(state); }
      return play();
    },
    fadeOut(ms = 400) {
      if (!started || muted || !audio) return;
      if (ms <= 0 || audio.paused) return pause('paused');
      playRequest++;
      ramp(0, ms, () => pause('paused'));
      if (fading != null) fadingOut = true; // ramp() resets it via stopFade first
    },
    fadeIn(ms = 400) {
      if (!started || muted || !audio) return;
      if (!audio.paused) { if (fadingOut) ramp(target, ms); return; } // fade-out interrupted
      return play(ms);
    },
    destroy() {
      playRequest++;
      stopFade();
      if (audio) { try { audio.pause(); } catch { /* ignore */ } audio.removeAttribute?.('src'); }
      audio = null; started = false;
    },
  };
  return m;
}
