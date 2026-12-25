"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import type { Project } from "./projects";
import SceneGuard from "./SceneGuard";
import { Button } from "./ui/button";

const SceneCanvas = dynamic(() => import("./model/SceneCanvas"), { ssr: false });

type Props = { slug: Exclude<Project["slug"], "procurezen">; name: string; caption: string };

/** The project's 3D scene. Browsers without WebGL get the still picture instead. */
export default function ProjectScene({ slug, name, caption }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box);
  const still = !!useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => setWebgl(!!document.createElement("canvas").getContext("webgl2")), []);

  return (
    <figure>
      <div ref={box} data-scene role="img" aria-label={caption} className="relative h-[46svh] min-h-80 lg:h-[62svh]">
        <SceneGuard slug={slug} lost={webgl === false}>
          {webgl && <SceneCanvas slug={slug} still={still} active={inView && playing} onLost={() => setWebgl(false)} />}
        </SceneGuard>
      </div>
      <figcaption className="mx-auto flex max-w-7xl items-start justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <span>
          <span className="block text-xl text-pretty">{caption}</span>
          <span className="mt-1 block text-muted-foreground">
            3D illustration of {name}, with example data.
          </span>
        </span>
        {webgl && !still && (
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 bg-transparent"
            aria-label={playing ? "Pause the animation" : "Play the animation"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
        )}
      </figcaption>
    </figure>
  );
}
