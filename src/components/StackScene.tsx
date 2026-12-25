"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useInView, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import * as THREE from "three";

const SLAB = { width: 3.6, height: 0.52, depth: 2.3 };
const GAP = 1.75;

const layers = [
  { name: "Frontend", tech: "Angular · React · Flutter", y: GAP },
  { name: "API", tech: "ASP.NET Core · FastAPI", y: 0 },
  { name: "Data", tech: "SQL Server · PostgreSQL", y: -GAP },
];

const palettes = {
  dark: { slab: "#1b2747", text: "#f1f5ff", subtext: "#a9bdf0", part: "#5b8def", glow: "#8ab4ff" },
  light: { slab: "#dbe6ff", text: "#13213f", subtext: "#3a5286", part: "#3b74e6", glow: "#1d4ed8" },
};
type Palette = (typeof palettes)["dark"];

function useLabel(name: string, tech: string, palette: Palette) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1440;
    canvas.height = 208;
    const ctx = canvas.getContext("2d")!;
    const family = getComputedStyle(document.body).fontFamily;
    ctx.textBaseline = "middle";
    ctx.fillStyle = palette.text;
    ctx.font = `700 92px ${family}`;
    ctx.fillText(name, 60, 108);
    ctx.textAlign = "right";
    ctx.fillStyle = palette.subtext;
    ctx.font = `500 60px ${family}`;
    ctx.fillText(tech, 1380, 110);
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    result.anisotropy = 8;
    return result;
  }, [name, tech, palette]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

/** What sits on each layer: screens, services, databases. */
function Parts({ index, palette }: { index: number; palette: Palette }) {
  const material = <meshStandardMaterial color={palette.part} roughness={0.35} metalness={0.15} />;
  return [-1.05, 0, 1.05].map((x) => (
    <mesh key={x} position={[x, SLAB.height / 2 + 0.24, 0]} rotation={index === 0 ? [-0.25, 0, 0] : undefined}>
      {index === 0 && <boxGeometry args={[0.72, 0.48, 0.06]} />}
      {index === 1 && <boxGeometry args={[0.44, 0.44, 0.44]} />}
      {index === 2 && <cylinderGeometry args={[0.3, 0.3, 0.46, 40]} />}
      {material}
    </mesh>
  ));
}

function Layer({ index, palette }: { index: number; palette: Palette }) {
  const { name, tech, y } = layers[index];
  const ref = useRef<THREE.Group>(null);
  const label = useLabel(name, tech, palette);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = y + Math.sin(clock.elapsedTime * 0.9 + index * 1.1) * 0.07;
  });
  return (
    <group ref={ref} position={[0, y, 0]}>
      <RoundedBox args={[SLAB.width, SLAB.height, SLAB.depth]} radius={0.09} smoothness={4}>
        <meshStandardMaterial color={palette.slab} roughness={0.5} metalness={0.1} />
      </RoundedBox>
      <mesh position={[0, 0, SLAB.depth / 2 + 0.005]}>
        <planeGeometry args={[SLAB.width, SLAB.height]} />
        <meshBasicMaterial map={label} transparent toneMapped={false} />
      </mesh>
      <Parts index={index} palette={palette} />
    </group>
  );
}

/** Requests travelling down to the data layer and answers coming back up. */
function Packets({ palette }: { palette: Palette }) {
  const ref = useRef<THREE.Group>(null);
  const packets = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        x: [-1.55, -0.52, 0.52, 1.55][i % 4],
        z: i % 2 ? 0.7 : -0.6,
        down: i % 2 === 0,
        offset: i / 8,
      })),
    []
  );
  useFrame(({ clock }) => {
    ref.current?.children.forEach((child, i) => {
      const t = (clock.elapsedTime * 0.16 + packets[i].offset) % 1;
      child.position.y = (packets[i].down ? 1 - 2 * t : 2 * t - 1) * GAP;
    });
  });
  return (
    <group ref={ref}>
      {packets.map((p, i) => (
        <mesh key={i} position={[p.x, (1 - 2 * p.offset) * GAP, p.z]}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshBasicMaterial color={palette.glow} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const sway = Math.sin(clock.elapsedTime * 0.35) * 0.14;
    const { damp } = THREE.MathUtils;
    ref.current.rotation.y = damp(ref.current.rotation.y, -0.42 + sway + pointer.current.x * 0.5, 3, delta);
    ref.current.rotation.x = damp(ref.current.rotation.x, pointer.current.y * 0.25, 3, delta);
  });
  return (
    <group ref={ref} rotation={[0, -0.42, 0]}>
      {children}
    </group>
  );
}

function hasWebGL() {
  const canvas = document.createElement("canvas");
  return !!canvas.getContext("webgl2");
}

export default function StackScene() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reducedMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const [supported] = useState(hasWebGL);
  const palette = resolvedTheme === "light" ? palettes.light : palettes.dark;

  if (!supported) return null;
  return (
    <div ref={ref} className="h-full w-full pointer-events-none">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={reducedMotion ? "demand" : inView ? "always" : "never"}
        camera={{ position: [0, 2.6, 10.5], fov: 34 }}
        onCreated={({ camera }) => camera.lookAt(0, 0.1, 0)}
      >
        <ambientLight intensity={1.3} />
        <directionalLight position={[4, 7, 6]} intensity={2.4} />
        <directionalLight position={[-6, 2, 3]} intensity={0.7} color="#7aa2ff" />
        <Rig>
          {layers.map((layer, i) => (
            <Layer key={layer.name} index={i} palette={palette} />
          ))}
          <Packets palette={palette} />
        </Rig>
      </Canvas>
    </div>
  );
}
