"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Box, C, ramp, useDrawing, useLoop, type Draw, type V3 } from "./kit";
import type { SceneState } from "../Scene3D";
import Stage from "./Stage";

const SECONDS = 9;
const POSE = 0.8;

type Word = [text: string, color: string];
const W = "#e8eeeb";
const KEY = "#7fd6b4";
const TYPE = "#e3c27a";
const CALL = "#9cc4ee";
const lines: Word[][] = [
  [["[HttpPost(", W], ['"orders"', TYPE], [")]", W]],
  [["public async ", KEY], ["Task", CALL], [" Create(", W], ["Order", CALL], [" order)", W]],
  [["{", W]],
  [["  await ", KEY], ["orders.Save(order);", W]],
  [["  await ", KEY], ["stock.Reduce(order.Items);", W]],
  [["  await ", KEY], ["email.Confirm(order);", W]],
  [["}", W]],
];

const drawLine =
  (words: Word[]): Draw =>
  (ctx, _w, h) => {
    ctx.font = `500 ${h * 0.62}px ui-monospace, Consolas, monospace`;
    ctx.textBaseline = "middle";
    let x = 0;
    for (const [text, color] of words) {
      ctx.fillStyle = color;
      ctx.fillText(text, x, h / 2);
      x += ctx.measureText(text).width;
    }
  };
const drawn = lines.map(drawLine);

const label =
  (text: string, color: string, background: string, weight = 600): Draw =>
  (ctx, w, h) => {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = color;
    ctx.font = `${weight} ${h * 0.5}px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textBaseline = "middle";
    ctx.fillText(text, h * 0.4, h / 2);
  };

/** One line of code, revealed from the left as if typed. */
function Line({ draw, at, from, to, still }: { draw: Draw; at: V3; from: number; to: number; still: boolean }) {
  const width = 3.3;
  const texture = useDrawing(draw, 1024, 74);
  const mesh = useRef<THREE.Mesh>(null);
  useLoop(SECONDS, still, POSE, (t) => {
    const k = Math.max(0.001, THREE.MathUtils.clamp((t - from) / (to - from), 0, 1) * (1 - ramp(t, 0.94, 0.98)));
    texture.repeat.x = k;
    if (!mesh.current) return;
    mesh.current.scale.x = k;
    mesh.current.position.x = at[0] - (width * (1 - k)) / 2;
  });
  return (
    <mesh ref={mesh} position={at}>
      <planeGeometry args={[width, 0.24]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
}

const cards: { draw: Draw; size: [number, number]; at: V3; when: number }[] = [
  { draw: label("New order", "#ffffff", "#0f7a58"), size: [2.3, 0.4], at: [0, 1.02, 0.08], when: 0.26 },
  { draw: label("Order saved", "#10201b", "#dcefe6"), size: [2.3, 0.44], at: [0, 0.44, 0.08], when: 0.42 },
  { draw: label("Stock updated", "#10201b", "#dcefe6"), size: [2.3, 0.44], at: [0, -0.12, 0.08], when: 0.58 },
  { draw: label("Customer emailed", "#10201b", "#dcefe6"), size: [2.3, 0.44], at: [0, -0.68, 0.08], when: 0.74 },
];

/** A piece of the screen that flies out of the code when its line is finished. */
function Card({ draw, size, at, when, still }: (typeof cards)[number] & { still: boolean }) {
  const texture = useDrawing(draw, 768, Math.round((768 * size[1]) / size[0]));
  const ref = useRef<THREE.Group>(null);
  useLoop(SECONDS, still, POSE, (t) => {
    if (!ref.current) return;
    const k = ramp(t, when, when + 0.07) * (1 - ramp(t, 0.94, 0.98));
    ref.current.position.set(at[0] - 2.6 * (1 - k), at[1], at[2] + Math.sin(k * Math.PI) * 1.1);
    ref.current.rotation.y = -0.9 * (1 - k);
    ref.current.scale.setScalar(Math.max(0.001, k));
  });
  return (
    <group ref={ref}>
      <Box size={[size[0], size[1], 0.06]} color="#ffffff" r={0.02} />
      <mesh position={[0, 0, 0.032]}>
        <planeGeometry args={[size[0] - 0.05, size[1] - 0.05]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Keyboard({ still }: { still: boolean }) {
  const keys = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const typing = !still && (t / SECONDS + 0.15) % 1 < 0.72;
    const pressed = Math.floor(t * 9);
    keys.current.forEach((k, i) => {
      if (k) k.position.y = THREE.MathUtils.lerp(k.position.y, typing && (pressed * 7) % 36 === i ? 0.09 : 0.15, 0.5);
    });
  });
  return (
    <group position={[-1.7, 0, 1.75]} rotation={[0, 0.16, 0]}>
      <Box at={[0, 0.06, 0]} size={[3.3, 0.12, 1.2]} color={C.steel} metal={0.5} rough={0.4} r={0.05} />
      {Array.from({ length: 36 }, (_, i) => (
        <group key={i} ref={(g) => void (keys.current[i] = g)} position={[-1.43 + (i % 12) * 0.26, 0.15, -0.36 + Math.floor(i / 12) * 0.27]}>
          <Box size={[0.22, 0.1, 0.22]} color={i === 23 ? C.green : "#f6f7f6"} rough={0.6} r={0.03} />
        </group>
      ))}
      <Box at={[0, 0.15, 0.45]} size={[1.5, 0.1, 0.2]} color="#f6f7f6" rough={0.6} r={0.03} />
    </group>
  );
}

/** Code on the left turns into a working screen on the right. */
export default function CodeModel(state: SceneState) {
  const { still } = state;
  return (
    <Stage {...state} floor={false} width={8.6} height={3.9} look={1.45}>
      <group position={[-1.75, 1.75, 0]} rotation={[-0.06, 0.2, 0]}>
        <Box size={[3.9, 2.65, 0.12]} color="#14211d" rough={0.5} r={0.05} />
        <Box at={[0, 1.18, 0.062]} size={[3.86, 0.26, 0.02]} color="#22332d" r={0.009} />
        {["#e0705c", "#e3c27a", "#5fbf95"].map((color, i) => (
          <mesh key={color} position={[-1.75 + i * 0.17, 1.18, 0.08]}>
            <sphereGeometry args={[0.05, 20, 16]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}
        {drawn.map((draw, i) => (
          <Line key={i} draw={draw} at={[-0.05, 0.82 - i * 0.315, 0.075]} from={0.04 + i * 0.1} to={0.13 + i * 0.1} still={still} />
        ))}
      </group>
      <group position={[2.25, 1.7, 0.1]} rotation={[-0.06, -0.24, 0]}>
        <Box size={[2.75, 2.75, 0.1]} color="#ffffff" rough={0.5} r={0.05} />
        {cards.map((card) => (
          <Card key={card.when} {...card} still={still} />
        ))}
        <Box at={[0, -1.14, 0.06]} size={[2.3, 0.05, 0.02]} color="#dbe2de" r={0.009} />
      </group>
      <Keyboard still={still} />
    </Stage>
  );
}
