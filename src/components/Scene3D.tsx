"use client";

import { Component, createContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getImageProps } from "next/image";
import { useInView, useReducedMotion } from "@/lib/view";

export type SceneState = { still: boolean; onReady: () => void; onLost: () => void };

/** True while the scene is ready and on screen. It draws nothing at any other time. */
export const Running = createContext(false);

let webgl: boolean | undefined;
function hasWebgl() {
  if (webgl === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    webgl = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl;
}

let moved = 0;
const loaded = () => new Promise<unknown>((go) => (document.readyState === "complete" ? go(0) : addEventListener("load", go, { once: true })));
/** Waits until nobody has scrolled or touched the page for a moment, so a starting scene is never felt. */
const calm = () =>
  new Promise<void>((go) => {
    const look = () => {
      const wait = moved + 350 - performance.now();
      if (wait > 0) setTimeout(look, wait);
      else if ("requestIdleCallback" in window) requestIdleCallback(() => go(), { timeout: 1500 });
      else go();
    };
    look();
  });

/** Scenes start one after another, once the page has loaded and is at rest. */
let queue: Promise<unknown> | undefined;
function quietMoment() {
  if (!queue) {
    const note = () => (moved = performance.now());
    for (const name of ["scroll", "touchstart", "touchmove"]) addEventListener(name, note, { passive: true });
    queue = loaded();
  }
  return (queue = queue.then(calm));
}

class Guard extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type Props = {
  /** public/work/<slug>.jpg is shown until the scene is ready, and stays when 3D cannot run. */
  slug: string;
  /** For the first screen: a different picture below 1024px wide, and it is fetched without waiting. */
  narrow?: string;
  label: string;
  className: string;
  fit?: "cover" | "contain";
  paused?: boolean;
  children: (state: SceneState) => ReactNode;
};

export default function Scene3D({ slug, narrow, label, className, fit = "contain", paused = false, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const near = useInView(box, "900px");
  const active = useInView(box);
  const still = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!near || started) return;
    let gone = false;
    quietMoment().then(() => !gone && hasWebgl() && setStarted(true));
    return () => {
      gone = true;
    };
  }, [near, started]);

  // Kept between renders, so scrolling past a scene does not rebuild it.
  const scene = useMemo(() => {
    if (!started) return null;
    const stop = () => {
      setReady(false);
      setStarted(false);
      webgl = false;
    };
    return <Guard onFail={stop}>{children({ still, onReady: () => setReady(true), onLost: stop })}</Guard>;
  }, [started, still, children]);

  const picture = (name: string) => {
    const { props } = getImageProps({ src: `/work/${name}.jpg`, alt: "", fill: true, sizes: narrow ? "100vw" : "(min-width: 1024px) 60vw, 100vw", priority: !!narrow });
    return props;
  };
  return (
    <div ref={box} role="img" aria-label={label} data-scene={slug} data-ready={ready} className={`relative ${className}`}>
      <picture>
        {narrow && <source media="(max-width: 1023px)" srcSet={picture(narrow).srcSet} sizes="100vw" />}
        <img {...picture(slug)} alt="" className={`${fit === "cover" ? "object-cover" : "object-contain"} transition-opacity duration-300 ${ready ? "opacity-0" : ""}`} />
      </picture>
      <Running.Provider value={active && ready && !paused}>
        <div className={`absolute inset-0 transition-opacity duration-300 ${ready ? "" : "opacity-0"}`}>{scene}</div>
      </Running.Provider>
    </div>
  );
}
