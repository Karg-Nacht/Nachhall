import type { Illustration } from '../../engine/types'

const file = (name: string) => `${import.meta.env.BASE_URL}assets/images/chapter-01/${name}.webp`

export const chapterOneArt = {
  embankmentMeeting: {
    file: file('embankment'),
    alt: 'Фридрих с часами и Сверре с дорожной сумкой у каменной железнодорожной насыпи.',
    size: [1672, 941],
    focus: [.48, .50],
    fitOnNarrowScreen: 'contain',
  },
  yardBoard: {
    file: file('drawing-board'),
    alt: 'Фридрих и Сверре переворачивают старую чертёжную доску во дворе путевой будки.',
    size: [1672, 941],
    focus: [.51, .51],
    fitOnNarrowScreen: 'contain',
  },
  bridgeSurvey: {
    file: file('bridge'),
    alt: 'Джованни отводит ветку, пока Фридрих зарисовывает кладку каменной арки у ручья.',
    size: [1672, 941],
    focus: [.32, .52],
    fitOnNarrowScreen: 'contain',
  },
  hutInterior: {
    file: file('hut-interior'),
    alt: 'Полевой журнал, карандаш и конверт на столе путевой будки.',
    size: [1672, 941],
    focus: [.67, .55],
    fitOnNarrowScreen: 'contain',
  },
  bakeryWall: {
    file: file('bakery-wall-blank-reverse'),
    alt: 'Фридрих и Сверре сидят на каменной стене у булочной и рассматривают полевой набросок.',
    size: [1672, 941],
    focus: [.50, .51],
    fitOnNarrowScreen: 'contain',
  },
  sverreWriting: {
    file: file('sverre-letter'),
    alt: 'Сверре склонился над письмом у окна съёмной комнаты с видом на станцию.',
    size: [1672, 941],
    focus: [.63, .51],
    fitOnNarrowScreen: 'contain',
  },
  laundryKitchen: {
    file: file('kitchen-evening'),
    alt: 'Терезия у стола. Лизль перевязывает бечёвкой свёрток с бельём.',
    size: [1672, 941],
    focus: [.54, .52],
    fitOnNarrowScreen: 'contain',
  },
  bedroomDusk: {
    file: file('bedroom-evening'),
    alt: 'В сумерках на столе Фридриха лежат часы и сложенный лист. За окном сад.',
    size: [1671, 941],
    focus: [.63, .51],
    fitOnNarrowScreen: 'contain',
  },
} satisfies Record<string, Illustration>
