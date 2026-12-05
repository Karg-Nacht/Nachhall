import type { Chapter } from '../../engine/types'
import { passages } from './passages'
import { scenes } from './scenes'

export default {
  id: 'chapter-01',
  title: 'Старая доска',
  order: 1,
  start: 'introductions',
  scenes,
  passages,
} satisfies Chapter
