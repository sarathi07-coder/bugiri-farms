// A soft bamboo-flute sound made in the browser. It is not a recording of a real bugiri.
const scale = [293.66, 329.63, 392, 440, 493.88, 587.33]
const tune: [number, number][] = [[0, 2.2], [2, 1.2], [3, 2.6], [4, .9], [3, .9], [2, 2.4], [1, 1], [2, .9], [0, 3.2], [3, 1.2], [5, 2.8], [4, 1], [3, 1], [2, 2.6], [0, 3.6]]
let ctx: AudioContext | null = null, out: GainNode, timer = 0, at = 0, noise: AudioBuffer
function start() {
  ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = .5
  const len = ctx.sampleRate * 3, ir = ctx.createBuffer(2, len, ctx.sampleRate)
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3 }
  const rev = ctx.createConvolver(); rev.buffer = ir; const wet = ctx.createGain(); wet.gain.value = .35
  out.connect(ctx.destination); out.connect(rev).connect(wet).connect(ctx.destination)
  noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const n = noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1
}
export function playNote(i: number, dur = 2) {
  if (!ctx) start()
  const c = ctx!, t = c.currentTime + .02, f = scale[((i % 6) + 6) % 6], g = c.createGain()
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3, t + .16); g.gain.setTargetAtTime(.24, t + .2, .4); g.gain.setTargetAtTime(0, t + dur * .8, .22); g.connect(out)
  const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 4.8; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * .008, t + .8); vib.connect(vg)
  ;[[1, 1], [2, .28], [3, .13], [4, .04]].forEach(([m, a]) => { const o = c.createOscillator(), k = c.createGain(); o.frequency.setValueAtTime(f * m * .985, t); o.frequency.linearRampToValueAtTime(f * m, t + .12); vg.connect(o.frequency); k.gain.value = a; o.connect(k).connect(g); o.start(t); o.stop(t + dur + 1) })
  const b = c.createBufferSource(), bp = c.createBiquadFilter(), bg = c.createGain(); b.buffer = noise; b.loop = true; bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 3; bg.gain.value = .16; b.connect(bp).connect(bg).connect(g); b.start(t); b.stop(t + dur + 1); vib.start(t); vib.stop(t + dur + 1)
}
export function playTune(onNote: () => void) { stopTune(); if (!ctx) start(); void ctx!.resume(); out.gain.value = .5; const next = () => { const [i, d] = tune[at++ % tune.length]; playNote(i, d); onNote(); timer = window.setTimeout(next, d * 1000) }; next() }
export function stopTune() { clearTimeout(timer); timer = 0; if (ctx) out.gain.setTargetAtTime(0, ctx.currentTime, .3) }
export function wake() { if (ctx) { void ctx.resume(); out.gain.cancelScheduledValues(0); out.gain.value = .5 } }
