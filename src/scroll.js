import Lenis from "lenis";
export function navigation(wake) {
  let lenis;
  // Keep touch, browser history and nested dialogs native.
  function reset() {
    lenis?.destroy();
    lenis = null;
    if (document.documentElement.classList.contains("still")) return;
    lenis = new Lenis({
      lerp: 0.105,
      syncTouch: false,
      stopInertiaOnNavigate: true,
      prevent: (node) => node.nodeName === "DIALOG",
    });
    lenis.on("virtual-scroll", () => wake());
    lenis.raf(1);
  }
  reset();
  addEventListener("motionchange", reset);
  function stop() {
    dispatchEvent(new Event("cancellaunch"));
    if (lenis?.isScrolling === "smooth") lenis.reset();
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
    wake();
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
    wake();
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

  // Advance before sampling scrollY for the scene. Feed only foreground
  // time to Lenis so a suspended tab cannot finish a gesture in one frame.
  return (dt) => {
    if (!lenis?.isAnimating) return false;
    // A native jump (focus, history, or scrollIntoView) wins even on the
    // last interpolated frame. Allow subpixel rounding at fractional zoom.
    if (Math.abs(lenis.animatedScroll - window.scrollY) > 1.5) {
      lenis.reset();
      return false;
    }
    lenis.raf(lenis.time + dt);
    return true;
  };
}
