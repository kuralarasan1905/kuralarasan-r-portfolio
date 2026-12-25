"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { Baked } from "./Performance";

export type V3 = [number, number, number];

export const C = {
  paper: "#f4f2ec",
  kraft: "#bf9566",
  wood: "#a87848",
  steel: "#c3c9ca",
  dark: "#1b2422",
  green: "#0f7a58",
  leaf: "#4f7f57",
  gold: "#c9a24a",
  clay: "#b4552f",
  navy: "#27405e",
};

const boxes = new Map<string, THREE.BufferGeometry>();

/** A box with soft edges. Equal boxes share one shape. (The one in three.js bends the light on thin boxes.) */
export function softBox(size: V3, r: number) {
  const key = `${size} ${r}`;
  const made = boxes.get(key);
  if (made) return made;
  const sides = r < 0.012 ? 3 : 5;
  const radius = Math.min(r, ...size.map((s) => s / 2.05));
  const shape = new THREE.BoxGeometry(1, 1, 1, sides, sides, sides);
  const { position, normal } = shape.attributes;
  const corner = new THREE.Vector3();
  const out = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    corner.fromBufferAttribute(position, i);
    const side = corner.toArray().map(Math.sign);
    out.set(...(corner.toArray().map((v, k) => v - (side[k] * 0.5) / sides) as V3)).normalize();
    normal.setXYZ(i, out.x, out.y, out.z);
    const [x, y, z] = out.toArray().map((v, k) => side[k] * (size[k] / 2 - radius) + v * radius);
    position.setXYZ(i, x, y, z);
  }
  boxes.set(key, shape);
  return shape;
}

type Look = { color?: string; rough?: number; metal?: number };

export const Mat = ({ color = C.paper, rough = 0.6, metal = 0 }: Look) => <meshStandardMaterial color={color} roughness={rough} metalness={metal} />;

export function Box({ at = [0, 0, 0], size, turn = [0, 0, 0], r = 0.03, ...look }: { at?: V3; size: V3; turn?: V3; r?: number } & Look) {
  return (
    <mesh geometry={softBox(size, r)} position={at} rotation={turn} castShadow receiveShadow>
      <Mat {...look} />
    </mesh>
  );
}

export function Can({
  at = [0, 0, 0],
  top,
  bottom = top,
  h,
  turn = [0, 0, 0],
  sides = 32,
  ...look
}: { at?: V3; top: number; bottom?: number; h: number; turn?: V3; sides?: number } & Look) {
  return (
    <mesh position={at} rotation={turn} castShadow receiveShadow>
      <cylinderGeometry args={[top, bottom, h, sides]} />
      <Mat {...look} />
    </mesh>
  );
}

/** Calls back with 0 to 1, over and over. With reduced motion it holds one pose. */
export function useLoop(seconds: number, still: boolean, pose: number, tick: (t: number, time: number) => void) {
  useFrame(({ clock }) => {
    const time = still ? pose * seconds : clock.elapsedTime + seconds * 0.15;
    tick((time / seconds) % 1, time);
  });
}

/** Smooth 0 to 1 between two moments of a loop. */
export const ramp = (t: number, from: number, to: number) => THREE.MathUtils.smootherstep(t, from, to);

export type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

