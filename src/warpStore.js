// Gets the bending tools ready once, and remembers each finished drawing.
import { useSyncExternalStore } from 'react'
import { bendText, isWarped } from './warp.js'

let fontsFor = null
let loading = null
const waiting = new Set()
const done = new WeakMap() // elements never change in place, so each is drawn once

export function loadWarp() {
  loading ??= import('./warpFonts.js').then(
    (m) => {
      fontsFor = m.fontsFor
      waiting.forEach((fn) => fn())
    },
    (err) => {
      loading = null // so the next try can work
      throw err
    },
  )
  return loading
}

const subscribe = (fn) => {
  waiting.add(fn)
  loadWarp().catch(() => {})
  return () => waiting.delete(fn)
}
const isReady = () => !!fontsFor
export const useWarpReady = () => useSyncExternalStore(subscribe, isReady, isReady)

/** The bent drawing for an element, or null until the fonts are open. */
export function warpShape(el) {
  if (!fontsFor) return null
  if (!done.has(el)) done.set(el, bendText(el, fontsFor))
  return done.get(el)
}

/**
 * Adds the right box size to a change, so bending, retyping or restyling
 * keeps the letters the size they were, and keeps the middle in place.
 */
export function fitWarp(el, patch, page) {
  const next = { ...el, ...patch }
  if (!isWarped(el) && !isWarped(next)) return patch
  const place = (w, h) => ({
    ...patch,
    w: Math.max(16, Math.round(w)),
    h: Math.max(16, Math.round(h)),
    x: Math.round(el.x + el.w / 2 - w / 2),
    y: Math.round(el.y + el.h / 2 - h / 2),
  })
  if (!isWarped(next)) {
    const f = el.flatBox || el
    return { ...place(f.w, f.h), flatBox: undefined }
  }
  const now = warpShape(next)
  if (!now) return patch
  const was = isWarped(el) ? warpShape(el).box : null
  let kx = was ? el.w / was.w : 1
  let ky = was ? el.h / was.h : 1
  if (!was) {
    // First time: shrink it if it would hang off the page.
    const k = Math.min(1, (page.w - 24) / now.box.w, (page.h - 24) / now.box.h)
    kx *= k
    ky *= k
  }
  const out = place(now.box.w * kx, now.box.h * ky)
  return was ? out : { ...out, flatBox: { w: el.w, h: el.h } }
}
