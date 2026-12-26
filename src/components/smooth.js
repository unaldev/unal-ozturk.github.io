import { useEffect } from 'react'
import { cancelFrame, frame, useMotionValue } from 'motion/react'

// A soft spring (stiffness 100, damping 30, mass 1) that never bounces.
// Its two decay rates are the roots of r² - 30r + 100 = 0.
const SLOW = 15 - Math.sqrt(125)
const FAST = 15 + Math.sqrt(125)

const now = () => performance.now()
/** The time of the frame being drawn. Evenly spaced, even when the browser gets to a frame a little late. */
export const frameTime = () => document.timeline.currentTime

/**
 * Follows a scroll value with a soft spring. Each frame uses the spring's exact formula and
 * carries the speed over from the last frame, so the motion stays even while you keep scrolling.
 */
export function useSmooth(target, clock = now) {
  const out = useMotionValue(target.get())
  useEffect(() => {
    let x = target.get()
    let speed = 0
    let last = 0
    let running = false
    out.set(x)

    const tick = () => {
      const time = clock()
      const dt = Math.min((time - last) / 1000, 0.064)
      last = time
      const goal = target.get()
      const gap = x - goal
      const b = -(speed + SLOW * gap) / (FAST - SLOW)
      const a = gap - b
      const slow = a * Math.exp(-SLOW * dt)
      const fast = b * Math.exp(-FAST * dt)
      x = goal + slow + fast
      speed = -SLOW * slow - FAST * fast
      if (Math.abs(x - goal) < 0.0001 && Math.abs(speed) < 0.0005) {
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
      last = clock()
      frame.update(tick, true)
    }
    wake()
    const stop = target.on('change', wake)
    return () => { stop(); cancelFrame(tick) }
  }, [target, out, clock])
  return out
}
