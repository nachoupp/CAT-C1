import { useEffect, useRef, useState } from "react";

/** Ona de recepció del micròfon: barres que es mouen amb el volum de la veu; avisa si passen segons sense sentir res. */
export function LevelMeter({ level, recording, seconds, heard }: { level: number; recording: boolean; seconds: number; heard: boolean }) {
  const [bars, setBars] = useState<number[]>(() => Array(28).fill(0.06));
  const last = useRef(0);
  last.current = level;
  useEffect(() => {
    if (!recording) { setBars(Array(28).fill(0.06)); return; }
    const t = setInterval(() => setBars((b) => [...b.slice(1), Math.max(0.06, last.current)]), 80);
    return () => clearInterval(t);
  }, [recording]);
  if (!recording) return null;
  return (
    <div className="space-y-1" role="img" aria-label="Nivell del micròfon">
      <div className="flex h-12 items-center justify-center gap-[3px]">
        {bars.map((v, i) => <span key={i} className={`w-[5px] rounded-full ${heard ? "bg-accent" : "bg-muted/50"}`} style={{ height: `${Math.round(8 + v * 40)}px` }} />)}
      </div>
      {!heard && seconds >= 3 && <div className="text-center text-[13px] text-bad">No et sento. Acosta't al micròfon, puja el volum o revisa el permís del navegador.</div>}
    </div>
  );
}
