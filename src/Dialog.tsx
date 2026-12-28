import { useLayoutEffect, useRef, type ReactNode } from 'react'

type DialogProps = {
  id: string
  label: string
  onClose: () => void
  children: ReactNode
}

export function Dialog({ id, label, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.scrollLeft = (dialog.scrollWidth - dialog.clientWidth) / 2
    return () => dialog.close()
  }, [])

  return (
    <dialog
      id={id}
      ref={ref}
      aria-label={label}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const rect = event.currentTarget.getBoundingClientRect()
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          onClose()
      }}
    >
      <button className="close" aria-label="Close" onClick={onClose}>
        <svg aria-hidden="true">
          <use href="#close" />
        </svg>
      </button>
      {children}
    </dialog>
  )
}

export function Download({ onClose }: { onClose: () => void }) {
  return (
    <Dialog id="download" label="Download unavailable" onClose={onClose}>
      <h2>Downloads aren’t available yet</h2>
      <p>
        We’re still building Agentic Ideas for macOS. Follow along with screenshots, design
        decisions and updates as the app takes shape.
      </p>
      <a className="button primary" href="/docs/#build-updates" onClick={onClose}>
        <svg aria-hidden="true">
          <use href="#book" />
        </svg>
        View build updates
      </a>
    </Dialog>
  )
}
