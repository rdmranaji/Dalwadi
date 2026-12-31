"use client";
import { useState } from "react";

const stages = [
  ["Prime cost", "materials, direct labour and direct expenses that can be traced to the product."],
  ["Works cost", "prime cost plus factory overheads, such as power, repairs and supervision."],
  ["Cost of production", "works cost plus quality control, research and the administration that supports production."],
  ["Cost of sales", "cost of production plus the cost of selling and delivering the product."],
];

export default function CostBuildUp() {
  const [active, setActive] = useState(0);
  return (
    <div className="card build-up">
      <h2>How the cost of a product builds up</h2>
      <p className="small">Choose a stage. Bars are not to scale.</p>
      {stages.map(([name], i) => (
        <button key={name} type="button" className="stage" aria-pressed={active === i} onClick={() => setActive(i)}>
          <span>{name}</span>
          <span className="bar" aria-hidden="true">
            {stages.slice(0, i + 1).map(([part], k) => <i key={part} className={`part part-${k}`} />)}
          </span>
        </button>
      ))}
      <p className="stage-text" aria-live="polite"><strong>{stages[active][0]}:</strong> {stages[active][1]}</p>
    </div>
  );
}
