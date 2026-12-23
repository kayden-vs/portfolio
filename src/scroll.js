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
    dispatchEvent(new Event("cancellaunch"));
    if (lenis?.isScrolling === "smooth")
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
  }
  addEventListener("wheel", () => dispatchEvent(new Event("cancellaunch")), {
    passive: true,
  });
  for (const event of ["pointerdown", "keydown", "popstate"])
    addEventListener(event, stop, { passive: true, capture: true });
  // A shortcut travels along the same path as a wheel gesture. The
  // document still owns position and users can interrupt the trip.
  addEventListener("seekproject", (e) => {
    if (!lenis) return;
    e.preventDefault();
    const { top } = e.detail.getBoundingClientRect();
    const delta = top;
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
    if (!section?.matches("main section, .case")) return;
    e.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, "", link.hash);
    const distance = Math.abs(section.getBoundingClientRect().top);
    const returning = link.closest("footer") && section.id === "home";
    if (returning) dispatchEvent(new Event("launchkite"));
    lenis.scrollTo(section, {
      duration: returning
        ? 2.12
        : Math.min(1.42, 0.52 + (0.19 * distance) / innerHeight),
      easing: (x) => {
        const p = returning ? Math.max(0, (x - 0.19) / 0.81) : x;
        return p * p * (3 - 2 * p);
      },
      onComplete: () => {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      },
    });
  });
}
