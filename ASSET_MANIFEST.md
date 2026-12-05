# Nachhall. Ресурсы

| Материал | Происхождение и применение |
| --- | --- |
| `public/assets/images/characters/` | Четыре постоянных портрета семьи. Джованни и Фридрих из авторских вложений, Терезия и Лизль из встроенного ImageGen. [Канон персонажей](CHARACTER_REFERENCE.md) |
| `public/assets/images/prologue/village-trentino.webp` | Встроенный ImageGen. Обложка и вступление PR-001. |
| `public/assets/images/prologue/bedroom-matching-study.webp` | Встроенный ImageGen. Общий план спальни PR-002, расширенный из крупного плана PR-003. [Сравнение кадров](docs/PR-002-PR-003-comparison.jpg) · [Схема комнаты](docs/PR-002-room-plan.png) |
| `public/assets/images/prologue/table.png` | Встроенный ImageGen. Рабочий стол PR-003 и три крупных плана. |
| `public/assets/images/prologue/kitchen-spring.webp` | Встроенный ImageGen. Пустая кухня PR-004. |
| `public/assets/images/prologue/breakfast.png` | Встроенный ImageGen, четыре канонических портрета и пустая кухня. Семейный завтрак PR-005. |
| `public/assets/images/prologue/doorway.webp` | Встроенный ImageGen. Прихожая на выходе из дома в PR-005. |
| `public/assets/images/prologue/lane-trentino.webp`, `orchard.webp` | Встроенный ImageGen. Дорога через село и последний взгляд на дом в PR-006. |
| `public/assets/images/prologue/railway-embankment.webp` | Встроенный ImageGen. Участок PR-007. |
| `public/assets/images/chapter-01/` | Восемь кадров «Старой доски». Четыре из авторских вложений, две новые картины ImageGen и два интерьера из прежней редакции. Кадр у насыпи также используется в PR-008. [Сверка и постановка](docs/chapter-01/VISUALS.md) |
| `docs/illustrations/giovanni-last-night.png` | Авторское вложение для ночной карточки перед выбором в главе III. |
| `public/assets/images/prologue/railway-steam-train.webp` | Встроенный ImageGen. Запасная картина участка для варианта с проходящим поездом. |
| `village.png`, `bedroom.png`, `bedroom-spring.webp`, `kitchen.png`, `road.png`, `railway.png` | Предыдущие версии окружений сохранены в папке пролога. Пустая кухня была референсом для семейной иллюстрации. |
| [Аудиобиблиотека](public/assets/audio/audio-manifest.json) | Манифест поставляемых записей и музыки. |
| Системная типографика | Georgia / Times New Roman для чтения, Segoe UI для управления. Используются установленные шрифты. |

Отдельное издание саундтрека включает семь оригинальных композиций. Сведения о сэмплах и обработке приведены рядом с трек-листом. [Саундтрек](music/README.md)

Связь картин с прологом, сверка с литературным брифом и карта шести новых композиций описаны в [отчёте по прологу](docs/PROLOGUE_VISUAL_REPORT.md).

## Аудиобиблиотека

Для каждого файла указаны ID, категория, описание, локальный путь, автор, источник, лицензия, режим воспроизведения, длительность, применение и обработка. Записи Freesound подготовлены из опубликованных HQ-превью. Ogg Vorbis и манифест входят в статическую сборку. [audio-manifest.json](public/assets/audio/audio-manifest.json)

| Категория | ID | Применение |
| --- | --- | --- |
| `village_morning` | `room` | Фон дома, вместе со слоями птиц и ветра образует сельское утро. |
| `birds` | `birds`, `birds-dawn` | Два варианта пения птиц. |
| `wind` | `light-wind`, `field-wind` | Ветер села и открытый фон у железнодорожной насыпи. |
| `church_bell` | `church-bell` | Дальний баварский колокол за порогом. |
| `wood_creaks` | `door` | Скрип двери. |
| `cloth` | `cloth` | Шорох хлопковой одежды. |
| `paper` | `paper` | Лист чертежа. |
| `ceramic` | `ceramic` | Глиняная кружка на столе и посуда за завтраком. |
| `ticking_clock` | `ticking` | Карманные часы при осмотре и тихий фоновый слой кухни. |
| `footsteps_wood` | `steps-wood` | Шаги в доме этажом ниже. |
| `footsteps_dirt` | `steps-dirt`, `gravel` | Грунтовая дорога и гравий у насыпи. |
| `rain` | `rain` | Петля полевой записи дождя для будущих сцен. |
| `distant_train` | `distant-train` | Запись дальнего свистка паровоза. |
| `battlefield_distant` | `distant-shots` | Дальний полевой фон. |
| `rifle` | `single-shot` | Запись одиночного выстрела для будущей сцены. |
| `explosion_far` | `explosion-far` | Дальний гул из записи барабанного удара. |
| `explosion_near` | `explosion-near` | Запись фейерверка как имитация близкого взрыва. |
| `memory` | `memory` | Обработанная запись ткани в воспоминании. |
| `subjective` | `subjective-air` | Приглушённая производная от записи ветра, доступна в библиотеке. |
| `ui_subtle` | `click` | Тихий механический щелчок, доступен в библиотеке. |
| `music` | `quiet-home`, `memories-of-yesterday`, `morning` | Оригинальные темы Nachhall на записях Tom Guder. `morning` — рабочая петля для дороги и участка. |

