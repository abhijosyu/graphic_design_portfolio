import { useEffect, useRef, useState } from 'react'

// Counts a stat like "300%" or "500K+" up from 0 when it scrolls into view.
// Whatever surrounds the number (%, K+, $) stays put while the digits climb.
export default function CountUp({ value, duration = 1600 }) {
  const match = String(value).match(/^(\D*)([\d.,]+)(.*)$/)
  const prefix = match ? match[1] : ''
  const target = match ? parseFloat(match[2].replace(/,/g, '')) : 0
  const suffix = match ? match[3] : ''
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0

  const ref = useRef(null)
  const [shown, setShown] = useState(match ? 0 : null)

  useEffect(() => {
    if (!match) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setShown(target); return }

    let frame
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - t, 3) // fast start, gentle landing
        setShown(target * eased)
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.4 })

    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [value])

  if (!match) return <b>{value}</b>

  const text = shown.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <b ref={ref} aria-label={value}>
      <span aria-hidden="true">{prefix}{text}{suffix}</span>
    </b>
  )
}
