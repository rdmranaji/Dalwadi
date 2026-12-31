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
