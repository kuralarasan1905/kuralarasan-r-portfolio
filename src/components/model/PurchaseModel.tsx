"use client";

import { memo, useContext, useRef, type FC } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Running, type SceneState } from "../Scene3D";
import { softBox } from "./kit";
import { Baked, OneByOne, Pace, sharpness } from "./Performance";

const WHITE = "#fbfcfb";
const STONE = "#d3dcd7";
const INK = "#1b332b";
const GREEN = new THREE.Color("#0f8a63");
const IDLE = new THREE.Color("#a9b8b1");
const GAP = 3.3;
const COUNT = 6;
const LANE = 1.35;
const stationX = (i: number) => (i - (COUNT - 1) / 2) * GAP;
const { damp } = THREE.MathUtils;

type V3 = [number, number, number];

function Block({ at, size, color = WHITE, r = 0.04, turn = 0 }: { at: V3; size: V3; color?: string; r?: number; turn?: number }) {
  return (
    <mesh geometry={softBox(size, r)} position={at} rotation={[0, turn, 0]} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

/** The part of a station that turns green while the purchase is there. */
function Signal({ on, at, size, shape = "box" }: { on: boolean; at: V3; size: V3; shape?: "box" | "disc" }) {
  const ref = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((_, dt) => ref.current?.color.lerp(on ? GREEN : IDLE, 1 - Math.exp(-6 * dt)));
  return (
    <mesh position={at} castShadow receiveShadow userData={{ live: true }}>
      {shape === "box" ? <boxGeometry args={size} /> : <cylinderGeometry args={[size[0], size[0], size[1], 40]} />}
      <meshStandardMaterial ref={ref} color={IDLE} roughness={0.6} />
    </mesh>
  );
}

function Vendor({ on }: { on: boolean }) {
  return (
    <>
      <Block at={[-0.45, 0.62, -0.55]} size={[1.1, 1.24, 0.95]} />
      <Block at={[0.62, 0.42, -0.5]} size={[0.8, 0.84, 0.85]} />
      <Signal on={on} at={[-0.45, 0.78, 0.02]} size={[1.14, 0.12, 0.34]} />
      <Signal on={on} at={[0.62, 0.62, 0.02]} size={[0.84, 0.1, 0.3]} />
      <Block at={[-0.45, 0.3, -0.06]} size={[0.34, 0.6, 0.06]} color={INK} r={0.01} />
      <Block at={[0.62, 0.24, -0.06]} size={[0.28, 0.48, 0.06]} color={INK} r={0.01} />
    </>
  );
}

function Requisition({ on }: { on: boolean }) {
  return (
    <>
      <Block at={[0, 0.62, -0.5]} size={[1.9, 0.1, 0.95]} />
      <Block at={[-0.8, 0.3, -0.5]} size={[0.1, 0.6, 0.8]} color={STONE} />
      <Block at={[0.8, 0.3, -0.5]} size={[0.1, 0.6, 0.8]} color={STONE} />
      <group position={[-0.3, 1.02, -0.68]} rotation={[-0.12, 0.12, 0]}>
        <Block at={[0, 0.05, 0]} size={[0.95, 0.62, 0.06]} color={INK} />
        <Signal on={on} at={[0, 0.05, 0.036]} size={[0.83, 0.5, 0.01]} />
        <Block at={[0, -0.3, 0]} size={[0.1, 0.16, 0.06]} color={INK} r={0.01} />
      </group>
      {[0, 1, 2].map((i) => (
        <Block key={i} at={[0.55, 0.69 + i * 0.045, -0.4]} size={[0.42, 0.035, 0.55]} r={0.01} turn={0.1 * i} color={i % 2 ? STONE : WHITE} />
      ))}
    </>
  );
}

/** A checkpoint: the sign turns green and the barrier lifts once the purchase is approved. */
function Approval({ on, open }: { on: boolean; open: boolean }) {
  const arm = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (arm.current) arm.current.rotation.x = damp(arm.current.rotation.x, open ? -1.3 : 0, 5, dt);
  });
  return (
    <>
      <Block at={[0, 0.07, -0.65]} size={[1.5, 0.14, 0.9]} color={STONE} />
      <Block at={[0, 0.62, -0.65]} size={[0.5, 1.1, 0.5]} />
      <group position={[0, 1.62, -0.6]} rotation={[Math.PI / 2 - 0.06, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.12, 48]} />
          <meshStandardMaterial color={WHITE} roughness={0.8} />
        </mesh>
        <Signal on={on} at={[0, 0.06, 0]} size={[0.48, 0.06, 0]} shape="disc" />
      </group>
      <group position={[0, 1.62, -0.49]} rotation={[-0.06, 0, 0]}>
        <mesh position={[-0.15, -0.06, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.09, 0.26, 0.03]} />
          <meshBasicMaterial color={WHITE} />
        </mesh>
        <mesh position={[0.08, 0.03, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.09, 0.5, 0.03]} />
          <meshBasicMaterial color={WHITE} />
        </mesh>
      </group>
      <group ref={arm} userData={{ live: true }} position={[0.62, 0.55, -0.45]}>
        <mesh position={[0, 0, 0.85]} castShadow>
          <boxGeometry args={[0.09, 0.09, 1.9]} />
          <meshStandardMaterial color={INK} roughness={0.7} />
        </mesh>
      </group>
      <Block at={[0.62, 0.32, -0.45]} size={[0.24, 0.62, 0.24]} color={STONE} />
    </>
  );
}

