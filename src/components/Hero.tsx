"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { Button } from "./ui/button";

const PurchaseModel = dynamic(() => import("./model/PurchaseModel"), { ssr: false });

const steps = [
  ["Vendor", "The company keeps its suppliers and their details in one place."],
  ["Requisition", "A team asks for what it needs."],
  ["Approval", "The right person says yes before any money is spent."],
  ["Purchase order", "The order goes out to the vendor."],
  ["Goods receipt", "The team records what actually arrived."],
  ["Invoice", "The vendor's bill is recorded against the purchase."],
];

export default function Hero() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const still = !!useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box);
  const running = playing && inView && !still;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % steps.length), 2800);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <section id="home">
      <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-7 px-5 pt-10 sm:px-8 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:px-10 lg:pt-14">
        <h1 className="text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl">I build the software businesses run on</h1>
        <div>
          <p className="max-w-md text-lg text-pretty">
            Procurement, billing, online ordering and booking systems. I take them from the first requirement to a live
            server, and look after them once people use them.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" className="h-12 px-6 text-base" asChild>
              <a href="#contact">Discuss a project</a>
            </Button>
            <Button size="lg" variant="outline" className="h-12 border-foreground bg-transparent px-6 text-base" asChild>
              <a href="#work">See the work</a>
            </Button>
          </div>
        </div>
      </div>

      <div ref={box} aria-hidden="true" className="h-[38svh] min-h-72 lg:h-[42svh]">
        <PurchaseModel step={step} still={still} active={inView} />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
        <ol className="grid grid-cols-3 gap-x-4 lg:grid-cols-6">
          {steps.map(([name], i) => (
            <li key={name}>
              <button
                type="button"
                aria-current={i === step ? "step" : undefined}
                onClick={() => {
                  setStep(i);
                  setPlaying(false);
                }}
                className={`w-full border-t-2 py-3 text-left font-medium transition-colors ${
                  i === step ? "border-primary text-primary" : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {name}
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-3 flex items-start justify-between gap-6">
          <div>
            <p className="min-h-14 text-xl text-pretty sm:min-h-0">{steps[step][1]}</p>
            <p className="mt-2 max-w-3xl text-muted-foreground text-pretty">
              One purchase moving through ProcureZen, a procurement platform at Krya Solutions. I delivered these six
              modules.
            </p>
          </div>
          {!still && (
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 bg-transparent"
              aria-label={playing ? "Pause the model" : "Play the model"}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause /> : <Play />}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
