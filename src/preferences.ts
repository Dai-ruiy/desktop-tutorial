// Display preferences only. Lock and report credentials live in access.tsx.
import { useSyncExternalStore } from 'react'
const choices = ['night', 'privacy', 'slim', 'plain', 'mono', 'roomy'] as const
type Choice = (typeof choices)[number]
const listeners = new Set<() => void>()
const prefix = 'observation.ui.'
const read = (key: Choice) => {
  try {
    return localStorage.getItem(prefix + key) === 'on'
  } catch {
    return false
  }
}
function apply(key: Choice, on: boolean) {
  document.documentElement.classList.toggle(key, on)
  if (key === 'night')
    document
      .querySelector<HTMLIFrameElement>('#chart-frame')
      ?.contentDocument?.documentElement.classList.toggle('night', on)
  listeners.forEach((f) => f())
}
for (const key of choices) apply(key, read(key))
addEventListener('storage', (e) => {
  for (const k of choices) if (!e.key || e.key === prefix + k) apply(k, read(k))
})
const subscribe = (f: () => void) => {
  listeners.add(f)
  return () => {
    listeners.delete(f)
  }
}
export function useChoice(key: Choice) {
  const value = useSyncExternalStore(subscribe, () => document.documentElement.classList.contains(key))
  return [
    value,
    () => {
      try {
        localStorage.setItem(prefix + key, value ? 'off' : 'on')
      } catch {
        /* Session display only */
      }
      apply(key, !value)
    },
  ] as const
}
