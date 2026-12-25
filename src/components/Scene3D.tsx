"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import SceneGuard from "./SceneGuard";

export type SceneState = { still: boolean; active: boolean; onLost: () => void };

/**
 * A box for a 3D scene. The scene exists only while it is near the screen, so a phone never runs them all at once.
 * Without WebGL it shows public/work/<slug>.jpg.
 */
export default function Scene3D({ slug, label, className, children }: { slug: string; label: string; className: string; children: (state: SceneState) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const near = useInView(box, { margin: "400px" });
  const active = useInView(box);
  const still = !!useReducedMotion();
  const [webgl, setWebgl] = useState(true);
  useEffect(() => setWebgl(!!document.createElement("canvas").getContext("webgl2")), []);
  return (
    <div ref={box} role="img" aria-label={label} data-scene={slug} className={`relative ${className}`}>
      {near && (
        <SceneGuard slug={slug} lost={!webgl}>
          {children({ still, active, onLost: () => setWebgl(false) })}
        </SceneGuard>
      )}
    </div>
  );
}
