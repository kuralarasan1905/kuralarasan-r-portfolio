"use client";

import { Suspense, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Running, type SceneState } from "../Scene3D";
import { OneByOne, Pace, sharpness } from "./Performance";

const FOV = 26;

/** How much of the scene must fit, and the height the camera looks at. */
type Frame = { width: number; height: number; look: number };

/** Studio light, made in the browser, so metal and glass have something to reflect. */
function Studio() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const maker = new THREE.PMREMGenerator(gl);
    const target = maker.fromScene(new RoomEnvironment(), 0.04, 0.1, 100, { size: 128 });
    scene.environment = target.texture;
    scene.environmentIntensity = 0.45;
    return () => {
      scene.environment = null;
      target.dispose();
      maker.dispose();
    };
  }, [gl, scene]);
  return null;
}

/** Fits the whole scene at any shape of screen, and leans a little with the mouse. */
function Camera({ still, width, height, look }: { still: boolean } & Frame) {
  const lean = useRef(0);
  useFrame(({ camera, size, pointer, clock }, dt) => {
    const tan = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const distance = Math.max(height / tan, width / (tan * (size.width / size.height))) + 0.6;
    const drift = still ? 0 : Math.sin(clock.elapsedTime * 0.25) * 0.05;
    lean.current = still ? 0 : THREE.MathUtils.damp(lean.current, pointer.x * 0.16, 2, dt);
    const angle = drift + lean.current;
    camera.position.set(Math.sin(angle) * distance, look - 0.05 + distance * 0.24, Math.cos(angle) * distance * 0.96);
    camera.lookAt(0, look, 0);
  });
  return null;
}

type Props = SceneState & { floor?: boolean; children: ReactNode } & Frame;

/** Light, floor and camera shared by every scene. */
export default function Stage({ still, onReady, onLost, floor = true, children, ...frame }: Props) {
  const running = useContext(Running);
  const [ready, setReady] = useState(false);
  // The example screens are drawn with the page font, so it has to be there first.
  useEffect(() => {
    document.fonts.ready.then(() => setReady(true));
  }, []);
  if (!ready) return null;
  return (
    <Canvas shadows="percentage" dpr={sharpness()} frameloop={running ? "always" : "never"} camera={{ fov: FOV }} onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onLost)}>
      <Studio />
      <Camera still={still} {...frame} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[-5, 9, 7]}
        intensity={2.3}
        color="#fff6e8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={6}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0003}
        shadow-normalBias={0.03}
      />
      {floor && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[60, 40]} />
          <shadowMaterial color="#10201b" opacity={0.24} />
        </mesh>
      )}
      <Pace />
      <Suspense fallback={null}>
        <OneByOne onReady={onReady}>{children}</OneByOne>
      </Suspense>
    </Canvas>
  );
}
