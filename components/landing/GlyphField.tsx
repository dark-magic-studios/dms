"use client";

import { useEffect, useRef } from "react";
import { startGlyphField, type Station } from "@/lib/glyph-field";

/**
 * Fixed canvas behind the text. Finds every `[data-logo]` slot on the page and
 * moves one set of characters between them. Without WebGL, or with reduced
 * motion, it does nothing and the plain logos stay on screen.
 */
const GlyphField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let controller: AbortController | undefined;
    let stop: (() => void) | undefined;

    const halt = () => {
      controller?.abort();
      stop?.();
      stop = undefined;
      root.classList.remove("has-glyphs", "no-glyphs");
    };

    const start = async () => {
      halt();
      if (reduced.matches) return;
      const current = new AbortController();
      controller = current;
      const stations: Station[] = Array.from(
        document.querySelectorAll<HTMLElement>("[data-logo]"),
        (slot) => ({
          slot,
          src: slot.dataset.logo ?? "",
          scene: slot.closest<HTMLElement>("[data-scene]") ?? slot,
          solidity: Number(slot.dataset.solidity ?? 1),
          threshold: Number(slot.dataset.threshold ?? 0),
        }),
      );
      try {
        const cleanup = await startGlyphField(
          canvas,
          stations,
          () => root.classList.add("has-glyphs"),
          current.signal,
        );
        if (current.signal.aborted) cleanup();
        else stop = cleanup;
      } catch (error) {
        root.classList.add("no-glyphs");
        console.warn("Glyph field unavailable, showing plain logos.", error);
      }
    };

    void start();
    const onLost = (event: Event) => {
      event.preventDefault();
      halt();
    };
    const onRestored = () => void start();
    reduced.addEventListener("change", start);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    return () => {
      reduced.removeEventListener("change", start);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      halt();
    };
  }, []);

  return <canvas ref={canvasRef} className="glyph-field" aria-hidden="true" />;
};

export default GlyphField;
