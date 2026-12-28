import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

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

const installer = 'downloads/Agentic-Ideas-0.1.0-arm64.dmg'
const guide = 'https://github.com/IbrahHaroon/agenticideas#run-it-from-source'

export function Download({ onClose }: { onClose: () => void }) {
  const [available, setAvailable] = useState<boolean | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    fetch(installer, { method: 'HEAD', signal: controller.signal })
      .then((response) =>
        setAvailable(response.ok && !response.headers.get('content-type')?.includes('text/html')),
      )
      .catch(() => {
        if (!controller.signal.aborted) setAvailable(false)
      })
    return () => controller.abort()
  }, [])

  return (
    <Dialog id="download" label="Agentic Ideas for Mac" onClose={onClose}>
      <h2>Agentic Ideas for Mac</h2>
      {available === null ? (
        <p role="status">Checking installer availability…</p>
      ) : available ? (
        <>
          <p>
            Version 0.1.0 for Apple Silicon is an earlier, unsigned build. It predates the Rust
            engine and the canvas designs shown here. For the current experience,{' '}
            <a href={guide}>build from source</a>.
          </p>
          <a className="button primary" href={installer} download>
            <svg aria-hidden="true">
              <use href="#down" />
            </svg>
            Download DMG (115 MB)
          </a>
        </>
      ) : (
        <>
          <p>
            The Mac installer is unavailable here. You can still run the current version from
            source.
          </p>
          <a className="button primary" href={guide}>
            View setup instructions
          </a>
        </>
      )}
    </Dialog>
  )
}
