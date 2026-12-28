import { useEffect } from "react";

/**
 * Plays the "smooth rise" on every [data-rise] element, in both scroll directions.
 * Scrolling down, elements come up from below; scrolling up, they settle from above.
 * An element resets only once it is fully off screen, so nothing blinks in view.
 */
export function useRiseOnScroll() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motionReady = "";
    if (root.dataset.motion === undefined) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let step = 0;
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (!entry.isIntersecting) {
            delete el.dataset.in;
          } else if (el.dataset.in === undefined && entry.intersectionRatio >= 0.1) {
            const fromAbove = entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
            el.style.setProperty("--rise-from", fromAbove ? "calc(var(--rise-distance) * -1)" : "var(--rise-distance)");
            el.style.setProperty("--rise-delay", `${Math.min(step++, 6) * 0.07}s`);
            el.dataset.in = "";
          }
        }
      },
      // The top margin is the height of the sticky header.
      { threshold: [0, 0.1], rootMargin: "-66px 0px 0px 0px" },
    );

    document.querySelectorAll<HTMLElement>("[data-rise]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
