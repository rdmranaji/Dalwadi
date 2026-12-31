import ashwin from "@/public/partners/ashwin-dalwadi.jpg";
import malhar from "@/public/partners/malhar-dalwadi.jpg";

// Firm details in one place. Taken from cmadalwadiasso.com on 31 Dec 2026; the firm must confirm them.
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
    phone: "093270 12175",
    tel: "+919327012175",
    email: "ashwin@cmadalwadiasso.com",
    map: "403 Ashirwad Complex Mithakhali Six Roads Ahmedabad 380006",
  },
  {
    city: "Vadodara",
    street: "110, Offtel Towers, R. C. Dutt Road",
    postalCode: "390 007",
    phone: "081417 38585",
    tel: "+918141738585",
    email: "malhar@cmadalwadiasso.com",
    map: "110 Offtel Towers RC Dutt Road Vadodara 390007",
  },
];

export const partners = [
  { name: "CMA Ashwin G. Dalwadi", qualification: "B.Sc., FCMA", photo: ashwin },
  { name: "CMA Haren Bhatt", qualification: "B.Com, ACMA", photo: null },
  { name: "CMA Malay Vakil", qualification: "BE (Production), LLB, ACMA", photo: null },
  { name: "CMA Malhar Dalwadi", qualification: "B.Com, MBA (Finance), FCMA", photo: malhar },
];

export const services = [
  ["Cost audit", "Statutory audit of cost records under the Companies Act, 2013"],
  ["Cost records", "Setting up and maintaining records in the CRA-1 format"],
  ["Audit and assurance", "Internal audit, stock audit and certification"],
  ["GST and indirect tax", "Registration, returns, advice and representation"],
  ["Finance and taxation", "Project finance reports and direct tax support"],
  ["Management consultancy", "Costing systems, cost studies, budgeting and anti-dumping cost work"],
  ["SAP and ERP", "Costing set-up and review inside your ERP"],
  ["XBRL", "Preparing and filing cost audit reports in XBRL"],
  ["KPO services", "Costing and MIS support for Indian companies"],
  ["Training", "Costing, GST and cost record workshops for your team"],
];

export const international = [
  "Accounting and bookkeeping",
  "Tax filing support",
  "Payroll",
  "Company formation support",
  "Virtual assistance",
];

// Form dates need a partner's check before launch.
export const auditSteps = [
  ["CRA-2", "The company appoints", "The Board appoints the cost auditor and the company files the notice.", "Within 30 days of the Board meeting, and within 180 days of the year starting"],
  ["CRA-1", "Records are kept", "The company keeps cost records through the year in the set format.", "All year"],
  ["CRA-3", "The auditor reports", "The cost auditor examines the records and reports to the Board.", "Within 180 days of the year ending"],
  ["CRA-4", "The company files", "The company files the report with the Central Government.", "Within 30 days of receiving the report"],
];
