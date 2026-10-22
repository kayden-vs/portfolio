# Kirby integration research

Researched 23 October 2026 against the first-party Avatar Lab repository, pinned to commit `79fe9ba06e4874b11394b8e8a3f2c493c9d197ba`. The [live studio](https://avatars.bible-strong.app/) is the authoring application.

## Exact character, not a substitute

The bundled Studio document contains an avatar named **Kirby**, ID `avatar-b6362e59-81a3-4334-a399-a721b23cf553`. It is a sphere, 240 units in all dimensions, with two rotated ellipsoid arm nodes. Original colors are pink `#ffc2e9` and slate eyes `#3e4e65`; its eyes are taller and more closely spaced than the library defaults. It has no avatar-specific behavior override, so it uses the document's shared expressions and sequences. [Character and shared behavior source](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/src/features/studio/defaultStudioDocument.json).

`assets/avatar/kirby.avatar.json` is an export of that exact character and all its shared behavior: **28 expressions including neutral, and 23 animations**. Body-node editor IDs/names are stripped because the portable definition only accepts geometry. Eye values apply the Studio's per-avatar default offsets; widths/heights are clamped to at least 10 exactly as upstream does. The file retains original upstream colors; the integration can override them to fit the portfolio without altering Kirby's identity. [Export mapping](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/src/features/avatar/avatarDefinition.ts), [eye default transformation](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/src/features/avatar/avatars.ts), [neutral expression defaults](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/src/features/avatar/presets.ts).

Validation: the resulting JSON passes `validateAvatarDefinition` from the locally installed `@bible-strong/avatar-core@0.1.0`. All animation expression references resolve. This matters because rebuilding geometry or reusing raw Studio expressions without the neutral eye offsets would not reproduce the actual Kirby preset.

## Available behavior

The expression and animation names below are exact keys in the [bundled document](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/src/features/studio/defaultStudioDocument.json), translated into the portable definition using upstream's export mapping.

Expressions:

`neutral`, `upward-side-glance`, `downward-gaze`, `skeptical-right`, `small-attentive`, `wide-downward-gaze`, `surprised-left`, `sleepy-squint`, `angry-right`, `curious-left`, `asymmetric-down-right`, `attentive-left`, `joyful-wide`, `eyes-closed`, `joyful-down-right`, `skeptical-left`, `far-right-glance`, `angry-left`, `playful-right`, `asymmetric-up-left`, `gentle-downward-gaze`, `wide-down-left`, `surprised-wide-left`, `drowsy-closed`, `suspicious-right`, `shy-downward`, `angry-brows`, `uneasy-left`

Animations:

`sleeping`, `waking`, `idle`, `listening`, `thinking`, `searching`, `working`, `excited`, `bored`, `suspicious`, `angry`, `drowsy`, `happy`, `curious`, `confused`, `surprised`, `proud`, `shy`, `sad`, `laughing`, `scared`, `playful`, `celebrate`

All 23 bundled timelines currently use `playbackMode: "loop"`, including `celebrate` and `waking`. The current `waking` sequence only holds `eyes-closed`; it is not a useful awakening by itself. For transient reactions use a locally authored `once` timeline and explicitly return to idle/gaze after completion. Keep the original library intact in the exported baseline. [Exact animation data](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/src/features/studio/defaultStudioDocument.json).

## Smooth playback API

The framework-free `@bible-strong/avatar-web` renderer accepts the same portable JSON as React, so switching the portfolio to React is unnecessary. [Official integration description](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/README.md), [DOM controller source](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/packages/avatar-web/src/index.ts).

In the installed 0.1.0 renderer, `play(animation)` snapshots the currently painted pose before starting the new animation. Its first step therefore transitions from what the visitor actually sees. `setExpression(expression)` similarly interpolates from the painted frame using a 420 ms `smooth` transition. Repeated calls with the same expression skip that transition. `stop()` explicitly returns to neutral, so calling stop between reactions causes a visual snap. `pause()` preserves the current state. These behaviors are present in both the inspected installed package and the [upstream renderer](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/packages/avatar-web/src/index.ts).

Animation steps support `smooth`, `spring`, and `snappy` easing, a transition duration, and a hold duration. Colors interpolate along with poses. Reduced motion skips pose/color interpolation and ambient movement; the parent page should still avoid loop playback and cursor pursuit under that preference. [Definition types](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/packages/avatar-core/src/avatarDefinition.ts), [runtime interpolation](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/packages/avatar-core/src/runtime.ts).

## Portfolio adaptation recommendations

These are design recommendations, not claims about the upstream library:

- Use warm apricot/copper with ink blue features, retaining the actual sphere-and-arms geometry. It connects the character to the existing paper, ink, and copper palette without adding a competing candy color.
- Use semantic reactions as the public interaction API: `thinking`, `proud`, `curious`, `happy`, `sleeping`, `surprised`, `suspicious`. The native library directly supplies those animation names. Map a wink to `playful-right`, affection to `shy-downward`/`joyful-wide`, and a joke about hunger to a curious/skeptical glance.
- Give a project its own observation after a short hover dwell, rather than reacting to every pointer movement. Hovering the résumé can produce a knowing wink; approaching contact can soften into a shy glance; completing a project demo can trigger a brief proud/celebrate sequence.
- Keep the gaze away from interrupting an active semantic reaction. Preserve idle blinks and natural pauses between lines. Chatty should mean contextually specific, not continuous speech.
- Use time-based easing for the character's position rather than a fixed per-frame lerp. Animate transforms, preserve a clear edge margin, and allow the character to rest while someone types.
- Keep touch interactions equivalent through the character menu and deliberate taps; keep quiet/hide controls visible.

## Attribution

The repository and renderer packages use **AGPL-3.0-only**. Preserve the existing license, attribution, source archive, and build inputs; add this exported definition and any integration changes to that archive. [Upstream license](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/LICENSE), [package metadata](https://github.com/smontlouis/bible-strong-avatar-lab/blob/79fe9ba06e4874b11394b8e8a3f2c493c9d197ba/packages/avatar-web/package.json).
