# Rohit Kumar Roy

A scroll-driven backend engineering portfolio. The river, lighthouse, lantern lake, sky, ink landscape, office, observatory, paper and tree use generated WebP scenery. The portrait is Rohit’s own photo. The motion runs in the browser without a video download.

## Preview

Serve the checked-in files from the repository root and open [the portfolio](http://127.0.0.1:4173/).

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

## Explore

- The waveform starts “The Long Way Home”, an original 96-second score with piano samples from the [Versilian Community Sample Library](https://github.com/sgossner/VCSL) (CC0, Kawai grand). The MP3 loads on request. Once enabled, the waveform stays available past the hero. Music pauses in hidden tabs. The skill stars play live notes in the same key.
- Scroll through Relay, Zaraba and JobRadar. Each project reveals a second paragraph as it scrolls. The left and right arrow keys move between features. The demo links open simulations with individual steps, pause and replay. In Zaraba, ivory bids and amber asks advance as pairs settle. The lantern simulation and the scene share the same drawing code. The illustrated order flow is simulated.
- Open source groups 21 merged pull requests across 13 repositories. A red crane seal marks selected contributions. **Show highlights** narrows the list and the flock to those PRs. Scrolling, hovering or focusing a link brings its crane forward. See the [verification notes](docs/contributions.md).
- Experience covers Journalyst. In Skills, scroll through the lighthouse, boat, bird and journal to see each project's tools. The final stars trace the kite. The complete list contains 33 skills. Hover a word or tap a labeled star to see the associated projects where available. With the chart focused, use left and right to move within a group or up and down to change group. Enter or Space plays a note when music is enabled. Type an initial to cycle through matching skills and Escape to clear.
- The Archive keeps Sentinel-Proxy and CipherBin available along with the traffic slider and snippet simulation. Project detail URLs use hashes such as `#project-relay`.
- The contact form uses the existing Formspree endpoint. Failed submissions preserve the message. When Formspree accepts a submission a light answers across the river. Back to top lifts the kite again. The footer can pause motion across visits. System reduced motion takes precedence.

## Development

Use Node.js 22.12 or newer. Run `npm ci` followed by `npm run dev` to build and serve locally.

| Task | Command |
| --- | --- |
| Measure first and repeat scroll frame intervals | `npm run profile` |
| Regenerate the static exposure and transition masks | `npm run lighting` |
| Bundle the browser code into assets/studio/site.js | `npm run build` |
| Check animations, navigation, responsive layouts, form feedback and fallback behavior | `npm test` |
| Capture desktop and mobile screenshots | `npm run preview` |
| Export a 30 fps MP4 with a fixed animation clock | `npm run walkthrough` |

The browser scripts use Playwright and the running local server. Install Chromium with `npx playwright install chromium` if necessary. The environment variables `PORTFOLIO_URL` and `CHROMIUM_PATH` override the defaults. Set `PORTFOLIO_BROWSER_CHANNEL=chrome` to run in installed Chrome. The scroll profile reports animation callback intervals for comparison on the same machine, not hardware frame presentation times. Set `PROFILE_DELAY=250` to start scrolling shortly after load or `PROFILE_DPR=2` to exercise a high-density display. The browser tests interrupt a wheel gesture and check that the camera stays aligned through a hidden tab and a focus change. Tests intercept form submissions. Exports stay in `artifacts/studio/`. MP4 export requires FFmpeg with libx264 on PATH.

## Scenes

- `src/studio.js` controls the frame clock, cropping, visibility and scroll transitions. Text, links and dialogs remain native HTML.
- The hero image is present in the HTML before JavaScript runs. Only transparent Canvas 2D effects are added to it. `src/weather.js` draws the kite, glints, lantern, leaves and sunlit dust. The tree is the only WebGL surface. Its worker in `assets/studio/canopy.js` runs on OffscreenCanvas, with the original image underneath for unsupported browsers. `src/paper.js` draws the paper and the landing.
- `src/flight.js` projects a folding glider and carries the red paper from the river to the bank. `src/camera.js` maps scroll position to the exposure and framing of each scene.
- `src/lake.js` draws the order book, the red boat and the reflections. `src/signals.js` draws the archive drafts. `src/flock.js` shares the bird’s coordinates with its tracking rectangle.
- `src/ink.js` animates the cranes. `src/constellations.js` holds the star coordinates, used for both rendering and hit testing.
- `src/demo.js` renders project diagrams from the simulation playhead in `app.js`.

The earlier 3D assets and their bake tools remain in the repository for reference. They are outside the active browser bundle.
