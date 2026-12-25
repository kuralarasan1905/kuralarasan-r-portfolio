"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import { useInView, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { layerColors } from "./theme";

const INK = "#1c1530";
const PAPER = "#fffdf8";
const W = 3.5;
const H = 0.5;
const D = 2.3;
const names = ["Frontend", "API", "Data"];

type SceneProps = {
  /** Layer the page is scrolled to, or null at the top. */
  chapter: number | null;
  /** Layers the agent's last answer is about. */
  lit: number[];
  /** Scroll position through the story, 0 to 1. */
  progress: React.RefObject<number>;
};

function useLabel(text: string) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1400;
    canvas.height = 200;
    const ctx = canvas.getContext("2d")!;
    const host = document.querySelector("[data-story]");
    const family = host ? getComputedStyle(host).getPropertyValue("--font-display") : "sans-serif";
    ctx.fillStyle = INK;
    ctx.textBaseline = "middle";
    ctx.font = `800 128px ${family}`;
    ctx.fillText(text, 70, 106);
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    result.anisotropy = 8;
    return result;
  }, [text]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

const clay = (color: string) => <meshStandardMaterial color={color} roughness={0.62} />;

function Window({ x, w, h, color }: { x: number; w: number; h: number; color: string }) {
  return (
    <group position={[x, H / 2 + h / 2, 0]} rotation={[-0.14, 0, 0]}>
      <RoundedBox args={[w, h, 0.1]} radius={0.05}>{clay(PAPER)}</RoundedBox>
      <mesh position={[0, h / 2 - 0.13, 0.056]}>
        <planeGeometry args={[w - 0.14, 0.12]} />
        {clay(INK)}
      </mesh>
      <mesh position={[0, -0.08, 0.056]}>
        <planeGeometry args={[w - 0.2, h * 0.42]} />
        {clay(color)}
      </mesh>
    </group>
  );
}

function Parts({ index }: { index: number }) {
  if (index === 0)
    return (
      <>
        <Window x={-0.85} w={1.25} h={0.86} color={layerColors[0]} />
        <Window x={0.42} w={0.95} h={0.7} color={layerColors[1]} />
        <Window x={1.27} w={0.42} h={0.8} color={layerColors[2]} />
      </>
    );
  if (index === 1)
    return (
      <>
        <mesh position={[0, H / 2 + 0.28, 0.1]}>
          <cylinderGeometry args={[0.42, 0.42, 0.56, 6]} />
          {clay(INK)}
        </mesh>
        {[-1.2, 1.2].flatMap((x) =>
          [-0.5, 0.55].map((z) => (
            <group key={`${x}${z}`}>
              <RoundedBox args={[0.46, 0.46, 0.46]} radius={0.07} position={[x, H / 2 + 0.23, z]}>
                {clay(PAPER)}
              </RoundedBox>
              <mesh position={[x / 2, H / 2 + 0.03, z / 2 + 0.05]} rotation={[0, -Math.atan2(z - 0.1, x), 0]}>
                <boxGeometry args={[1.1, 0.05, 0.06]} />
                {clay(INK)}
              </mesh>
            </group>
          ))
        )}
      </>
    );
  return [-1.05, 0, 1.05].map((x, i) => (
    <group key={x} position={[x, H / 2, 0]}>
      {Array.from({ length: [2, 3, 2][i] }, (_, n) => (
        <mesh key={n} position={[0, 0.13 + n * 0.28, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.22, 48]} />
          {clay(n % 2 ? INK : PAPER)}
        </mesh>
      ))}
    </group>
  ));
}

function Layer({ index, chapter, lit, still }: SceneProps & { index: number; still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const label = useLabel(names[index]);
  useFrame(({ clock }, delta) => {
    const g = ref.current;
    if (!g) return;
    const focused = chapter === index;
    const picked = focused || (chapter === null && lit.includes(index));
    const gap = chapter === null ? 1.72 : 2.35;
    const centre = chapter === null ? 1 : chapter;
    const bob = still ? 0 : Math.sin(clock.elapsedTime * 0.9 + index * 1.2) * 0.05;
    const speed = still ? 100 : 4;
    const { damp } = THREE.MathUtils;
    g.position.y = damp(g.position.y, (centre - index) * gap + bob, speed, delta);
    g.position.z = damp(g.position.z, picked ? 0.75 : 0, speed, delta);
    g.scale.setScalar(damp(g.scale.x, focused ? 1.16 : picked ? 1.06 : chapter === null ? 1 : 0.88, speed, delta));
  });
  return (
    <group ref={ref} position={[0, (1 - index) * 1.72, 0]}>
      <RoundedBox args={[W, H, D]} radius={0.12} smoothness={5}>{clay(layerColors[index])}</RoundedBox>
      <mesh position={[0, 0, D / 2 + 0.006]}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial map={label} transparent toneMapped={false} />
      </mesh>
      <Parts index={index} />
    </group>
  );
}

/** The visitor's request: scrolling carries it down through the stack. */
function Request({ progress, chapter }: SceneProps) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const centre = chapter === null ? 1 : chapter;
    const gap = chapter === null ? 1.72 : 2.35;
    const target = (centre - (progress.current * 2.6 - 0.6)) * gap;
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, target, 6, delta);
  });
  return (
    <mesh ref={ref} position={[W / 2 + 0.42, 2.9, 0.9]}>
      <sphereGeometry args={[0.19, 32, 32]} />
      {clay(INK)}
    </mesh>
  );
}

function Rig({ children, still, chapter }: { children: React.ReactNode; still: boolean; chapter: number | null }) {
  const ref = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse")
        pointer.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const { damp } = THREE.MathUtils;
    const turn = [-0.42, 0.34, -0.3, 0.42][chapter === null ? 0 : chapter + 1];
    const tilt = still ? 0 : pointer.current.x * 0.35;
    ref.current.rotation.y = damp(ref.current.rotation.y, turn + tilt, still ? 100 : 3, delta);
    ref.current.rotation.x = damp(ref.current.rotation.x, still ? 0 : pointer.current.y * 0.15, 3, delta);
  });
  return <group ref={ref} rotation={[0, -0.42, 0]}>{children}</group>;
}

/** Moves the camera back on narrow canvases so the layers never touch the sides. */
function FitCamera() {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  useEffect(() => {
    const distance = Math.max(11.4, 9.7 / (size.width / size.height));
    camera.position.set(0, distance * 0.27, distance);
    camera.lookAt(0, 0, 0);
  }, [camera, size]);
  return null;
}

export default function StoryScene(props: SceneProps) {
  const still = !!useReducedMotion();
  const [ready, setReady] = useState(false);
  const [supported] = useState(() => !!document.createElement("canvas").getContext("webgl2"));
  // Labels are drawn into textures, so the page font has to be there first.
  useEffect(() => {
    document.fonts.ready.then(() => setReady(true));
  }, []);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box);
  return (
    <div ref={box} className="h-full">
    {supported && ready && <Canvas flat frameloop={inView ? "always" : "never"} dpr={[1, 1.75]} camera={{ position: [0, 3, 11], fov: 35 }}>
      <FitCamera />
      <ambientLight intensity={1.7} />
      <directionalLight position={[4, 8, 6]} intensity={2.1} />
      <Rig still={still} chapter={props.chapter}>
        {names.map((name, i) => (
          <Layer key={name} index={i} still={still} {...props} />
        ))}
        <Request {...props} />
      </Rig>
      <ContactShadows position={[0, -3.1, 0]} opacity={0.28} scale={11} blur={2.6} far={4} color={INK} />
    </Canvas>}
    </div>
  );
}
