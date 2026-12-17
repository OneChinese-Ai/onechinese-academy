"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mounts the WebGL hero artwork on top of a static picture (`children`).
 * The static picture is what search engines, no-JavaScript visitors and people who
 * ask for reduced motion see; everyone else gets it for a moment while three.js loads.
 */
export function Hero3D({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    // three.js is only downloaded here, after the page is interactive.
    import("./scene")
      .then(({ createHeroScene }) => {
        if (cancelled || !canvas.current) return;
        dispose = createHeroScene(canvas.current, () => setLive(true));
      })
      .catch(() => {
        /* no WebGL: the static picture stays */
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <>
      <div className={`transition-opacity duration-1000 ${live ? "opacity-0" : "opacity-100"}`}>{children}</div>
      <canvas
        ref={canvas}
        aria-hidden
        data-live={live}
        className={`absolute inset-0 size-full transition-opacity duration-[1800ms] ${live ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
