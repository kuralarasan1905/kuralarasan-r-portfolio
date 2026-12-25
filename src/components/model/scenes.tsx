"use client";

import { useRef } from "react";
import * as THREE from "three";
import { Box, C, Can, GiftBox, Laptop, Mat, Monitor, Phone, Traveller, Tree, ramp, useLoop, type V3 } from "./kit";
import * as ui from "./screens";

type Scene = { still: boolean };
const POSE = 0.45;
const swaglioShop = ui.shop("Gift shop");
const houseShop = ui.shop("Corporate gifts");

function Pin({ at, delay, still }: { at: V3; delay: number; still: boolean }) {
  const pin = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  useLoop(3, still, POSE, (_, time) => {
    const t = (time / 3 + delay) % 1;
    if (pin.current) pin.current.position.y = 0.1 + Math.abs(Math.sin(t * Math.PI * 2)) * 0.12;
    if (ring.current) {
      ring.current.scale.setScalar(0.3 + t);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.6;
    }
  });
  return (
    <group position={at}>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[0.36, 0.42, 48]} />
        <meshBasicMaterial color={C.green} transparent />
      </mesh>
      <group ref={pin}>
        <Can at={[0, 0.2, 0]} top={0.15} bottom={0.01} h={0.4} color={C.green} rough={0.35} />
        <mesh position={[0, 0.46, 0]} castShadow>
          <sphereGeometry args={[0.2, 32, 32]} />
          <Mat color={C.green} rough={0.35} />
        </mesh>
        <mesh position={[0, 0.48, 0.13]}>
          <sphereGeometry args={[0.09, 24, 24]} />
          <Mat />
        </mesh>
      </group>
    </group>
  );
}

