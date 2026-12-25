"use client";

import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Box, C, Can, Mat, Monitor, type V3 } from "./kit";
import type { SceneState } from "../Scene3D";
import { Baked, useNow } from "./Performance";
import { builder } from "./screens";
import Stage from "./Stage";

const SKIN = "#b47c56";
const HAIR = "#1e1613";
const SHIRT = "#25282a";
const TROUSERS = "#cfc6b6";
const DESK = 1.36;

const Ball = ({ at, size, color, rough = 0.6, turn }: { at: V3; size: V3 | number; color: string; rough?: number; turn?: V3 }) => (
  <mesh position={at} scale={size} rotation={turn} castShadow receiveShadow>
    <sphereGeometry args={[1, 28, 20]} />
    <Mat color={color} rough={rough} />
  </mesh>
);

/** Where the hands and the head go at each step. Left and right are as the visitor sees them. */
const poses: { left: V3; right: V3; head: V3; tap: "write" | "type" | "press" | "wave" }[] = [
  { left: [-0.3, 1.52, 0.8], right: [0.5, 1.5, 0.66], head: [0.1, -0.32, 0.05], tap: "write" },
  { left: [-0.24, 1.53, 0.78], right: [0.26, 1.53, 0.78], head: [0.16, 0.14, 0], tap: "type" },
  { left: [-1.18, 2.36, 0.62], right: [0.26, 1.53, 0.78], head: [0.02, -0.5, 0.03], tap: "press" },
  { left: [-1.02, 2.72, 0.5], right: [0.26, 1.53, 0.78], head: [0, -0.06, 0.08], tap: "wave" },
];

const UP = new THREE.Vector3(0, 1, 0);
const SHOULDER = 0.55;
const UPPER = 0.64;
const LOWER = 0.62;

function place(mesh: THREE.Object3D | null, from: THREE.Vector3, to: THREE.Vector3) {
  if (!mesh) return;
  mesh.position.lerpVectors(from, to, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, to.clone().sub(from).normalize());
}

/** An arm that bends at the elbow to reach its hand's target. */
function Arm({ side, hand, watch }: { side: -1 | 1; hand: THREE.Vector3; watch?: boolean }) {
  const sleeve = useRef<THREE.Mesh>(null);
  const cuff = useRef<THREE.Mesh>(null);
  const fore = useRef<THREE.Group>(null);
  const palm = useRef<THREE.Group>(null);
  const shoulder = useMemo(() => new THREE.Vector3(side * SHOULDER, 2.24, 0), [side]);
  useFrame(() => {
    const line = hand.clone().sub(shoulder);
    const reach = Math.min(line.length(), UPPER + LOWER - 0.02);
    const dir = line.normalize();
    const along = (UPPER ** 2 - LOWER ** 2 + reach ** 2) / (2 * reach);
    const pole = new THREE.Vector3(side * 0.8, -1, -0.25);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const elbow = shoulder
      .clone()
      .addScaledVector(dir, along)
      .addScaledVector(pole, Math.sqrt(Math.max(0, UPPER ** 2 - along ** 2)));
    const wrist = shoulder.clone().addScaledVector(dir, reach);
    place(sleeve.current, shoulder, elbow);
    place(fore.current, elbow, wrist);
    if (cuff.current && sleeve.current) {
      cuff.current.position.lerpVectors(elbow, wrist, 0.06);
      cuff.current.quaternion.copy(fore.current!.quaternion);
    }
    if (palm.current) {
      palm.current.position.copy(wrist);
      palm.current.quaternion.copy(fore.current!.quaternion);
    }
  });
  return (
    <>
      <mesh ref={sleeve} castShadow receiveShadow>
        <capsuleGeometry args={[0.155, UPPER, 10, 28]} />
        <Mat color={SHIRT} rough={0.8} />
      </mesh>
      <mesh ref={cuff} castShadow>
        <cylinderGeometry args={[0.15, 0.165, 0.15, 32]} />
        <Mat color="#303436" rough={0.8} />
      </mesh>
      <group ref={fore}>
        <mesh castShadow receiveShadow>
          <capsuleGeometry args={[0.095, LOWER - 0.12, 10, 24]} />
          <Mat color={SKIN} />
        </mesh>
        {watch && (
          <>
            <Can at={[0, 0.17, 0]} top={0.112} h={0.09} color="#101314" rough={0.5} />
            <Can at={[side * 0.06, 0.17, 0.1]} top={0.075} h={0.05} turn={[Math.PI / 2, 0, side * -0.5]} color="#101314" rough={0.2} metal={0.5} />
          </>
        )}
      </group>
      <group ref={palm}>
        <Baked>
          <Ball at={[0, 0.07, 0]} size={[0.115, 0.14, 0.085]} color={SKIN} />
          {[-0.066, -0.022, 0.022, 0.066].map((x, i) => (
            <mesh key={x} position={[x, 0.21 - Math.abs(i - 1.5) * 0.012, 0]} castShadow>
              <capsuleGeometry args={[0.026, 0.1, 6, 12]} />
              <Mat color={SKIN} />
            </mesh>
          ))}
          <mesh position={[side * -0.12, 0.09, 0]} rotation={[0, 0, side * 0.7]} castShadow>
            <capsuleGeometry args={[0.028, 0.08, 6, 12]} />
            <Mat color={SKIN} />
          </mesh>
        </Baked>
      </group>
    </>
  );
}

