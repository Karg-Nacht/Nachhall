import type { Channel, Cue, MusicCue, MusicTheme } from './types'
import type { Preferences } from './storage'
import { renderSound } from './synthesis'
import { soundFor } from './sounds'

const channels: readonly Channel[] = ['music', 'ambience', 'sfx']

interface Playing {
  cue: Cue
  source?: AudioBufferSourceNode
  gain?: GainNode
  start?: number
  cancelled: boolean
}

interface DecodedSound {
  buffer: AudioBuffer
  loop?: boolean
  loopEnd?: number
}

export class AudioDirector {
  private context?: AudioContext
  private master?: GainNode
  private buses = new Map<Channel, GainNode>()
  private buffers = new Map<string, Promise<DecodedSound>>()
  private beds = new Map<string, Playing>()
  private moments = new Map<string, Playing[]>()
  private bedCues: readonly Cue[] = []
  private musicCue?: MusicCue
  private music?: { settings: string; source: string; playing: Playing }
  private preferences: Preferences
  private duck = 1

  constructor(
    preferences: Preferences,
    private themes: Readonly<Record<string, MusicTheme>>,
    private report: (message: string) => void,
  ) {
    this.preferences = preferences
  }

  async activate() {
    try {
      if (!this.context) {
        this.context = new AudioContext()
        this.master = this.context.createGain()
        this.master.connect(this.context.destination)
        for (const channel of channels) {
          const gain = this.context.createGain()
          gain.connect(this.master)
          gain.gain.value = this.preferences.volume[channel]
          this.buses.set(channel, gain)
        }
        this.master.gain.value = this.preferences.muted ? 0 : this.duck
      }
      if (this.context.state !== 'running') await this.context.resume()
      this.refreshBeds()
      this.refreshMusic()
      return true
    } catch {
      this.report('Браузер не смог запустить звук.')
      return false
    }
  }

  mix(preferences: Preferences, duck: number) {
    this.preferences = preferences
    this.duck = duck
    if (!this.context || !this.master) return
    const now = this.context.currentTime
    this.master.gain.setTargetAtTime(preferences.muted ? 0 : duck, now, .11)
    for (const [channel, bus] of this.buses) bus.gain.setTargetAtTime(preferences.volume[channel], now, .08)
  }

  setBeds(cues: readonly Cue[]) {
    this.bedCues = cues
    this.refreshBeds()
  }

  setMusic(cue?: MusicCue) {
    this.musicCue = cue
    this.refreshMusic()
  }

  moment(scope: string, cues: readonly Cue[]) {
    this.clearMoment(scope)
    if (!this.context || !cues.length) return
    const playing = cues.map(cue => this.play(cue))
    this.moments.set(scope, playing)
  }

  clearMoment(scope: string) {
    this.moments.get(scope)?.forEach(cue => this.fadeOut(cue))
    this.moments.delete(scope)
  }

  private refreshBeds() {
    if (!this.context) return
    const wanted = new Map(this.bedCues.map(cue => [JSON.stringify(cue), cue]))
    for (const [key, active] of this.beds) {
      if (wanted.has(key)) continue
      this.fadeOut(active)
      this.beds.delete(key)
    }
    for (const [key, cue] of wanted) {
      if (!this.beds.has(key)) this.beds.set(key, this.play(cue))
    }
  }

  private refreshMusic() {
    if (!this.context) return
    const cue = this.musicCue
    const theme = cue && Object.hasOwn(this.themes, cue.theme) ? this.themes[cue.theme] : undefined
    const source = theme?.sound
    const gain = cue?.gain ?? .46
    const loop = cue?.loop ?? true
    const fadeInMs = cue?.fadeInMs ?? 2600
    const fadeOutMs = cue?.fadeOutMs ?? 2800
    const settings = JSON.stringify([gain, loop, fadeInMs, fadeOutMs])
    if (source === this.music?.source && settings === this.music?.settings) return
    if (this.music) this.fadeOut(this.music.playing)
    this.music = undefined
    if (!cue || !source) return

    const playing = this.play({
      sound: source, channel: 'music',
      gain, loop, fadeInMs, fadeOutMs,
    })
    this.music = { settings, source, playing }
  }

  private bufferFor(sound: string) {
    const cached = this.buffers.get(sound)
    if (cached) return cached
    const asset = soundFor(sound)
    if (!asset) return Promise.reject(new Error(`Неизвестный звук: ${sound}`))
    const pending = renderSound(this.context!, asset)
      .then(buffer => ({
        buffer,
        loop: asset.kind === 'file' ? asset.loop : undefined,
        loopEnd: asset.kind === 'file' ? asset.loopEnd : undefined,
      }))
      .catch(error => {
        this.buffers.delete(sound)
        throw error
      })
    this.buffers.set(sound, pending)
    return pending
  }

  private play(cue: Cue) {
    const active: Playing = { cue, cancelled: false }
    const context = this.context!
    const decoded = this.bufferFor(cue.sound)
    void decoded.then(({ buffer, loop, loopEnd }) => {
      if (active.cancelled) return
      const now = context.currentTime
      const start = now + (cue.delayMs ?? 0) / 1000
      const source = context.createBufferSource()
      const gain = context.createGain()
      source.buffer = buffer
      source.loop = cue.loop ?? loop ?? false
      if (source.loop && loopEnd !== undefined) source.loopEnd = Math.min(loopEnd, buffer.duration)
      const filter = cue.lowPassHz === undefined ? undefined : context.createBiquadFilter()
      if (filter && cue.lowPassHz !== undefined) {
        filter.type = 'lowpass'
        filter.frequency.value = cue.lowPassHz
        filter.Q.value = .707
        source.connect(filter).connect(gain)
      } else {
        source.connect(gain)
      }
      gain.connect(this.buses.get(cue.channel)!)
      active.source = source
      active.gain = gain
      active.start = start
      const duration = cue.durationMs === undefined ? (source.loop ? undefined : buffer.duration)
        : Math.min(cue.durationMs / 1000, source.loop ? Infinity : buffer.duration)
      const fadeIn = Math.min(duration ?? Infinity, (cue.fadeInMs ?? 32) / 1000)
      const level = cue.gain ?? 1
      gain.gain.setValueAtTime(0, start)
      gain.gain.linearRampToValueAtTime(level, start + fadeIn)
      source.start(start)
      if (duration !== undefined) {
        const end = start + duration
        const fadeOut = Math.min(duration - fadeIn, (cue.fadeOutMs ?? 170) / 1000)
        gain.gain.setValueAtTime(level, end - fadeOut)
        gain.gain.linearRampToValueAtTime(0, end)
        source.stop(end)
      }
      source.onended = () => {
        source.disconnect()
        filter?.disconnect()
        gain.disconnect()
        active.source = undefined
        active.gain = undefined
      }
    }).catch(() => {
      if (!active.cancelled) this.report('Один из звуков сцены недоступен.')
    })
    return active
  }

  private fadeOut(active: Playing) {
    active.cancelled = true
    if (!active.source || !active.gain || !this.context) return
    const now = this.context.currentTime
    if (active.start !== undefined && now < active.start) {
      active.source.stop(now)
      return
    }
    const end = now + (active.cue.fadeOutMs ?? 180) / 1000
    const level = active.gain.gain
    if (typeof level.cancelAndHoldAtTime === 'function') level.cancelAndHoldAtTime(now)
    else {
      const currentLevel = level.value
      level.cancelScheduledValues(now)
      level.setValueAtTime(currentLevel, now)
    }
    level.linearRampToValueAtTime(0, end)
    active.source.stop(end)
  }
}