const Bubble = ({ color }: { color: string }) => (
  <group>
    <Box size={[0.52, 0.32, 0.14]} color={color} rough={0.4} r={0.07} />
    {[-0.13, 0, 0.13].map((x) => (
      <mesh key={x} position={[x, 0, 0.08]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <Mat color={color === C.paper ? C.green : C.paper} />
      </mesh>
    ))}
  </group>
);

/** One community on the web, in the admin console and on the phone, with messages moving between them. */
function Community({ still }: Scene) {
  const loop = { seconds: 6, still, pose: 0.25 };
  return (
    <>
      <Laptop at={[-1.55, 0, 0.2]} turn={0.22} scale={1.12} photo="/work/hukkup-discover.jpg" />
      <Monitor at={[2.1, 0, -1.4]} turn={-0.2} scale={0.95} draw={ui.adminQueue} />
      <Phone at={[1.75, 0, 1.15]} turn={-0.22} draw={ui.nearby} />
      <Traveller {...loop} from={[1.6, 1.7, 1.3]} to={[-1.2, 1.7, 0.4]} lift={1.1} start={0.08} end={0.42}>
        <Bubble color={C.green} />
      </Traveller>
      <Traveller {...loop} from={[-1.2, 1.7, 0.4]} to={[1.6, 1.7, 1.3]} lift={1.1} start={0.55} end={0.9}>
        <Bubble color={C.paper} />
      </Traveller>
      <Pin at={[-3.9, 0, 0.9]} delay={0} still={still} />
      <Pin at={[3.5, 0, 0.9]} delay={0.35} still={still} />
      <Pin at={[0.3, 0, 1.9]} delay={0.7} still={still} />
    </>
  );
}

const Mug = ({ color }: { color: string }) => (
  <group>
    <Can top={0.26} h={0.5} color={color} rough={0.3} />
    <Can at={[0, 0.245, 0]} top={0.22} h={0.02} color="#3a2417" />
    <mesh position={[0.3, 0, 0]} castShadow>
      <torusGeometry args={[0.14, 0.035, 12, 32]} />
      <Mat color={color} rough={0.3} />
    </mesh>
  </group>
);

const Bottle = ({ color }: { color: string }) => (
  <group>
    <Can top={0.19} h={0.72} color={color} rough={0.28} metal={0.4} />
    <Can at={[0, 0.42, 0]} top={0.1} bottom={0.19} h={0.14} color={color} rough={0.28} metal={0.4} />
    <Can at={[0, 0.54, 0]} top={0.1} h={0.14} color={C.steel} metal={0.8} rough={0.3} />
  </group>
);

const Notebook = ({ color }: { color: string }) => (
  <group rotation={[0.2, 0, 0]}>
    <Box size={[0.56, 0.74, 0.1]} color={color} rough={0.7} />
    <Box at={[0.2, 0, 0]} size={[0.05, 0.75, 0.115]} color={C.gold} metal={0.3} rough={0.4} r={0.01} />
  </group>
);

/** A gift box that opens and offers three suggestions. */
function Gifting({ still }: Scene) {
  const lid = useRef<THREE.Group>(null);
  const gifts = useRef<(THREE.Group | null)[]>([]);
  useLoop(8, still, POSE, (t, time) => {
    const open = ramp(t, 0.06, 0.2) * (1 - ramp(t, 0.84, 0.96));
    if (lid.current) {
      lid.current.position.set(0, 1.18 - 0.3 * open + 1.1 * Math.sin(open * Math.PI), -1.2 * open);
      lid.current.rotation.x = -1.25 * open;
    }
    gifts.current.forEach((g, i) => {
      if (!g) return;
      const k = ramp(t, 0.16 + i * 0.06, 0.34 + i * 0.06) * (1 - ramp(t, 0.68, 0.84));
      g.position.set((i - 1) * 0.95 * k, 0.6 + (i === 1 ? 2 : 1.7) * k, 0.1 * k);
      g.rotation.y = still ? 0.4 : time * 0.7 + i;
      g.scale.setScalar(0.45 + 0.6 * k);
      g.visible = k > 0.02;
    });
  });
  return (
    <>
      <Can at={[0, 0.08, 0.5]} top={1.55} h={0.16} color={C.paper} />
      <group position={[0, 0.16, 0.5]}>
        {([[0, 0.55, 0.72, 1.5, 0.06], [0, 0.55, -0.72, 1.5, 0.06], [0.72, 0.55, 0, 0.06, 1.5], [-0.72, 0.55, 0, 0.06, 1.5]] as const).map(([x, y, z, w, d], i) => (
          <Box key={i} at={[x, y, z]} size={[w, 1.1, d]} color={C.green} rough={0.45} r={0.02} />
        ))}
        <Box at={[0, 0.03, 0]} size={[1.46, 0.05, 1.46]} color={C.dark} />
        <Box at={[0, 0.55, 0.755]} size={[0.2, 1.1, 0.02]} color={C.gold} metal={0.4} rough={0.35} r={0.004} />
        <group ref={lid}>
          <Box size={[1.64, 0.22, 1.64]} color={C.green} rough={0.45} />
          <Box size={[0.2, 0.235, 1.655]} color={C.gold} metal={0.4} rough={0.35} r={0.004} />
          <Box size={[1.655, 0.235, 0.2]} color={C.gold} metal={0.4} rough={0.35} r={0.004} />
        </group>
        {[<Mug key="mug" color={C.paper} />, <Bottle key="bottle" color={C.navy} />, <Notebook key="book" color={C.clay} />].map((gift, i) => (
          <group key={i} ref={(g) => void (gifts.current[i] = g)}>
            {gift}
          </group>
        ))}
      </group>
      <Laptop at={[-3.05, 0, -0.5]} turn={0.42} scale={0.86} draw={swaglioShop} />
      <Monitor at={[3, 0, -0.9]} turn={-0.36} scale={0.84} draw={ui.orders} />
    </>
  );
}

/** A gift leaves the shelf and goes into an order. */
function Shelf({ still }: Scene) {
  const colors = [C.green, C.navy, C.clay, C.gold, "#7a5a86"];
  const loop = { seconds: 6, still, pose: 0.36 };
  return (
    <>
      <group position={[-1.7, 0, -0.7]}>
        {[-1.75, 1.75].map((x) => (
          <Box key={x} at={[x, 1.6, 0]} size={[0.1, 3.2, 0.9]} color={C.wood} rough={0.7} />
        ))}
        <Box at={[0, 1.6, -0.43]} size={[3.5, 3.2, 0.05]} color="#c49a6c" rough={0.8} />
        {[0.2, 1.18, 2.16, 3.16].map((y) => (
          <Box key={y} at={[0, y, 0]} size={[3.5, 0.08, 0.9]} color={C.wood} rough={0.7} />
        ))}
        {[-1.2, -0.35, 0.5, 1.25].map((x, i) => (
          <GiftBox key={x} at={[x, 0.24, 0.05]} size={[0.6, 0.48 + (i % 2) * 0.16, 0.56]} color={colors[i]} ribbon={i === 3 ? C.paper : C.gold} />
        ))}
        {[-1.3, -0.7].map((x) => (
          <group key={x} position={[x, 1.47, 0.1]}>
            <Mug color={x < -1 ? C.paper : C.green} />
          </group>
        ))}
        <GiftBox at={[1.15, 1.22, 0.05]} size={[0.7, 0.5, 0.56]} color="#7a5a86" />
        {[-1.3, -0.8, -0.3].map((x, i) => (
          <group key={x} position={[x, 2.56, 0]} scale={0.95}>
            <Bottle color={[C.navy, C.clay, C.green][i]} />
          </group>
        ))}
        <GiftBox at={[0.55, 2.2, 0.05]} size={[0.6, 0.44, 0.56]} color={C.clay} />
        <GiftBox at={[1.25, 2.2, 0.05]} size={[0.5, 0.6, 0.5]} color={C.green} />
      </group>
      <Traveller {...loop} from={[-1.4, 1.22, -0.5]} to={[0.9, 0.25, 1.35]} lift={1} start={0.12} end={0.55}>
        <GiftBox size={[0.6, 0.5, 0.56]} color={C.green} />
      </Traveller>
      <group position={[0.9, 0, 1.35]} rotation={[0, -0.12, 0]}>
        <Box at={[0, 0.03, 0]} size={[1.3, 0.05, 1]} color={C.kraft} rough={0.85} />
        {([[0, 0.5, 1.3, 0.04], [0, -0.5, 1.3, 0.04], [0.65, 0, 0.04, 1], [-0.65, 0, 0.04, 1]] as const).map(([x, z, w, d], i) => (
          <Box key={i} at={[x, 0.36, z]} size={[w, 0.7, d]} color={C.kraft} rough={0.85} r={0.01} />
        ))}
        <Box at={[0.86, 0.66, 0]} size={[0.46, 0.03, 1]} turn={[0, 0, -0.4]} color={C.kraft} rough={0.85} r={0.01} />
        <Box at={[-0.86, 0.66, 0]} size={[0.46, 0.03, 1]} turn={[0, 0, 0.4]} color={C.kraft} rough={0.85} r={0.01} />
      </group>
      <Laptop at={[2.65, 0, -0.35]} turn={-0.32} draw={houseShop} />
    </>
  );
}

/** Goods pass the scanner, the receipt prints and the payment arrives. */
function Till({ still }: Scene) {
  const goods = useRef<(THREE.Group | null)[]>([]);
  const paper = useRef<THREE.Mesh>(null);
  const beam = useRef<THREE.MeshStandardMaterial>(null);
  const items = [
    <Box key="a" size={[0.44, 0.66, 0.34]} color={C.paper} />,
    <Can key="b" top={0.2} h={0.54} color={C.gold} metal={0.6} rough={0.35} />,
    <Box key="c" size={[0.6, 0.36, 0.4]} color={C.clay} />,
    <Can key="d" top={0.17} h={0.62} color={C.leaf} rough={0.4} />,
  ];
  const lifts = [0.33, 0.27, 0.18, 0.31];
  useLoop(9, still, 0.55, (t, time) => {
    let near = 0;
    goods.current.forEach((g, i) => {
      if (!g) return;
      const x = -3.7 + ((time * 0.42 + i * 1.02) % 4.08);
      g.position.x = x;
      g.scale.setScalar(Math.max(0.001, Math.min(1, (x + 3.7) * 4, (0.38 - x) * 4)));
      near = Math.max(near, 1 - Math.min(1, Math.abs(x + 0.9) * 3));
    });
    beam.current?.color.set("#7d2b2b").lerp(new THREE.Color("#ff4d3d"), near);
    if (paper.current) {
      const h = Math.max(0.02, ramp(t, 0.1, 0.6) * (1 - ramp(t, 0.94, 0.99)) * 0.95);
      paper.current.scale.y = h;
      paper.current.position.y = 0.6 + h / 2;
    }
  });
  return (
    <>
      <Box at={[0, 0.2, 0.1]} size={[8.6, 0.4, 3]} color={C.wood} rough={0.65} r={0.05} />
      <group position={[0, 0.4, 0]}>
        <Box at={[-1.75, 0.05, 0.75]} size={[4.5, 0.1, 0.95]} color={C.dark} rough={0.9} />
        <Box at={[-1.75, 0.07, 1.26]} size={[4.5, 0.14, 0.07]} color={C.steel} metal={0.8} rough={0.3} />
        <Box at={[-1.75, 0.07, 0.24]} size={[4.5, 0.14, 0.07]} color={C.steel} metal={0.8} rough={0.3} />
        {items.map((item, i) => (
          <group key={i} ref={(g) => void (goods.current[i] = g)} position={[0, 0.1 + lifts[i], 0.75]}>
            {item}
          </group>
        ))}
        <group position={[-0.9, 0, 0]}>
          <Box at={[0, 0.65, 0.05]} size={[0.3, 1.3, 0.3]} color={C.dark} rough={0.4} />
          <Box at={[0, 1.34, 0.42]} size={[0.36, 0.22, 1]} color={C.dark} rough={0.4} />
          <mesh position={[0, 1.225, 0.72]}>
            <boxGeometry args={[0.24, 0.02, 0.26]} />
            <meshStandardMaterial ref={beam} color="#ff4d3d" emissive="#ff4d3d" emissiveIntensity={0.5} />
          </mesh>
        </group>
        <Phone at={[1.25, 0, -0.25]} turn={0.1} scale={1.02} draw={ui.till} />
        <group position={[2.45, 0, 0.25]} rotation={[0, -0.15, 0]}>
          <Box at={[0, 0.3, 0]} size={[0.95, 0.6, 0.95]} color={C.dark} rough={0.45} r={0.06} />
          <Box at={[0, 0.6, 0]} size={[0.68, 0.02, 0.1]} color="#000" />
          <mesh ref={paper} position={[0, 1, 0]} castShadow>
            <boxGeometry args={[0.58, 1, 0.012]} />
            <Mat color="#ffffff" rough={0.9} />
          </mesh>
        </group>
        <Phone at={[3.55, 0, 0.55]} turn={-0.3} scale={0.8} draw={ui.paid} />
      </group>
    </>
  );
}

/** A patient books on the phone, the day is taken and the clinic gets the email. */
function Clinic({ still }: Scene) {
  const day = useRef<THREE.MeshStandardMaterial>(null);
  const cell = useRef<THREE.Group>(null);
  useLoop(7, still, 0.5, (t) => {
    const k = ramp(t, 0.12, 0.24) * (1 - ramp(t, 0.92, 0.99));
    day.current?.color.set("#dfe6e2").lerp(new THREE.Color(C.green), k);
    if (cell.current) cell.current.position.z = 0.08 + 0.06 * k;
  });
  const loop = { seconds: 7, still, pose: 0.5 };
  return (
    <>
      <group position={[2, 0, -0.6]} rotation={[0, -0.22, 0]}>
        <Box at={[0, 0.05, 0.2]} size={[4.1, 0.1, 2.9]} color="#d8ddd9" rough={0.9} />
        <Box at={[0, 1.1, 0]} size={[3.4, 2, 1.8]} color={C.paper} rough={0.75} />
        <Box at={[0, 2.15, 0]} size={[3.6, 0.14, 2]} color={C.steel} metal={0.3} rough={0.5} />
        {[-1.15, 1.15].map((x) => (
          <Box key={x} at={[x, 1.15, 0.9]} size={[0.78, 0.85, 0.05]} color="#6f97a3" metal={0.5} rough={0.12} r={0.01} />
        ))}
        <Box at={[0, 0.75, 0.91]} size={[0.92, 1.3, 0.05]} color="#4f7480" metal={0.5} rough={0.12} r={0.01} />
        <Box at={[0, 0.75, 0.94]} size={[0.03, 1.3, 0.03]} color={C.paper} r={0.005} />
        <Box at={[0, 1.52, 1.15]} size={[1.4, 0.09, 0.6]} color={C.green} />
        <Box at={[0, 2.72, 0.7]} size={[0.24, 0.8, 0.16]} color={C.green} />
        <Box at={[0, 2.72, 0.7]} size={[0.8, 0.24, 0.16]} color={C.green} />
        <Tree at={[-1.75, 0.1, 1.25]} />
        <Tree at={[1.8, 0.1, 1.2]} scale={0.85} />
      </group>
      <group position={[-1.35, 0, 0.2]} rotation={[-0.1, 0.16, 0]}>
        <Box at={[0, 1.05, 0]} size={[2.1, 2, 0.14]} color="#ffffff" />
        <Box at={[0, 1.86, 0.02]} size={[2.12, 0.42, 0.15]} color={C.green} />
        {[-0.6, 0.6].map((x) => (
          <Can key={x} at={[x, 2.08, 0]} top={0.045} h={0.28} color={C.steel} metal={0.8} rough={0.3} />
        ))}
        {Array.from({ length: 20 }, (_, i) => {
          const at: V3 = [-0.8 + (i % 5) * 0.4, 1.4 - Math.floor(i / 5) * 0.36, 0.08];
          return i === 12 ? (
            <group key={i} ref={cell} position={at}>
              <mesh castShadow>
                <boxGeometry args={[0.32, 0.28, 0.05]} />
                <meshStandardMaterial ref={day} color="#dfe6e2" roughness={0.5} />
              </mesh>
            </group>
          ) : (
            <Box key={i} at={at} size={[0.3, 0.26, 0.02]} color={i % 7 === 3 ? "#b9c5bf" : "#dfe6e2"} r={0.008} />
          );
        })}
      </group>
      <Phone at={[-3.3, 0, 0.9]} turn={0.28} draw={ui.booking} />
      <Traveller {...loop} from={[-1.2, 1.2, 0.6]} to={[1.75, 0.95, 0.75]} lift={1.2} start={0.28} end={0.72}>
        <Box size={[0.78, 0.5, 0.05]} color="#ffffff" />
        {[-1, 1].map((s) => (
          <Box key={s} at={[s * 0.18, 0.09, 0.03]} size={[0.46, 0.035, 0.02]} turn={[0, 0, s * 0.62]} color={C.green} r={0.006} />
        ))}
      </Traveller>
    </>
  );
}

const Food = ({ kind }: { kind: number }) => (
  <group position={[0, 0.1, 0]}>
    {Array.from({ length: 9 }, (_, i) => (
      <mesh key={i} position={[Math.cos(i * 2.4) * 0.09 * Math.sqrt(i), 0.05 + (i < 3 ? 0.08 : 0), Math.sin(i * 2.4) * 0.09 * Math.sqrt(i)]} castShadow>
        <sphereGeometry args={[0.11, 20, 20]} />
        <Mat color={[["#d9913a", "#8a3f1f", "#5f8a3c"], ["#b83a2a", "#e0b04a", "#5f8a3c"], ["#e6d9b8", "#c9762f", "#5f8a3c"]][kind][i % 3]} rough={0.5} />
      </mesh>
    ))}
  </group>
);

/** A laid table where each dish is revealed, next to the event list. */
function Table({ still }: Scene) {
  const covers = useRef<(THREE.Group | null)[]>([]);
  useLoop(8, still, 0.42, (t) => {
    covers.current.forEach((c, i) => {
      if (!c) return;
      const k = ramp(t, 0.08 + i * 0.12, 0.22 + i * 0.12) * (1 - ramp(t, 0.8, 0.92));
      c.position.set(0, 0.06 + 0.95 * k, -0.3 * k);
      c.rotation.x = -0.45 * k;
    });
  });
  return (
    <group position={[-0.55, 0, 0]} scale={0.92}>
      <Box at={[-1, 0.98, 0.5]} size={[6.2, 0.1, 2]} color="#e6e1d6" rough={0.95} />
      <Box at={[-1, 0.5, 1.48]} size={[6.2, 0.98, 0.04]} color="#ddd7ca" rough={0.95} r={0.01} />
      <Box at={[-1, 0.5, -0.48]} size={[6.2, 0.98, 0.04]} color="#ddd7ca" rough={0.95} r={0.01} />
      {[-4.08, 2.08].map((x) => (
        <Box key={x} at={[x, 0.5, 0.5]} size={[0.04, 0.98, 2]} color="#ddd7ca" rough={0.95} r={0.01} />
      ))}
      <Box at={[-1, 1.04, 0.5]} size={[6.24, 0.015, 0.7]} color={C.green} rough={0.9} r={0.004} />
      {[-3.1, -1, 1.1].map((x, i) => (
        <group key={x} position={[x, 1.05, 0.55]}>
          <Can at={[0, 0.03, 0]} top={0.72} bottom={0.55} h={0.05} color="#ffffff" rough={0.2} />
          <Food kind={i} />
          <group ref={(g) => void (covers.current[i] = g)}>
            <mesh castShadow>
              <sphereGeometry args={[0.58, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#dfe3e4" metalness={0.95} roughness={0.16} side={THREE.DoubleSide} />
            </mesh>
            <Can at={[0, 0.6, 0]} top={0.05} h={0.07} color={C.gold} metal={0.8} rough={0.3} />
            <mesh position={[0, 0.68, 0]} castShadow>
              <sphereGeometry args={[0.08, 24, 24]} />
              <Mat color={C.gold} metal={0.8} rough={0.3} />
            </mesh>
          </group>
        </group>
      ))}
      {[-2.05, 0.05].map((x) => (
        <group key={x} position={[x, 1.05, 0.2]}>
          <Can at={[0, 0.2, 0]} top={0.16} bottom={0.11} h={0.4} color={C.paper} rough={0.3} />
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[Math.cos(i * 1.26) * 0.16, 0.52 + (i % 2) * 0.1, Math.sin(i * 1.26) * 0.16]} castShadow>
              <icosahedronGeometry args={[0.13, 1]} />
              <Mat color={i % 2 ? "#e9c9c0" : C.leaf} rough={0.9} />
            </mesh>
          ))}
        </group>
      ))}
      <Monitor at={[3.75, 0, -0.5]} turn={-0.3} scale={0.95} draw={ui.eventList} />
    </group>
  );
}

