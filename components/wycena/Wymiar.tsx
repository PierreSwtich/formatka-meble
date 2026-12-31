"use client";
import { useId } from "react";
import { cm } from "@/lib/projekt/model";

/** Suwak wyglądający jak linia wymiarowa na rysunku technicznym. */
export function Wymiar({ label, value, limits, onChange, step = 100 }: { label: string; value: number; limits: readonly [number, number]; onChange: (mm: number) => void; step?: number }) {
  const id = useId();
  return (
    <div className="dimr">
      <div className="dimr__top"><label htmlFor={id}>{label}</label><b>{cm(value)} cm</b></div>
      <input id={id} type="range" min={limits[0]} max={limits[1]} step={step} value={value} onChange={(e) => onChange(+e.target.value)} aria-valuetext={`${cm(value)} centymetrów`} />
    </div>
  );
}
