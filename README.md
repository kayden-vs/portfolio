# Rohit Kumar Roy — Portfolio

An interactive editorial portfolio with readable prose, expressive serif headings, blue-ink notebook details, butter-yellow paper, and pink primary actions. Plain HTML, CSS, and JavaScript; no application framework or production build step. The existing Vercel project can continue serving the repository root.

## Local preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://localhost:4173.

You can also open `index.html` directly to preview the portfolio and Kirby, including cursor following and expression reactions. No install is needed. Use the local server when testing features that depend on HTTP, such as contact submission.

## Files

- `index.html`: portfolio content, metadata, semantic page structure, and accessible SVG icons.
- `styles.css`: responsive layouts, type, visual studies, animation, and reduced-motion styles.
- `app.js`: dependency map, terminal, command menu, contact form, and canvas motion.
- `pic.png`: the supplied real portrait. The old `pfp.jpeg` is no longer referenced.
- `assets/fonts/`: self-hosted WOFF2 fonts and their SIL Open Font Licenses.
- `assets/avatar/`: the independently embedded Kirby companion, built with Bible Strong Avatar Lab.
- `scripts/verify.mjs`: browser interaction and responsive checks. Contact requests are intercepted; the checks never send real messages.
- `scripts/preview.mjs`: desktop/mobile screenshot capture.

## Interactions

- Kirby is visible on arrival. The real Avatar Lab renderer looks toward the pointer, blinks, and responds to project and terminal interactions. Click **Meet Kirby** for navigation, optional cursor following, a byte-sized snack, a quiet switch, and a hide control. Kirby uses the actual sphere-and-arms preset with apricot/ink colors, 23 upstream animations, and locally added gaze poses. Touch and reduced-motion users get a stable dock.
- Kirby comments after a short hover dwell, keyboard focus, or touch on projects, résumé, skills, and contact links. Remarks have a global cooldown and a per-topic cooldown; explicit actions (demo completion, terminal commands, contact results) take priority. The quiet preference persists locally. Kirby never reads field contents.
- After 30 seconds without activity, Kirby naps. Pointer, keyboard, touch, or scrolling wakes the character. Motion and idle loops pause in background tabs. Cursor pursuit uses time-based transforms at the display refresh rate; canvas backgrounds stay capped at 30fps.
- Turn over the portrait to read Rohit's note about backend engineering.
- Select a question in **Good systems start with good questions** to explore an actual project decision. These tabs support keyboard navigation.
- **Send a trade** and **Find a match** run local illustrative project sequences; they never submit real trades or search for live jobs.

- Click project or technology nodes to inspect their actual relationships.
- The terminal supports `help`, `whoami`, `projects`, `stack`, `experience`, `education`, `achievements`, `contact`, `resume`, `github`, `map`, `date`, `hello`, `kirby`, `snack`, `sudo`, and `clear`.
- Tab completes terminal commands. Up/down recalls previous commands.
- Ctrl/Cmd+K opens the searchable command menu. The backtick key opens the terminal outside text inputs.
- The Sentinel illustration has an adjustable simulated threat rate. All project visuals are illustrations, not live production telemetry.
- Motion follows the operating system's reduced-motion preference. The footer control can additionally pause it and remembers the setting.
- The original Formspree endpoint is retained. Submissions display a success message only after an HTTP success; failures preserve the message and show an email fallback.

## Verification

Use Node.js and Playwright with Chromium installed. A regular local Playwright install works, or set `PLAYWRIGHT_MODULE` to an existing installation's `index.mjs`:

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node scripts/verify.mjs
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node scripts/verify-dot.mjs
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node scripts/verify-kirby.mjs
```

The local preview server must be running. Set `PORTFOLIO_URL` to test a different preview address. Browser installation paths can be configured through Playwright's standard `PLAYWRIGHT_BROWSERS_PATH` environment variable. Reports and screenshots are written to the ignored `artifacts/` directory.

`verify-dot.mjs` covers both direct-file and HTTP previews: visible avatar rendering, parent/iframe expression messaging, cursor following, docking, reduced motion, and browser errors.

The checks cover 320, 390, 768, 1024, and 1440px layouts; portrait and local asset loading; node selection; keyboard navigation; terminal history/completion and text safety; the avatar and its guide/follow/hide controls; portrait flip; engineering notes; project demonstrations; command search; clipboard; motion preferences; and mocked contact success/failure. Real Formspree delivery and production deployment are separate from these local checks.

## Avatar attribution and source

Kirby uses [Bible Strong Avatar Lab](https://github.com/smontlouis/bible-strong-avatar-lab), © 2026 Stéphane Montlouis-Calixte, under AGPL-3.0-only. The integration, licenses, reproducible build instructions, and complete downloadable source archive are in `assets/avatar/`. The source is linked in Kirby’s guide and the portfolio terminal. See `assets/avatar/NOTICE.md`.

To regenerate the source archive after changing the integration:

```sh
python3 scripts/package_avatar.py /absolute/path/to/avatar-build/node_modules
```

The dependency directory must match the versions used to build the renderer. The source archive includes the embedded upstream TypeScript sources, third-party dependencies and notices, and lockfile. It is downloaded only on request.

## Design research

First-party references and the decisions behind the revised direction are recorded in `docs/design-research.md`.

Kirby’s source preset, palette adaptation, and animation research are documented in `docs/kirby-research.md`. `scripts/verify-kirby.mjs` checks the new contextual reactions, quiet preference, touch behavior, speech placement, and sleep/wake behavior.