/** A plant whose readings rise as columns and are checked one by one. */
function Plant({ still }: Scene) {
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  const puffs = useRef<(THREE.Mesh | null)[]>([]);
  const heights = [1.35, 1.1, 0.8, 0.55];
  useLoop(7, still, 0.75, (t, time) => {
    bars.current.forEach((b, i) => {
      if (!b) return;
      const h = Math.max(0.02, heights[i] * ramp(t, 0.04 + i * 0.08, 0.22 + i * 0.08) * (1 - ramp(t, 0.92, 0.99)));
      b.scale.y = h;
      b.position.y = 0.1 + h / 2;
      (b.material as THREE.MeshStandardMaterial).color.set("#aebbb5").lerp(new THREE.Color(C.green), ramp(t, 0.34 + i * 0.08, 0.42 + i * 0.08));
    });
    puffs.current.forEach((p, i) => {
      if (!p) return;
      const k = (time / 5 + i / 6) % 1;
      p.position.set(-2.93 + (i % 2) * 0.72 + k * 0.5, 3.1 + k * 0.9, -0.95);
      p.scale.setScalar(0.12 + k * 0.24);
      (p.material as THREE.MeshStandardMaterial).opacity = 0.75 * (1 - k);
    });
  });
  return (
    <>
      <Box at={[-2.1, 0.05, -0.5]} size={[4.2, 0.1, 3]} color="#c8d3c6" rough={0.95} />
      <group position={[-2, 0.1, -0.6]}>
        <Box at={[0.35, 0.65, 0]} size={[2.9, 1.3, 1.5]} color={C.paper} rough={0.8} />
        {[-0.6, 0.35, 1.3].map((x) => (
          <group key={x} position={[x, 1.3, 0]}>
            <mesh rotation={[0, 0, 0]} castShadow receiveShadow>
              <extrudeGeometry
                args={[new THREE.Shape([new THREE.Vector2(-0.48, 0), new THREE.Vector2(0.48, 0), new THREE.Vector2(-0.48, 0.55)]), { depth: 1.5, bevelEnabled: false }]}
              />
              <Mat color={C.navy} rough={0.45} metal={0.2} />
            </mesh>
          </group>
        ))}
        {[-0.7, 0, 0.7, 1.4].map((x) => (
          <Box key={x} at={[x, 0.75, 0.76]} size={[0.44, 0.5, 0.04]} color="#6f97a3" metal={0.5} rough={0.12} r={0.01} />
        ))}
        {[-0.93, -0.21].map((x, i) => (
          <group key={x} position={[x, 0, -0.35]}>
            <Can at={[0, 1.45, 0]} top={0.15} bottom={0.2} h={2.9} color="#e3dfd6" rough={0.7} />
            <Can at={[0, 2.45, 0]} top={0.165} h={0.2} color={i ? C.green : C.clay} />
          </group>
        ))}
      </group>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} ref={(m) => void (puffs.current[i] = m)}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#ffffff" transparent roughness={1} />
        </mesh>
      ))}
      <Tree at={[-3.75, 0.1, 0.55]} />
      <Tree at={[-3.1, 0.1, 0.8]} scale={0.75} />
      <Tree at={[-0.35, 0.1, 0.45]} scale={0.9} />
      <Box at={[0.15, 0.05, 1.65]} size={[3, 0.1, 0.8]} color={C.dark} rough={0.5} />
      {heights.map((_, i) => (
        <mesh key={i} ref={(m) => void (bars.current[i] = m)} position={[-0.9 + i * 0.7, 0.1, 1.65]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 1, 0.42]} />
          <meshStandardMaterial color="#aebbb5" roughness={0.45} />
        </mesh>
      ))}
      <Monitor at={[2.35, 0, -0.35]} turn={-0.24} scale={1.12} draw={ui.compliance} />
    </>
  );
}

export const scenes = {
  hukkup: Community,
  swaglio: Gifting,
  "gift-house-corporate": Shelf,
  "billing-software": Till,
  quicklinic: Clinic,
  "vp-caterers": Table,
  "green-data-manager": Plant,
};
