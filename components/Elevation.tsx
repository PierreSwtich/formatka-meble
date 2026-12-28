import { DECORS, cm, layout, type Design } from "@/lib/projekt/model";
import { buildParts } from "@/lib/projekt/parts";

const ORDER = ["back", "plinth", "body", "rod", "sink", "front", "oven", "worktop"] as const;

/** Rysunek ściany z przodu. Ten sam model co widok 3D; działa też bez WebGL i bez JavaScriptu. */
export function Elevation({ design, dims = false, label, crop = false }: { design: Design; dims?: boolean; label: string; crop?: boolean }) {
  const { parts } = buildParts(design);
  const placed = layout(design);
  const { w: W, h } = design.room;
  const top = crop ? Math.max(...placed.map((m) => m.y + m.h)) + 60 : h;
  const pad = dims ? 420 : 0;
  const fs = Math.max(64, W / 42);
  const vis = parts.filter((p) => p.role !== "drawerbox").sort((a, b) => ORDER.indexOf(a.role as never) - ORDER.indexOf(b.role as never));
  const color = (p: (typeof parts)[number]) => p.role === "oven" ? "var(--color-ink)" : p.role === "sink" ? "var(--color-muted)" : p.role === "rod" ? "var(--color-muted)" : DECORS[p.decor!].hex;
  const floor = placed.filter((m) => m.row === "floor"), wall = placed.filter((m) => m.row === "wall");
  return (
    <svg className="elev" viewBox={`${-pad} ${-pad * 0.6} ${W + pad * 1.4} ${top + pad * 1.6}`} role="img" aria-label={label} preserveAspectRatio="xMidYMax meet">
      {dims && <rect x={0} y={0} width={W} height={top} className="elev__room" />}
      {vis.map((p, i) => (
        <rect key={i} x={p.x} y={top - p.y - p.h} width={p.w} height={p.h} fill={color(p)} className={p.role === "back" ? "elev__back" : "elev__part"} />
      ))}
      {vis.filter((p) => p.role === "front" && design.finish.handle !== "brak").map((p, i) => {
        const dr = p.opens === "drawer", cx = dr ? p.x + p.w / 2 : p.opens === "left" ? p.x + p.w - 45 : p.x + 45;
        const cy = dr ? top - p.y - p.h / 2 : p.h > 1300 ? top - 1050 : p.y > 1000 ? top - p.y - 60 : top - p.y - p.h + 60;
        return <circle key={i} cx={cx} cy={cy} r={14} className="elev__knob" />;
      })}
      <line x1={crop ? 0 : -pad} x2={W + (dims ? pad * 0.4 : 0)} y1={top} y2={top} className="elev__floor" />
      {dims && (
        <g className="elev__dims" fontSize={fs}>
          {floor.map((m) => <Dim key={m.id} a={m.x} b={m.x + m.w} y={top + 170} fs={fs} />)}
          {wall.map((m) => <Dim key={m.id} a={m.x} b={m.x + m.w} y={Math.max(40, top - m.y - m.h - 80)} fs={fs} />)}
          <Dim a={0} b={W} y={top + 350} fs={fs} />
          <g transform={`rotate(-90) translate(${-top} 0)`}><Dim a={0} b={top} y={-130} fs={fs} /></g>
        </g>
      )}
    </svg>
  );
}

function Dim({ a, b, y, fs }: { a: number; b: number; y: number; fs: number }) {
  const narrow = b - a < fs * 2.6;
  return (
    <g>
      <path d={`M${a} ${y - 24}V${y + 24}M${b} ${y - 24}V${y + 24}M${a} ${y}H${b}`} />
      <text x={(a + b) / 2} y={y - fs * 0.28} textAnchor="middle" fontSize={narrow ? fs * 0.72 : fs}>{cm(b - a)}</text>
    </g>
  );
}
