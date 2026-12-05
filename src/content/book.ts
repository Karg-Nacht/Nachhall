import type { Artifact, Chapter, Illustration } from '../engine/types'
import { chapterOneArt } from './chapter-01/art'
import { chapterOneObjects } from './chapter-01/objects'
import { illustrations as prologueArt } from './prologue/art'
import { objects as prologueObjects } from './prologue/objects'

export const illustrations: Record<string, Illustration> = { ...prologueArt, ...chapterOneArt }
export const objects: Record<string, Artifact> = { ...prologueObjects, ...chapterOneObjects }

export const book = {
  title: 'Nachhall',
  section: 'Пролог и первая глава',
  setting: 'Германское село · Весна 1914',
  duration: 'Около 15 минут',
  cover: illustrations.village,
}

export const chapters = Object.values(
  import.meta.glob<Chapter>('./*/chapter.ts', { eager: true, import: 'default' }),
).sort((a, b) => a.order - b.order)

export const chaptersById = Object.fromEntries(chapters.map(chapter => [chapter.id, chapter]))
