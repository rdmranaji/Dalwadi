"use client";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

// Rs. 100 of sales, cut into four costs and what is left over. The visitor drags the cuts.
const heads = [
  { name: "Materials", ask: "Do you know the standard, the actual use and the loss for each product?" },
  { name: "People", ask: "How many hours does each product or job take, and what does an hour cost you?" },
  { name: "Operations", ask: "How much of the power, repairs, rent and machine time belongs to each product?" },
  { name: "Selling", ask: "Does each price cover delivery, discounts, commission and office costs?" },
  { name: "Left over", ask: "Is it the same for every product, or do some of them lose money?" },
];
const LEFT = 4;
const MIN = 2;
const businesses: [string, number[]][] = [
  ["Manufacturing", [55, 10, 13, 10, 12]],
  ["Pharma", [40, 14, 14, 20, 12]],
  ["D2C brand", [42, 9, 12, 29, 8]],
  ["Service company", [8, 50, 16, 14, 12]],
  ["Startup", [28, 34, 16, 18, 4]],
];

const trim = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: n < 10 ? 2 : 1 });
// Amount in lakh, written the way people say it.
const money = (lakh: number) => lakh >= 100 ? `₹${trim(lakh / 100)} crore` : lakh >= 1 ? `₹${trim(lakh)} lakh` : `₹${trim(lakh * 100)} thousand`;

export default function CutHundred() {
  const [business, setBusiness] = useState(0);
  const [values, setValues] = useState(businesses[0][1]);
  const [active, setActive] = useState(0);
  const [sales, setSales] = useState("10");
  const [dragging, setDragging] = useState(false);
  const bill = useRef<HTMLDivElement>(null);

  const crore = Math.min(Math.max(Number(sales) || 0, 0), 100000);
  const starts = values.map((_, i) => values.slice(0, i).reduce((a, b) => a + b, 0));
  const before = businesses[business][1][LEFT];
  const gain = values[LEFT] - before;

  function set(i: number, value: number) {
    const v = Math.min(Math.max(Math.round(value), MIN), values[i] + values[LEFT]);
    if (v === values[i]) return;
    setValues(values.map((x, k) => (k === i ? v : k === LEFT ? x + values[i] - v : x)));
  }
  function move(e: PointerEvent<HTMLDivElement>, i: number) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = bill.current!.getBoundingClientRect();
    set(i, ((e.clientX - box.left) / box.width) * 100 - starts[i]);
  }
  function key(e: KeyboardEvent, i: number) {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key];
    if (!step) return;
    e.preventDefault();
    set(i, values[i] + step);
  }

  return (
    <div className="cut">
      <div className="cut-controls">
        <div className="cut-tabs" role="group" aria-label="Kind of business">
          {businesses.map(([name, v], i) => (
            <button key={name} type="button" aria-pressed={business === i} onClick={() => { setBusiness(i); setValues(v); setActive(0); }}>{name}</button>
          ))}
        </div>
        <label className="cut-sales">Yearly sales, ₹ crore
          <input type="number" min="0" step="any" inputMode="decimal" value={sales} onChange={(e) => setSales(e.target.value)} />
        </label>
      </div>

      <div ref={bill} className={dragging ? "bill dragging" : "bill"}>
        {heads.map((h, i) => (
          <div key={h.name} className={`slice slice-${i}${active === i ? " up" : ""}`} style={{ left: `${starts[i]}%`, width: `${values[i]}%` }} onClick={() => setActive(i)} aria-hidden="true">
            <span style={{ transform: `translateX(${-starts[i]}cqw)` }}>₹100.00</span>
          </div>
        ))}
        {heads.slice(0, LEFT).map((h, i) => (
          <div key={h.name} className="grip" role="slider" tabIndex={0} aria-label={`${h.name}, out of ₹100`} aria-valuemin={MIN} aria-valuemax={values[i] + values[LEFT]} aria-valuenow={values[i]} aria-valuetext={`₹${values[i]}. Left over ₹${values[LEFT]}`}
            style={{ left: `${starts[i] + values[i]}%` }}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setActive(i); setDragging(true); }}
            onPointerMove={(e) => move(e, i)} onLostPointerCapture={() => setDragging(false)}
            onFocus={() => setActive(i)} onKeyDown={(e) => key(e, i)} />
        ))}
      </div>

      <div className="cut-heads" role="group" aria-label="Where the money goes">
        {heads.map((h, i) => (
          <button key={h.name} type="button" className={`key-${i}`} aria-pressed={active === i} onClick={() => setActive(i)}>
            <span>{h.name}</span><b>₹{values[i]}</b><small>{crore > 0 ? money(crore * values[i]) : ""}</small>
          </button>
        ))}
      </div>

      <div className="cut-say" aria-live="polite">
        <p className="cut-line">
          {crore === 0
            ? "Enter your yearly sales to see the amounts."
            : gain !== 0
            ? <>Left over goes from ₹{before} to ₹{values[LEFT]}. That is <strong>{money(crore * Math.abs(gain))} {gain > 0 ? "more" : "less"}</strong> a year.</>
            : active === LEFT
              ? <>What is left pays tax, loans and growth: <strong>{money(crore * values[LEFT])}</strong> a year.</>
              : <>₹1 less on {heads[active].name.toLowerCase()} in every ₹100 is <strong>{money(crore)}</strong> a year.</>}
        </p>
        <p>{heads[active].ask}</p>
        <a className="button" href="#contact">Talk to a partner</a>
      </div>
    </div>
  );
}
