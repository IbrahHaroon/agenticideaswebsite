import { useState } from 'react'
import { Background, DesignPicker, useDesign } from './Design'
import { Header } from './Header'
import { Dialog, Download } from './Dialog'

function Documentation() {
  return (
    <section id="docs" className="wrap split">
      <div>
        <h2>Documentation</h2>
        <a className="guide" href="https://github.com/IbrahHaroon/agenticideas#readme">
          Full guide on GitHub{' '}
          <svg aria-hidden="true">
            <use href="#arrow" />
          </svg>
        </a>
      </div>
      <div>
        <details open>
          <summary>Start a project</summary>
          <p>
            Press ⌘N and choose Build. Describe what you want to make, then add sketches or
            reference files under Your uploads. Drag a file onto an agent to hand it over.
          </p>
        </details>
        <details>
          <summary>Choose a project mode</summary>
          <p>
            Use Notes to capture thoughts and Research to collect links and findings. Turn a note
            into a Build project when you’re ready for the agents to work on it.
          </p>
        </details>
        <details>
          <summary>Review the files</summary>
          <p>
            Open Files to inspect changes, edit code or use the terminal. Each change, command and
            decision is logged under your name or the responsible agent. Your Build projects live in{' '}
            <code>~/Agentic Ideas/</code> on your Mac.
          </p>
        </details>
        <details>
          <summary>How do the agents work?</summary>
          <p>
            Agentic Ideas is in active development. Lead, Front end, Back end and Hosting follow a
            fixed plan. No live AI model is connected. When an agent needs a design or a technical
            decision, that task waits for your answer.
          </p>
        </details>
      </div>
    </section>
  )
}

export default function App() {
  const [design, setDesign] = useDesign()
  const [modal, setModal] = useState<'zoom' | 'download' | null>(null)
  const screenshot = 'assets/' + design.toLowerCase() + '.png'
  const close = () => setModal(null)
  const download = () => setModal('download')

  return (
    <>
      <svg className="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <symbol id="arrow" viewBox="0 0 24 24">
          <path d="M5 19 19 5M5 5h14v14" />
        </symbol>
        <symbol id="down" viewBox="0 0 24 24">
          <path d="M12 2v19m-8-8 8 8 8-8" />
        </symbol>
        <symbol id="book" viewBox="0 0 24 24">
          <path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14" />
        </symbol>
        <symbol id="close" viewBox="0 0 24 24">
          <path d="m5 5 14 14M19 5 5 19" />
        </symbol>
      </svg>
      <main>
        <section className="hero" id="overview" aria-labelledby="title">
          <Background design={design} />
          <Header />
          <div className="intro">
            <h1 id="title">Agentic Ideas</h1>
            <p>
              A desktop canvas for creatives. Agents handle the technical
              <br /> work and pause when a decision belongs to you.
            </p>
            <div className="actions">
              <button className="button primary" data-download="" onClick={download}>
                <svg className="filled" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.1 1c.1 1.4-.5 2.7-1.4 3.7-.9 1-2.2 1.7-3.6 1.6-.1-1.4.5-2.7 1.4-3.6.9-1 2.4-1.7 3.6-1.7Zm3.8 16.4c-.5 1.2-.9 1.9-1.5 2.8-1 1.5-2 2.9-3.6 2.9-1.4 0-1.9-.9-3.8-.9s-2.5.9-3.8.9c-1.5 0-2.6-1.5-3.7-3.1-2.9-4.4-3.2-9.6-.9-11.9 1.2-1.3 2.7-1.9 4.2-1.9 1.6 0 3.1 1.1 4.2 1.1 1 0 2.9-1.3 4.9-1.1 1 .1 2.8.4 4.1 2.3-3.7 2.2-3.8 7 .0 8.9Z" />
                </svg>
                Download for macOS
              </button>
              <a className="button" href="#docs">
                <svg aria-hidden="true">
                  <use href="#book" />
                </svg>
                Documentation
              </a>
            </div>
          </div>
          <div className="controls">
            <DesignPicker design={design} onChange={setDesign} />
            <a href="#features" aria-label="Scroll to explore">
              <span>Scroll to explore</span>
              <svg aria-hidden="true">
                <use href="#down" />
              </svg>
            </a>
          </div>
        </section>
        <section id="features" className="wrap">
          <div className="split">
            <h2>
              Your idea is
              <br />
              the center.
            </h2>
            <p>
              Type “artist portfolio website” and it becomes the center of a zoomable canvas. Your
              designs and decisions sit on the left. On the right, four agents set up the project in
              a folder on your Mac.
            </p>
          </div>
          <button
            className="preview"
            onClick={() => setModal('zoom')}
            aria-label="Enlarge desktop screenshot"
          >
            <img
              loading="lazy"
              src={screenshot}
              alt="A portfolio website project with connected agent tasks in Agentic Ideas"
            />
            <svg aria-hidden="true">
              <use href="#arrow" />
            </svg>
          </button>
        </section>
        <Documentation />
      </main>
      <footer className="wrap">
        <a className="brand" href="#overview">
          <img width="30" height="30" src="assets/mark.svg" alt="" />
          Agentic Ideas
        </a>
        <button data-download="" onClick={download}>
          Download{' '}
          <svg aria-hidden="true">
            <use href="#down" />
          </svg>
        </button>
      </footer>
      {modal === 'download' && <Download onClose={close} />}
      {modal === 'zoom' && (
        <Dialog id="zoom" label="Desktop preview" onClose={close}>
          <img src={screenshot} alt="Portfolio project and agent tasks on the desktop canvas" />
        </Dialog>
      )}
    </>
  )
}
