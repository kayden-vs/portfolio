import Lenis from "lenis";
export function navigation() {
  let lenis;
  // Run the scroll clock before the WebGL frame. Touch scrolling, browser
  // history and nested dialogs retain the browser's own scrolling.
  function reset() {
    lenis?.destroy();
    lenis = null;
    if (document.documentElement.classList.contains("still")) return;
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.116,
      syncTouch: false,
      stopInertiaOnNavigate: true,
      prevent: (node) =>
        node.nodeName === "DIALOG" || !!document.querySelector("dialog[open]"),
    });
  }
  reset();
  addEventListener("motionchange", reset);
  function stop() {
    if (lenis?.isScrolling === "smooth")
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
  }
  for (const event of ["pointerdown", "keydown", "popstate"])
    addEventListener(event, stop, { passive: true });
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!lenis || !link || e.metaKey || e.shiftKey || e.altKey || e.ctrlKey)
      return;
    const section = document.getElementById(link.hash.slice(1));
    if (!section?.matches("main section")) return;
    e.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, "", link.hash);
    const distance = Math.abs(section.getBoundingClientRect().top);
    lenis.scrollTo(section, {
      duration: Math.min(1.75, 0.74 + (0.215 * distance) / innerHeight),
      easing: (x) => x * x * (3 - 2 * x),
      onComplete: () => {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      },
    });
  });
}
