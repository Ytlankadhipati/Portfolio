import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fades + slides children of a container upward as they enter the viewport,
 * with a stagger between each child. Returns the ScrollTrigger instance
 * context so callers can revert() it on unmount.
 */
export function staggerReveal(selector, options = {}) {
  const {
    y = 60,
    duration = 1,
    stagger = 0.12,
    start = "top 82%",
    scope = document,
  } = options;

  const ctx = gsap.context(() => {
    const targets = gsap.utils.toArray(selector, scope);
    targets.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          ease: "power3.out",
          stagger,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, scope);

  return ctx;
}

export { gsap, ScrollTrigger };
