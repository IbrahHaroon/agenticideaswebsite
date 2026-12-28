# Agentic Ideas website

Serve this directory with `python3 -m http.server 4173 --bind 127.0.0.1` and open http://127.0.0.1:4173. No build step or runtime dependencies are required.

The hero uses a static canvas drawing at the viewport resolution. The Design menu and swatches remember the selected style in local storage and show the corresponding desktop screenshot in assets/.

## Distribution

The local Apple Silicon installer is intentionally ignored by Git because it exceeds GitHub's 100 MiB file limit. For a fresh checkout, copy the verified release to `downloads/Agentic-Ideas-0.1.0-arm64.dmg` before serving, or set the download link in index.html to a hosted release asset. Update the version and availability text in the download dialog when changing builds.

The current local installer predates the four canvas designs and the Rust engine. Confirm public access to the linked desktop repository and review the installer before publishing.