/** Full, wavy hair, brushed up and to one side. */
const locks: [V3, V3, number][] = [
  [[-0.29, 0.42, 0.17], [0.2, 0.15, 0.2], 0.55],
  [[-0.13, 0.52, 0.23], [0.22, 0.15, 0.2], 0.35],
  [[0.09, 0.56, 0.24], [0.25, 0.16, 0.21], 0.1],
  [[0.29, 0.49, 0.19], [0.2, 0.17, 0.21], -0.45],
  [[0.39, 0.32, 0.12], [0.13, 0.2, 0.2], -0.2],
  [[-0.39, 0.26, 0.06], [0.12, 0.2, 0.2], 0.2],
  [[-0.18, 0.57, 0.03], [0.26, 0.17, 0.26], 0.3],
  [[0.12, 0.63, 0.03], [0.29, 0.17, 0.27], 0],
  [[0.3, 0.46, -0.04], [0.2, 0.2, 0.28], -0.4],
  [[0, 0.42, -0.2], [0.42, 0.24, 0.3], 0],
];

function Head({ headset, still }: { headset: React.RefObject<THREE.Group | null>; still: boolean }) {
  const eyes = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime % 3.7;
    if (eyes.current) eyes.current.scale.y = !still && t < 0.14 ? 0.12 : 1;
  });
  return (
    <group>
      <Ball at={[0, 0, 0]} size={[0.43, 0.51, 0.43]} color={SKIN} />
      <Ball at={[0, -0.2, 0.05]} size={[0.34, 0.33, 0.35]} color={SKIN} />
      {[-1, 1].map((s) => (
        <Ball key={s} at={[s * 0.43, -0.02, -0.02]} size={[0.06, 0.11, 0.08]} color={SKIN} />
      ))}
      {/* Beard: a thin shell over the chin and jaw, open around the mouth */}
      <mesh position={[0, -0.2, 0.05]} scale={[0.352, 0.342, 0.362]}>
        <sphereGeometry args={[1, 48, 24, Math.PI * 0.2, Math.PI * 0.6, Math.PI * 0.63, Math.PI * 0.33]} />
        <Mat color={HAIR} rough={0.95} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.07, -0.148, 0.412]} rotation={[0.1, s * 0.25, s * -1.32]}>
          <capsuleGeometry args={[0.027, 0.13, 6, 14]} />
          <Mat color={HAIR} rough={0.95} />
        </mesh>
      ))}
      <mesh position={[0, -0.2, 0.396]} rotation={[0.15, 0, Math.PI * 1.15]}>
        <torusGeometry args={[0.105, 0.019, 10, 28, Math.PI * 0.7]} />
        <Mat color="#7a3f36" rough={0.5} />
      </mesh>
      <Ball at={[0, -0.03, 0.43]} size={[0.062, 0.085, 0.062]} color={SKIN} />
      <group ref={eyes} userData={{ live: true }} position={[0, 0.07, 0]}>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.16, 0, 0.385]} rotation={[0, s * 0.32, 0]}>
            <Ball at={[0, 0, 0]} size={[0.07, 0.044, 0.026]} color="#ffffff" rough={0.25} />
            <Ball at={[-s * 0.006, 0, 0.014]} size={[0.04, 0.041, 0.018]} color="#22160f" rough={0.15} />
            <Ball at={[0.014, 0.018, 0.03]} size={0.01} color="#ffffff" />
          </group>
        ))}
      </group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.165, 0.176, 0.396]} rotation={[0, s * 0.3, Math.PI / 2 - s * 0.03]}>
          <capsuleGeometry args={[0.022, 0.15, 6, 14]} />
          <Mat color={HAIR} rough={0.95} />
        </mesh>
      ))}
      <mesh position={[0, 0.07, -0.07]} rotation={[-0.62, 0, 0]} castShadow>
        <sphereGeometry args={[0.475, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
        <Mat color={HAIR} rough={0.85} />
      </mesh>
      {locks.map(([at, size, tilt], i) => (
        <Ball key={i} at={at} size={size} turn={[0, 0, tilt]} color={HAIR} rough={0.75} />
      ))}
      <group ref={headset} userData={{ live: true }}>
        <mesh rotation={[0, 0, 0]} position={[0, 0.02, 0]} castShadow>
          <torusGeometry args={[0.6, 0.035, 14, 60, Math.PI]} />
          <Mat color={C.paper} rough={0.35} />
        </mesh>
        {[-1, 1].map((s) => (
          <Can key={s} at={[s * 0.52, -0.02, 0]} top={0.15} h={0.13} turn={[0, 0, Math.PI / 2]} color={C.green} rough={0.4} />
        ))}
        <mesh position={[-0.42, -0.2, 0.28]} rotation={[1.1, 0, -0.5]}>
          <capsuleGeometry args={[0.018, 0.4, 6, 12]} />
          <Mat color={C.paper} />
        </mesh>
        <Ball at={[-0.24, -0.29, 0.46]} size={0.04} color={C.dark} />
      </group>
    </group>
  );
}

