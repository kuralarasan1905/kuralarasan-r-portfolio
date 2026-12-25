"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** Prepares the scene in the background and draws it once, then says it is ready to be shown. */
export function Warm({ onReady }: { onReady: () => void }) {
  const get = useThree((s) => s.get);
  const tell = useRef(onReady);
  useEffect(() => {
    let gone = false;
    const { gl, scene, camera } = get();
    gl.compileAsync(scene, camera).then(() => {
      if (gone) return;
      const state = get();
      if (state.frameloop === "never") state.advance(0.016);
      tell.current();
    });
    return () => {
      gone = true;
    };
  }, [get]);
  return null;
}

/** Shadows are drawn on every second frame, and a device that cannot keep up gets fewer pixels. */
export function Pace() {
  const seen = useRef({ frames: 0, time: 0, count: 0 });
  useFrame((state, dt) => {
    const s = seen.current;
    state.gl.shadowMap.autoUpdate = false;
    if (s.count++ % 2 === 0) state.gl.shadowMap.needsUpdate = true;
    if (dt > 0.25) return; // Back from another tab, or only just on screen.
    s.time += dt;
    if (++s.frames < 45) return;
    const slow = s.time / s.frames > 1 / 45;
    s.frames = s.time = 0;
    const dpr = state.viewport.dpr;
    if (slow && dpr > 0.8) state.setDpr(Math.max(0.75, dpr * 0.8));
  }, -1);
  return null;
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
