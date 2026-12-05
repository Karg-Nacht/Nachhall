import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Direction, Illustration, Rect } from '../engine/types'
import { WeatherLayer } from './WeatherLayer'

type Style = CSSProperties & Record<`--${string}`, string | number>
interface Hotspot { id: string; label: string; rect: Rect }

interface PaintingProps {
  art: Illustration
  sceneKey: string
  direction?: Direction
  hotspots: Hotspot[]
  inspect: (id: string) => void
  memory: boolean
  still: boolean
  paused: boolean
}

export function Painting({ art, sceneKey, direction, hotspots, inspect, memory, still, paused }: PaintingProps) {
  const box = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0, portraitOnRight: false })
  const [layer, setLayer] = useState({ art, sceneKey, previous: undefined as Illustration | undefined })
  if (layer.sceneKey !== sceneKey || layer.art !== art) {
    setLayer({ art, sceneKey, previous: still || layer.art === art ? undefined : layer.art })
  }
  const transition = still ? 0 : direction?.transitionMs ?? 1150

  useLayoutEffect(() => {
    const element = box.current!
    const measure = () => setDimensions({
      width: element.clientWidth, height: element.clientHeight,
      portraitOnRight: matchMedia('(min-width: 801px) and (min-height: 580px)').matches,
    })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    if (!layer.previous) return
    const timer = setTimeout(() => setLayer(current => ({ ...current, previous: undefined })), transition + 100)
    return () => clearTimeout(timer)
  }, [layer.previous, transition])

  function placement(illustration: Illustration): CSSProperties {
    const { width, height, portraitOnRight } = dimensions
    const portrait = illustration.format === 'portrait' && portraitOnRight
    const regionWidth = width * (portrait ? .76 : 1)
    const [imageWidth, imageHeight] = illustration.size
    if ((!portraitOnRight || width <= 1050 || width / height < 1.25) && illustration.fitOnNarrowScreen === 'contain') {
      const scale = Math.min(width / imageWidth, height / imageHeight)
      const w = imageWidth * scale
      const h = imageHeight * scale
      return { width: w, height: h, left: (width - w) / 2, top: (height - h) / 2 }
    }
    const scale = Math.max(regionWidth / imageWidth, height / imageHeight)
    const w = imageWidth * scale
    const h = imageHeight * scale
    const [fx, fy] = illustration.focus
    return {
      width: w,
      height: h,
      left: width - regionWidth - Math.min(w - regionWidth, Math.max(0, w * fx - regionWidth / 2)),
      top: -Math.min(h - height, Math.max(0, h * fy - height / 2)),
    }
  }

  const camera = direction?.camera
  const look = direction?.look
  const styling: Style = {
    '--dissolve': `${transition}ms`,
    '--camera-duration': `${camera?.durationMs ?? 1}ms`,
    '--camera-scale': camera?.zoom ?? 1,
    '--camera-x': `${(camera?.x ?? 0) * 100}%`,
    '--camera-y': `${(camera?.y ?? 0) * 100}%`,
    '--warmth': look?.warmth ?? 0,
    '--fade': look?.fade ?? 0,
    '--darkness': look?.darkness ?? 0,
    '--blur': `${look?.blur ?? 0}px`,
    '--flicker': look?.flicker ?? 0,
    '--look-duration': `${look?.durationMs ?? 1}ms`,
  }

  return (
    <div className={`painting${art.format ? ' painting--portrait' : ''}${memory ? ' painting--memory' : ''}${paused ? ' painting--paused' : ''}`}
      style={styling} ref={box}>
      {layer.previous && (
        <div className="painting__out" aria-hidden="true">
          <img className="painting__canvas" src={layer.previous.file} alt="" draggable={false} style={placement(layer.previous)} />
        </div>
      )}
      <div className={layer.previous ? 'painting__layer painting__layer--blend' : 'painting__layer'} key={sceneKey}>
        <div className="painting__camera" style={placement(art)}>
          <img className="painting__image" src={art.file} alt={art.alt} draggable={false} />
          {hotspots.map(({ id, label, rect: [x, y, width, height] }) => (
            <button type="button" className="hotspot" key={id} onClick={() => inspect(id)}
              aria-label={`Осмотреть: ${label}`} style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${width * 100}%`, height: `${height * 100}%` }}>
              <span className="hotspot__mark" />
              <span className="hotspot__label" aria-hidden="true">{label}</span>
            </button>
          ))}
        </div>
        <div className="painting__grade" />
        <div className="painting__light" />
        {direction?.weather && !still && <WeatherLayer effect={direction.weather} paused={paused} />}
      </div>
      <div aria-hidden="true" className="painting__shade" />
    </div>
  )
}
