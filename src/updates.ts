// Add the newest post first. Each section can include a screenshot.
type Update = {
  date: string
  title: string
  sections: { heading: string; text: string; image?: { src: string; alt: string } }[]
}

export const updates: Update[] = [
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
