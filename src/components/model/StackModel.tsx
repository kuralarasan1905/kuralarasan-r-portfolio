"use client";

import { useRef } from "react";
import * as THREE from "three";
import { Box, C, Can, Mat, useDrawing, useLoop, type Draw } from "./kit";
import type { SceneState } from "../Scene3D";
import { Baked } from "./Performance";
import Stage from "./Stage";

const SECONDS = 8;
const POSE = 0.12;
const GAP = 1.2;

const name =
  (text: string): Draw =>
  (ctx, w, h) => {
    ctx.fillStyle = "#ffffff";
    ctx.font = `600 ${h * 0.62}px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2);
  };
const names = ["Live server", "Data", "Business rules", "Screens people use"].map(name);

function Gear({ at, size, speed, still, color }: { at: [number, number, number]; size: number; speed: number; still: boolean; color: string }) {
  const ref = useRef<THREE.Group>(null);
  useLoop(SECONDS, still, POSE, (_, time) => {
    if (ref.current) ref.current.rotation.y = time * speed;
  });
  return (
    <group ref={ref} userData={{ live: true }} position={at}>
      <Baked>
        <Can top={size} h={0.16} color={color} metal={0.4} rough={0.4} />
        <Can at={[0, 0.03, 0]} top={size * 0.35} h={0.17} color={C.paper} />
        {Array.from({ length: 10 }, (_, i) => (
          <Box
            key={i}
            at={[Math.cos(i * 0.628) * size, 0, Math.sin(i * 0.628) * size]}
            size={[size * 0.34, 0.16, size * 0.3]}
            turn={[0, -i * 0.628, 0]}
            color={color}
            metal={0.4}
            rough={0.4}
            r={0.02}
          />
        ))}
      </Baked>
    </group>
  );
}

/** One layer of the system. It lights up while the request is passing through it. */
function Layer({ index, draw, still, children }: { index: number; draw: Draw; still: boolean; children: React.ReactNode }) {
  const slab = useRef<THREE.MeshStandardMaterial>(null);
  const texture = useDrawing(draw, 1024, 96);
  const y = index * GAP;
  useLoop(SECONDS, still, POSE, (t) => {
    const near = Math.max(0, 1 - Math.abs(height(t) - y - 0.4) / 0.75);
    slab.current?.color.set("#1d3f34").lerp(new THREE.Color("#12a074"), near);
  });
  return (
    <group position={[0, y, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.12, 0]}>
        <boxGeometry args={[3.3, 0.24, 2.1]} />
        <meshStandardMaterial ref={slab} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.12, 1.056]}>
        <planeGeometry args={[2.9, 0.272]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
      <group position={[0, 0.24, 0]}>
        <Baked>{children}</Baked>
      </group>
    </group>
  );
}

/** The request goes down through every layer, then the answer comes back up. */
const height = (t: number) => 0.4 + 3 * GAP * (0.5 + 0.5 * Math.cos(t * Math.PI * 2));

function Request({ still }: { still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useLoop(SECONDS, still, POSE, (t, time) => {
    if (!ref.current) return;
    ref.current.position.y = height(t);
    ref.current.rotation.y = time * 1.5;
  });
  return (
    <group ref={ref} position={[1.95, 0, 0.75]}>
      <mesh castShadow>
        <octahedronGeometry args={[0.2]} />
        <meshStandardMaterial color={C.gold} roughness={0.25} metalness={0.5} />
      </mesh>
    </group>
  );
}

export default function StackModel(state: SceneState) {
  const { still } = state;
  return (
    <Stage {...state} floor={false} width={4.9} height={5.1} look={2.1}>
      <group rotation={[0, -0.42, 0]}>
        <Can at={[1.95, 2.05, 0.75]} top={0.018} h={3.9} color="#9db0a8" />
        <Request still={still} />
        <Layer index={0} draw={names[0]} still={still}>
          {[-0.95, 0, 0.95].map((x) => (
            <group key={x} position={[x, 0.29, -0.1]}>
              <Box size={[0.75, 0.58, 0.85]} color="#2a3431" metal={0.3} rough={0.45} r={0.04} />
              {[0.14, -0.04].map((y) => (
                <Box key={y} at={[-0.05, y, 0.43]} size={[0.5, 0.1, 0.02]} color="#46554f" r={0.009} />
              ))}
              <mesh position={[0.26, 0.14, 0.44]}>
                <sphereGeometry args={[0.035, 16, 12]} />
                <meshBasicMaterial color="#27d79b" />
              </mesh>
            </group>
          ))}
        </Layer>
        <Layer index={1} draw={names[1]} still={still}>
          {[-0.85, 0.1, 1.05].map((x, i) => (
            <group key={x} position={[x, 0, -0.15]}>
              {[0, 1, 2].slice(0, 3 - (i % 2)).map((n) => (
                <group key={n} position={[0, 0.1 + n * 0.21, 0]}>
                  <Can top={0.36} h={0.17} color={n % 2 ? C.paper : C.steel} rough={0.4} />
                  <Can at={[0, 0.095, 0]} top={0.34} h={0.03} color={C.green} />
                </group>
              ))}
            </group>
          ))}
        </Layer>
        <Layer index={2} draw={names[2]} still={still}>
          <Gear at={[-0.62, 0.12, -0.05]} size={0.5} speed={0.8} still={still} color={C.gold} />
          <Gear at={[0.42, 0.12, 0.2]} size={0.36} speed={-1.11} still={still} color={C.steel} />
          <group position={[1.15, 0.36, -0.2]}>
            <Box size={[0.5, 0.42, 0.24]} color={C.green} rough={0.4} r={0.05} />
            <mesh position={[0, 0.24, 0]}>
              <torusGeometry args={[0.15, 0.04, 12, 28, Math.PI]} />
              <Mat color={C.steel} metal={0.8} rough={0.3} />
            </mesh>
          </group>
        </Layer>
        <Layer index={3} draw={names[3]} still={still}>
          <group position={[-0.5, 0.52, -0.2]} rotation={[-0.12, 0.12, 0]}>
            <Box size={[1.5, 0.98, 0.07]} color={C.dark} r={0.03} />
            <Box at={[0, 0, 0.036]} size={[1.4, 0.88, 0.01]} color="#ffffff" r={0.004} />
            <Box at={[0, 0.34, 0.045]} size={[1.4, 0.18, 0.01]} color={C.green} r={0.004} />
            {[0, 1, 2].map((i) => (
              <Box key={i} at={[-0.45 + i * 0.45, -0.02, 0.045]} size={[0.38, 0.34, 0.01]} color="#dfe8e3" r={0.004} />
            ))}
            <Box at={[-0.2, -0.32, 0.045]} size={[0.88, 0.08, 0.01]} color="#b9c9c1" r={0.004} />
          </group>
          <group position={[0.95, 0.44, 0.15]} rotation={[-0.12, -0.15, 0]}>
            <Box size={[0.46, 0.86, 0.06]} color={C.dark} r={0.03} />
            <Box at={[0, 0, 0.032]} size={[0.4, 0.78, 0.01]} color="#ffffff" r={0.004} />
            <Box at={[0, 0.27, 0.04]} size={[0.4, 0.16, 0.01]} color={C.green} r={0.004} />
            {[0.08, -0.08, -0.24].map((y) => (
              <Box key={y} at={[0, y, 0.04]} size={[0.3, 0.1, 0.01]} color="#dfe8e3" r={0.004} />
            ))}
          </group>
        </Layer>
      </group>
    </Stage>
  );
}
