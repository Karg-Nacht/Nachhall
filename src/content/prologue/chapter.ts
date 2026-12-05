import type { Chapter } from '../../engine/types'
import { passages } from './passages'
import { scenes } from './scenes'

export default {
  id: 'prologue',
  title: 'Утро перед дорогой',
  order: 0,
  start: 'villageOpening',
  scenes,
  passages,
} satisfies Chapter
