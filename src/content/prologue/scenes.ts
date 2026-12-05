import type { MusicCue, Scene } from '../../engine/types'

const opening: MusicCue = { theme: 'opening_theme', gain: .46 }
const village: MusicCue = { ...opening, theme: 'village_theme' }
const kitchenAmbience: Scene['ambience'] = {
  location: 'inside',
  layers: [{ sound: 'ticking', channel: 'ambience', gain: .085, lowPassHz: 1600, fadeInMs: 1800, fadeOutMs: 1800 }],
}
const railway: Scene = {
  reference: 'PR-007',
  title: 'На железной дороге',
  background: 'railway',
  music: village,
  ambience: { layers: [{ sound: 'field-wind', channel: 'ambience', gain: .28, fadeInMs: 1800, fadeOutMs: 1800 }] },
  direction: { transitionMs: 1600 },
}

const desk: Scene = {
  reference: 'PR-003',
  title: 'На рабочем столе',
  background: 'table',
  music: opening,
  ambience: { location: 'inside' },
  direction: {
    transitionMs: 1450,
    camera: { zoom: 1.055, x: -.012, y: -.012, durationMs: 64000 },
    look: { warmth: .09, durationMs: 16000 },
  },
  hotspots: [
    { object: 'plan', rect: [.39, .55, .34, .18] },
    { object: 'cup', rect: [.84, .49, .13, .20] },
    { object: 'watch', rect: [.75, .70, .12, .10] },
  ],
}

export const scenes = {
  villageOpening: {
    reference: 'PR-001',
    title: 'Село',
    subtitle: 'Весна 1914 года',
    background: 'village',
    ambience: { location: 'outside' },
    music: opening,
    direction: { weather: { kind: 'fog', strength: .20 } },
  },
  window: {
    reference: 'PR-002',
    title: 'Спальня Фридриха',
    background: 'bedroom',
    music: opening,
    ambience: { location: 'inside' },
    direction: {
      camera: { zoom: 1.035, x: -.008, y: .008, durationMs: 58000 },
      weather: { kind: 'dust', strength: .22 },
      look: { warmth: .04, durationMs: 14000 },
    },
  },
  desk,
  memory: {
    ...desk,
    subtitle: '· Воспоминание',
    music: { ...opening, theme: 'memory_theme' },
  },
  kitchen: {
    reference: 'PR-004',
    title: 'Кухня',
    background: 'kitchen',
    music: opening,
    ambience: kitchenAmbience,
    direction: { transitionMs: 1700 },
  },
  breakfast: {
    reference: 'PR-005',
    title: 'За завтраком',
    background: 'breakfast',
    passageBackgrounds: { door: 'doorway' },
    characterRefs: ['father', 'theresia', 'liesl', 'friedrich'],
    music: opening,
    ambience: kitchenAmbience,
    direction: { transitionMs: 1450 },
  },
  lane: {
    reference: 'PR-006',
    title: 'За порогом',
    background: 'road',
    passageBackgrounds: { last: 'orchard' },
    music: village,
    enterSfx: [{ sound: 'church-bell', channel: 'sfx', gain: .12, delayMs: 900, lowPassHz: 2000, fadeInMs: 700, fadeOutMs: 1200 }],
    ambience: { location: 'outside' },
    direction: {
      transitionMs: 1900,
      camera: { zoom: 1.075, x: -.018, y: -.01, durationMs: 42000 },
      weather: { kind: 'fog', strength: .38, durationMs: 29000 },
      look: { warmth: .10, fade: .20, durationMs: 21000 },
    },
  },
  railway: {
    ...railway,
    enterSfx: [{ sound: 'distant-train', channel: 'sfx', gain: .16, delayMs: 850, lowPassHz: 2200 }],
  },
  sverre: {
    ...railway,
    reference: 'PR-008',
    title: 'У насыпи',
    background: 'embankmentMeeting',
    characterRefs: ['friedrich', 'sverre'],
  },
} satisfies Record<string, Scene>
