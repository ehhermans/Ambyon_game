// Reusable vibration + sound helper. Include with <script src="feedback.js"></script>
// Call from a user gesture (tap/click), otherwise the browser may block it.
const Feedback = (() => {
  let ctx;

  // Vibration pattern in ms: [buzz, pause, buzz, ...]
  // Sound notes: [frequency in Hz, duration in seconds]
  const presets = {
    tap:     { vibrate: 30,                        notes: [[660, 0.07]] },
    success: { vibrate: [40, 60, 90],              notes: [[523, 0.1], [659, 0.1], [784, 0.22]] },
    error:   { vibrate: [150, 80, 150],            notes: [[220, 0.15], [165, 0.3]], wave: "square" },
    alarm:   { vibrate: [300, 100, 300, 100, 300], notes: [[880, 0.3], [660, 0.3], [880, 0.3]], wave: "sawtooth" },
  };

  const canVibrate = "vibrate" in navigator;

  // Returns false if unsupported or rejected.
  const vibrate = (pattern) => canVibrate && navigator.vibrate(pattern);

  function sound(notes, wave = "sine", volume = 0.2) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx ||= new AudioCtx();
    if (ctx.state === "suspended") ctx.resume();

    let t = ctx.currentTime;
    for (const [freq, dur] of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.value = freq;
      // Short fade in and out to avoid clicks
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(volume, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
      t += dur;
    }
  }

  function play(name, { useSound = true, useVibration = true } = {}) {
    const p = presets[name];
    if (!p) return;
    if (useVibration) vibrate(p.vibrate);
    if (useSound) sound(p.notes, p.wave);
  }

  return { play, sound, vibrate, stopVibration: () => vibrate(0), presets, canVibrate };
})();
