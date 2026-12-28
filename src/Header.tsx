import { useEffect, useRef, useState } from 'react'

export function Header({ page }: { page: 'home' | 'docs' | 'policy' }) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    function dismiss(event: MouseEvent) {
      if (!menu.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }
    document.addEventListener('click', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('click', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header>
      <a className="brand" href="/#overview">
        <img width="34" height="34" src="/assets/mark.svg" alt="" />
        Agentic Ideas
      </a>
      <a className="github" href="https://github.com/IbrahHaroon/agenticideas">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="filled">
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.2c-3.23.7-3.91-1.38-3.91-1.38-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.19 1.78 1.19 1.03 1.78 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.19-3.13-.12-.29-.52-1.47.11-3.08 0 0 .97-.31 3.19 1.19a11 11 0 0 1 5.8 0c2.22-1.5 3.19-1.19 3.19-1.19.63 1.61.23 2.79.11 3.08.74.82 1.19 1.86 1.19 3.13 0 4.46-2.71 5.44-5.3 5.73.42.36.79 1.07.79 2.16v3.24c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
        GitHub
        <svg aria-hidden="true">
          <use href="#arrow" />
        </svg>
      </a>
      <button
        className="menu"
        aria-label="Menu"
        ref={menu}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        aria-controls="nav"
      >
        <span></span>
        <span></span>
      </button>
      <nav aria-label="Main" id="nav">
        <a href="/#overview" aria-current={page === 'home' ? 'page' : undefined}>
          Overview
        </a>
        <a href="/#features">Features</a>
        <a href="/docs/" aria-current={page === 'docs' ? 'page' : undefined}>
          Documentation
        </a>
      </nav>
    </header>
  )
}
