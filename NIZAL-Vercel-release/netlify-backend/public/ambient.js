// Quiet, locally synthesized music. Playback starts after a user gesture.
export function createAmbientMusic(settings) {
  let context, output, timer, next = 0, step = 0, muted = false;
  const voices = new Set();
  const chords = [[110, 130.81, 164.81], [98, 123.47, 146.83], [110, 146.83, 174.61], [98, 116.54, 146.83]];

  function note(hz, at, duration, level, type) {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = hz;
    envelope.gain.setValueAtTime(0.0001, at);
    envelope.gain.exponentialRampToValueAtTime(level, at + .12);
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    oscillator.connect(envelope).connect(output);
    voices.add(oscillator);
    oscillator.onended = () => { voices.delete(oscillator); oscillator.disconnect(); envelope.disconnect(); };
    oscillator.start(at); oscillator.stop(at + duration + .02);
  }

  function schedule() {
    if (!context || context.state !== "running") return;
    if (next < context.currentTime) next = context.currentTime + .04;
    while (next < context.currentTime + .55) {
      const chord = chords[Math.floor(step / 8) % chords.length];
      if (step % 8 === 0) for (const hz of chord) note(hz, next, 3.1, .13, "sine");
      if (step % 2 === 0) note(chord[(step / 2) % 3] * 2, next, .65, .07, "triangle");
      next += .42; step++;
    }
  }

  function stop() {
    clearInterval(timer); timer = null;
    for (const voice of voices) { try { voice.stop(); } catch {} }
    voices.clear(); next = 0;
    if (context?.state === "running") context.suspend().catch(() => {});
  }

  function sync(gesture = false) {
    if (!settings.musicEnabled || muted || document.hidden) { stop(); return; }
    if (!context && gesture) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      try { context = new AudioContextClass(); output = context.createGain(); output.connect(context.destination); } catch { return; }
    }
    if (!context) return;
    output.gain.value = settings.volume / 100 * settings.musicVolume / 100 * .14;
    if (context.state === "suspended" && gesture) context.resume().then(schedule).catch(() => {});
    else schedule();
    if (!timer) timer = setInterval(schedule, 250);
  }
  const unlock = () => { if (settings.musicEnabled) sync(true); };
  document.addEventListener("pointerdown", unlock, { passive: true });
  document.addEventListener("keydown", unlock);
  document.addEventListener("visibilitychange", () => sync(!document.hidden));
  window.addEventListener("pagehide", stop);
  return { sync, stop, setMuted(value, gesture = false) { muted = value; sync(gesture); } };
}
