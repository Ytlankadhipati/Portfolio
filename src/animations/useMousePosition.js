import { useEffect, useState } from "react";

/**
 * Tracks raw viewport mouse position.
 * Returns { x, y } in pixels. Falls back gracefully on touch devices.
 */
export default function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return position;
}
