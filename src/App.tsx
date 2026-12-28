import { useLayoutEffect, useState } from 'react'
import { Background, DesignPicker, useDesign } from './Design'
import { Header } from './Header'
import { Download } from './Dialog'
import { Documentation } from './Documentation'
import { Preview } from './Preview'

import { Policy, PolicyLinks, policies } from './Policy'

const path = location.pathname.replace(/\/index\.html$|\/$/, '')
const docs = path === '/docs'
const policy = policies.find((item) => item.path === path)
if (!docs && location.hash === '#docs') location.replace('/docs/')

export default function App() {
  // On direct links, the browser can look for the fragment before React mounts.
  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  const [design, setDesign] = useDesign()
  const [showDownload, setShowDownload] = useState(false)
  const screenshot = '/assets/' + design.toLowerCase() + '.png'
  const close = () => setShowDownload(false)
  const download = () => setShowDownload(true)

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
      {docs || policy ? (
        <>
          <Header page={docs ? 'docs' : 'policy'} />
          {policy ? <Policy policy={policy} /> : <Documentation />}
        </>
      ) : (
        <main>
          <section className="hero" id="overview" aria-labelledby="title">
            <Background design={design} />
            <Header page="home" />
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
                <a className="button" href="/docs/">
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
                designs and decisions sit on the left. On the right, four agents set up the project
                in a folder on your Mac.
              </p>
            </div>
            <Preview
              src={screenshot}
              alt="A portfolio website project with connected agent tasks in Agentic Ideas"
            />
          </section>
        </main>
      )}
      <footer className="wrap">
        <div className="footer-main">
          <a className="brand" href="/#overview">
            <img width="30" height="30" src="/assets/mark.svg" alt="" />
            Agentic Ideas
          </a>
          <button data-download="" onClick={download}>
            Download{' '}
            <svg aria-hidden="true">
              <use href="#down" />
            </svg>
          </button>
        </div>
        <div className="footer-legal">
          <PolicyLinks current={path} />
          <small>© {new Date().getFullYear()} Agentic Ideas. All rights reserved.</small>
        </div>
      </footer>
      {showDownload && <Download onClose={close} />}
    </>
  )
}
