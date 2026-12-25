"use client";

import { Children, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** Prepares the scene in the background and draws it once, then says it is ready to be shown. */
function Warm({ onReady }: { onReady: () => void }) {
  const get = useThree((s) => s.get);
  const tell = useRef(onReady);
  useEffect(() => {
    let gone = false;
    const { gl, scene, camera } = get();
    gl.compileAsync(scene, camera).then(() => {
      if (gone) return;
      get().advance(0.016);
      tell.current();
    });
    return () => {
      gone = true;
    };
  }, [get]);
  return null;
}

/** Adds its children one at a time, with a breath between them, so building a scene never freezes the page. */
export function OneByOne({ children, onReady }: { children: ReactNode; onReady: () => void }) {
  const parts = Children.toArray(children);
  const [count, setCount] = useState(0);
  const done = count >= parts.length;
  useEffect(() => {
    if (done) return;
    const next = setTimeout(() => setCount(count + 1), 30);
    return () => clearTimeout(next);
  }, [count, done]);
  return (
    <>
      {parts.slice(0, count)}
      {done && <Warm onReady={onReady} />}
    </>
  );
}

let sharpest = 1.5;
/** How many pixels to draw. Every scene uses fewer once one of them could not keep up. */
export const sharpness = () => Math.min(window.devicePixelRatio, sharpest);

/** Shadows are drawn on every second frame, and a device that is late most of the time gets fewer pixels. */
export function Pace() {
  const seen = useRef({ frames: 0, late: 0, count: 0 });
  useFrame((state, dt) => {
    const s = seen.current;
    state.gl.shadowMap.autoUpdate = false;
    if (s.count++ % 2 === 0) state.gl.shadowMap.needsUpdate = true;
    if (dt > 1 / 45) s.late++;
    if (++s.frames < 45) return;
    if (s.late > 25 && state.viewport.dpr > 0.8) {
      sharpest = Math.max(0.75, state.viewport.dpr * 0.8);
      state.setDpr(sharpest);
    }
    s.frames = s.late = 0;
  }, -1);
  return null;
}

/** The newest value, for parts that read it on every frame, so that a change does not rebuild them. */
export function useNow<T>(value: T) {
  const now = useRef(value);
  useLayoutEffect(() => {
    now.current = value;
  }, [value]);
  return now;
}

const shared = new Map<string, THREE.MeshStandardMaterial>();
function sharedLook({ color, roughness, metalness }: THREE.MeshStandardMaterial) {
  const key = `${color.getHex()} ${roughness} ${metalness}`;
  let look = shared.get(key);
  if (!look) shared.set(key, (look = new THREE.MeshStandardMaterial({ color, roughness, metalness })));
  return look;
}

/**
 * Joins the parts inside it that never move into one mesh per colour, which is far less work to draw.
 * Anything that moves or changes colour must sit in a group or mesh with userData={{ live: true }}.
 */
export function Baked({ children }: { children: ReactNode }) {
  const root = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    const group = root.current;
    if (!group) return;
    group.updateWorldMatrix(true, true);
    const inverse = group.matrixWorld.clone().invert();
    const looks = new Map<THREE.MeshStandardMaterial, THREE.BufferGeometry[]>();
    const hidden: THREE.Mesh[] = [];
    const visit = (object: THREE.Object3D) => {
      if (object.userData.live) return;
      const mesh = object as THREE.Mesh;
      const material = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (mesh.isMesh && mesh.visible && material?.isMeshStandardMaterial && !material.map && !material.transparent && material.side === THREE.FrontSide) {
        const copy = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
        for (const name of Object.keys(copy.attributes)) if (name !== "position" && name !== "normal") copy.deleteAttribute(name);
        copy.morphAttributes = {};
        copy.clearGroups();
        copy.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, mesh.matrixWorld));
        const look = sharedLook(material);
        looks.set(look, [...(looks.get(look) ?? []), copy]);
        hidden.push(mesh);
      }
      object.children.forEach(visit);
    };
    group.children.forEach(visit);
    const joined = [...looks].map(([look, parts]) => {
      const mesh = new THREE.Mesh(mergeGeometries(parts), look);
      parts.forEach((p) => p.dispose());
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.userData.live = true;
      group.add(mesh);
      return mesh;
    });
    hidden.forEach((m) => (m.visible = false));
    return () => {
      joined.forEach((m) => {
        group.remove(m);
        m.geometry.dispose();
      });
      hidden.forEach((m) => (m.visible = true));
    };
  }, []);
  return <group ref={root}>{children}</group>;
}
