import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/** Steps that move on by themselves while on screen, until the visitor picks one. */
export function useSteps(count: number, ms: number) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const still = !!useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box);
  const running = playing && inView && !still;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => clearInterval(timer);
  }, [running, count, ms]);

  const pick = (i: number) => {
    setStep(i);
    setPlaying(false);
  };
  return { step, pick, playing, toggle: () => setPlaying(!playing), still, box, inView };
}