const profile = [
  [0, 1.28],
  [0.47, 1.28],
  [0.48, 1.4],
  [0.47, 1.62],
  [0.5, 1.9],
  [0.55, 2.12],
  [0.55, 2.26],
  [0.45, 2.38],
  [0.28, 2.46],
  [0.17, 2.5],
].map(([x, y]) => new THREE.Vector2(x, y));

/** The current step. */
type Now = RefObject<number>;

/** The avatar. Steps 0 to 3 are the four stages of a project; step 3 waves. */
export function Person({ now, still }: { now: Now; still: boolean }) {
  const left = useMemo(() => new THREE.Vector3(...poses[0].left), []);
  const right = useMemo(() => new THREE.Vector3(...poses[0].right), []);
  const head = useRef<THREE.Group>(null);
  const headset = useRef<THREE.Group>(null);
  const pen = useRef<THREE.Group>(null);
  const goal = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock, pointer }, dt) => {
    const t = still ? 0 : clock.elapsedTime;
    const step = now.current;
    const pose = poses[step];
    const ease = still ? 1 : 1 - Math.exp(-6 * Math.min(dt, 0.1));
    goal.set(...pose.left);
    if (pose.tap === "write") goal.add({ x: Math.sin(t * 9) * 0.03 + Math.sin(t * 1.3) * 0.08, y: 0, z: Math.cos(t * 9) * 0.015 } as THREE.Vector3);
    if (pose.tap === "type") goal.y += Math.max(0, Math.sin(t * 11)) * 0.05;
    if (pose.tap === "press") goal.x += Math.sin(t * 2.2) * 0.05;
    if (pose.tap === "wave") goal.x += Math.sin(t * 5) * 0.13;
    left.lerp(goal, ease);
    goal.set(...pose.right);
    if (pose.tap === "type") goal.y += Math.max(0, -Math.sin(t * 11)) * 0.05;
    right.lerp(goal, ease);
    if (head.current) {
      const look = still ? 0 : 1;
      head.current.rotation.x += (pose.head[0] - pointer.y * 0.08 * look + Math.sin(t * 1.4) * 0.025 - head.current.rotation.x) * ease * 0.6;
      head.current.rotation.y += (pose.head[1] + pointer.x * 0.2 * look - head.current.rotation.y) * ease * 0.6;
      head.current.rotation.z += (pose.head[2] - head.current.rotation.z) * ease * 0.6;
    }
    const wear = THREE.MathUtils.lerp(headset.current?.scale.x ?? 0, step === 3 ? 1 : 0.001, ease);
    headset.current?.scale.setScalar(wear);
    if (headset.current) headset.current.visible = wear > 0.05;
    if (pen.current) {
      pen.current.visible = step === 0;
      pen.current.position.copy(left).add(goal.set(0.03, 0.02, 0.17));
    }
  });
  return (
    <group position={[0, 0, -0.25]}>
      <Baked>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.24, 0, 0]}>
            <Can at={[0, 0.78, 0]} top={0.23} bottom={0.165} h={1.24} color={TROUSERS} rough={0.85} />
            <Box at={[0, 0.1, 0.1]} size={[0.27, 0.2, 0.56]} color="#8a6446" rough={0.7} r={0.09} />
            <Box at={[0, 0.03, 0.1]} size={[0.29, 0.06, 0.6]} color="#5b3f2c" r={0.03} />
          </group>
        ))}
        <mesh scale={[1, 1, 0.64]} castShadow receiveShadow>
          <latheGeometry args={[profile, 56]} />
          <Mat color={SHIRT} rough={0.8} />
        </mesh>
        {[-1, 1].map((s) => (
          <Ball key={s} at={[s * 0.5, 2.24, 0]} size={[0.2, 0.19, 0.19]} color={SHIRT} rough={0.8} />
        ))}
        {[1.62, 1.86, 2.1].map((y) => (
          <Ball key={y} at={[0, y, 0.31 + (y - 1.62) * 0.09]} size={0.022} color="#e9ecea" rough={0.3} />
        ))}
        <Box at={[0.26, 2.05, 0.325]} size={[0.2, 0.2, 0.02]} turn={[-0.05, 0.3, 0]} color="#2d3133" rough={0.85} r={0.008} />
        <Can at={[0, 2.54, 0.01]} top={0.155} h={0.3} color={SKIN} />
        {[-1, 1].map((s) => (
          <Box key={s} at={[s * 0.12, 2.47, 0.17]} size={[0.2, 0.15, 0.03]} turn={[-0.55, s * 0.5, s * 0.5]} color="#2f3436" rough={0.8} r={0.012} />
        ))}
      </Baked>
      <group ref={head} position={[0, 3.06, 0.03]}>
        <Baked>
          <Head headset={headset} still={still} />
        </Baked>
      </group>
      <Arm side={-1} hand={left} />
      <Arm side={1} hand={right} watch />
      <group ref={pen} rotation={[0.5, 0, 0.35]}>
        <Can at={[0, 0.06, 0]} top={0.018} h={0.34} color={C.green} rough={0.3} />
      </group>
    </group>
  );
}

