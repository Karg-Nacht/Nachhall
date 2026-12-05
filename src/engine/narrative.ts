import type { Chapter, Condition, Passage, Position, Save, Variables } from './types'

export function matches(when: Condition | undefined, vars: Variables) {
  if (!when) return true
  const value = vars[when.key]
  if ('equals' in when) return value === when.equals
  return typeof value === 'number' && value >= when.atLeast
}

export function startBook(chapter: Chapter): Save {
  const opening = chapter.passages[chapter.start]
  if (!opening?.scene || !chapter.scenes[opening.scene]) {
    throw new Error(`У главы «${chapter.id}» отсутствует начальная сцена`)
  }
  return {
    version: 1,
    history: [{ chapter: chapter.id, passage: chapter.start, scene: opening.scene, vars: {} }],
  }
}

export function choicesAt(passage: Passage, vars: Variables) {
  return passage.choices?.filter(choice => matches(choice.when, vars)) ?? []
}

export function advance(
  save: Save, chapters: readonly Chapter[], chapter: Chapter, passage: Passage, choiceIndex?: number,
): Save | 'end' | null {
  const current = save.history.at(-1)!
  let nextChapter = chapter
  let next
  const vars = { ...current.vars }
  const choices = choicesAt(passage, vars)

  if (choices.length) {
    const choice = choiceIndex === undefined ? undefined : choices[choiceIndex]
    if (!choice) return null
    next = choice.next
    for (const [key, increment] of Object.entries(choice.changes?.add ?? {})) {
      const currentValue = vars[key]
      vars[key] = (typeof currentValue === 'number' ? currentValue : 0) + increment
    }
    Object.assign(vars, choice.changes?.set)
  } else if (typeof passage.next === 'string') {
    next = passage.next
  } else if (passage.next) {
    next = passage.next.find(route => matches(route.when, vars))?.to
    if (!next) return null
  } else {
    const following = chapters[chapters.indexOf(chapter) + 1]
    if (!following) return 'end'
    nextChapter = following
    next = following.start
  }

  const nextPassage = nextChapter.passages[next]
  if (!nextPassage) return null
  const scene = nextPassage.scene ?? (nextChapter === chapter ? current.scene : undefined)
  if (!scene || !nextChapter.scenes[scene]) return null
  const position: Position = { chapter: nextChapter.id, passage: next, scene, vars }
  return { version: 1, history: [...save.history.slice(-499), position] }
}

export function rewind(save: Save): Save {
  return save.history.length > 1 ? { ...save, history: save.history.slice(0, -1) } : save
}
