export type System = {
  clients: string[];
  gate: [string, string];
  services: [string, string];
  /** Left out when the project has no database of its own. */
  data?: string;
};

const W = 560;
const box = "font-medium text-[17px]";

/** A plain architecture drawing: who uses it, the one way in, what does the work, where data lives. */
export default function SystemDrawing({ name, system }: { name: string; system: System }) {
  const { clients, gate, services, data } = system;
  const gap = 16;
  const w = (W - 48 - gap * (clients.length - 1)) / clients.length;
  const centre = (i: number) => 24 + w / 2 + i * (w + gap);
  const half = (W - 48 - gap) / 2;
  const label = `${name}: ${clients.join(", ")} connect through ${gate.join(", ")} to ${services.join(" and ")}${data ? `, with data in ${data}` : ""}.`;
  return (
    <svg viewBox={`0 0 ${W} ${data ? 470 : 352}`} role="img" aria-label={label} className="w-full rounded-lg bg-background">
      <g fill="none" stroke="#7d9088" strokeWidth="1.5">
        {clients.map((c, i) => (
          <path key={c} d={`M${centre(i)} 92 V118 H${W / 2} V144`} />
        ))}
        <path d={`M${W / 2} 208 V234 H${24 + half / 2} V260 M${W / 2} 234 H${W - 24 - half / 2} V260`} />
        {data && <path d={`M${24 + half / 2} 324 V350 H${W / 2} V376`} />}
      </g>
      <g fill="none" stroke="var(--primary)" strokeWidth="3" className="flow">
        <path pathLength={100} d={`M${centre(0)} 92 V118 H${W / 2} V144 M${W / 2} 208 V234 H${24 + half / 2} V260${data ? ` M${24 + half / 2} 324 V350 H${W / 2} V376` : ""}`} />
      </g>
      {clients.map((c, i) => (
        <g key={c}>
          <rect x={centre(i) - w / 2} y="28" width={w} height="64" rx="6" fill="#fff" stroke="#b4c1bb" />
          <text x={centre(i)} y="66" textAnchor="middle" fill="var(--foreground)" className={box}>
            {c}
          </text>
        </g>
      ))}
      <rect x="24" y="144" width={W - 48} height="64" rx="6" fill="var(--primary)" />
      <text x="48" y="182" fill="#fff" className="text-[17px] font-semibold">
        {gate[0]}
      </text>
      <text x={W - 48} y="182" textAnchor="end" fill="#d5ebe2" className="text-[17px]">
        {gate[1]}
      </text>
      {services.map((s, i) => (
        <g key={s}>
          <rect x={24 + i * (half + gap)} y="260" width={half} height="64" rx="6" fill="#fff" stroke="#b4c1bb" />
          <text x={24 + half / 2 + i * (half + gap)} y="298" textAnchor="middle" fill="var(--foreground)" className={box}>
            {s}
          </text>
        </g>
      ))}
      {data && (
        <>
          <path d={`M150 388 V426 A130 12 0 0 0 410 426 V388`} fill="var(--foreground)" />
          <ellipse cx={W / 2} cy="388" rx="130" ry="12" fill="#38524a" />
          <text x={W / 2} y="424" textAnchor="middle" fill="#fff" className={box}>
            {data}
          </text>
        </>
      )}
    </svg>
  );
}
