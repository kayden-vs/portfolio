# Kirby, the portfolio companion

Kirby uses **Bible Strong Avatar Lab**, by Stéphane Montlouis-Calixte:
https://github.com/smontlouis/bible-strong-avatar-lab

Renderer packages: `@bible-strong/avatar-web@0.1.0` and `@bible-strong/avatar-core@0.1.0`.
Copyright (C) 2026 Stéphane Montlouis-Calixte. Licensed under AGPL-3.0-only; the full license is in `LICENSE`.

The portfolio palette, iframe integration, and build configuration are additions by Rohit Kumar Roy, October 2026, also licensed under AGPL-3.0-only. The upstream renderer is used without source modifications. It is bundled with its dependencies in `renderer.js` and embedded once as a visible page-wide guide. The integration includes the original Kirby preset exported from upstream commit `79fe9ba06e4874b11394b8e8a3f2c493c9d197ba`, with 28 expressions and 23 animations, in `kirby.avatar.json`. Its sphere-and-arms geometry is preserved. The portfolio overrides its colors with apricot and ink, adds 25 gaze states, smooth reaction playback, sleep/wake behavior, and parent-controlled motion. The parent page handles optional cursor following; the upstream library supplies procedural geometry and animation. Font licenses are in `../fonts`.

`source.tar.gz`, linked in the companion guide and terminal, includes this integration, the exact dependency tree used to build it, the packages' original source maps with embedded TypeScript source, extracted TypeScript sources, third-party notices, and the dependency lockfile. No minified source needs to be edited.

To rebuild from this directory after installing the dependencies:

```sh
npm install
npm run build
```

The archive includes `node_modules`, so on a matching Linux x64 machine the bundled esbuild can rebuild without an install. On other systems, run `npm install` first to obtain the appropriate esbuild executable.