/** Shows its children only during the given steps, growing in and out. */
export function During({ steps, now, still, at, children }: { steps: number[]; now: Now; still: boolean; at: V3; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }, dt) => {
    const g = ref.current;
    if (!g) return;
    const shown = steps.includes(now.current) ? 1 : 0;
    g.scale.setScalar(still ? Math.max(shown, 0.001) : Math.max(0.001, THREE.MathUtils.damp(g.scale.x, shown, 7, dt)));
    g.visible = g.scale.x > 0.02;
    g.position.y = at[1] + (still ? 0 : Math.sin(clock.elapsedTime * 1.6 + at[0]) * 0.04);
  });
  return (
    <group ref={ref} position={at} scale={0.001}>
      {children}
    </group>
  );
}

export function Bubble({ lines, color, tail = -1 }: { lines: number[]; color: string; tail?: -1 | 1 }) {
  const h = 0.26 + lines.length * 0.17;
  return (
    <group>
      <Box size={[1.4, h, 0.12]} color={color} rough={0.45} r={0.06} />
      <Box at={[tail * 0.45, -h / 2, 0]} size={[0.2, 0.2, 0.1]} turn={[0, 0, Math.PI / 4]} color={color} rough={0.45} r={0.02} />
      {lines.map((w, i) => (
        <Box
          key={i}
          at={[-0.55 + w / 2, h / 2 - 0.21 - i * 0.17, 0.065]}
          size={[w, 0.06, 0.02]}
          color={color === C.green ? C.paper : i ? "#aab8b1" : C.green}
          r={0.009}
        />
      ))}
    </group>
  );
}

