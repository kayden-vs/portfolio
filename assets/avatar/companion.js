/*! SPDX-License-Identifier: AGPL-3.0-only
 * Kirby portfolio integration © 2026 Rohit Kumar Roy.
 * Kirby preset and renderer © 2026 Stéphane Montlouis-Calixte.
 * Source and license: ./source.tar.gz and ./LICENSE
 */
import { createAvatar } from "@bible-strong/avatar-web";
import kirby from "./kirby.avatar.json";

// Keep the original export intact. This palette belongs to Rohit's portfolio.
const definition = structuredClone(kirby);
definition.colors = { body: "#dfa477", eyes: "#26384d" };
const neutral = definition.expressions.neutral;
const parentOrigin = location.protocol === "file:" ? "*" : location.origin;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

// Slow the library's reaction transitions slightly; preserve its authored poses.
for (const animation of Object.values(definition.animations)) {
  for (const step of animation.steps) {
    step.transition = "smooth";
    step.transitionMs = Math.max(520, step.transitionMs);
  }
}
// Gaze uses the same timeline interpolation as the expressive poses.
for (let x = 0; x < 5; x++) {
  for (let y = 0; y < 5; y++) {
    const key = `look-${x}-${y}`;
    definition.expressions[key] = {
      ...neutral,
      head: { x: (y - 2) * -6, y: (x - 2) * 9, z: (x - 2) * 1.5 },
      eyes: {
        ...neutral.eyes,
        left: {
          ...neutral.eyes.left,
          x: (x - 2) * 3,
          y: neutral.eyes.left.y + (y - 2) * 2,
        },
        right: {
          ...neutral.eyes.right,
          x: (x - 2) * 3,
          y: neutral.eyes.right.y + (y - 2) * 2,
        },
      },
    };
    definition.animations[key] = {
      playbackMode: "loop",
      steps: [
        {
          expression: key,
          holdMs: 8000,
          transitionMs: 460,
          transition: "smooth",
        },
      ],
      blink: {
        enabled: true,
        initialDelayMs: 2600,
        minIntervalMs: 3200,
        maxIntervalMs: 5600,
        durationMs: 230,
      },
    };
  }
}
definition.expressionOrder = Object.keys(definition.expressions);
definition.animationOrder = Object.keys(definition.animations);
const reactions = {
  neutral: "idle",
  curious: "curious",
  happy: "happy",
  wink: "playful",
  proud: "proud",
  thinking: "thinking",
  suspicious: "suspicious",
  love: "shy",
  hungry: "excited",
  sleeping: "sleeping",
  surprised: "surprised",
  sad: "sad",
  confused: "confused",
  celebrate: "celebrate",
  searching: "searching",
  working: "working",
  laughing: "laughing",
};
const avatar = createAvatar("#avatar", {
  definition,
  size: "100%",
  autoplay: false,
  ariaLabel: "Kirby, Rohit’s apricot-colored portfolio companion",
});
// The preset's arms extend beyond the renderer's default 300-unit crop.
document
  .querySelector("#avatar svg")
  .setAttribute("viewBox", "-175 -175 350 350");
let enabled = false,
  motionRequested = false,
  sleeping = false;
let returnTimer,
  gaze = "idle",
  reactionUntil = 0;
function showAnimation(animation) {
  if (enabled) avatar.play(animation);
  else {
    // Preserve expression changes without animation for reduced-motion visitors.
    avatar.setExpression(definition.animations[animation].steps[0].expression);
    avatar.pause();
  }
  document.querySelector("#avatar").dataset.animation = animation;
}
function rest() {
  reactionUntil = 0;
  showAnimation(sleeping ? "sleeping" : gaze);
}
function setMotion(allow) {
  motionRequested = allow;
  enabled = allow && !reducedMotion.matches;
  clearTimeout(returnTimer);
  reactionUntil = 0;
  if (enabled) rest();
  else avatar.pause();
}
window.addEventListener("message", (event) => {
  if (
    event.source !== parent ||
    event.origin !== (location.protocol === "file:" ? "null" : location.origin)
  )
    return;
  const { type, value } = event.data || {};
  if (type === "hello")
    parent.postMessage({ type: "avatar-ready" }, parentOrigin);
  if (type === "motion") setMotion(Boolean(value));
  if (
    type === "gaze" &&
    typeof value === "string" &&
    value.startsWith("look-") &&
    Object.hasOwn(definition.animations, value)
  ) {
    gaze = value;
    if (enabled && !sleeping && performance.now() >= reactionUntil)
      showAnimation(gaze);
  }
  if (type === "sleep") {
    sleeping = Boolean(value);
    clearTimeout(returnTimer);
    rest();
  }
  if (type === "reaction" || type === "expression") {
    const expression = type === "expression" ? value : value?.expression;
    if (!Object.hasOwn(reactions, expression)) return;
    sleeping = false;
    clearTimeout(returnTimer);
    const duration = Math.max(
      1200,
      Math.min(8000, Number(value?.duration) || 2200),
    );
    reactionUntil = performance.now() + duration;
    showAnimation(reactions[expression]);
    returnTimer = setTimeout(rest, duration);
  }
});
reducedMotion.addEventListener("change", () => setMotion(motionRequested));
parent.postMessage({ type: "avatar-ready" }, parentOrigin);
