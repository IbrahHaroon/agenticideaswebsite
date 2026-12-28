import { useState } from 'react'
import { Dialog } from './Dialog'

export function Preview({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        className="preview"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge screenshot — ${alt}`}
      >
        <img loading="lazy" src={src} alt={alt} />
        <svg aria-hidden="true">
          <use href="#arrow" />
        </svg>
      </button>
      {open && (
        <Dialog id="zoom" label="Desktop preview" onClose={() => setOpen(false)}>
          <img src={src} alt={alt} />
        </Dialog>
      )}
    </>
  )
}
