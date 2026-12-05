import { useEffect, useRef, useState } from 'react'
import { book, chapters, chaptersById, illustrations, objects } from '../content/book'
import { characters } from '../content/prologue/characters'
import { ambienceLabels, morningAmbience } from '../content/prologue/ambience'
import { musicThemes } from '../content/prologue/music'
import { advance, choicesAt, matches, rewind, startBook } from '../engine/narrative'
import { loadPreferences, loadSave, storePreferences, storeSave } from '../engine/storage'
import type { Preferences } from '../engine/storage'
import type { AmbienceLocation, AmbiencePreset, Channel, Cue, Save } from '../engine/types'
import { AudioDirector } from '../engine/audio'
import { ArtifactDetail } from './ArtifactDetail'
import { Dialog } from './Dialog'
import { Icon } from './icons'
import { Painting } from './Painting'

const noCues: readonly Cue[] = []
const channelNames: Record<Channel, string> = {
  music: 'Музыка', ambience: 'Окружение', sfx: 'Звуковые эффекты',
}

type Overlay = 'pause' | 'settings' | 'restart' | { object: string }
type Page = 'cover' | 'read' | 'end'
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function App() {
  const [saved, setSaved] = useState<Save | null>(() => loadSave(chaptersById))
  const [preferences, setPreferences] = useState(loadPreferences)
  const [systemStill, setSystemStill] = useState(reducedMotion)
  const [page, setPage] = useState<Page>('cover')
  const [overlay, setOverlay] = useState<Overlay | null>(null)
  const [settingsFromPause, setSettingsFromPause] = useState(false)
  const [notice, setNotice] = useState('')
  const [audioReady, setAudioReady] = useState(false)
  const [ambiencePreview, setAmbiencePreview] = useState<AmbienceLocation>()
  const pageHeading = useRef<HTMLHeadingElement>(null)
  const [audio] = useState(() => new AudioDirector(preferences, musicThemes, setNotice))

  const position = saved?.history.at(-1)
  const chapter = position ? chaptersById[position.chapter] : chapters[0]
  const passage = position ? chapter.passages[position.passage] : undefined
  const scene = position ? chapter.scenes[position.scene] : undefined
  const reading = page === 'read' && position !== undefined && passage !== undefined && scene !== undefined
  const paragraphs = !passage?.text ? [] : typeof passage.text === 'string' ? [passage.text] : passage.text
  const choices = reading ? choicesAt(passage, position.vars) : []
  const hotspots = reading
    ? (scene.hotspots ?? []).filter(mark => matches(mark.when, position.vars)).map(mark => ({
      id: mark.object, rect: mark.rect, label: objects[mark.object].title,
    }))
    : []
  const article = typeof overlay === 'object' && overlay !== null ? objects[overlay.object] : undefined
  const still = preferences.still || systemStill
  const beds = reading ? scene.ambience?.layers ?? noCues : noCues
  const ambienceLocation = reading ? scene.ambience?.location : undefined
  const music = reading ? scene.music : undefined
  const art = reading ? illustrations[scene.passageBackgrounds?.[position.passage] ?? scene.background] : book.cover

  useEffect(() => {
    if (saved && !storeSave(saved)) setNotice('Прогресс доступен до закрытия страницы. Браузер заблокировал сохранение.')
  }, [saved])

  useEffect(() => {
    if (!storePreferences(preferences)) setNotice('Браузер заблокировал сохранение настроек.')
    const duck = overlay === 'pause' || overlay === 'restart' ? .19 : overlay === 'settings' && !ambiencePreview ? .52 : 1
    audio.mix(preferences, duck)
  }, [audio, overlay, preferences, ambiencePreview])

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setSystemStill(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const backgrounds = Object.values(chapter.scenes).flatMap(scene => [
      scene.background, ...Object.values(scene.passageBackgrounds ?? {}),
    ])
    for (const background of new Set(backgrounds)) {
      const image = illustrations[background]
      if (image.file === book.cover.file) continue
      const preload = new Image()
      preload.fetchPriority = 'low'
      preload.src = image.file
    }
  }, [chapter])

  useEffect(() => audio.setMusic(music), [audio, music])

  useEffect(() => {
    const ambience = morningAmbience[preferences.ambiencePreset]
    if (ambiencePreview) audio.setBeds(ambience[ambiencePreview])
    else audio.setBeds(ambienceLocation ? [...beds, ...ambience[ambienceLocation]] : beds)
  }, [audio, beds, ambienceLocation, ambiencePreview, preferences.ambiencePreset])

  const sceneCues = reading ? scene.enterSfx : undefined
  const sceneKey = reading ? `${position.chapter}/${position.scene}` : page
  useEffect(() => {
    if (sceneCues) audio.moment('scene', sceneCues)
    return () => audio.clearMoment('scene')
  }, [audio, sceneCues, sceneKey])

  const passageCues = reading ? passage.sfx : undefined
  const passageKey = reading ? `${position.chapter}/${position.passage}` : ''
  useEffect(() => {
    if (passageCues) audio.moment('passage', passageCues)
    return () => audio.clearMoment('passage')
  }, [audio, passageCues, passageKey])

  useEffect(() => {
    if (article?.cue) audio.moment('object', [article.cue])
    return () => audio.clearMoment('object')
  }, [article, audio])

  useEffect(() => {
    if (page !== 'cover') pageHeading.current?.focus({ preventScroll: true })
  }, [page])

  async function ensureAudio() {
    const active = await audio.activate()
    setAudioReady(active)
    return active
  }

  function begin(restart = false) {
    if (!saved || restart) setSaved(startBook(chapters[0]))
    setOverlay(null)
    void ensureAudio()
    setPage('read')
  }

  function closeOverlay() {
    setAmbiencePreview(undefined)
    setOverlay(overlay === 'settings' && settingsFromPause ? 'pause' : null)
  }

  function openSettings() {
    setSettingsFromPause(overlay === 'pause')
    void ensureAudio()
    setOverlay('settings')
  }

  function toggleSound() {
    if (preferences.muted || audioReady) setPreferences({ ...preferences, muted: !preferences.muted })
    void ensureAudio()
  }

  function next(choice?: number) {
    if (!reading) return
    const result = advance(saved!, chapters, chapter, passage, choice)
    if (result === 'end') setPage('end')
    else if (result) setSaved(result)
  }

  function back() {
    if (page === 'end') setPage('read')
    else if (saved) setSaved(rewind(saved))
  }

  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || overlay) return
      if (event.key === 'Escape' && page !== 'cover') {
        event.preventDefault()
        setOverlay('pause')
      } else if (event.key === 'ArrowLeft' && page !== 'cover') {
        event.preventDefault()
        back()
      } else if ((event.key === ' ' || event.key === 'Enter') &&
        !(event.target instanceof HTMLElement && event.target.closest('button, input, a, textarea, select, [contenteditable]'))) {
        event.preventDefault()
        if (page === 'cover') begin()
        if (page === 'read') next()
      }
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  })

  function setPreferencesFor(channel: Channel, value: number) {
    const mix: Preferences = { ...preferences, volume: { ...preferences.volume, [channel]: value } }
    setPreferences(mix)
  }

  return (
    <main className={`book book--${page}${reading && hotspots.length ? ' book--objects' : ''}${art.fitOnNarrowScreen ? ' book--full-painting' : ''}${still ? ' book--still' : ''}`}>
      <Painting art={art} sceneKey={`${sceneKey}/${art.file}`}
        direction={reading ? scene.direction : undefined} hotspots={hotspots}
        inspect={id => setOverlay({ object: id })} memory={reading && passage.mode === 'memory'}
        still={still} paused={overlay !== null} />

      <div className="book__frame">
        <header className="masthead">
          <div className="masthead__edition"><Icon name="mark" /><span>NACHHALL</span></div>
          <div className="masthead__actions">
            <button type="button" className="icon-button" aria-label="Звук" aria-pressed={audioReady && !preferences.muted}
              title="Звук" onClick={toggleSound}><Icon name={preferences.muted || !audioReady ? 'mute' : 'sound'} /></button>
            {page === 'cover' ? (
              <button type="button" className="icon-button" aria-label="Настройки" title="Настройки" onClick={openSettings}><Icon name="settings" /></button>
            ) : (
              <button type="button" className="icon-button" aria-label="Пауза" title="Пауза" onClick={() => setOverlay('pause')}><Icon name="pause" /></button>
            )}
          </div>
        </header>

        {page === 'cover' && (
          <section className="cover book__body">
            <p className="eyebrow">{book.section}</p>
            <h1>{book.title}</h1>
            <p className="cover__subtitle">{chapter.title}</p>
            <button type="button" className="opening-button" onClick={() => begin()}>
              {saved ? 'Продолжить чтение' : 'Открыть книгу'} <Icon name="arrow" />
            </button>
          </section>
        )}

        {reading && (
          <section className={`reader book__body${paragraphs.length || choices.length ? '' : ' reader--quiet'}`}>
            <div className="reader__scene">
              <h1 ref={pageHeading} tabIndex={-1}>{scene.title}</h1>
              {scene.subtitle && <p className="eyebrow">{scene.subtitle}</p>}
            </div>
            <div className="reader__passage" aria-live="polite" aria-atomic="true">
              {paragraphs.length > 0 && (
                <div key={passageKey} className={`fragment${passage.mode === 'memory' ? ' fragment--memory' : ''}`}>
                  {passage.speaker && <p className="speaker">{characters[passage.speaker]?.name ?? passage.speaker}</p>}
                  <div className="fragment__paragraphs">
                    {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </div>
                </div>
              )}
            </div>
            {choices.length > 0 && (
              <div className="choices" aria-label="Выбор">
                {choices.map((choice, index) => (
                  <button type="button" className="choice" key={choice.label} onClick={() => next(index)}><Icon name="arrow" />{choice.label}</button>
                ))}
              </div>
            )}
          </section>
        )}

        {page === 'end' && (
          <section className="cover book__body ending">
            <p className="eyebrow">{chapter.title}</p>
            <h1 ref={pageHeading} tabIndex={-1}>{chapter.order === 0 ? 'Конец пролога' : 'Конец главы'}</h1>
            <button type="button" className="opening-button" onClick={() => setPage('cover')}>К обложке <Icon name="arrow" /></button>
          </section>
        )}

        <footer className="colophon">
          {page === 'cover' ? (
            <><span>{book.setting}</span><span>{book.duration}</span></>
          ) : (
            <>
              <div className="colophon__location">
                <button type="button" className="icon-button" aria-label="Назад" title="Назад (←)"
                  onClick={back} disabled={page === 'read' && saved!.history.length < 2}><Icon name="back" /></button>
                <span>{book.setting}</span>
              </div>
              {reading && choices.length === 0 && (
                <button type="button" className="advance-button" onClick={() => next()} title="Пробел или Enter">
                  {passage.next ? 'Далее' : chapters.indexOf(chapter) < chapters.length - 1 ? 'Следующая глава'
                    : chapter.order === 0 ? 'Завершить пролог' : 'Завершить главу'}
                  <Icon name="arrow" />
                </button>
              )}
            </>
          )}
        </footer>
      </div>

      {article && <ArtifactDetail artifact={article} art={illustrations[article.detail.art]} close={closeOverlay} />}
      {overlay === 'pause' && (
        <Dialog title="Пауза" close={closeOverlay}>
          <div className="pause-options">
            <button type="button" className="choice" onClick={closeOverlay}>Вернуться к чтению <Icon name="arrow" /></button>
            <button type="button" className="choice" onClick={openSettings}>Настройки <Icon name="settings" /></button>
            <button type="button" className="choice" onClick={() => { setOverlay(null); setPage('cover') }}>К обложке <Icon name="mark" /></button>
            <button type="button" className="choice" onClick={() => setOverlay('restart')}>Читать с начала <Icon name="back" /></button>
          </div>
        </Dialog>
      )}
      {overlay === 'restart' && (
        <Dialog title="Читать с начала?" close={() => setOverlay('pause')}>
          <p>Текущая закладка будет заменена.</p>
          <button type="button" className="opening-button" onClick={() => begin(true)}>Начать заново <Icon name="arrow" /></button>
        </Dialog>
      )}
      {overlay === 'settings' && (
        <Dialog title="Настройки" className="dialog--settings" close={closeOverlay}>
          <fieldset className="volume-group">
            <legend>Громкость</legend>
            {(Object.keys(channelNames) as Channel[]).map(channel => (
              <label className="volume" key={channel}>
                <span>{channelNames[channel]}</span>
                <input type="range" min="0" max="100" step="1" value={Math.round(preferences.volume[channel] * 100)}
                  onChange={event => setPreferencesFor(channel, Number(event.currentTarget.value) / 100)} />
              </label>
            ))}
          </fieldset>
          <div className="settings-toggles">
            <label><input type="checkbox" checked={preferences.muted}
              onChange={event => setPreferences({ ...preferences, muted: event.currentTarget.checked })} />Без звука</label>
            <label><input type="checkbox" checked={still} disabled={systemStill}
              onChange={event => setPreferences({ ...preferences, still: event.currentTarget.checked })} />Без движения</label>
          </div>
          <fieldset className="volume-group">
            <legend>Звуки окружения</legend>
            <label className="ambience-setting">
              <span>Вариант</span>
              <select value={preferences.ambiencePreset}
                onChange={event => setPreferences({ ...preferences, ambiencePreset: event.currentTarget.value as AmbiencePreset })}>
                {Object.entries(ambienceLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
            <div className="ambience-controls">
              <button type="button" className="text-button" aria-pressed={ambiencePreview === 'inside'}
                onClick={() => setAmbiencePreview(ambiencePreview === 'inside' ? undefined : 'inside')}>Послушать дом</button>
              <button type="button" className="text-button" aria-pressed={ambiencePreview === 'outside'}
                onClick={() => setAmbiencePreview(ambiencePreview === 'outside' ? undefined : 'outside')}>Послушать улицу</button>
              {ambiencePreview && <button type="button" className="text-button"
                onClick={() => setAmbiencePreview(undefined)}>Остановить</button>}
            </div>
          </fieldset>
          {notice && <p className="notice" role="status">{notice}</p>}
        </Dialog>
      )}
      {notice && overlay !== 'settings' && <p className="notice notice--floating" role="status">{notice}</p>}
    </main>
  )
}
