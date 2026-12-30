// Tiny 8-bit style sound synth (Web Audio). No asset files needed.
let ctx: AudioContext | null = null;
let enabled = true;

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export const sfx = {
  setEnabled(on: boolean) {
    enabled = on;
  },
  tone(freq: number, dur = 0.06, type: OscillatorType = "square", gain = 0.04) {
    if (!enabled) return;
    const c = ac();
    if (!c) return;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    osc.connect(g).connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + dur);
  },
  click() {
    this.tone(880, 0.04, "square", 0.03);
  },
  open() {
    this.tone(520, 0.05, "square", 0.04);
    setTimeout(() => this.tone(780, 0.06, "square", 0.04), 50);
  },
  close() {
    this.tone(420, 0.05, "square", 0.04);
    setTimeout(() => this.tone(240, 0.07, "square", 0.04), 45);
  },
  error() {
    this.tone(180, 0.12, "sawtooth", 0.05);
    setTimeout(() => this.tone(140, 0.16, "sawtooth", 0.05), 90);
  },
  powerOn() {
    this.tone(120, 0.18, "sine", 0.05);
    setTimeout(() => this.tone(240, 0.12, "square", 0.04), 120);
    setTimeout(() => this.tone(480, 0.1, "square", 0.04), 220);
  },
};
