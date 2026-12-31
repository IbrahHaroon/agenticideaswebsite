// Add the newest post first. Each section can include a screenshot.
type Update = {
  date: string
  title: string
  sections: { heading: string; text: string; image?: { src: string; alt: string } }[]
}

export const updates: Update[] = [
  {
    date: '2026-12-29',
    title: 'Running and fixing code in Files',
    sections: [
      {
        heading: 'Choosing Python for the tour',
        text: 'How many tickets are left for each North Pier show? We added tickets.py to the band’s project to find out. Files detected Python 3.9 on the Mac and highlighted the code. We opened the Python menu and created a virtual environment so this project could keep its packages separate. The menu shows the commands before you install anything.',
        image: {
          src: '/assets/ai-setup.png',
          alt: 'Python menu above tickets.py showing the installed interpreter, Create environment and Install Python packages',
        },
      },
      {
        heading: 'From a traceback to line 12',
        text: 'Run saves your files and opens the output below the editor. Our first run stopped with a NameError. The loop called the number of tickets sold “sold”, but the subtraction used “sales”. We clicked “Go to line 12 of tickets.py” to jump straight to the typo.',
        image: {
          src: '/assets/ai-error.png',
          alt: 'Run tab showing the undefined name sales and a button to jump to line 12 of tickets.py',
        },
      },
      {
        heading: 'Checking the fix',
        text: 'We changed “sales” to “sold” and ran the file again. The old traceback cleared, and the new output showed 36 tickets left in Brooklyn, a sold-out Boston show and 72 tickets left in Portland. While a program is running, Run changes to Stop. If it asks a question, you can type your answer in the Run tab.',
        image: {
          src: '/assets/ai-tickets.png',
          alt: 'Corrected Python loop and finished ticket report for Brooklyn, Boston and Portland in the Run tab',
        },
      },
      {
        heading: 'Running JavaScript and asking for an edit',
        text: 'Files also detects Node.js and lists scripts from package.json in the Run menu. A separate Run agent button lets you ask Front end for a small JavaScript change with AI connected. For now, it handles numeric constants and simple arithmetic functions in the site folder. History shows the edits and check results. We ran the ticket example ourselves with AI disconnected.',
      },
      {
        heading: 'Returning to an open question',
        text: 'On the canvas, you can resize cards and close a request while you check the code. Closing a request leaves the decision open. Select “Human input required” beside the idea to return to it with your choices intact.',
      },
      {
        heading: 'A browser version in development',
        text: 'On a separate branch, we’re testing a local Docker setup that opens Agentic Ideas in a browser. Docker volumes keep the project files and activity log between sessions. The screenshots above show the desktop build.',
      },
    ],
  },
  {
    date: '2026-12-28',
    title: 'From a blank page to a shared plan',
    sections: [
      {
        heading: 'Starting with one sentence',
        text: '“A portfolio website for my band” is enough to start. We kept the first screen mostly empty so there’s room to write before any tasks appear. In the Halftone design, the color sits low on the page, leaving a dark field behind the idea.',
        image: {
          src: '/assets/ai-idea.png',
          alt: 'The band portfolio idea above the Halftone gradient, with Build and Keep it simple selected',
        },
      },
      {
        heading: 'Keeping the idea in the middle',
        text: 'Press Enter and the sentence stays put as a map opens around it. Your notes and uploads sit on the left. On the right, the Lead connects to Front end, Back end and Hosting. The first question is “Who does what?” You can change assignments before anyone starts work.',
        image: {
          src: '/assets/ai-plan.png',
          alt: 'The editable plan below the idea, with uploads on the left and four connected agents on the right',
        },
      },
      {
        heading: 'Pausing for the band’s input',
        text: 'Once we approved the plan, the Lead created a local folder and a README, then asked who the site was for. A fan looking for tour dates needs a different homepage from a venue booking a show. The orange outline marks the agent waiting for that decision.',
        image: {
          src: '/assets/ai-canvas.png',
          alt: 'The Lead highlighted in orange, asking who the site is for and what visitors should be able to do',
        },
      },
      {
        heading: 'Opening the project in Files',
        text: 'We told the Lead that fans need to find the next show, shared a design reference and chose local storage. Then we opened Files. The README and the starter page sit in separate tabs, with the project tree on the left. Above the HTML, the editor tells us who added the file — the Front end agent.',
        image: {
          src: '/assets/ai-editor.png',
          alt: 'Files view with README.md and index.html open in tabs, the project tree and the starter HTML added by Front end',
        },
      },
      {
        heading: 'Seeing who changed what',
        text: 'We added a sample band, North Pier, and a show date by hand. After saving, the editor marked index.html as changed by “You.” Opening Terminal keeps the code in view. The Agents tab below it shows the commands the agents ran, including a syntax check on the server code.',
        image: {
          src: '/assets/ai-agents.png',
          alt: 'Edited North Pier homepage above the Agents terminal, showing Git history and the completed node --check server/store.mjs command',
        },
      },
      {
        heading: 'Checking the saved page in Your shell',
        text: 'The second terminal tab opens a shell in the same project folder. We ran git log to see the latest commits, then used grep to read the headings and show date from site/index.html. The Brooklyn show we typed in the editor appears in the terminal output below it.',
        image: {
          src: '/assets/ai-shell.png',
          alt: 'Your shell showing Git commits and the matching North Pier, Upcoming shows and April 12 lines read from site/index.html',
        },
      },
      {
        heading: 'What works today',
        text: 'We captured this run in the Electron app with AI disconnected. The Rust engine writes project files and records actions locally. The source build can use Claude to suggest a plan, but the agents still carry out predefined steps. They can set up the project folder. They can’t build a finished band website from that sentence yet.',
      },
    ],
  },
]