/** A server whose lights turn green, one by one, when the work goes live. */
function Server({ now, still }: { now: Now; still: boolean }) {
  const lights = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const since = useRef(0);
  const live = useMemo(() => new THREE.Color("#21c48d"), []);
  const off = useMemo(() => new THREE.Color("#4c5955"), []);
  useFrame(({ clock }, dt) => {
    const step = now.current;
    since.current = step === 2 ? since.current + dt : 0;
    lights.current.forEach((m, i) => {
      if (!m) return;
      const on = step === 3 || (step === 2 && (still || since.current > 0.5 + i * 0.22));
      m.color.lerp(on ? live : off, still ? 1 : 0.2);
      m.emissive.copy(m.color);
      m.emissiveIntensity = on ? 0.75 + (still ? 0 : Math.sin(clock.elapsedTime * 6 + i * 2) * 0.25) : 0;
    });
  });
  return (
    <group position={[-2.35, 0, -0.1]} rotation={[0, 0.35, 0]}>
      <Baked>
        <Box at={[0, 1.25, 0]} size={[1.15, 2.5, 0.95]} color="#2a3431" rough={0.45} metal={0.3} r={0.05} />
        {Array.from({ length: 6 }, (_, i) => (
          <group key={i} position={[0, 2.2 - i * 0.37, 0.48]}>
            <Box size={[1, 0.3, 0.04]} color="#3b4844" rough={0.4} metal={0.4} r={0.015} />
            <Box at={[-0.14, 0, 0.022]} size={[0.5, 0.05, 0.02]} color="#1b2422" r={0.008} />
            {[0.25, 0.38].map((x, j) => (
              <mesh key={x} position={[x, 0, 0.03]} userData={{ live: true }}>
                <sphereGeometry args={[0.038, 20, 16]} />
                <meshStandardMaterial ref={(m) => void (lights.current[i * 2 + j] = m)} color="#4c5955" roughness={0.3} />
              </mesh>
            ))}
          </group>
        ))}
      </Baked>
    </group>
  );
}

