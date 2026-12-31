import { Preview } from './Preview'
import { updates } from './updates'

function HowToUse() {
  return (
    <section id="how-to-use" className="wrap split">
      <div>
        <h2>How to use</h2>
        <a className="guide" href="https://github.com/IbrahHaroon/agenticideas#readme">
          Source guide on GitHub{' '}
          <svg aria-hidden="true">
            <use href="#arrow" />
          </svg>
        </a>
      </div>
      <div>
        <details open>
          <summary>Start a project</summary>
          <p>
            Press ⌘N and choose Build. Describe your idea, press Enter and review who does what.
            Choose “Start with this plan” to begin. Add sketches or reference files under Your
            uploads. Drag a file onto an agent to hand it over.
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
            Open Files to inspect changes, edit code or use the terminal. The activity log shows who
            wrote the idea, approved the plan and changed project files. Your Build projects live in{' '}
            <code>~/Agentic Ideas/</code> on your Mac.
          </p>
        </details>
        <details>
          <summary>Run a file in the IDE</summary>
          <p>
            Open a Python or JavaScript file in Files. Select the language button to check the
            installed version or set up packages. For Python, you can choose or create a project
            environment. Click Run or press ⌘ Enter to save and start the file. Read the output in
            the Run tab, follow a line link to fix an error, or click Stop to end a running program.
          </p>
        </details>
        <details>
          <summary>How do the agents work?</summary>
          <p>
            The development build uses a preset plan by default. When running from source, you can
            connect an Anthropic key to have Claude suggest how to divide the work. Lead, Front end,
            Back end and Hosting follow fixed steps during project setup. When an agent needs a
            design or a technical decision, that task waits for your answer.
          </p>
        </details>
      </div>
    </section>
  )
}

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

export function Documentation() {
  return (
    <main id="docs">
      <div className="wrap docs-intro">
        <h1>Documentation</h1>
        <div className="docs-links">
          <a href="#how-to-use">How to use</a>
          <a href="#build-updates">Build updates</a>
        </div>
      </div>
      <HowToUse />
      <section className="wrap" id="build-updates">
        <h2>Build updates</h2>
        {updates.map((update) => (
          <article key={update.title}>
            <time dateTime={update.date}>{dateFormat.format(new Date(update.date))}</time>
            <h3>{update.title}</h3>
            {update.sections.map(({ heading, text, image }) => (
              <div className="build-section" key={heading}>
                <div>
                  <h4>{heading}</h4>
                  <p>{text}</p>
                </div>
                {image && <Preview {...image} />}
              </div>
            ))}
          </article>
        ))}
      </section>
    </main>
  )
}
