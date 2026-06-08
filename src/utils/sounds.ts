let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'square',
  volume: number = 0.15,
  startTime: number = 0
) {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime + startTime);
  gain.gain.setValueAtTime(volume, ctx.currentTime + startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime + startTime);
  osc.stop(ctx.currentTime + startTime + duration);
}

export function playCountdownBeep() {
  playTone(440, 0.15, 'square', 0.12);
}

export function playCountdownGo() {
  playTone(660, 0.12, 'square', 0.12);
  playTone(880, 0.15, 'square', 0.12, 0.1);
}

export function playCorrect() {
  playTone(523, 0.1, 'square', 0.1);
  playTone(659, 0.1, 'square', 0.1, 0.1);
  playTone(784, 0.15, 'square', 0.1, 0.2);
}

export function playWrong() {
  playTone(200, 0.15, 'sawtooth', 0.1);
  playTone(150, 0.2, 'sawtooth', 0.08, 0.12);
}

export function playLevelUp() {
  const notes = [523, 587, 659, 784, 880, 1047];
  notes.forEach((freq, i) => {
    playTone(freq, 0.12, 'square', 0.08, i * 0.08);
  });
}

export function playGameOver() {
  playTone(440, 0.2, 'sawtooth', 0.1);
  playTone(370, 0.2, 'sawtooth', 0.1, 0.2);
  playTone(311, 0.2, 'sawtooth', 0.1, 0.4);
  playTone(262, 0.4, 'sawtooth', 0.1, 0.6);
}

export function resumeAudioContext() {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    ctx.resume();
  }
}
