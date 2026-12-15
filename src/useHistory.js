import { useCallback, useRef, useState } from 'react'

// Undo/redo for the whole project. `set(next)` records a step;
// `set(next, false)` updates without recording (used while dragging,
// after `checkpoint()` saved the starting point).
export default function useHistory(initial) {
  const [present, setPresent] = useState(initial)
  const past = useRef([])
  const future = useRef([])
  const presentRef = useRef(initial)
  const [, force] = useState(0)

  const apply = (p) => {
    presentRef.current = p
    setPresent(p)
  }

  const checkpoint = useCallback(() => {
    past.current.push(presentRef.current)
    if (past.current.length > 100) past.current.shift()
    future.current = []
    force((n) => n + 1)
  }, [])

  const set = useCallback(
    (next, record = true) => {
      const value = typeof next === 'function' ? next(presentRef.current) : next
      if (value === presentRef.current) return
      if (record) checkpoint()
      apply(value)
    },
    [checkpoint],
  )

  const undo = useCallback(() => {
    if (!past.current.length) return
    future.current.push(presentRef.current)
    apply(past.current.pop())
  }, [])

  const redo = useCallback(() => {
    if (!future.current.length) return
    past.current.push(presentRef.current)
    apply(future.current.pop())
  }, [])

  const reset = useCallback((p) => {
    past.current = []
    future.current = []
    apply(p)
  }, [])

  return {
    project: present,
    set,
    checkpoint,
    undo,
    redo,
    reset,
    canUndo: past.current.length > 0,
    canRedo: future.current.length > 0,
    current: () => presentRef.current,
  }
}
