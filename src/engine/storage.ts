import type { AmbiencePreset, Chapter, Channel, Save } from './types'

const progressKey = 'nachhall:reading:v1'
const preferencesKey = 'nachhall:settings:v1'

export interface Preferences {
  muted: boolean
  still: boolean
  ambiencePreset: AmbiencePreset
  volume: Record<Channel, number>
}

export const defaults: Preferences = {
  muted: false, still: false, ambiencePreset: 'balanced', volume: { music: .48, ambience: .65, sfx: .72 },
}

function read(key: string): unknown {
  try {
    const json = localStorage.getItem(key)
    return json ? JSON.parse(json) : null
  } catch {
    return null
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function loadSave(chapters: Record<string, Chapter>): Save | null {
  const raw = read(progressKey)
  if (!isRecord(raw) || raw.version !== 1 || !Array.isArray(raw.history)) return null
  const history: Save['history'] = []
  for (const item of raw.history.slice(-500)) {
    if (!isRecord(item) || typeof item.chapter !== 'string' || typeof item.passage !== 'string'
      || typeof item.scene !== 'string' || !isRecord(item.vars)) return null
    const chapter = Object.hasOwn(chapters, item.chapter) ? chapters[item.chapter] : undefined
    if (!chapter || !Object.hasOwn(chapter.passages, item.passage) || !Object.hasOwn(chapter.scenes, item.scene)) return null
    if (Object.values(item.vars).some(value => !(
      typeof value === 'boolean' || typeof value === 'string' || (typeof value === 'number' && Number.isFinite(value))
    ))) return null
    const position = item as unknown as Save['history'][number]
    const explicitScene = chapter.passages[position.passage].scene
    history.push(explicitScene && Object.hasOwn(chapter.scenes, explicitScene)
      ? { ...position, scene: explicitScene }
      : position)
  }
  return history.length ? { version: 1, history } : null
}

export function loadPreferences(): Preferences {
  const raw = read(preferencesKey)
  if (!isRecord(raw)) return defaults
  const volume = { ...defaults.volume }
  const saved = raw.volume
  if (isRecord(saved)) {
    for (const channel of Object.keys(volume) as Channel[]) {
      const value = saved[channel] ?? (channel === 'sfx' ? saved.local ?? saved.subjective : undefined)
      if (typeof value === 'number' && Number.isFinite(value)) volume[channel] = Math.min(1, Math.max(value, 0))
    }
  }
  const ambiencePreset = raw.ambiencePreset === 'airy' ? 'airy' : defaults.ambiencePreset
  return { muted: raw.muted === true, still: raw.still === true, ambiencePreset, volume }
}

export const storeSave = (save: Save | null) => write(progressKey, save)
export const storePreferences = (preferences: Preferences) => write(preferencesKey, preferences)
