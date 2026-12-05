export type Scalar = string | number | boolean
export type Variables = Record<string, Scalar>
export type Condition = { key: string; equals: Scalar } | { key: string; atLeast: number }
export interface Changes {
  set?: Variables
  add?: Record<string, number>
}

export type Channel = 'music' | 'ambience' | 'sfx'
export type AmbiencePreset = 'balanced' | 'airy'
export type AmbienceLocation = 'inside' | 'outside'
export interface Cue {
  sound: string
  channel: Channel
  gain?: number
  loop?: boolean
  fadeInMs?: number
  fadeOutMs?: number
  delayMs?: number
  durationMs?: number
  lowPassHz?: number
}

export interface MusicTheme {
  sound?: string
}

export interface MusicCue {
  theme: string
  gain?: number
  loop?: boolean
  fadeInMs?: number
  fadeOutMs?: number
}

export type Weather = 'rain' | 'snow' | 'fog' | 'dust'
export interface Direction {
  camera?: { zoom: number; x: number; y: number; durationMs: number }
  weather?: { kind: Weather; strength: number; durationMs?: number }
  look?: { warmth?: number; fade?: number; darkness?: number; blur?: number; flicker?: number; durationMs?: number }
  transitionMs?: number
}
export type Rect = readonly [x: number, y: number, width: number, height: number]
export interface Illustration {
  file: string
  alt: string
  size: readonly [width: number, height: number]
  focus: readonly [x: number, y: number]
  format?: 'portrait'
  fitOnNarrowScreen?: 'contain'
}

export interface Artifact {
  title: string
  historical: string
  memory?: string
  detail: { art: string; crop?: Rect }
  cue?: Cue
}

export interface Choice {
  label: string
  next: string
  when?: Condition
  changes?: Changes
}

export interface Passage {
  text?: string | readonly string[]
  speaker?: string
  scene?: string
  mode?: 'memory'
  sfx?: readonly Cue[]
  next?: string | readonly { to: string; when?: Condition }[]
  choices?: readonly Choice[]
}

export interface Scene {
  reference?: string
  title: string
  subtitle?: string
  background: string
  passageBackgrounds?: Readonly<Record<string, string>>
  characterRefs?: readonly string[]
  direction?: Direction
  music?: MusicCue
  ambience?: { location?: AmbienceLocation; layers?: readonly Cue[] }
  enterSfx?: readonly Cue[]
  hotspots?: readonly { object: string; rect: Rect; when?: Condition }[]
}

export interface Chapter {
  id: string
  title: string
  order: number
  start: string
  scenes: Record<string, Scene>
  passages: Record<string, Passage>
}

export interface Position {
  chapter: string
  passage: string
  scene: string
  vars: Variables
}

export interface Save {
  version: 1
  history: Position[]
}
