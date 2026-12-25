"use client";

import Stage from "./Stage";
import { scenes } from "./scenes";

export default function SceneCanvas({ slug, still, active, onLost }: { slug: keyof typeof scenes; still: boolean; active: boolean; onLost: () => void }) {
  const Scene = scenes[slug];
  return (
    <Stage still={still} active={active} onLost={onLost} width={9.6} height={4.9} look={1.45}>
      <Scene still={still} />
    </Stage>
  );
}
