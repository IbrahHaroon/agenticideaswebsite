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
- `public/assets/` contains the app screenshots and site icon.

## Desktop installer

The website runs without the desktop application. Without an installer it links to the source instructions. To enable the local download, put the verified installer at `public/downloads/Agentic-Ideas-0.1.0-arm64.dmg`. This file is ignored by Git. Vite copies everything in `public/` into the production build, so check the installer before publishing. The local unsigned build predates the Rust engine and the four designs.
