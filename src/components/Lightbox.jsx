import { useEffect, useRef } from 'react'

export default function Lightbox({ image, onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    const d = dialog.current
    if (image && !d.open) d.showModal()
    if (!image && d.open) d.close()
  }, [image])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => { if (e.target === dialog.current) onClose() }}
    >
      <button aria-label="Close" onClick={onClose}>✕</button>
      {image && <img src={`/img/${image.file}.webp`} alt={image.alt} />}
    </dialog>
  )
}
