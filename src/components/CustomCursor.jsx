import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;

    const handleMove = (e) => {
      gsap.set(dot, { x: e.clientX, y: e.clientY });
      ringX = e.clientX;
      ringY = e.clientY;
    };

    const ticker = gsap.ticker.add(() => {
      const currentX = gsap.getProperty(ring, "x") || ringX;
      const currentY = gsap.getProperty(ring, "y") || ringY;
      gsap.set(ring, {
        x: gsap.utils.interpolate(currentX, ringX, 0.18),
        y: gsap.utils.interpolate(currentY, ringY, 0.18),
      });
    });

    // Event delegation so newly-mounted elements (e.g. after the loader
    // finishes and the rest of the page mounts) are picked up automatically.
    const handleOver = (e) => {
      if (e.target.closest("a, button, [data-cursor='hover']")) {
        ring.classList.add("hovering");
      }
    };
    const handleOut = (e) => {
      if (e.target.closest("a, button, [data-cursor='hover']")) {
        ring.classList.remove("hovering");
      }
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
      gsap.ticker.remove(ticker);
    };
  }, []);

  return (
    <div className="hidden md:block">
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
}
