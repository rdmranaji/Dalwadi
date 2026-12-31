import ashwin from "@/public/partners/ashwin.jpg";
import haren from "@/public/partners/haren.jpg";
import malay from "@/public/partners/malay.jpg";
import malhar from "@/public/partners/malhar.jpg";

// Firm details in one place. Source: the firm's profile (PowerPoint, December 2026), then cmadalwadiasso.com.
export const site = {
  name: "Dalwadi & Associates",
  url: "https://www.cmadalwadiasso.com",
  registrationNo: "000338",
  founded: "2012",
  // Keep false until the partners approve the content. True lets Google index the site.
  live: false,
};

export const offices = [
  {
    city: "Ahmedabad",
    street: "403, Ashirwad Complex, behind Sardar Patel Seva Samaj, near Mithakhali Six Roads",
    postalCode: "380 006",
    phone: "93270 12175",
    tel: "+919327012175",
    email: "ashwin@cmadalwadiasso.com",
    map: "403 Ashirwad Complex Mithakhali Six Roads Ahmedabad 380006",
  },
  {
    city: "Vadodara",
    street: "D-308, Shilp Greens, beside Shiv Ashish Party Plot, New VIP Road, Khodiyarnagar",
    postalCode: "390 019",
    phone: "91572 48585",
    tel: "+919157248585",
    email: "malhar@cmadalwadiasso.com",
    map: "Shilp Greens New VIP Road Khodiyarnagar Vadodara 390019",
  },
];

// Positions held at the Institute may appear only in a partner's profile (ICMAI guidelines).
export const partners = [
  { name: "CMA Ashwin G. Dalwadi", role: "Senior Partner", qualification: "B.Sc. (Chemistry), FCMA", photo: ashwin,
    profile: "In cost accountancy since 1977 and in his own practice since 1989. President of the Institute of Cost Accountants of India, 2023-24, and Central Council member, 2023-27." },
  { name: "CMA Haren P. Bhatt", role: "Partner", qualification: "B.Com, ACMA", photo: haren,
    profile: "Worked in costing and finance in the textile and pharmaceutical industries from 1981, and in practice since 2015. Chairman of the Ahmedabad Chapter, 2019-21." },
  { name: "CMA Malay V. Vakil", role: "Partner", qualification: "BE (Production), LLB, FCMA, SAP-CO certified", photo: malay,
    profile: "Began with A. G. Dalwadi & Co. and later worked on SAP costing at IBM India and TCS. Works on management accounting, MIS and SAP costing. Partner since 2012." },
  { name: "CMA Malhar Dalwadi", role: "Partner", qualification: "B.Com, MBA, FCMA, ACMA (UK), CGMA, CIPFA (UK)", photo: malhar,
    profile: "Leads work in audit, costing systems under ERP, project finance and pharmaceutical pricing. With the firm since 2012. Chairman of the Ahmedabad Chapter, 2021-23." },
];

// The third item is the page address, once the page exists.
export const services: [string, string, string?][] = [
  ["Cost audit", "Statutory audit of cost records under the Companies Act, 2013", "/services/cost-audit/"],
  ["Cost records", "Setting up and maintaining statutory cost records in the CRA-1 format"],
  ["Internal and inventory audit", "Internal audit, inventory audit and fixed asset verification"],
  ["Certification", "CAS-4, export, DPCO price and local content certificates"],
  ["GST and indirect tax", "GST advice, compliance and representation"],
  ["Pharmaceutical pricing", "NPPA compliance and product pricing under the drug price order"],
  ["Management consultancy", "Costing systems, product costing, budgets, MIS, procedures and internal controls"],
  ["SAP and ERP costing", "Costing design and implementation support, including SAP S/4HANA upgrades"],
  ["Project finance", "Feasibility reports, project reports and fund management"],
  ["Accounting and bookkeeping", "Day-to-day accounts and accounting system integration"],
  ["XBRL", "Preparing and filing cost audit reports in XBRL"],
  ["KPO and training", "Costing and MIS support, and workshops for your team"],
];

// Order on the home page. Every service above appears in one group.
export const serviceGroups: [string, string[]][] = [
  ["Audit and compliance", ["Cost audit", "Cost records", "Internal and inventory audit", "Certification", "XBRL"]],
  ["Costing and control", ["Management consultancy", "SAP and ERP costing", "Pharmaceutical pricing"]],
  ["Tax, accounts and finance", ["GST and indirect tax", "Accounting and bookkeeping", "Project finance", "KPO and training"]],
];

// Turnover figures come from Rule 3 and Rule 4 (see cost-audit.ts).
export const stages = [
  { name: "Starting up", sign: "New company, first customers", title: "Get the base right",
    work: ["Accounts and bookkeeping set up from the first invoice", "GST advice and compliance", "Product or service costing, so that prices rest on real figures", "Project and feasibility reports for a bank or investor"],
    action: "Talk to a partner", href: "/#contact" },
  { name: "Growing", sign: "More products, people and places", title: "See profit by product, not only in total",
    work: ["A costing system for each product, plant or project", "Budgets and monthly MIS for the owners", "Internal audit, stock audit and asset verification", "Costing inside SAP or your ERP"],
    action: "Talk to a partner", href: "/#contact" },
  { name: "₹35 crore and above", sign: "Total turnover, listed products", title: "Cost records may now be required by law",
    work: ["A check of whether your products are on the list in Rule 3", "Cost records in the CRA-1 format", "Certificates such as CAS-4, export and local content"],
    action: "Check your company", href: "/#check" },
  { name: "₹50 crore and above", sign: "Cost audit limits begin", title: "Cost audit may now apply",
    work: ["The limits: ₹50 crore for regulated sectors and ₹100 crore for others, plus a limit for the listed products", "Cost audit and the CRA-3 report to your Board", "The report prepared in XBRL for filing in Form CRA-4"],
    action: "Read about cost audit", href: "/services/cost-audit/" },
];

export const industries = [
  ["Manufacturing", "Pharmaceuticals, bulk drugs and biotech, chemicals, dyes and intermediates, petroleum, fertilizer, industrial gases, engineering, steel tubes, electric motors, cables and conductors, electronics, dry cell batteries, solar and renewable energy, textiles, paper, food products, edible oils, cosmetics, toiletries and soaps."],
  ["Services", "Education, healthcare, construction, power, telecommunication, hotels and restaurants."],
];

export const international = [
  "Accounting and bookkeeping",
  "Tax filing support",
  "Payroll",
  "Company formation support",
  "Virtual assistance",
];

// Checked against the ICMAI FAQ of February 2024 and Rules 4 and 6 on 31 Dec 2026. A partner must confirm before launch.
export const auditSteps = [
  ["CRA-2", "The company appoints", "The Board appoints the cost auditor and the company files the notice.", "Within 30 days of the Board meeting, and within 180 days of the year starting"],
  ["CRA-1", "Records are kept", "The company keeps cost records through the year in the set format.", "All year"],
  ["CRA-3", "The auditor reports", "The cost auditor examines the records and reports to the Board.", "Within 180 days of the year ending"],
  ["CRA-4", "The company files", "The company files the report with the Central Government.", "Within 30 days of receiving the report"],
];
