# Agentic Ideas website

The landing page runs on React 19, TypeScript and Vite. Use Node.js 22.12+ and npm.

## Run locally

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. The development server refreshes as you edit files in `src/`. Stop it with Ctrl+C. `npm start` also runs the development server.

## Build and preview

```sh
npm run build
npm run preview
```

The build type-checks the project and generates a static site in `dist/`. The preview serves the last build. Run `npm run typecheck` for a standalone check or `npm run format` to apply Prettier.

## Project structure

- `src/App.tsx` composes the page and manages the active dialog.
- `src/Header.tsx` handles responsive navigation.
- `src/Design.tsx` manages the selected design, local storage and canvas resizing. `src/artwork.ts` draws the backgrounds.
- `src/Dialog.tsx` handles downloads and screenshot zoom.
- `static/assets/` contains the app screenshots and site icon.

## Documentation

The guide at `/docs/` lives in `src/Documentation.tsx`. To publish a build update, prepend an entry to `updates` in `src/updates.ts`. Use a unique title, an ISO date (YYYY-MM-DD) and one or more sections. Put optional screenshots in `static/assets/` and reference them as `/assets/filename.png` with descriptive alt text. Preview at `/docs/#build-updates`.

Both Download buttons link to the updates through a development notice. Vite serves and copies only `static/` as its public directory, keeping older local installers in `public/downloads/` outside the build.
