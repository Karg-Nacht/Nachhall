import type { SoundAsset } from './sounds'

const tau = 2 * Math.PI
const rate = 24000

export async function renderSound(context: AudioContext, asset: SoundAsset) {
  if (asset.kind === 'file') {
    const response = await fetch(asset.url)
    if (!response.ok) throw new Error(`Звук недоступен: ${asset.url}`)
    return context.decodeAudioData(await response.arrayBuffer())
  }

  const length = asset.kind === 'score' ? asset.chords.length * asset.secondsPerBar
    : asset.kind === 'air' ? 23 : { paper: .7, ceramic: .65, ticking: 1, memory: 5.2 }[asset.gesture]
  const buffer = context.createBuffer(2, Math.ceil(length * rate), rate)
  let seed = 16913
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296 * 2 - 1
  }

  function add(channel: number, start: number, duration: number, signal: (t: number) => number, loop = false) {
    const data = buffer.getChannelData(channel)
    const offset = Math.round(start * rate)
    for (let i = 0; i < Math.round(duration * rate); i++) {
      const index = loop ? (i + offset) % data.length : i + offset
      if (index >= data.length) break
      data[index] += signal(i / rate)
    }
  }

  for (let channel = 0; channel < 2; channel++) {
    if (asset.kind === 'score') {
      asset.chords.forEach((notes, bar) => notes.forEach((note, index) => {
        const frequency = 440 * 2 ** ((note - 69) / 12)
        const start = bar * asset.secondsPerBar + [0, .54, 1.23, 2.67][index]
        const span = 5.6
        add(channel, start + channel * .008, span, t => {
          const phase = tau * frequency * t
          const envelope = Math.min(1, t * 70) * Math.exp(-t * (.93 + index * .09)) * Math.min(1, (span - t) * 2)
          const tone = Math.sin(phase) + .27 * Math.sin(phase * 2.005) * Math.exp(-t * 1.7)
            + .09 * Math.sin(phase * 3.011) * Math.exp(-t * 4)
          return envelope * tone * (.092 - .011 * index)
        }, true)
      }))
    } else if (asset.kind === 'air') {
      let slow = 0
      let hiss = 0
      add(channel, 0, length, t => {
        const noise = random()
        slow += (noise - slow) * asset.color
        hiss += (noise - hiss) * .007
        const edge = Math.min(1, t * 2, (length - t) * 2)
        return (slow * .095 + hiss * .18) * (.44 + .40 * Math.sin(t * .93 + channel * .44) ** 2) * edge
      })
      if (asset.birds) {
        for (const moment of [2.4, 2.87, 7.3, 10.1, 10.49, 16.7, 17.12, 21.25]) {
          const pitch = 1320 + moment * 67
          add(channel, moment + channel * .006, .22, t => {
            const shape = Math.sin(Math.PI * t / .22) ** 2
            return shape * Math.sin(tau * (pitch * t + 164 * t * t + 4.1 * Math.sin(t * 21))) * .023
          })
        }
      }
    } else {
      let filtered = 0
      add(channel, 0, length, t => {
        filtered += (random() - filtered) * .36
        if (asset.gesture === 'paper') return filtered * Math.sin(Math.PI * t / length) ** 2 * (.18 + .12 * Math.sin(t * 44))
        if (asset.gesture === 'ceramic') return Math.sin(t * 5692) * Math.min(1, t * 2300) * Math.exp(-t * 22) * .13
        if (asset.gesture === 'ticking') {
          const tick = t % .5
          return filtered * Math.min(1, tick * 470) * Math.exp(-tick * 140) * .18
        }
        const swell = Math.sin(Math.PI * t / length) ** 2
        return swell * (Math.sin(t * 423 + channel * .14) + Math.sin(t * 431)) * .080
      })
    }
  }
  return buffer
}
