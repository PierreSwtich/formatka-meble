"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DECORS, cm, type DecorId } from "@/lib/projekt/model";
import { heroDesign } from "@/lib/projekt/templates";
import { encodeDesign } from "@/lib/projekt/store";
import type { FurnitureScene } from "@/lib/projekt/scene";
import { Elevation } from "./Elevation";

const COLORS: DecorId[] = ["granat", "terakota", "szalwia", "grafit"];
const MIN = 1200;
const H = 890;
const css = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
/** three.js nie czyta oklch(); przeglądarka przelicza kolor za nas. */
export function toHex(value: string) {
  const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  c.fillStyle = value;
  c.fillRect(0, 0, 1, 1);
  return `#${[...c.getImageData(0, 0, 1, 1).data].slice(0, 3).map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

export function HeroWall() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<FurnitureScene | null>(null);
  const line = useRef<HTMLDivElement>(null);
  const grip = useRef<HTMLSpanElement>(null);
  const [wanted, setWidth] = useState(3000);
  const [span, setSpan] = useState(4400);
  // Na węższym ekranie pokazujemy krótszy mebel, ale pamiętamy wybraną szerokość.
  const width = Math.min(wanted, span);
  const [color, setColor] = useState<DecorId>("granat");
  const [ready, setReady] = useState(false);
  const design = useMemo(() => heroDesign(width, color), [width, color]);
  const now = useRef(design);
  now.current = design;

  const overlay = useCallback(() => {
    const s = scene.current;
    if (!s || !line.current || !grip.current) return;
    const w = now.current.room.w, d = 440;
    const a = s.project(0, H, d), b = s.project(w, H, d), floor = s.project(w, 0, d);
    line.current.style.transform = `translate(${a.x}px, ${a.y - 34}px)`;
    line.current.style.setProperty("--w", `${b.x - a.x}px`);
    grip.current.style.transform = `translate(${b.x}px, ${(b.y + floor.y) / 2}px)`;
  }, []);

  useEffect(() => {
    let ro: ResizeObserver | undefined, dead = false;
    (async () => {
      try {
        const { FurnitureScene } = await import("@/lib/projekt/scene");
        if (dead || !canvas.current || !box.current) return;
        const s = new FurnitureScene(canvas.current, { wall: toHex(css("--color-wall")), floor: toHex(css("--color-floor")), selection: "#ffffff", props: true, onRender: overlay });
        scene.current = s;
        const fit = () => {
          const el = box.current;
          if (!el) return;
          const w = el.clientWidth, h = el.clientHeight;
          const gutter = parseFloat(css("--gutter")), side = Math.max(gutter, (w - 1440) / 2 + gutter);
          const sp = w < 640 ? 2100 : w < 960 ? 3200 : 4400;
          const bar = parseFloat(getComputedStyle(el).getPropertyValue("--floor-h"));
          setSpan(sp);
          s.resize(w, h);
          s.frameFixed(sp, 1050, { left: side / w, right: 1 - (side + (w < 640 ? 26 : 0)) / w, top: 0.2, bottom: 1 - bar / h });
        };
        s.setDesign(now.current);
        fit();
        ro = new ResizeObserver(fit);
        ro.observe(box.current);
        setReady(true);
      } catch { /* Bez WebGL zostaje rysunek. */ }
    })();
    return () => { dead = true; ro?.disconnect(); scene.current?.dispose(); scene.current = null; };
  }, [overlay]);

  useEffect(() => { scene.current?.setDesign(design); }, [design]);

  const drag = (e: React.PointerEvent<HTMLSpanElement>) => {
    const s = scene.current;
    if (!s) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const x0 = e.clientX, w0 = width;
    const px = s.project(1000, 0, 440).x - s.project(0, 0, 440).x;
    const el = e.currentTarget;
    const move = (ev: PointerEvent) => setWidth(Math.round(Math.min(span, Math.max(MIN, w0 + ((ev.clientX - x0) / px) * 1000)) / 10) * 10);
    const up = () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };

  return (
    <section className={`hero${ready ? " is-ready" : ""}`} ref={box} aria-labelledby="hero-h">
      <div className="hero__flat container" aria-hidden={ready}><div style={{ width: `${(width / span) * 100}%` }}><Elevation design={design} crop label={`Mebel na wymiar, szerokość ${cm(width)} cm`} /></div></div>
      <canvas ref={canvas} className="hero__canvas" aria-hidden="true" />
      <div className="hero__line" ref={line} aria-hidden="true"><b>{cm(width)} cm</b></div>
      <span className="hero__grip" ref={grip} onPointerDown={drag} aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" /></svg></span>
      <div className="container hero__text">
        <h1 id="hero-h">Meble na wymiar z Sierpca</h1>
        <p className="lead">Zmień szerokość mebla, potem zaprojektuj resztę pokoju.</p>
        <div className="actions">
          <Link className="btn" href="/projektuj/">Zaprojektuj wnętrze</Link>
          <Link className="btn btn--quiet" href="/projektuj/?start=plik">Mam gotowy projekt</Link>
        </div>
      </div>
      <div className="container hero__bar">
        <div className="hero__controls">
          <label className="hero__range"><span>Szerokość</span>
            <input type="range" min={MIN} max={span} step={10} value={width} onChange={(e) => setWidth(+e.target.value)} aria-valuetext={`${cm(width)} centymetrów`} />
          </label>
          <fieldset className="swatches"><legend className="visually-hidden">Kolor frontów</legend>
            {COLORS.map((c) => (
              <label key={c} title={DECORS[c].name}><input type="radio" name="hero-color" checked={color === c} onChange={() => setColor(c)} /><i style={{ background: DECORS[c].hex }} /><span className="visually-hidden">{DECORS[c].name}</span></label>
            ))}
          </fieldset>
          <Link className="link" href={`/projektuj/#p=${encodeDesign(design)}`} prefetch={false}>Otwórz ten mebel w projekcie</Link>
        </div>
      </div>
    </section>
  );
}
