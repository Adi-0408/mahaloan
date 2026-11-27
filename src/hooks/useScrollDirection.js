import { useEffect, useState } from "react";

let currentDirection = "down";
const listeners = new Set();
let initialized = false;
let lastY = 0;

function ensureListener() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  lastY = window.scrollY || 0;

  const handleScroll = () => {
    const y = window.scrollY || 0;
    const delta = y - lastY;
    if (Math.abs(delta) > 2) {
      const nextDir = delta > 0 ? "down" : "up";
      lastY = y;
      if (nextDir !== currentDirection) {
        currentDirection = nextDir;
        listeners.forEach((cb) => cb(currentDirection));
      }
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
}

/**
 * Returns the live vertical scroll direction ("down" | "up") using a shared listener.
 */
export function useScrollDirection() {
  const [direction, setDirection] = useState(currentDirection);

  useEffect(() => {
    ensureListener();
    setDirection(currentDirection);
    listeners.add(setDirection);
    return () => {
      listeners.delete(setDirection);
    };
  }, []);

  return direction;
}
