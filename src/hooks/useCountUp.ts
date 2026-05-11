import { useState, useEffect, useRef } from 'react'

export function useCountUp(target: number | null, duration = 650): number | null {
  const [current, setCurrent] = useState<number | null>(target)
  const prevRef = useRef<number | null>(target)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    if (target === null) {
      setCurrent(null)
      prevRef.current = null
      return
    }

    const from = prevRef.current ?? target
    if (from === target) {
      setCurrent(target)
      return
    }

    const startTime = performance.now()

    function tick(now: number) {
      const t = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setCurrent(from + (target! - from) * eased)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setCurrent(target)
        prevRef.current = target
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [target, duration])

  return current
}
