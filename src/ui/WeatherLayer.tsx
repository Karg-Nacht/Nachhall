import { useEffect, useRef } from 'react'
import type { Direction } from '../engine/types'

export function WeatherLayer({ effect, paused }: { effect: NonNullable<Direction['weather']>; paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const time = useRef(0)

  useEffect(() => {
    if (paused) return
    const element = canvas.current!
    const context = element.getContext('2d')
    if (!context) return
    const { kind, strength, durationMs } = effect
    const particles = Array.from({ length: kind === 'rain' ? 100 : 52 }, () => ({
      x: Math.random(), y: Math.random(), size: .3 + Math.random() * 1.65, speed: .4 + Math.random() * .75,
    }))

    let width = 0
    let height = 0
    const resize = () => {
      width = element.width = Math.max(1, element.clientWidth)
      height = element.height = Math.max(1, element.clientHeight)
    }
    const observer = new ResizeObserver(resize)
    resize()
    observer.observe(element)
    let frame = 0
    let previous = performance.now()

    function draw(now: number) {
      if (!context) return
      time.current += Math.min(42, now - previous)
      previous = now
      const elapsed = time.current / 1000
      const remaining = durationMs === undefined ? 1 : Math.max(0, Math.min(1, (durationMs - time.current) / 2800))
      context.clearRect(0, 0, width, height)
      if (!remaining) return
      const opacity = strength * remaining * Math.min(elapsed / 1.5, 1)
      if (kind === 'fog') {
        context.save()
        context.scale(1, .32)
        for (let index = 0; index < 3; index++) {
          const x = width * ((.3 + .28 * index) + Math.sin(elapsed / 13 + index * 2) * .25)
          const y = height * (1.13 + .36 * index)
          const plume = context.createRadialGradient(x, y, 0, x, y, Math.max(1, width * .39))
          plume.addColorStop(0, `rgba(208, 200, 178, ${opacity * .30})`)
          plume.addColorStop(1, 'rgba(208, 200, 178, 0)')
          context.fillStyle = plume
          context.fillRect(0, 0, width, height / .32)
        }
        context.restore()
      } else {
        for (const particle of particles) {
          const fall = kind === 'rain' ? .86 : kind === 'snow' ? .08 : .013
          const x = ((particle.x + elapsed * particle.speed * .025 + Math.sin(elapsed + particle.y * 10) * .008) % 1 + 1) % 1 * width
          const y = ((particle.y + elapsed * particle.speed * fall) % 1) * height
          context.beginPath()
          const color = `rgba(221, 216, 198, ${opacity * (.22 + particle.speed * .38)})`
          if (kind === 'rain') {
            context.moveTo(x, y)
            context.lineTo(x + 2, y + 6 + particle.size * 5)
            context.strokeStyle = color
            context.lineWidth = .7
            context.stroke()
          } else {
            context.arc(x, y, particle.size, 0, Math.PI * 2)
            context.fillStyle = color
            context.fill()
          }
        }
      }
      frame = requestAnimationFrame(draw)
    }

    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [effect, paused])

  return <canvas className="weather" aria-hidden="true" ref={canvas} />
}
