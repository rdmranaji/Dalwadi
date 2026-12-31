"use client";
import { useState } from "react";
import { checkCostAudit, type Sector } from "@/lib/cost-audit";

const sectors: [Sector, string][] = [
  ["regulated", "In a regulated sector on the list, such as electricity, petroleum or drugs"],
  ["non-regulated", "In a non-regulated sector on the list, such as cement, chemicals or textiles"],
  ["not-listed", "Not on the list"],
];

export default function CostAuditChecker() {
  const [sector, setSector] = useState<Sector>("non-regulated");
  const [total, setTotal] = useState("120");
  const [product, setProduct] = useState("40");
  const result = checkCostAudit(sector, Number(total) || 0, Number(product) || 0);
  return (
    <section id="check" className="checker">
      <div className="wrap split">
        <div>
          <h2>Does cost audit apply to your company?</h2>
          <p>Use last financial year&rsquo;s turnover. The answer follows the Companies (Cost Records and Audit) Rules, 2014.</p>
          <fieldset>
            <legend>Your product or service is</legend>
            {sectors.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={sector === id} onClick={() => setSector(id)}>{label}</button>
            ))}
          </fieldset>
          <div className="fields">
            <label>Total turnover (₹ crore)
              <input type="number" min="0" inputMode="decimal" value={total} onChange={(e) => setTotal(e.target.value)} />
            </label>
            <label>From listed products (₹ crore)
              <input type="number" min="0" inputMode="decimal" value={product} onChange={(e) => setProduct(e.target.value)} />
            </label>
          </div>
        </div>
        <div className="result" aria-live="polite">
          <p className="result-title">{result.title}</p>
          <p>{result.text}</p>
          <p className="small">A guide only. Exemptions can apply, for example for small companies, exports and special economic zones. Please confirm with a Cost Accountant before you act.</p>
        </div>
      </div>
    </section>
  );
}
