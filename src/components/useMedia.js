import { useCallback, useSyncExternalStore } from 'react'

/** True while the given media query matches. While the page is being built there is no screen, so it is false then. */
export function useMedia(query) {
  const subscribe = useCallback((notify) => {
    const m = window.matchMedia(query)
    m.addEventListener('change', notify)
    return () => m.removeEventListener('change', notify)
  }, [query])
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}