const Desk = () => (
  <Baked>
    <Box at={[0.75, DESK - 0.05, 0.62]} size={[4.5, 0.1, 1.35]} color={C.wood} rough={0.6} r={0.03} />
    {[
      [-1.35, 0.1],
      [2.85, 0.1],
      [-1.35, 1.15],
      [2.85, 1.15],
    ].map(([x, z]) => (
      <Can key={`${x}${z}`} at={[x, DESK / 2 - 0.05, z]} top={0.05} bottom={0.035} h={DESK - 0.1} color={C.dark} />
    ))}
    <group position={[0, DESK, 0.56]}>
      <Box at={[0, 0.03, 0]} size={[0.95, 0.05, 0.34]} color={C.steel} metal={0.6} rough={0.4} r={0.02} />
      {[-0.09, 0, 0.09].map((z) => (
        <Box key={z} at={[0, 0.06, z]} size={[0.86, 0.02, 0.07]} color={C.dark} rough={0.8} r={0.008} />
      ))}
    </group>
    <group position={[-0.72, DESK, 0.95]}>
      <Can at={[0, 0.13, 0]} top={0.11} bottom={0.1} h={0.26} color={C.paper} rough={0.3} />
      <mesh position={[-0.13, 0.13, 0]}>
        <torusGeometry args={[0.065, 0.018, 10, 24]} />
        <Mat rough={0.3} />
      </mesh>
    </group>
  </Baked>
);

export default function BuilderModel({ step, ...state }: SceneState & { step: number }) {
  const { still } = state;
  const now = useNow(step);
  // Built once. Only the monitor is told about a new step; everything else reads it while drawing.
  const parts = useMemo(() => {
    const during = { now, still };
    return [
      <Person key="person" now={now} still={still} />,
      <Desk key="desk" />,
      <Server key="server" now={now} still={still} />,
      <During key="asked" {...during} steps={[0]} at={[-1.55, 3.55, 0.3]}>
        <Bubble color={C.paper} lines={[0.9, 1.1, 0.7]} tail={1} />
      </During>,
      <During key="notes" {...during} steps={[0]} at={[0, DESK + 0.1, 0.72]}>
        <Box at={[-0.18, 0, 0]} size={[0.62, 0.03, 0.5]} turn={[0.1, 0.08, 0]} color="#ffffff" rough={0.9} r={0.01} />
      </During>,
      <During key="question" {...during} steps={[3]} at={[-1.6, 3.6, 0.3]}>
        <Bubble color={C.paper} lines={[1.05, 0.6]} tail={-1} />
      </During>,
      <During key="answer" {...during} steps={[3]} at={[1.55, 3.72, 0.3]}>
        <Bubble color={C.green} lines={[0.85]} tail={-1} />
      </During>,
      <During key="live" {...during} steps={[2]} at={[-2.2, 3.15, 0.3]}>
        <Can top={0.34} h={0.1} turn={[Math.PI / 2, 0, 0]} color={C.green} rough={0.4} />
        <Box at={[-0.09, -0.04, 0.07]} size={[0.2, 0.07, 0.03]} turn={[0, 0, -0.8]} color="#ffffff" r={0.014} />
        <Box at={[0.07, 0.03, 0.07]} size={[0.36, 0.07, 0.03]} turn={[0, 0, 0.85]} color="#ffffff" r={0.014} />
      </During>,
      ...[0, 1, 2].map((i) => (
        <During
          key={i}
          {...during}
          steps={[1]}
          at={
            (
              [
                [-2.45, 3.05, 0.1],
                [-1.4, 3.2, 0.1],
                [-2, 3.95, 0],
              ] as V3[]
            )[i]
          }
        >
          <group scale={0.76}>
            <Box size={[1.25, 0.78, 0.05]} color="#ffffff" rough={0.5} />
            <Box at={[0, 0.3, 0.03]} size={[1.25, 0.16, 0.02]} color={i === 2 ? C.green : "#b9c9c1"} r={0.009} />
            <Box at={[-0.33, -0.06, 0.03]} size={[0.42, 0.4, 0.02]} color="#dfe8e3" r={0.009} />
            {[0.06, -0.08, -0.22].map((y, j) => (
              <Box key={y} at={[0.24, y, 0.03]} size={[0.5 - j * 0.1, 0.06, 0.02]} color="#b9c9c1" r={0.009} />
            ))}
          </group>
        </During>
      )),
    ];
  }, [now, still]);
  return (
    <Stage {...state} width={6.7} height={4.6} look={2}>
      {parts}
      <Monitor at={[1.9, DESK, 0.35]} turn={-0.22} scale={0.68} draw={builder[step]} />
    </Stage>
  );
}
