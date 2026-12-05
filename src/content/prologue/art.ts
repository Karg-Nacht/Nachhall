import type { Illustration } from '../../engine/types'

const art = (name: string) => `${import.meta.env.BASE_URL}assets/images/prologue/${name}`
const portrait = (name: string) => `${import.meta.env.BASE_URL}assets/images/characters/${name}.png`

export const illustrations: Record<string, Illustration> = {
  village: {
    file: art('village-trentino.webp'),
    alt: 'Мокрая дорога поднимается к каменным домам с черепичными крышами и колокольне.',
    size: [1672, 941],
    focus: [.68, .53],
  },
  friedrich: {
    file: portrait('friedrich'),
    alt: 'Фридрих в жилете сидит у окна, рядом лежат чертежи.',
    size: [1199, 1312],
    focus: [.52, .33],
    format: 'portrait',
  },
  giovanni: {
    file: portrait('giovanni'),
    alt: 'Джованни Штайнбауэр, темноволосый мужчина с усами и в тёмном жилете.',
    size: [1122, 1402],
    focus: [.53, .33],
    format: 'portrait',
  },
  theresia: {
    file: portrait('theresia'),
    alt: 'Терезия Штайнбауэр, в тёмном лифе и рабочем переднике, с сединой в собранных волосах.',
    size: [1122, 1402],
    focus: [.50, .33],
    format: 'portrait',
  },
  liesl: {
    file: portrait('liesl'),
    alt: 'Лизль Штайнбауэр, девушка с двумя каштановыми косами и серо-голубой блузой.',
    size: [1122, 1402],
    focus: [.50, .32],
    format: 'portrait',
  },
  bedroom: {
    file: art('bedroom-matching-study.webp'),
    alt: 'Кровать слева. Под окном с видом на яблоню стоит стол с чертежом моста, кружкой и часами.',
    size: [1448, 1086],
    focus: [.61, .48],
  },
  doorway: {
    file: art('doorway.webp'),
    alt: 'Приоткрытая деревянная дверь с кованой защёлкой. За порогом видна мокрая дорога.',
    size: [1448, 1086],
    focus: [.66, .56],
  },
  table: {
    file: art('table.png'),
    alt: 'На деревянном столе у окна лежат чертёж и часы, рядом стоит кружка.',
    size: [1672, 941],
    focus: [.70, .62],
  },
  kitchen: {
    file: art('kitchen-spring.webp'),
    alt: 'Пустая кухня. На столе лежит хлеб и стоят четыре кружки. Слева у стены стоит печь.',
    size: [1672, 941],
    focus: [.55, .60],
  },
  breakfast: {
    file: art('breakfast.png'),
    alt: 'Джованни режет хлеб, Терезия наливает питьё, Лизль с горбушкой поглядывает на Фридриха.',
    size: [1672, 941],
    focus: [.50, .49],
    fitOnNarrowScreen: 'contain',
  },
  road: {
    file: art('lane-trentino.webp'),
    alt: 'Мокрая сельская улица между каменными домами. В глубокой колее остались лужи.',
    size: [1672, 941],
    focus: [.56, .55],
  },
  orchard: {
    file: art('orchard.webp'),
    alt: 'Крыша дома виднеется между яблонями за низкой каменной оградой.',
    size: [1672, 941],
    focus: [.52, .51],
  },
  railway: {
    file: art('railway-embankment.webp'),
    alt: 'Пустой железнодорожный путь огибает склон. Вдоль линии стоят телеграфные столбы.',
    size: [1672, 941],
    focus: [.48, .55],
  },
}
