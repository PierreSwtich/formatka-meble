import { DECORS, cm, layout, type Design } from "@/lib/projekt/model";
import { buildParts } from "@/lib/projekt/parts";

const ORDER = ["back", "plinth", "body", "rod", "sink", "front", "oven", "worktop"] as const;

/** Rysunek ściany z przodu. Ten sam model co widok 3D; działa też bez WebGL i bez JavaScriptu. */
export function Elevation({ design, dims = false, px = 640, label, crop = false }: { design: Design; dims?: boolean | "calosc"; px?: number; label: string; crop?: boolean }) {
  const { parts } = buildParts(design);
  const placed = layout(design);
  const { w: W, h } = design.room;
  const top = crop ? Math.max(...placed.map((m) => m.y + m.h)) + 60 : h;
  // Napisy mają co najmniej 12 px przy szerokości rysunku około `px` na komputerze i 340 px na telefonie.
  const jm = (cel: number) => (12.5 * W * 1.15) / cel, fs = Math.max(72, jm(px)), fsM = Math.max(fs, jm(340));
  const pad = dims ? Math.max(420, fsM * 3) : 0;
  const vis = parts.filter((p) => p.role !== "drawerbox").sort((a, b) => ORDER.indexOf(a.role as never) - ORDER.indexOf(b.role as never));
  const color = (p: (typeof parts)[number]) => p.role === "oven" ? "var(--color-ink)" : p.role === "sink" ? "var(--color-muted)" : p.role === "rod" ? "var(--color-muted)" : DECORS[p.decor!].hex;
  const floor = placed.filter((m) => m.row === "floor"), wall = placed.filter((m) => m.row === "wall");
  return (
    <svg className="elev" viewBox={`${-pad} ${-pad * 0.6} ${W + pad * 1.4} ${top + pad * 1.75}`} role="img" aria-label={label} preserveAspectRatio="xMidYMax meet">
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
        <g className="elev__dims" fontSize={fs} style={{ "--fs-m": `${fsM}px` } as React.CSSProperties}>
          {dims !== "calosc" && floor.map((m) => <Dim key={m.id} a={m.x} b={m.x + m.w} y={top + fsM * 1.5} fs={fs} fsM={fsM} />)}
          {dims !== "calosc" && wall.map((m) => <Dim key={m.id} a={m.x} b={m.x + m.w} y={Math.max(40, top - m.y - m.h - 80)} fs={fs} fsM={fsM} />)}
          <Dim a={0} b={W} y={top + fsM * (dims === "calosc" ? 1.5 : 3)} fs={fs} fsM={fsM} />
          <g transform={`rotate(-90) translate(${-top} 0)`}><Dim a={0} b={top} y={-130} fs={fs} fsM={fsM} /></g>
        </g>
      )}
    </svg>
  );
}

function Dim({ a, b, y, fs, fsM }: { a: number; b: number; y: number; fs: number; fsM: number }) {
  const t = cm(b - a), miesci = (f: number) => b - a > f * 0.56 * t.length; // napis szerszy niż szafka pomijamy, wymiar jest na liście
  return (
    <g>
      <path d={`M${a} ${y - 24}V${y + 24}M${b} ${y - 24}V${y + 24}M${a} ${y}H${b}`} />
      {miesci(fs) && <text x={(a + b) / 2} y={y - fs * 0.28} textAnchor="middle" className={miesci(fsM) ? undefined : "is-wide"}>{t}</text>}
    </g>
  );
}
