"use client";
import { useState } from "react";

// 100 coins stand for Rs. 100 of sales. They form the rupee sign, then sort into one stack per cost head.
type Head = { name: string; ask: string };
const heads: Head[] = [
  { name: "Materials", ask: "Do you know the standard quantity, the actual quantity and the loss for each product?" },
  { name: "People", ask: "How many hours does each product, job or client take, and what does an hour cost you?" },
  { name: "Operations", ask: "Power, repairs, rent and machine time: how much of it belongs to each product?" },
  { name: "Selling", ask: "Does the price of each product cover delivery, discounts, commission and office costs?" },
  { name: "Left over", ask: "This part pays tax, loans and growth. Is it the same for every product, or do some lose money?" },
];
const LEFT = 4;
const examples: [string, number[]][] = [
  ["Factory", [55, 10, 13, 10, 12]],
  ["Pharma", [40, 14, 14, 20, 12]],
  ["Online brand", [44, 10, 12, 27, 7]],
  ["Startup", [6, 52, 14, 20, 8]],
];

// First and last column of each run of coins, row by row. 100 coins in all.
const rows = [[0, 12], [0, 12], [7, 9], [7, 10], [0, 12], [0, 12], [7, 10], [6, 9], [0, 7], [0, 6], [3, 5], [4, 6], [5, 7], [6, 8], [7, 9], [8, 10]];
const sign = rows.flatMap(([a, b], y) => Array.from({ length: b - a + 1 }, (_, i) => [130 + (a + i) * 25, 18 + y * 25]));

const MAX = 60; // tallest stack that fits
const split = (values: number[]) => {
  let id = 0;
  return values.map((v) => Array.from({ length: v }, () => id++));
};

export default function HundredRupees() {
  const [stacks, setStacks] = useState(() => split(examples[0][1]));
  const [example, setExample] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const sorted = example !== null;

  const choose = (name: string, values: number[]) => { setStacks(split(values)); setExample(name); setActive(0); };
  const change = (value: number) => {
    const next = stacks.map((s) => [...s]);
    const left = next[LEFT];
    while (next[active].length < value && left.length > 0) next[active].push(left.pop()!);
    while (next[active].length > value && left.length < MAX) left.push(next[active].pop()!);
    setStacks(next);
    setExample("own");
  };

  const coins: { x: number; y: number; head: number }[] = [];
  stacks.forEach((stack, head) => stack.forEach((id, i) => {
    coins[id] = sorted
      ? { x: 21 + head * 112 + (i % 4) * 23, y: 389 - Math.floor(i / 4) * 23, head }
      : { x: sign[id][0], y: sign[id][1], head };
  }));
  const left = stacks[LEFT].length;

  return (
    <div className="rupee">
      <div className="choices" role="group" aria-label="Choose a business">
        {examples.map(([name, values]) => (
          <button key={name} type="button" aria-pressed={example === name} onClick={() => choose(name, values)}>{name}</button>
        ))}
      </div>
      <svg viewBox="0 0 560 404" role="img" aria-label={sorted ? `₹100 of sales: ${heads.map((h, i) => `${h.name} ₹${stacks[i].length}`).join(", ")}` : "The rupee sign, made of 100 coins"}>
        {coins.map((c, id) => (
          <g key={id} className={`coin head-${c.head}`} style={{ transform: `translate(${c.x}px, ${c.y}px)`, transitionDelay: example === "own" ? "0ms" : `${id * 5}ms` }}>
            <circle r="10.5" /><circle r="6.5" className="rim" />
          </g>
        ))}
      </svg>
      <div className="rupee-foot">
      {sorted ? (
        <>
          <div className="heads" role="group" aria-label="Cost heads">
            {heads.map((h, i) => (
              <button key={h.name} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
                <b>₹{stacks[i].length}</b><span>{h.name}</span>
              </button>
            ))}
          </div>
          <div className="ask">
            <p aria-live="polite">{active === LEFT && left === 0 ? "Nothing is left over from this sale. Which cost would you look at first?" : heads[active].ask}</p>
            {active !== LEFT && (
              <label>{heads[active].name}: ₹{stacks[active].length} of every ₹100
                <input type="range" min="0" max={MAX} value={stacks[active].length} onChange={(e) => change(Number(e.target.value))} />
              </label>
            )}
          </div>
          <p className="small">Example figures, not industry averages. Choose a stack and move the slider to try your own.</p>
        </>
      ) : (
        <p className="rupee-hint">Here is ₹100 of your sales. Choose a business above to see where it goes.</p>
      )}
      </div>
    </div>
  );
}
