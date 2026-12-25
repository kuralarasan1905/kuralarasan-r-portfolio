"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import SceneGuard from "./SceneGuard";
import { Button } from "./ui/button";
import { useSteps } from "./useSteps";

const BuilderModel = dynamic(() => import("./model/BuilderModel"), { ssr: false });

const steps = [
  ["Requirements", "You explain the work in your own words. I write down what the software must do, and we agree on it before I build."],
  ["Development", "You see working screens as they are ready. Sign-in and access by role are built in from the start."],
  ["Deployment", "I put it on a live server with Docker and Nginx, on DigitalOcean or the cloud you already use."],
  ["Support", "I stay after launch: I fix what breaks, tune what is slow and add what you need next."],
];

/** The four stages of a project, acted out by a 3D drawing of the person who does them. */
export default function BuilderDemo() {
  const [lost, setLost] = useState(false);
  const { step, pick, playing, toggle, still, box, inView } = useSteps(steps.length, 5000);
  // The model is only downloaded when the visitor gets close to it.
  const near = useInView(box, { margin: "600px", once: true });

  return (
    <div className="mt-16 grid items-center gap-x-12 gap-y-8 lg:grid-cols-[1.5fr_1fr]">
      <figure>
        <div
          ref={box}
          role="img"
          aria-label="3D drawing of Kuralarasan at a desk, working through the four steps"
          className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#dfe8e3] lg:aspect-[3/2]"
        >
          {near && (
            <SceneGuard slug="builder" lost={lost}>
              <BuilderModel step={step} still={still} active={inView} onLost={() => setLost(true)} />
            </SceneGuard>
          )}
        </div>
        <figcaption className="mt-3 flex items-center justify-between gap-6 text-white/80">
          A drawing of me at work, with example screens.
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 border-white/40 bg-transparent text-white motion-reduce:hidden"
            aria-label={playing ? "Pause the steps" : "Play the steps"}
            onClick={toggle}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
        </figcaption>
      </figure>
      <ol>
        {steps.map(([name, text], i) => (
          <li key={name}>
            <button
              type="button"
              aria-current={i === step ? "step" : undefined}
              onClick={() => pick(i)}
              className={`w-full border-t-2 py-5 text-left transition-colors ${i === step ? "border-[#5fd3a8]" : "border-white/20 hover:border-white/50"}`}
            >
              <span className={`block text-2xl font-semibold tracking-tight ${i === step ? "text-[#8fe3c2]" : ""}`}>{name}</span>
              <span className="mt-2 block text-white/80 text-pretty">{text}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
