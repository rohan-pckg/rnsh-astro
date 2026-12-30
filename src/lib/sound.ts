/** Every sound is made on the spot; there are no audio files. */
const KEY = "rnsh-sound"

let context: AudioContext | undefined

export const soundOn = () => {
  try {
    return localStorage.getItem(KEY) !== "off"
  } catch {
    return true
  }
}
export const setSound = (on: boolean) => {
  try {
    localStorage.setItem(KEY, on ? "on" : "off")
  } catch {
    // Private windows may refuse; sound then stays on.
  }
}

/** Browsers stay silent until the visitor has clicked or typed something. */
function audio() {
  if (!soundOn() || navigator.userActivation?.hasBeenActive === false) return
  context ??= new AudioContext()
  if (context.state === "suspended") void context.resume()
  return context
}

function tone(
  from: number,
  to: number,
  length: number,
  volume: number,
  { type = "sine" as OscillatorType, delay = 0 } = {}
) {
  const audioContext = audio()
  if (!audioContext) return
  const start = audioContext.currentTime + delay
  const oscillator = new OscillatorNode(audioContext, { type, frequency: from })
  const gain = new GainNode(audioContext, { gain: 0 })
  oscillator.frequency.exponentialRampToValueAtTime(to, start + length)
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(volume, start + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  oscillator.connect(gain).connect(audioContext.destination)
  oscillator.start(start)
  oscillator.stop(start + length)
}

export const sounds = {
  press: () => tone(420, 160, 0.05, 0.12, { type: "triangle" }),
  tick: () => tone(1900, 1300, 0.018, 0.035),
  copied: () => {
    tone(660, 660, 0.09, 0.06)
    tone(990, 990, 0.16, 0.06, { delay: 0.08 })
  },
  jump: () => tone(300, 520, 0.08, 0.05, { type: "triangle" }),
  crash: () => tone(170, 60, 0.18, 0.1, { type: "triangle" }),
  light: () => tone(380, 760, 0.12, 0.06),
  dark: () => tone(620, 280, 0.14, 0.06),
}

/** Notes of a pentatonic scale from G3 up: any two sound fine together. */
export const scale = (step: number) => {
  const octave = Math.floor(step / 5)
  const semitones = [0, 2, 4, 7, 9][step - octave * 5]
  return 196 * 2 ** (octave + semitones / 12)
}

/** A soft bell-like note. */
export function chime(frequency: number, volume: number) {
  tone(frequency, frequency, 0.7, volume)
  tone(frequency * 3, frequency * 3, 0.12, volume / 5)
}

const plucked = new Map<number, AudioBuffer>()

/** A plucked string: a burst of noise, averaged with itself as it loops. */
export function pluck(frequency: number, volume = 0.3) {
  const audioContext = audio()
  if (!audioContext) return
  let buffer = plucked.get(frequency)
  if (!buffer) {
    const rate = audioContext.sampleRate
    buffer = audioContext.createBuffer(1, rate * 1.6, rate)
    const data = buffer.getChannelData(0)
    const period = Math.round(rate / frequency)
    for (let i = 0; i < data.length; i++)
      data[i] =
        i < period
          ? Math.random() * 2 - 1
          : 0.4975 * (data[i - period] + data[Math.max(0, i - period - 1)])
    // Fade the end so it never clicks off.
    for (let i = 0; i < data.length; i++)
      data[i] *= Math.min(1, ((data.length - i) / data.length) * 3)
    plucked.set(frequency, buffer)
  }
  const source = new AudioBufferSourceNode(audioContext, { buffer })
  const soften = new BiquadFilterNode(audioContext, { frequency: 2600 })
  const gain = new GainNode(audioContext, { gain: volume })
  source.connect(soften).connect(gain).connect(audioContext.destination)
  source.start()
}
