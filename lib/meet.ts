// The introduction in the hero. "who" is the partner's place in the partners list; null means any partner.
// The match follows the partner profiles. Malhar must confirm it before launch.
export const businesses: { name: string; bring: string }[] = [
  { name: "manufacturing company", bring: "Last year's financial statements" },
  { name: "pharmaceutical company", bring: "Last year's financial statements" },
  { name: "service company", bring: "Last year's financial statements" },
  { name: "startup", bring: "Your plan and your figures so far" },
];

export const topics: { name: string; who: number | null; start: string; bring: string[] }[] = [
  { name: "cost audit", who: 0, start: "We first look at your products and turnover, to see whether cost audit applies to you.", bring: ["Turnover for each product", "Your last cost audit report, if there is one"] },
  { name: "product costing", who: 1, start: "We start with one product: its materials, process, wastage and selling price.", bring: ["Material and process details for one product", "Your present cost sheet"] },
  { name: "SAP costing and MIS", who: 2, start: "We start with the report you get today, and the decision you need it for.", bring: ["A sample of your monthly report", "The name of your ERP and the modules in use"] },
  { name: "project finance", who: 3, start: "We go through the project, its cost, and the report your bank has asked for.", bring: ["Project cost and quotations", "The bank's list of papers"] },
  { name: "medicine pricing", who: 3, start: "We first check whether the drug price order covers your product.", bring: ["Product list with strength and pack size", "Any letter from NPPA"] },
  { name: "GST", who: null, start: "Either office will fix a time for you with a partner.", bring: ["The notice or return in question", "Your GST registration certificate"] },
];
