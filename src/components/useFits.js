import { useEffect, useState } from 'react'

/**
 * For a pile of cards: true while a whole card fits on the screen, with its upper edge at the given height.
 * If it does not fit (a very small phone, or large text), the next card would cover its buttons before you see them.
 */
export function useFits(ref, top) {
  const [fits, setFits] = useState(true)
  useEffect(() => {
    const pile = ref.current
    const measure = () => {
      const tallest = Math.max(...[...pile.children].map((card) => card.offsetHeight))
      // clientHeight, unlike innerHeight, stays the same when a phone hides its address bar.
      setFits(top + tallest <= document.documentElement.clientHeight)
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(pile)
    window.addEventListener('resize', measure)
    return () => { watch.disconnect(); window.removeEventListener('resize', measure) }
  }, [ref, top])
  return fits
}
