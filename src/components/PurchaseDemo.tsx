"use client";

import dynamic from "next/dynamic";
import { Pause, Play } from "lucide-react";
import Scene3D from "./Scene3D";
import { Button } from "./ui/button";
import { useSteps } from "./useSteps";

const PurchaseModel = dynamic(() => import("./model/PurchaseModel"), { ssr: false });

const steps = [
  ["Vendor", "The company keeps its suppliers and their details in one place."],
  ["Requisition", "A team asks for what it needs."],
  ["Approval", "The right person says yes before any money is spent."],
  ["Purchase order", "The order goes out to the vendor."],
  ["Goods receipt", "The team records what actually arrived."],
  ["Invoice", "The vendor's bill is recorded against the purchase."],
];

/** The six ProcureZen modules as a 3D line that one purchase travels along. */
export default function PurchaseDemo({ caption }: { caption?: string }) {
  const { step, pick, playing, toggle, box } = useSteps(steps.length, 2800);

  return (
    <>
      <div ref={box}>
        <Scene3D
          slug="line-wide"
          narrow="line-narrow"
          label="A purchase moving along six stations, from vendor to invoice"
          className="h-[38svh] min-h-72 lg:h-[42svh]"
        >
          {(state) => <PurchaseModel step={step} {...state} />}
        </Scene3D>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <ol className="grid grid-cols-3 gap-x-4 lg:grid-cols-6">
          {steps.map(([name], i) => (
            <li key={name}>
              <button
                type="button"
                aria-current={i === step ? "step" : undefined}
                onClick={() => pick(i)}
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
            {caption && <p className="mt-2 max-w-3xl text-muted-foreground text-pretty">{caption}</p>}
          </div>
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 bg-transparent motion-reduce:hidden"
            aria-label={playing ? "Pause the model" : "Play the model"}
            onClick={toggle}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
        </div>
      </div>
    </>
  );
}
