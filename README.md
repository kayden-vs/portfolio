# Rohit Kumar Roy — Portfolio

A static portfolio about backend engineering in Kolkata. Serve the repository root with any static host. No application build is required.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:4173/). The page also opens directly from disk, though clipboard and form features depend on browser permissions and the serving origin.

## Exploring the page

- Click the illustrated headphones or the header waveform to play the optional Web Audio score. It starts silent, pauses in hidden tabs and runs locally.
- Select a project to change the illustration and see its stack, code and build notes. Relay, Zaraba and JobRadar show local simulations. Sentinel-Proxy has an adjustable traffic filter. These examples use no live services.
- The [open source notes](docs/contributions.md) cover the four linked PRs and the tests behind each fix.
- Flip the photo in About to read the note on the back. Expand Technical toolkit for the full list of skills.
- The Lab maps five projects to their dependencies. Select a node or a connected technology to trace its relationships. Open the terminal with the backtick key and try `help`, `projects`, `opensource`, `stack` or `map`. Tab completes commands. The arrow keys recall them.
- Select **Meet Kirby** in the Lab to load the companion. It can follow a mouse, respond to actions, take a snack or stay quiet. Touch and reduced-motion users get a docked companion.
- Ctrl/Cmd+K opens the command menu. The footer motion preference persists locally and respects reduced motion at the system level.
- The contact form posts to the existing Formspree endpoint. Failed submissions preserve the message and provide a direct email fallback.

## Files

- `index.html` contains page content, links, metadata and accessible SVG icons.
- `styles.css` handles responsive layout, the printed artwork and transitions.
- `app.js` handles interactions, the companion, keyboard navigation and form submission.
- `soundtrack.js` schedules the electric piano, a second voice and a delay using the browser audio clock.
- `assets/prints/` contains seven optimized illustrations. [Art direction and prompts](docs/prints.md) document the references. The original photo is `pic.png`.
- `assets/fonts/` contains the local WOFF2 files and licenses.
- `resume.pdf` is the downloadable résumé.

## Browser checks

Use Node.js and Playwright with Chromium. The scripts also accept an existing Playwright installation via `PLAYWRIGHT_MODULE`, a Chromium executable via `CHROMIUM_PATH` and a running preview address via `PORTFOLIO_URL`.

```sh
npm install --no-save playwright
npx playwright install chromium ffmpeg
node scripts/verify.mjs
node scripts/verify-dot.mjs
node scripts/verify-kirby.mjs
node scripts/preview.mjs
node scripts/walkthrough.mjs
```

The checks cover desktop and touch navigation, layout from 320 to 1920px, project notes and simulations, PR links, the system map, keyboard shortcuts, clipboard, motion and the optional companion. Formspree requests are intercepted. The interaction video is a silent screen recording. Local captures and test reports go into the ignored `artifacts/` directory.

## Companion attribution and source

Kirby uses [Bible Strong Avatar Lab](https://github.com/smontlouis/bible-strong-avatar-lab), © 2026 Stéphane Montlouis-Calixte, under AGPL-3.0-only. The independently embedded renderer, licenses, build instructions and downloadable source are in `assets/avatar/`. The source is linked in the guide and terminal. See [the notice](assets/avatar/NOTICE.md).

After changing the embedded renderer, regenerate the archive with `python3 scripts/package_avatar.py /absolute/path/to/avatar-build/node_modules`. The dependency directory must match the versions used to build the renderer. The archive includes the upstream TypeScript sources, third-party dependencies and notices, and lockfile.
