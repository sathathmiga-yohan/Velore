import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'

function subscribe(notify) {
  const preference = window.matchMedia(query)
  preference.addEventListener('change', notify)
  return () => preference.removeEventListener('change', notify)
}

function snapshot() {
  return window.matchMedia(query).matches
}

export default function useReducedMotion() {
  return useSyncExternalStore(subscribe, snapshot)
}
