"use client";
import { useEffect, useId, useState } from "react";
import { clamp, cm } from "@/lib/projekt/model";

/** Pole w centymetrach; na zewnątrz zawsze milimetry. Zapisuje po wyjściu z pola albo Enterem. */
export function NumberField({ label, value, limits, step = 10, onChange }: { label: string; value: number; limits: readonly [number, number]; step?: number; onChange: (mm: number) => void }) {
  const id = useId();
  const [text, setText] = useState(cm(value));
  useEffect(() => setText(cm(value)), [value]);
  const commit = (mm: number) => { const v = clamp(mm, limits); setText(cm(v)); if (v !== value) onChange(v); };
  const typed = () => { const n = parseFloat(text.replace(",", ".")); if (Number.isFinite(n)) commit(n * 10); else setText(cm(value)); };
  return (
    <div className="nf">
      <label htmlFor={id}>{label}</label>
      <div className="nf__box">
        <button type="button" onClick={() => commit(value - step)} disabled={value <= limits[0]} aria-label={`${label}: mniej`}>−</button>
        <input id={id} inputMode="decimal" value={text} onChange={(e) => setText(e.target.value)} onBlur={typed}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); typed(); } if (e.key === "ArrowUp") { e.preventDefault(); commit(value + step); } if (e.key === "ArrowDown") { e.preventDefault(); commit(value - step); } }} />
        <span aria-hidden="true">cm</span>
        <button type="button" onClick={() => commit(value + step)} disabled={value >= limits[1]} aria-label={`${label}: więcej`}>+</button>
      </div>
    </div>
  );
}

export function Counter({ label, value, limits, onChange }: { label: string; value: number; limits: readonly [number, number]; onChange: (n: number) => void }) {
  return (
    <div className="nf" role="group" aria-label={label}>
      <span className="nf__l">{label}</span>
      <div className="nf__box">
        <button type="button" onClick={() => onChange(value - 1)} disabled={value <= limits[0]} aria-label={`${label}: mniej`}>−</button>
        <output className="num" aria-live="polite">{value}</output>
        <button type="button" onClick={() => onChange(value + 1)} disabled={value >= limits[1]} aria-label={`${label}: więcej`}>+</button>
      </div>
    </div>
  );
}
