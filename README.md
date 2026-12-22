# Rohit Kumar Roy

A single-page backend engineering portfolio. [Experience](index.html#experience) and [Skills](index.html#skills) are visible in the main document. The 3D portrait, five working project miniatures, ID pass, keyboard, merge symbol and headphones share one WebGL context.

## Preview

The checked-in scripts work on a static HTTP host. From the repository root run

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [the site](http://127.0.0.1:4173/). Opening the HTML file directly or using a browser without WebGL 2 shows stills rendered from the same scene.

## Explore

- Click the portrait, the headphones in Contact or the header waveform to start or stop the locally synthesized electric piano. Music starts muted.
- Select a project by its thumbnail, the circular buttons or the left and right arrow keys. Turn the miniature slowly to see the signature plate on the back. Click the model or choose **View project** to read the notes and try the demo. Pause, replay or select an individual step in Relay, Zaraba, JobRadar and CipherBin. Sentinel-Proxy has an adjustable traffic example.
- Drag the pass beside the Journalyst internship to swing it. Click it to read a note on the reverse.
- Hover or tap a key to read its name above the keyboard. Hover a skill in the list to find its key. With the board focused, use the arrows to explore, Enter or Space to press and Escape to clear. While Skills is in view, repeat a letter to cycle through matching keys.
- Open Source groups contributions by repository in order of latest merge. Each summary links to its pull request. The [verification notes](docs/contributions.md) cover the changes and tests.
- Use the footer to pause motion. The setting persists locally, and system reduced motion takes precedence.
- The contact form uses the existing Formspree endpoint. A failed submission preserves the text and provides the email address.

## Development

Use Node.js 22.12 or newer and npm. Run `npm ci`, then `npm run dev` to build and serve the repository.

| Task | Command |
| --- | --- |
| Bundle the 3D scene and scroll handler after a source edit | `npm run build` |
| Regenerate ambient occlusion before building after a geometry change | `npm run bake` |
| Bake only the keyboard and ID pass | `npm run bake -- keys badge` |
| Render the fallback images using a running local server | `npm run posters` |
| Check interactions, layouts, forms, rendering pauses and browser fallbacks | `npm test` |
| Capture the desktop and mobile sections | `npm run preview` |
| Record the site in Chromium | `npm run walkthrough` |

The browser scripts expect the local server above. They use Playwright and Chromium. Run `npx playwright install chromium` if needed, including the FFmpeg runtime used for recordings. The environment variables `PORTFOLIO_URL` and `CHROMIUM_PATH` override the defaults. Tests intercept contact form requests. Captures stay in `artifacts/studio/`.

Edit `index.html` for the profile and contribution copy, `app.js` for the project data and interactions, `styles.css` for layout, and `soundtrack.js` for the score. The [studio notes](docs/studio.md) cover the scene, materials, motion and sources. The static host serves `assets/studio/site.js` for the page and `assets/studio/renderer.js` for WebGL. Rebuild both with `npm run build` after editing `src/`.
