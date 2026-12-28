import { useEffect } from 'react'
import { cancelFrame, frame, useMotionValue } from 'motion/react'

// How quickly the cards follow the page. Higher is quicker, lower is softer.
const PACE = 7

/** The time of the frame being drawn. Evenly spaced, even when the browser gets to a frame a little late. */
const frameTime = () => document.timeline.currentTime

/**
 * Follows a scroll value with a soft spring that never bounces (critically damped: it settles as fast as it can
 * without overshooting). Each frame uses the spring's exact formula and carries the speed over from the last frame,
 * so the cards keep gliding between two clicks of a mouse wheel and do not creep for long at the end.
 */
export function useSmooth(target) {
  const out = useMotionValue(target.get())
  useEffect(() => {
    let x = target.get()
    let speed = 0
    let last = 0
    let running = false
    out.set(x)

    const tick = () => {
      const time = frameTime()
      const dt = Math.min(Math.max(time - last, 0) / 1000, 0.064) // Safari's clock can step back a little
      last = time
      const goal = target.get()
      const gap = x - goal
      const push = speed + PACE * gap
      const fade = Math.exp(-PACE * dt)
      x = goal + (gap + push * dt) * fade
      speed = (push - PACE * (gap + push * dt)) * fade
      // Less than half a pixel to go: arrive now. Creeping on would only leave thin lines blurred between two pixels.
      if (Math.abs(x - goal) < 0.0012 && Math.abs(speed) < 0.02) {
        x = goal
        speed = 0
        running = false
        cancelFrame(tick)
      }
      out.set(x)
    }
    const wake = () => {
      if (running) return
      running = true
      last = frameTime()
      frame.update(tick, true)
    }
    wake()
    const stop = target.on('change', wake)
    return () => { stop(); cancelFrame(tick) }
  }, [target, out])
  return out
}
