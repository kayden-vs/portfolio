import { clamp, mix, smooth, min, max } from "./graphics";

// The incoming and outgoing plates share screen space. Keep their focal
// points aligned while light, water, ink and sky reveal the next view.
function reveal(s, p) {
  const round = (x, y, feather) => {
    const radius = Math.hypot(max(x, s.w - x), max(y, s.frameH - y));
    const reach = mix(-feather, radius + feather, p);
    return `radial-gradient(circle at ${x}px ${y}px,#000 ${max(0, reach - feather)}px,transparent ${max(0, reach + feather)}px)`;
  };
  const field = (axis, f) => {
    const r = mix(-f, 100 + f, p);
    return `linear-gradient(${axis}deg,#000 ${r - f}%,transparent ${r + f}%)`;
  };
  switch (s.name) {
    case "coast":
      // The bright spot over the river is replaced by the lantern glass.
      return round(
        s.box.x + 1225 * s.box.k,
        s.frameH - s.h + s.box.y + 272 * s.box.k,
        s.w * 0.22,
      );
    case "orders":
      return field(12, 23);
    case "sky":
      return field(227, 32);
    case "ink":
      return round(s.w * 0.77, s.frameH * 0.32, s.w * 0.26);
    case "office":
      return field(286, 29);
    case "night":
      return round(s.w * 0.81, s.frameH * 0.23, s.w * 0.31);
    default:
      return field(0, 25);
  }
}
function setMask(node, value) {
  node.style.maskImage = value;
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
    setMask(frame, reveal(s, amount));
    frame.style.opacity = String(smooth(amount * 7));
  } else {
    setMask(
      frame,
      entering
        ? `linear-gradient(transparent,black ${enter * (1 - enter) * innerHeight * 1.48}px)`
        : "",
    );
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
