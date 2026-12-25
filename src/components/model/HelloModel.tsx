"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Box, C, Can } from "./kit";
import type { SceneState } from "../Scene3D";
import { Bubble, During, Person } from "./BuilderModel";
import { useNow } from "./Performance";
import Stage from "./Stage";

const WAVING = { current: 3 };

/** The visitor's message. It floats beside the avatar, and flies over once it is sent. */
function Letter({ sent, still }: { sent: boolean; still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }, dt) => {
    const g = ref.current;
    if (!g) return;
    const move = (from: number, to: number) => (still ? to : THREE.MathUtils.damp(from, to, 3, dt));
    g.position.x = move(g.position.x, sent ? 0.62 : 1.6);
    g.position.y = move(g.position.y, (sent ? 1.95 : 2.55) + (still ? 0 : Math.sin(clock.elapsedTime * 1.5) * 0.06));
    g.rotation.y = still ? -0.3 : -0.3 + Math.sin(clock.elapsedTime * 0.9) * 0.18;
  });
  return (
    <group ref={ref} position={[1.6, 2.55, 0.75]}>
      <Box size={[1, 0.66, 0.07]} color="#ffffff" r={0.03} />
      {[-1, 1].map((s) => (
        <Box key={s} at={[s * 0.235, 0.1, 0.045]} size={[0.58, 0.04, 0.02]} turn={[0, 0, s * 0.58]} color={C.green} r={0.009} />
      ))}
    </group>
  );
}

/** The avatar waves. When the form is sent, the letter reaches him and gets a tick. */
export default function HelloModel({ sent, ...state }: SceneState & { sent: boolean }) {
  const during = { now: useNow(sent ? 1 : 0), still: state.still };
  return (
    <Stage {...state} width={5.3} height={2.75} look={2.65}>
      <Person now={WAVING} still={state.still} />
      <Letter sent={sent} still={state.still} />
      <During {...during} steps={[0]} at={[-1.85, 3.2, 0.2]}>
        <group scale={0.75}>
          <Bubble color={C.green} lines={[0.95, 0.6]} tail={1} />
        </group>
      </During>
      <During {...during} steps={[1]} at={[1.55, 3, 0.4]}>
        <Can top={0.34} h={0.1} turn={[Math.PI / 2, 0, 0]} color={C.green} rough={0.4} />
        <Box at={[-0.09, -0.04, 0.07]} size={[0.2, 0.07, 0.03]} turn={[0, 0, -0.8]} color="#ffffff" r={0.014} />
        <Box at={[0.07, 0.03, 0.07]} size={[0.36, 0.07, 0.03]} turn={[0, 0, 0.85]} color="#ffffff" r={0.014} />
      </During>
    </Stage>
  );
}
