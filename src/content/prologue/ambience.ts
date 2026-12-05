import type { AmbienceLocation, AmbiencePreset, Cue } from '../../engine/types'

export const ambienceLabels = {
  balanced: 'Тихое утро',
  airy: 'Ветреное утро',
} as const

function layer(sound: string, gain: number, lowPassHz?: number): Cue {
  return { sound, gain, lowPassHz, channel: 'ambience', loop: true, fadeInMs: 1800, fadeOutMs: 1800 }
}

export const morningAmbience: Record<AmbiencePreset, Record<AmbienceLocation, readonly Cue[]>> = {
  balanced: {
    inside: [layer('room', .29), layer('birds', .14, 2200), layer('light-wind', .14, 1400)],
    outside: [layer('birds', .42), layer('light-wind', .30)],
  },
  airy: {
    inside: [layer('room', .25), layer('birds-dawn', .15, 2350), layer('light-wind', .22, 1600)],
    outside: [layer('birds-dawn', .36), layer('light-wind', .52)],
  },
}