## Задания для новых иллюстраций

**Село.** Горизонтальная картина для обложки и финального выхода из дома. Неназванное южногерманское село весной 1914 года. Мокрая дорога справа ведёт к оштукатуренным домам и скромной церкви. Над елями и редкими яблонями ранний туман. Слева спокойный тёмный склон под типографику интерфейса. Масло по грубому льну, пепельно-серые и оливковые полутона, умбра, мягкий рассеянный свет, бытовая историческая среда. Само полотно без текста и рамки.

**Стол.** Горизонтальный интерьер того же села. У закрытого окна стоит тёмный стол. На правой половине отдельно различимы большой инженерный чертёж каменной арки, глазурованная кружка и круглые карманные часы с цепочкой. Слева остаётся свободная приглушённая стена. Молочный свет и намёк на сад за стеклом. Мягкое масло по льну, дымчато-серые и коричневые тона. Само полотно без людей, надписей и рамки.

<details>
<summary>Точные задания для ImageGen</summary>

```text
Use case: illustration-story. New stand-alone full-bleed wide landscape painting (prefer 16:9) for the frontispiece and closing outdoor scene of Nachhall, a literary work set in an unnamed small southern German village in spring 1914. An early morning view from a slightly elevated damp cart lane that winds from the right foreground to a cluster of small plaster and stone farmhouses, with one modest church spire around the right third, bare fruit trees with hints of new leaves, dark fir-covered hills and fog in the distance. The left half is a quiet broad descending slope with layered muted shadows, little detail, to support cream typographic overlay added later in the app. A gentle thin overcast light from the upper right, no sunbeam, no people, no electrification, no vehicles. A genuine reserved late-19th-century oil painting on coarse linen, low-contrast softly worked edges, thin scumbled ash-gray and olive pigment over umber, small lead-white morning highlights, no cinematic color grading, no digital gloss. A composition with a real foreground, midground and distant mass. Restrained quiet spring morning, historically plausible, not ruinous or Gothic. No frame, no lettering, no logo. Use the user's attached paintings as general mood context, with original composition, especially the natural ash-brown atmosphere of the woodland references.
```

```text
Use case: illustration-story. New stand-alone unobstructed 16:9 horizontal scene for NACHHALL, a literary story in southern German countryside, spring 1914. Quiet family house interior at morning, from seated eye level, a closed casement window behind an old dark oak worktable. Lead-white overcast light entering from the right, fogged orchard hints behind glass. On the RIGHT half distinctly place three easily identifiable objects, with breathing room between their silhouettes: roughly at x=60%, y=68% a large spread warm cream engineering pencil drawing of a masonry railway arch (fine plan and elevation lines, no readable text), x=85% y=62% a plain gray-brown glazed earthenware cup with handle, x=77% y=78% a small round closed nickel pocket watch on the table with its short chain. The tabletop in the foreground with these objects is sharply interpretable and occupies middle-lower area; leave lowest tenth dark. Left third is dark quiet plaster wall with old wood, subtle, spacious area for an overlay to be applied later. No person, no lettering, no signage, no grid, no typeset print, no borders. Small ordinary rural room, no gothic ornament, no glamour, no fantasy. Realistic late 19th-century oil pigments on linen, thin soft umber scumbles and subdued warm smoke-gray, opaque ivory against muted olive, restrained contrast, feeling of air and the physical character of brushstrokes. A coherent original composition consistent with the mood and traditional medium of the user's attached portraits by a window.
```

</details>

## Историческая справка для карточек

- Архивная коллекция чертежей мостов и сооружений. [Science Museum Group, железнодорожные чертежи](https://collection.sciencemuseumgroup.org.uk/objects/co75045/collection-of-engineering-drawings-of-civil-engineering-structures-mainly-bridges-on-the-great-western-railway-paddington-to-reading-section) · [Deutsches Museum, архив Генриха Гербера](https://www.deutsches-museum.de/assets/Forschung/Archiv/Download/Findbuecher_PDF/NL_044_Gerber.pdf)
- Примеры часов и описание роли точного времени на железной дороге. [The Henry Ford, часы 1910–1915](https://www.thehenryford.org/collections/explore/artifact/11884) · [Science Museum Group, Railway Timekeeper](https://collection.sciencemuseumgroup.org.uk/objects/co224182/pocket-watch-railway-timekeeper)
- Материалы глазурованной керамики и свойства её покрытия. [Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/ceramics-glass-preventive-conservation.html)

Иллюстрации предметов представляют собирательные образы. Справочные ссылки относятся к типам предметов и технологиям.
