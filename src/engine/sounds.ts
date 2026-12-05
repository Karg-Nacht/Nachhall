import manifest from '../../public/assets/audio/audio-manifest.json'

export type SyntheticSound =
  | { kind: 'score'; chords: readonly (readonly number[])[]; secondsPerBar: number }
  | { kind: 'air'; color: number; birds: boolean }
  | { kind: 'gesture'; gesture: 'paper' | 'ceramic' | 'ticking' | 'memory' }

export type SoundAsset = SyntheticSound | { kind: 'file'; url: string; loop?: boolean; loopEnd?: number }

// Add temporary entries here only until a recording can be listed in the manifest.
const syntheticFallbacks: Readonly<Record<string, SyntheticSound>> = {}

const recordings = new Map(manifest.assets.map(asset => [asset.id, {
  kind: 'file', url: import.meta.env.BASE_URL + asset.localPath.slice('public/'.length),
  loop: asset.loop,
  loopEnd: asset.loop ? asset.durationSeconds : undefined,
}] as const))

export function soundFor(id: string): SoundAsset | undefined {
  return recordings.get(id) ?? (Object.hasOwn(syntheticFallbacks, id) ? syntheticFallbacks[id] : undefined)
}
