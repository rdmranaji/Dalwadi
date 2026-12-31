"use client";
import { useState } from "react";
import Link from "next/link";
import { stages } from "@/lib/site";

export default function StagePath() {
  const [active, setActive] = useState(0);
  const s = stages[active];
  return (
    <div className="stage-path">
      <div className="stage-tabs" role="group" aria-label="Choose your stage">
        {stages.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
            <b>{x.name}</b><span>{x.sign}</span>
          </button>
        ))}
      </div>
      <div className="stage-panel" aria-live="polite">
        <h3>{s.title}</h3>
        <ul className="lines">{s.work.map((w) => <li key={w}>{w}</li>)}</ul>
        <Link className="button" href={s.href}>{s.action}</Link>
      </div>
    </div>
  );
}
