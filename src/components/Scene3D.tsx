"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { getImageProps } from "next/image";
import { useInView, useReducedMotion } from "@/lib/view";

export type SceneState = { still: boolean; active: boolean; onReady: () => void; onLost: () => void };

let webgl: boolean | undefined;
function hasWebgl() {
  if (webgl === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    webgl = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl;
}

/** Scenes start one after another, in quiet moments, so starting one never holds up scrolling or typing. */
let queue = Promise.resolve();
const quietMoment = () =>
  (queue = queue.then(() => new Promise((go) => ("requestIdleCallback" in window ? requestIdleCallback(() => go(), { timeout: 2000 }) : setTimeout(go, 150)))));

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
  children: (state: SceneState) => ReactNode;
};

export default function Scene3D({ slug, narrow, label, className, fit = "contain", children }: Props) {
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

  const stop = () => {
    setReady(false);
    setStarted(false);
    webgl = false;
  };
  const picture = (name: string) => {
    const { props } = getImageProps({ src: `/work/${name}.jpg`, alt: "", fill: true, sizes: "(min-width: 1024px) 60vw, 100vw", priority: !!narrow });
    return props;
  };
  return (
    <div ref={box} role="img" aria-label={label} data-scene={slug} data-ready={ready} className={`relative ${className}`}>
      <picture>
        {narrow && <source media="(max-width: 1023px)" srcSet={picture(narrow).srcSet} sizes="100vw" />}
        <img {...picture(slug)} alt="" className={`${fit === "cover" ? "object-cover" : "object-contain"} transition-opacity duration-300 ${ready ? "opacity-0" : ""}`} />
      </picture>
      {started && (
        <div className={`absolute inset-0 transition-opacity duration-300 ${ready ? "" : "opacity-0"}`}>
          <Guard onFail={stop}>{children({ still, active, onReady: () => setReady(true), onLost: stop })}</Guard>
        </div>
      )}
    </div>
  );
}
