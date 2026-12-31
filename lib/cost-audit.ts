// Turnover limits in Rs. crore, Companies (Cost Records and Audit) Rules, 2014.
// Checked against Rule 4 on 31 Dec 2026. A partner must confirm before launch.
export type Sector = "regulated" | "non-regulated" | "not-listed";

export const RECORDS_LIMIT = 35;
export const AUDIT_LIMITS = {
  regulated: { total: 50, product: 25 },
  "non-regulated": { total: 100, product: 35 },
};

export function checkCostAudit(sector: Sector, total: number, product: number) {
  if (sector === "not-listed")
    return {
      title: "The rules are unlikely to apply",
      text: "Cost records and cost audit are required only for the products and services listed in Rule 3.",
    };
  if (total < RECORDS_LIMIT)
    return {
      title: "Below the limit for cost records",
      text: `Cost records are required once total turnover reaches ₹${RECORDS_LIMIT} crore.`,
    };
  const limit = AUDIT_LIMITS[sector];
  if (total >= limit.total && product >= limit.product)
    return {
      title: "Cost records and cost audit are likely to apply",
      text: `Total turnover is at or above ₹${limit.total} crore, and listed products are at or above ₹${limit.product} crore.`,
    };
  return {
    title: "Cost records are likely to apply, but not cost audit",
    text: `Cost audit starts when total turnover reaches ₹${limit.total} crore and listed products reach ₹${limit.product} crore.`,
  };
}
