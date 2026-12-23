import Lenis from "lenis";
export function navigation() {
  let lenis;
  // Keep touch, browser history and nested dialogs native.
  function reset() {
    lenis?.destroy();
    lenis = null;
    if (document.documentElement.classList.contains("still")) return;
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.105,
      syncTouch: false,
      stopInertiaOnNavigate: true,
      prevent: (node) => node.nodeName === "DIALOG",
    });
  }
  reset();
  addEventListener("motionchange", reset);
  function stop() {
    if (lenis?.isScrolling === "smooth")
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
  }
  for (const event of ["pointerdown", "keydown", "popstate"])
    addEventListener(event, stop, { passive: true, capture: true });
  // A shortcut travels along the same path as a wheel gesture. The
  // document still owns position and users can interrupt the trip.
  addEventListener("seekproject", (e) => {
    if (!lenis) return;
    e.preventDefault();
    const { top, height } = e.detail.getBoundingClientRect();
    const delta = top + (height - innerHeight) / 2;
    lenis.scrollTo(scrollY + delta, {
      duration: Math.min(1.65, 0.44 + (0.34 * Math.abs(delta)) / innerHeight),
      easing: (x) => x * x * (3 - 2 * x),
    });
  });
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
      duration: Math.min(1.42, 0.52 + (0.19 * distance) / innerHeight),
      easing: (x) => x * x * (3 - 2 * x),
      onComplete: () => {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      },
    });
  });
}
