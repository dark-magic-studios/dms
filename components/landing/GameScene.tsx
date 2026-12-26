"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import LogoSlot from "@/components/landing/LogoSlot";
import ProductLabel from "@/components/landing/ProductLabel";
import { BOOKER_BLITZ } from "@/lib/products";

/** The one bright room: an arena that opens up in the dark as you arrive. */
const GameScene = () => {
  const sceneRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top } = scene.getBoundingClientRect();
      // Starts opening while the room is still arriving.
      const progress = (window.innerHeight * 0.45 - top) / (window.innerHeight * 1.05);
      scene.style.setProperty("--open", Math.min(1, Math.max(0, progress)).toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <article
      className="game"
      id={BOOKER_BLITZ.slug}
      aria-labelledby={`${BOOKER_BLITZ.slug}-name`}
      ref={sceneRef}
    >
      <div className="game__act" data-scene>
        <div className="game__arena" aria-hidden="true">
          <Image src="/booker-blitz/arena.webp" alt="" fill sizes="100vw" />
        </div>
        <div className="game__stage">
          <LogoSlot
            src={BOOKER_BLITZ.logo}
            alt="Booker Blitz logo"
            solidity={BOOKER_BLITZ.solidity}
            threshold={BOOKER_BLITZ.threshold}
          />
          <ProductLabel product={BOOKER_BLITZ} />
        </div>
      </div>
      <figure className="game__shot">
        <Image
          src="/booker-blitz/gorilla-position.webp"
          alt="The Gorilla Position screen, with controls to change the outcome, call the finisher or send someone in to interfere"
          width={1600}
          height={900}
          sizes="(max-width: 860px) 100vw, 70vw"
        />
        <figcaption>Gorilla Position, mid-match. You can still change the finish.</figcaption>
      </figure>
    </article>
  );
};

export default GameScene;