function PurchaseOrder({ on }: { on: boolean }) {
  return (
    <group position={[0, 0, -0.6]} rotation={[0, 0.1, 0]}>
      <Block at={[0, 0.09, 0]} size={[1.5, 0.18, 0.7]} color={STONE} />
      <group position={[0, 1.06, 0]} rotation={[-0.08, 0, 0]}>
        <Block at={[0, 0, 0]} size={[1.25, 1.75, 0.09]} />
        {[0.6, 0.36, 0.2, 0.04].map((y, i) => (
          <Block key={y} at={[i ? 0 : -0.2, y, 0.05]} size={[i ? 0.95 : 0.55, i ? 0.045 : 0.1, 0.02]} color={i ? STONE : INK} r={0.005} />
        ))}
        <group position={[0.28, -0.48, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
          <Signal on={on} at={[0, 0, 0]} size={[0.25, 0.04, 0]} shape="disc" />
        </group>
      </group>
    </group>
  );
}

function GoodsReceipt({ on }: { on: boolean }) {
  return (
    <>
      <Block at={[0, 0.1, -0.55]} size={[2.1, 0.2, 1.05]} color={STONE} />
      <Block at={[-0.55, 0.52, -0.6]} size={[0.62, 0.62, 0.62]} turn={0.08} />
      <Block at={[0.2, 0.47, -0.55]} size={[0.52, 0.52, 0.52]} turn={-0.12} />
      <Block at={[-0.48, 1.06, -0.6]} size={[0.46, 0.46, 0.46]} turn={-0.2} />
      <Block at={[0.78, 0.4, -0.62]} size={[0.4, 0.4, 0.4]} turn={0.2} />
      <Signal on={on} at={[-0.55, 0.54, -0.6]} size={[0.14, 0.63, 0.66]} />
      <Signal on={on} at={[0.2, 0.48, -0.55]} size={[0.12, 0.535, 0.55]} />
      <Signal on={on} at={[-0.48, 1.07, -0.6]} size={[0.1, 0.47, 0.5]} />
    </>
  );
}

function Invoice({ on }: { on: boolean }) {
  return (
    <>
      <Block at={[-0.35, 0.5, -0.7]} size={[1.1, 1, 0.65]} />
      <Block at={[-0.35, 1.06, -0.7]} size={[1.24, 0.12, 0.78]} color={STONE} />
      {[-0.72, -0.35, 0.02].map((x) => (
        <Block key={x} at={[x, 0.5, -0.33]} size={[0.12, 0.98, 0.12]} color={STONE} r={0.02} />
      ))}
      {[4, 7, 5].map((n, s) =>
        Array.from({ length: n }, (_, i) => (
          <mesh key={`${s}${i}`} position={[0.55 + s * 0.4, 0.045 + i * 0.09, -0.45 - (s % 2) * 0.25]} castShadow receiveShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.075, 32]} />
            <meshStandardMaterial color={i % 2 ? STONE : WHITE} roughness={0.7} />
          </mesh>
        ))
      )}
      <Signal on={on} at={[0.95, 0.7, -0.7]} size={[0.18, 0.075, 0]} shape="disc" />
      <Signal on={on} at={[0.55, 0.41, -0.45]} size={[0.18, 0.075, 0]} shape="disc" />
      <Signal on={on} at={[1.35, 0.5, -0.45]} size={[0.18, 0.075, 0]} shape="disc" />
    </>
  );
}

