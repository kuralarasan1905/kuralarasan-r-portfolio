"use client";

import type { SceneState } from "../Scene3D";
import Stage from "./Stage";
import { scenes } from "./scenes";

export default function SceneCanvas({ slug, ...state }: SceneState & { slug: keyof typeof scenes }) {
  const Scene = scenes[slug];
  return (
    <Stage {...state} width={9.6} height={4.9} look={1.45}>
      <Scene still={state.still} />
    </Stage>
  );
}
