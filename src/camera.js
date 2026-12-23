import { clamp, smooth, min, max } from "./graphics";

// The incoming and outgoing plates share screen space. Keep their focal
// points aligned while light, water, ink and sky reveal the next view.
function reveal(s, p) {
  const { name, w, frameH: h, box } = s;
  const style = s.frame.style;
  style.maskRepeat = "no-repeat";
  if (name === "orders" || name === "office") {
    const horizontal = name === "office";
    style.maskImage = horizontal
      ? 'url("assets/studio/page.png")'
      : 'url("assets/studio/surface.png")';
    style.maskSize = horizontal ? "400% 100%" : "100% 400%";
    const edge = (horizontal ? w : h) * (-0.28 - 2.44 * p);
    style.maskPosition = horizontal ? edge + "px 0" : "0 " + edge + "px";
    return;
  }
  const [x, y] = {
    coast: [box.x + 1225 * box.k, h - s.h + box.y + 272 * box.k],

    sky: [w * (s.phone ? 0.5 : 0.71), h * 0.66],
    ink: [w * 0.77, h * 0.32],

    night: [w * 0.81, h * 0.23],
  }[name] || [w * 0.5, h * 0.5];
  const radius = Math.hypot(max(x, w - x), max(y, h - y)) * 1.97;
  const r = max(1, radius * p);
  style.maskImage =
    name === "ink"
      ? 'url("assets/studio/wash.png")'
      : 'url("assets/studio/aperture.png")';
  style.maskSize = 2 * r + "px " + 2 * r + "px";
  style.maskPosition = x - r + "px " + (y - r) + "px";
}
function setMask(node, value) {
  const style = node.style;
  if (style.maskSize) {
    style.maskSize = "";
    style.maskPosition = "";
    style.maskRepeat = "";
  }
  style.maskImage = value;
}
export function compose(s, top, tail, still) {
  const { frame, copy, el, paragraphs, frameH, name } = s;
  if (!frame) return;
  const enter = still ? 0 : clamp(top / innerHeight);
  const exit = still
    ? 0
    : clamp(-(tail + max(0, frameH - innerHeight)) / innerHeight);
  // The longer chapters flow natively past the lens. Pin only the
  // illustration in the pull request list, leaving every link reachable.
  const paper = name === "ink";
  const full =
    (frameH <= innerHeight + 3 || name === "night") && name !== "tree";
  const amount = smooth(1 - enter);
  if (name === "night")
    el.style.setProperty("--sunrise", smooth(exit * 1.12).toFixed(3));
  const entering = enter > 0;
  const leave = exit > 0;
  const incoming = full ? -top : -top * (1 - enter) * 0.64;
  const outgoing =
    name === "night" ? 0 : full ? -tail : exit * innerHeight * 0.71;
  const dy = entering ? incoming : leave ? outgoing : 0;
  frame.style.transform = dy ? `translate3d(0,${dy}px,0)` : "";
  if (entering && full) {
    reveal(s, amount);
    frame.style.opacity = String(smooth(amount * 7));
  } else {
    if (entering) {
      frame.style.maskImage = 'url("assets/studio/feather.png")';
      frame.style.maskRepeat = "no-repeat";
      const edge = enter * (1 - enter) * innerHeight * 1.48;
      const span = max(frameH * 1.3, edge * 5);
      frame.style.maskSize = "100% " + span + "px";
      frame.style.maskPosition = "0 " + (edge - 0.2 * span) + "px";
    } else setMask(frame, "");
    frame.style.opacity = "";
  }
  frame.style.pointerEvents =
    enter > 0.5 || (exit > 0.5 && name !== "night") ? "none" : "";
  if (paper) {
    // During the approach the entire moving mountain is revealed. It
    // becomes a sticky background when the first repository meets it.
    s.scene.style.backgroundColor = entering ? "transparent" : "";
  }
  const zoom =
    1 +
    (name === "coast" ? 0.17 : 0.093) * enter +
    (name === "night" ? 0 : 0.14) * exit;
  el.style.transform = entering || leave ? `scale(${zoom})` : "";
  if (copy) {
    const opacity =
      (1 - smooth((enter - 0.08) * 2.4)) *
      (1 - smooth(exit * (name === "night" ? 1.13 : 2.3)));
    copy.style.opacity = still ? "" : String(opacity);
    copy.style.transform =
      entering || leave
        ? `translate3d(0,${(enter - exit) * frameH * 0.143}px,0)`
        : "";
    if (s.strip)
      s.strip.style.opacity = String(
        (1 - smooth(enter * 3)) * (1 - smooth(exit * 4)),
      );
  }
  if (paragraphs.length) {
    const p = s.progress > 0.42 ? 1 : 0;
    s.sources.style.translate = still
      ? ""
      : "0 " + (p ? min(-s.offset, 0) : min(s.offset, 0)) + "px";
    paragraphs[0].style.opacity = still ? "" : String(1 - p);
    paragraphs[1].style.opacity = still ? "" : String(p);
    paragraphs[0].style.translate = still ? "" : `0 ${-p * 20}px`;
    paragraphs[1].style.translate = still ? "" : `0 ${(1 - p) * 20}px`;
  }
}