/** The purchase itself: a white request that turns green once it is approved. */
function Purchase({ step, still }: { step: number; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const paper = useRef<THREE.MeshStandardMaterial>(null);
  const done = useRef<THREE.Mesh>(null);
  const approved = step >= 2;
  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const target = stationX(step);
    const speed = still ? 100 : 3.4;
    // Going back means a new purchase: start it again at the station, do not reverse.
    if (target < g.position.x - 0.5) {
      g.position.x = target - 0.6;
      g.scale.setScalar(0.01);
      paper.current?.color.set(approved ? GREEN : WHITE);
    }
    const before = g.position.x;
    g.position.x = damp(before, target, speed, dt);
    const pace = (g.position.x - before) / Math.max(dt, 0.001);
    g.rotation.z = damp(g.rotation.z, still ? 0 : -pace * 0.035, 8, dt);
    g.scale.setScalar(damp(g.scale.x, 1, 6, dt));
    paper.current?.color.lerp(approved ? GREEN : new THREE.Color("#ffffff"), 1 - Math.exp(-5 * dt));
    if (done.current) {
      const start = stationX(0) - GAP / 2 + 0.2;
      const length = Math.max(0.01, g.position.x - start);
      done.current.scale.x = length;
      done.current.position.x = start + length / 2;
    }
  });
  return (
    <>
      <mesh ref={done} position={[0, 0.014, LANE]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1, 0.12]} />
        <meshBasicMaterial color={GREEN} />
      </mesh>
      <group ref={group} position={[stationX(0), 0, LANE]}>
        <group position={[0, 0.5, 0]} rotation={[-0.25, 0, 0]}>
          <mesh geometry={softBox([0.62, 0.84, 0.07], 0.03)} castShadow>
            <meshStandardMaterial ref={paper} color="#ffffff" roughness={0.55} />
          </mesh>
          {[0.24, 0.08, -0.05, -0.18].map((y, i) => (
            <mesh key={y} position={[i ? 0 : -0.08, y, 0.038]}>
              <planeGeometry args={[i ? 0.42 : 0.26, i ? 0.035 : 0.07]} />
              <meshBasicMaterial color={approved ? "#e6f4ee" : INK} />
            </mesh>
          ))}
        </group>
        <Block at={[0, 0.06, 0]} size={[0.74, 0.1, 0.5]} color={INK} r={0.03} />
      </group>
    </>
  );
}

/** Wide screens see the whole line, one station above each label. Narrow ones follow the purchase. */
function Camera({ step, still }: { step: number; still: boolean }) {
  const x = useRef<number | null>(null);
  const pointer = useRef(0);
  useFrame(({ camera, size, pointer: p }, dt) => {
    const wide = size.width >= 1024;
    const content = Math.min(1280, size.width) - 80;
    const view = wide ? (GAP * COUNT * size.width) / content : Math.max(5.5, size.width / 95);
    const distance = view / ((size.width / size.height) * 2 * Math.tan(THREE.MathUtils.degToRad(12)));
    const target = wide ? 0 : stationX(step);
    x.current = x.current === null || still ? target : damp(x.current, target, 2.6, dt);
    pointer.current = still ? 0 : damp(pointer.current, p.x, 2, dt);
    camera.position.set(x.current + distance * pointer.current * 0.12, distance * 0.36 + 1, distance * 0.93);
    camera.lookAt(x.current, 0.95, 0);
  });
  return null;
}

/** Only the stations that change are built again when the purchase moves on. */
const stations = [Vendor, Requisition, Approval, PurchaseOrder, GoodsReceipt, Invoice].map((Station) => memo(Station as FC<{ on: boolean; open: boolean }>));

export default function PurchaseModel({ step, still, onReady, onLost }: SceneState & { step: number }) {
  const running = useContext(Running);
  return (
    <Canvas shadows="percentage" flat dpr={sharpness()} frameloop={running ? "always" : "never"} camera={{ fov: 24, position: [0, 8, 18] }} onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onLost)}>
      <Camera step={step} still={still} />
      <ambientLight intensity={1.55} />
      <directionalLight
        position={[-6, 11, 8]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[1536, 1536]}
        shadow-camera-left={-13}
        shadow-camera-right={13}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow>
        <planeGeometry args={[80, 40]} />
        <shadowMaterial color="#1b332b" opacity={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, LANE]}>
        <planeGeometry args={[GAP * COUNT - 0.4, 0.12]} />
        <meshBasicMaterial color="#c3cfc9" />
      </mesh>
      <Block at={[0, -0.1, -0.05]} size={[GAP * COUNT, 0.2, 3.7]} color="#f7f9f8" r={0.08} />
      <OneByOne onReady={onReady}>
        {stations.map((Station, i) => (
          <group key={i} position={[stationX(i), 0, -0.25]} rotation={[0, i === 2 ? 0 : -0.3, 0]} scale={1.22}>
            <Baked>
              <Station on={step === i} open={i === 2 && step >= 2} />
            </Baked>
          </group>
        ))}
        <Purchase step={step} still={still} />
      </OneByOne>
      <Pace />
    </Canvas>
  );
}