export function useDrawing(draw: Draw, w: number, h: number) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    draw(canvas.getContext("2d")!, w, h);
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    result.anisotropy = 8;
    return result;
  }, [draw, w, h]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function Drawn({ draw, size, px }: { draw: Draw; size: [number, number]; px: number }) {
  const texture = useDrawing(draw, px, Math.round((px * size[1]) / size[0]));
  return (
    <mesh>
      <planeGeometry args={size} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function Photo({ src, size }: { src: string; size: [number, number] }) {
  const texture = useLoader(THREE.TextureLoader, src);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return (
    <mesh>
      <planeGeometry args={size} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

type Shown = { draw?: Draw; photo?: string };
const Face = ({ draw, photo, size, px }: Shown & { size: [number, number]; px: number }) =>
  photo ? <Photo src={photo} size={size} /> : draw ? <Drawn draw={draw} size={size} px={px} /> : null;

type Placed = { at?: V3; turn?: number; scale?: number };

export function Laptop({ at = [0, 0, 0], turn = 0, scale = 1, ...shown }: Placed & Shown) {
  return (
    <group position={at} rotation={[0, turn, 0]} scale={scale}>
      <Baked>
        <Box at={[0, 0.06, 0]} size={[3.2, 0.1, 2.1]} color={C.steel} metal={0.75} rough={0.35} r={0.05} />
        <Box at={[0, 0.112, -0.22]} size={[2.8, 0.012, 1.05]} color={C.dark} rough={0.8} r={0.005} />
        <Box at={[0, 0.112, 0.68]} size={[1, 0.008, 0.52]} color="#aab1b2" metal={0.5} rough={0.4} r={0.003} />
        <group position={[0, 0.12, -1.02]} rotation={[-0.24, 0, 0]}>
          <Box at={[0, 1, 0]} size={[3.2, 2.06, 0.07]} color={C.dark} rough={0.4} r={0.03} />
          <group position={[0, 1.01, 0.037]}>
            <Face {...shown} size={[3.04, 1.9]} px={1200} />
          </group>
        </group>
      </Baked>
    </group>
  );
}

export function Monitor({ at = [0, 0, 0], turn = 0, scale = 1, ...shown }: Placed & Shown) {
  return (
    <group position={at} rotation={[0, turn, 0]} scale={scale}>
      <Baked>
        <Box at={[0, 0.03, 0]} size={[1.1, 0.06, 0.8]} color={C.steel} metal={0.75} rough={0.35} />
        <Box at={[0, 0.55, -0.12]} size={[0.24, 1.05, 0.08]} color={C.steel} metal={0.75} rough={0.35} />
        <Box at={[0, 1.65, 0]} size={[3.4, 2.02, 0.1]} color={C.dark} rough={0.4} />
        <group position={[0, 1.65, 0.052]}>
          <Face {...shown} size={[3.26, 1.88]} px={1200} />
        </group>
      </Baked>
    </group>
  );
}

export function Phone({ at = [0, 0, 0], turn = 0, scale = 1, ...shown }: Placed & Shown) {
  return (
    <group position={at} rotation={[0, turn, 0]} scale={scale}>
      <Baked>
        <Box at={[0, 0.07, -0.12]} size={[0.8, 0.14, 0.55]} color={C.steel} metal={0.75} rough={0.35} />
        <group position={[0, 1.08, 0]} rotation={[-0.14, 0, 0]}>
          <Box size={[1.04, 2.1, 0.1]} color={C.dark} rough={0.3} r={0.05} />
          <group position={[0, 0, 0.052]}>
            <Face {...shown} size={[0.94, 1.98]} px={560} />
          </group>
        </group>
      </Baked>
    </group>
  );
}

export function GiftBox({ at = [0, 0, 0], size, color, ribbon = C.gold, turn = 0 }: { at?: V3; size: V3; color: string; ribbon?: string; turn?: number }) {
  const [w, h, d] = size;
  return (
    <group position={[at[0], at[1] + h / 2, at[2]]} rotation={[0, turn, 0]}>
      <Baked>
        <Box size={size} color={color} rough={0.45} r={0.02} />
        <Box size={[w * 0.14, h + 0.012, d + 0.012]} color={ribbon} metal={0.35} rough={0.35} r={0.004} />
        <Box size={[w + 0.012, h + 0.012, d * 0.14]} color={ribbon} metal={0.35} rough={0.35} r={0.004} />
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * w * 0.13, h / 2 + w * 0.09, 0]} rotation={[0, 0, s * -0.7]} scale={[1, 0.6, 0.55]} castShadow>
            <torusGeometry args={[w * 0.13, w * 0.035, 12, 28]} />
            <Mat color={ribbon} metal={0.35} rough={0.35} />
          </mesh>
        ))}
      </Baked>
    </group>
  );
}

export function Tree({ at, scale = 1 }: { at: V3; scale?: number }) {
  return (
    <group position={at} scale={scale}>
      <Baked>
        <Can at={[0, 0.2, 0]} top={0.05} bottom={0.07} h={0.4} color={C.wood} />
        <mesh position={[0, 0.72, 0]} scale={[1, 1.25, 1]} castShadow receiveShadow>
          <icosahedronGeometry args={[0.38, 2]} />
          <Mat color={C.leaf} rough={0.9} />
        </mesh>
      </Baked>
    </group>
  );
}

/** Something that travels an arc from one point to another as the loop runs. */
export function Traveller({
  from,
  to,
  lift,
  start,
  end,
  seconds,
  still,
  pose,
  children,
}: {
  from: V3;
  to: V3;
  lift: number;
  start: number;
  end: number;
  seconds: number;
  still: boolean;
  pose: number;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useLoop(seconds, still, pose, (t) => {
    if (!ref.current) return;
    const k = ramp(t, start, end);
    ref.current.position.set(
      THREE.MathUtils.lerp(from[0], to[0], k),
      THREE.MathUtils.lerp(from[1], to[1], k) + Math.sin(k * Math.PI) * lift,
      THREE.MathUtils.lerp(from[2], to[2], k),
    );
    ref.current.scale.setScalar(Math.max(0.001, ramp(t, start - 0.05, start) * (1 - ramp(t, end, end + 0.05))));
  });
  return <group ref={ref}>{children}</group>;
}
