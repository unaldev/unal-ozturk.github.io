import { useEffect, useRef } from 'react'

/**
 * For a pile of cards (.pile in index.css): tells the CSS how tall one card is.
 * That is all the CSS needs to know to work out where each card stops and when it starts to shrink.
 */
export function usePile() {
  const ref = useRef(null)
  useEffect(() => {
    const pile = ref.current
    const measure = () => pile.style.setProperty('--h', `${pile.lastElementChild.offsetHeight}px`)
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(pile)
    return () => watch.disconnect()
  }, [])
  return ref
}
