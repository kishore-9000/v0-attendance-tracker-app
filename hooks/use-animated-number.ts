'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Animates a number from its previous value to the new target.
 * Uses a ref to capture the start value at effect time to avoid stale closures.
 */
export function useAnimatedNumber(target: number, duration = 400): number {
  const [display, setDisplay] = useState(target)
  const previousRef = useRef(target)

  useEffect(() => {
    const start = previousRef.current
    const diff = target - start
    if (diff === 0) return

    const startTime = performance.now()
    let rafId: number

    function step(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(start + diff * eased)
      setDisplay(current)

      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        previousRef.current = target
      }
    }

    rafId = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(rafId)
      previousRef.current = target
    }
  }, [target, duration])

  return display
}
