import { useEffect } from "react";

/**
 * Plays the "smooth rise" on every [data-rise] element, in both scroll directions.
 * Scrolling down, elements come up from below; scrolling up, they settle from above.
 *
 * Two zones keep it steady: an element plays once it is inside the screen, and resets
 * only when it is well outside. The gap between them is wider than the rise distance,
 * so the animation's own movement can never push an element out and restart it.
 */
export function useRiseOnScroll() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motionReady = "";
    if (root.dataset.motion === undefined) return;

    let lastY = window.scrollY;
    let goingUp = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) goingUp = y < lastY;
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const enter = new IntersectionObserver(
      (entries) => {
        const arriving = entries.filter(
          (entry) => entry.intersectionRatio >= 0.1 && (entry.target as HTMLElement).dataset.in === undefined,
        );
        // Stagger follows the scroll: top to bottom going down, bottom to top going up.
        if (goingUp) arriving.reverse();
        arriving.forEach((entry, step) => {
          const el = entry.target as HTMLElement;
          el.style.setProperty("--rise-from", goingUp ? "calc(var(--rise-distance) * -1)" : "var(--rise-distance)");
          el.style.setProperty("--rise-delay", `${Math.min(step, 6) * 0.07}s`);
          el.dataset.in = "";
        });
      },
      // The top margin is the height of the sticky header.
      { threshold: [0, 0.1], rootMargin: "-66px 0px 0px 0px" },
    );

    const leave = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) delete (entry.target as HTMLElement).dataset.in;
        }
      },
      { rootMargin: "80px 0px 80px 0px" },
    );

    document.querySelectorAll<HTMLElement>("[data-rise]").forEach((el) => {
      enter.observe(el);
      leave.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      enter.disconnect();
      leave.disconnect();
    };
  }, []);
}
