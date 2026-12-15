import { useEffect, useRef, useState } from 'react'

export default function Carousel({ images, onOpen }) {
  const rail = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = () => {
    const r = rail.current
    if (!r) return
    setAtStart(r.scrollLeft < 4)
    setAtEnd(r.scrollLeft + r.clientWidth >= r.scrollWidth - 4)
  }

  useEffect(() => {
    update()
    const ro = new ResizeObserver(update)
    ro.observe(rail.current)
    return () => ro.disconnect()
  }, [])

  const step = (dir) => {
    const r = rail.current
    const slide = r.querySelector('.shot')
    r.scrollBy({ left: dir * (slide.offsetWidth + 14), behavior: 'smooth' })
  }

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { step(1); e.preventDefault() }
    if (e.key === 'ArrowLeft') { step(-1); e.preventDefault() }
  }

  return (
    <div>
      <div className="rail" ref={rail} tabIndex={0} aria-label="Design carousel" onScroll={update} onKeyDown={onKey}>
        {images.map(([file, alt]) => (
          <button key={file} className="shot" aria-label={`View ${alt} full size`} onClick={() => onOpen(file, alt)}>
            <img src={`/img/${file}.webp`} alt={alt} loading="lazy" />
          </button>
        ))}
      </div>
      <div className="railnav">
        <button aria-label="Previous design" disabled={atStart} onClick={() => step(-1)}>‹</button>
        <button aria-label="Next design" disabled={atEnd} onClick={() => step(1)}>›</button>
      </div>
    </div>
  )
}
