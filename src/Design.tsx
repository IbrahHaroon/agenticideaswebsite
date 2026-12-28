import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { designs, draw, type Design } from './artwork'

const storageKey = 'agentic-ideas-design'

function initialDesign(): Design {
  try {
    const saved = localStorage.getItem(storageKey)
    return designs.find((name) => name === saved) ?? designs[0]
  } catch {
    return designs[0]
  }
}

export function useDesign() {
  const [design, setDesign] = useState(initialDesign)
  useLayoutEffect(() => {
    document.documentElement.dataset.design = design
  }, [design])
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, design)
    } catch {
      /* Browsing without storage still supports switching designs. */
    }
  }, [design])
  return [design, setDesign] as const
}

export function Background({ design }: { design: Design }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    let timer: number | undefined
    let first = true
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer)
      if (first) draw(canvas, design)
      else timer = window.setTimeout(() => draw(canvas, design), 80)
      first = false
    })
    observer.observe(canvas)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [design])
  return <canvas ref={ref} aria-hidden="true" />
}

type PickerProps = { design: Design; onChange: (design: Design) => void }

export function DesignPicker({ design, onChange }: PickerProps) {
  return (
    <div className="picker" role="group" aria-label="Canvas design">
      {designs.map((name) => (
        <button
          key={name}
          aria-label={name}
          title={name}
          aria-pressed={name === design}
          onClick={() => onChange(name)}
        />
      ))}
      <label className="design">
        Design
        <select
          aria-label="Design"
          value={design}
          onChange={(event) => onChange(designs[event.target.selectedIndex])}
        >
          {designs.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
    </div>
  )
}
