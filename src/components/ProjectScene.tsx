"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Project } from "./projects";
import Scene3D from "./Scene3D";
import { Button } from "./ui/button";

const SceneCanvas = dynamic(() => import("./model/SceneCanvas"), { ssr: false });

type Props = { slug: Exclude<Project["slug"], "procurezen">; name: string; caption: string };

/** The project's 3D scene. Browsers without WebGL keep the still picture. */
export default function ProjectScene({ slug, name, caption }: Props) {
  const [playing, setPlaying] = useState(true);

  return (
    <figure>
      <Scene3D slug={slug} label={caption} className="h-[46svh] min-h-80 lg:h-[62svh]">
        {(state) => <SceneCanvas slug={slug} {...state} active={state.active && playing} />}
      </Scene3D>
      <figcaption className="mx-auto flex max-w-7xl items-start justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <span>
          <span className="block text-xl text-pretty">{caption}</span>
          <span className="mt-1 block text-muted-foreground">3D illustration of {name}, with example data.</span>
        </span>
        <Button
          variant="outline"
          size="icon"
          className="shrink-0 bg-transparent motion-reduce:hidden"
          aria-label={playing ? "Pause the animation" : "Play the animation"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </Button>
      </figcaption>
    </figure>
  );
}
