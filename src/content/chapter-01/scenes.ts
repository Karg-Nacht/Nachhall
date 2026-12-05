import type { Cue, MusicCue, Scene } from '../../engine/types'

const streetMusic: MusicCue = { theme: 'village_theme', gain: .46 }
const middayMusic: MusicCue = { ...streetMusic, gain: .31, fadeInMs: 2600 }
const homeMusic: MusicCue = { theme: 'opening_theme', gain: .30, fadeInMs: 3200 }
const roomTone: Cue = { sound: 'room', channel: 'ambience', gain: .24, fadeInMs: 1500, fadeOutMs: 1500 }
const transition = { transitionMs: 1450 }

export const scenes = {
  embankment: {
    reference: 'I-01',
    title: 'У насыпи',
    subtitle: 'Глава I · Старая доска',
    background: 'embankmentMeeting',
    characterRefs: ['friedrich', 'sverre'],
    music: streetMusic,
    ambience: { layers: [{ sound: 'field-wind', channel: 'ambience', gain: .28, fadeInMs: 1800, fadeOutMs: 1800 }] },
    direction: transition,
  },
  yard: {
    reference: 'I-02',
    title: 'Двор путевой будки',
    background: 'yardBoard',
    characterRefs: ['friedrich', 'sverre'],
    music: streetMusic,
    ambience: { location: 'outside' },
    direction: transition,
    hotspots: [{ object: 'drawingBoard', rect: [.39, .52, .26, .10] }],
  },
  bridge: {
    reference: 'I-03',
    title: 'Под мостом',
    background: 'bridgeSurvey',
    characterRefs: ['friedrich', 'father'],
    ambience: { layers: [{ sound: 'light-wind', channel: 'ambience', gain: .25, lowPassHz: 1800, fadeInMs: 1700, fadeOutMs: 1800 }] },
    direction: transition,
    hotspots: [{ object: 'bridgeSketch', rect: [.303, .446, .112, .104] }],
  },
  worktable: {
    reference: 'I-04',
    title: 'Письмо Беку',
    background: 'hutInterior',
    ambience: { layers: [roomTone] },
    direction: transition,
    hotspots: [{ object: 'beckEnvelope', rect: [.637, .571, .138, .093] }],
  },
  bakery: {
    reference: 'I-05',
    title: 'У булочной',
    background: 'bakeryWall',
    characterRefs: ['friedrich', 'sverre'],
    music: middayMusic,
    ambience: { location: 'outside' },
    direction: transition,
  },
  lodging: {
    reference: 'I-06',
    title: 'Окно Сверре',
    background: 'sverreWriting',
    characterRefs: ['sverre'],
    music: middayMusic,
    ambience: { layers: [roomTone] },
    enterSfx: [{ sound: 'distant-train', channel: 'sfx', gain: .16, delayMs: 650, lowPassHz: 1700 }],
    direction: transition,
    hotspots: [{ object: 'writingBoard', rect: [.812, .645, .073, .085] }],
  },
  eveningKitchen: {
    reference: 'I-07',
    title: 'Дома',
    background: 'laundryKitchen',
    characterRefs: ['theresia', 'liesl'],
    music: homeMusic,
    ambience: { layers: [roomTone] },
    enterSfx: [{ sound: 'door', channel: 'sfx', gain: .23, delayMs: 250 }],
    direction: transition,
    hotspots: [{ object: 'laundryBundle', rect: [.765, .695, .058, .123] }],
  },
  eveningRoom: {
    reference: 'I-08',
    title: 'У окна',
    background: 'bedroomDusk',
    ambience: { layers: [roomTone] },
    direction: { transitionMs: 1850 },
    hotspots: [{ object: 'blankSheets', rect: [.627, .487, .081, .05] }],
  },
} satisfies Record<string, Scene>
