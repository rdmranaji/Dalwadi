// Knowledge bank. To add a document, add one line to the right group.
// Fields: title, date or edition, source, link, and "added" (yyyy-mm-dd) if it should show under "Latest updates".
// Link to the official file. Do not upload copies: they go out of date.
export type Doc = { title: string; date: string; source: string; url: string; added?: string };
export type Group = { id: string; name: string; intro: string; docs: Doc[] };

const PD = "https://cdn.icmai.in/upload/members/pd/";
const CASB = "https://cdn.icmai.in/upload/casb/";
const d = (title: string, date: string, source: string, url: string, added?: string): Doc => ({ title, date, source, url, added });

const standards: [string, string, string][] = [
  ["CAS 1: Classification of cost", "Revised 2015", "CAS1-Revised.pdf"],
  ["CAS 2: Capacity determination", "Revised 2024", "CAS-2-Revised-2024.pdf"],
  ["CAS 3: Production and operation overheads", "Revised 2015", "CAS_3_Revised_2015_Final.pdf"],
  ["CAS 4: Cost of production, acquisition or supply of goods, or provision of services", "Revised 2018", "CAS_4_Revised_28022019.pdf"],
  ["CAS 5: Average (equalised) cost of transportation", "", "CAS5.pdf"],
  ["CAS 6: Material cost", "Limited revision 2017", "CAS-6-LR-01042017-Revised.pdf"],
  ["CAS 7: Employee cost", "Limited revision 2017", "CAS-7-LR-01042017-Revised.pdf"],
  ["CAS 8: Cost of utilities", "Limited revision 2017", "CAS-8-LR-06042017-Revised.pdf"],
  ["CAS 9: Packing material cost", "Limited revision 2017", "CAS-9-LR-06042017-Revised.pdf"],
  ["CAS 10: Direct expenses", "Limited revision 2017", "CAS-10-LR-06042017-Revised.pdf"],
  ["CAS 11: Administrative overheads", "Limited revision 2017", "CAS-11-LR-06042017-Revised.pdf"],
  ["CAS 12: Repairs and maintenance cost", "Limited revision 2017", "CAS-12-LR-01042017-Revised.pdf"],
  ["CAS 13: Cost of service cost centre", "Limited revision 2017", "CAS-13-LR-06042017-Revised.pdf"],
  ["CAS 14: Pollution control cost", "Limited revision 2017", "CAS-14-LR-06042017-Revised.pdf"],
  ["CAS 15: Selling and distribution overheads", "", "CAS15.pdf"],
  ["CAS 16: Depreciation and amortisation", "Limited revision 2017", "CAS-16-LR-01042017-Revised.pdf"],
  ["CAS 17: Interest and financing charges", "Limited revision 2017", "CAS-17-LR-01042017-Revised.pdf"],
  ["CAS 18: Research and development costs", "", "CAS18.pdf"],
  ["CAS 19: Joint costs", "", "CAS19.pdf"],
  ["CAS 20: Royalty and technical know-how fee", "Limited revision 2017", "CAS-20-LR-06042017-Revised.pdf"],
  ["CAS 21: Quality control", "Limited revision 2017", "CAS-21-LR-06042017-Revised.pdf"],
  ["CAS 22: Manufacturing cost", "Limited revision 2017", "CAS-22-LR-06042017-Revised.pdf"],
  ["CAS 23: Overburden removal cost", "Limited revision 2024", "CAS-23-2609-2024.pdf"],
  ["CAS 24: Treatment of revenue in cost statements", "Limited revision 2017", "CAS-24-LR-06042017-Revised.pdf"],
];

const notes: [string, string][] = [
  ["CAS 2: Capacity determination (for the 2015 version)", "gncas2-revised-2015.pdf"],
  ["CAS 4: Cost of production for captive consumption", "gncas4.pdf"],
  ["CAS 6: Material cost", "gncas6.pdf"],
  ["CAS 7: Employee cost", "gncas7.pdf"],
  ["CAS 8: Cost of utilities", "gncas8.pdf"],
  ["CAS 9: Packing material cost", "gncas9.pdf"],
  ["CAS 10: Direct expenses", "gncas10.pdf"],
  ["CAS 11: Administrative overheads", "gncas11.pdf"],
  ["CAS 12: Repairs and maintenance cost", "gncas12-RMC.pdf"],
  ["CAS 13: Cost of service cost centre", "gncas13.pdf"],
  ["Cost records for the construction industry, including real estate", "gncas-construction.pdf"],
  ["Treatment of costs relating to CSR activities", "GN-Treatment-CSR.pdf"],
  ["Compilation engagements by a cost accountant", "GN_CE_28022019.pdf"],
];

export const groups: Group[] = [
  {
    id: "acts-and-rules",
    name: "Acts and rules",
    intro: "Start with the consolidated rules. The notifications below them show how the rules changed.",
    docs: [
      d("Companies (Cost Records and Audit) Rules, 2014, consolidated", "Updated 2025", "ICMAI", PD + "Companies_CRAR_2019_Rev.pdf"),
      d("Section 148 of the Companies Act, 2013: cost records and cost audit", "Act of 2013", "Income Tax Department", "https://www.incometaxindia.gov.in/w/section-148-79"),
      d("Companies Act, 2013: full text by chapter", "Current version", "Ministry of Corporate Affairs", "https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks/acts.html?act=NTk2MQ=="),
      d("Amendment Rules, 2025: new Forms CRA-2 and CRA-4", "30 May 2025", "ICMAI", PD + "MCA_Amendment_Rules_July_2025.pdf"),
      d("Amendment Rules, 2019: changes for GST in Forms CRA-1 and CRA-3", "15 October 2019", "ICMAI", PD + "CRA_Ammendment_18102019.pdf"),
      d("Amendment Rules, 2016", "14 July 2016", "ICMAI", PD + "Third-Ammendment.pdf"),
      d("Amendment Rules, 2015", "12 June 2015", "ICMAI", PD + "Second-Ammendment.pdf"),
      d("Amendment Rules, 2014", "31 December 2014", "ICMAI", PD + "Gazette-New-Cost-Rules.pdf"),
    ],
  },
  {
    id: "notifications-and-circulars",
    name: "Notifications and circulars",
    intro: "Newest first.",
    docs: [
      d("Cost records and cost audit when a micro or small enterprise becomes a medium enterprise", "22 December 2026", "ICMAI", PD + "Advisory%20for%20PCMAs%20Dec%202026_20261222093843.pdf", "2026-12-22"),
      d("CBIC Circular 226/20/2024-GST: refund of additional IGST when export prices are revised", "11 July 2024", "ICMAI", PD + "Circular_CBD_Certification_CMAs.pdf", "2024-07-11"),
      d("Unit of measure for the annexures to the cost audit report", "2024", "ICMAI", PD + "Advisory_UOM_0905_2024.pdf", "2024-05-09"),
      d("Cost data format for the reasonability guidelines on P&K fertilizers", "18 January 2024", "ICMAI", PD + "Guidelines_P&K_NBS.pdf"),
      d("Communication to the previous cost auditor made mandatory", "26 May 2023", "ICMAI", PD + "Council_2605_23.pdf"),
      d("Format of communication to the previous cost auditor", "28 October 2022", "ICMAI", "https://cdn.icmai.in/upload/about/Institute/Notifications/Council_2810_22_Format.pdf"),
    ],
  },
  {
    id: "forms-and-questions",
    name: "Forms and questions",
    intro: "Take forms from the Ministry's page each time, because they change.",
    docs: [
      d("Company forms, including CRA-2 and CRA-4", "Current versions", "Ministry of Corporate Affairs", "https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks/forms.html"),
      d("Questions and answers on cost records and cost audit", "February 2024", "ICMAI", "https://cdn.icmai.in/upload/members/TC_CRA_1602_24.pdf"),
    ],
  },
  {
    id: "cost-accounting-standards",
    name: "Cost accounting standards",
    intro: "The standards used to prepare and certify cost statements.",
    docs: [
      ...standards.map(([t, r, f]) => d(t, r, "ICMAI", CASB + f)),
      d("CAS 25: Valuation of inventory", "Issued February 2026", "ICMAI", CASB + "CASB_VI_Feb_2026.pdf", "2026-02-12"),
      d("Generally Accepted Cost Accounting Principles", "", "ICMAI", CASB + "GACAP-Final.pdf"),
      d("Glossary of terms", "", "ICMAI", CASB + "Glossary.pdf"),
    ],
  },
  {
    id: "guidance-notes",
    name: "Guidance notes",
    intro: "Explanations and examples for using the standards.",
    docs: notes.map(([t, f]) => d(t, "", "ICMAI", CASB + f)),
  },
  {
    id: "cost-auditing-standards",
    name: "Cost auditing standards",
    intro: "The standards a cost auditor follows.",
    docs: [
      d("SCA 101: Planning an audit of cost statements", "Approved September 2015", "ICMAI", "https://cdn.icmai.in/upload/caasb/CAAS-101.pdf"),
      d("SCA 102: Cost audit documentation", "Approved September 2015", "ICMAI", "https://cdn.icmai.in/upload/caasb/CAAS-102.pdf"),
      d("SCA 103: Overall objectives of the cost auditor and conduct of the audit", "Approved September 2015", "ICMAI", "https://cdn.icmai.in/upload/caasb/CAAS-103.pdf"),
      d("SCA 104: Knowledge of business, its processes and the business environment", "Approved September 2015", "ICMAI", "https://cdn.icmai.in/upload/caasb/CAAS-104.pdf"),
      d("Questions and answers on Standards 101 to 104", "July 2020", "ICMAI", "https://cdn.icmai.in/upload/caasb/FAQs_29072020.pdf"),
      d("Questions and answers on Standards 101 to 104, second set", "January 2021", "ICMAI", "https://cdn.icmai.in/upload/caasb/FAQs_Cost_Auditing_14_Jan_21.pdf"),
    ],
  },
  {
    id: "drug-pricing",
    name: "Drug pricing",
    intro: "For pharmaceutical companies.",
    docs: [
      d("Drugs (Prices Control) Order, 2013, with amendments", "Amended up to 25 May 2023", "Department of Pharmaceuticals", "https://www.pharma-dept.gov.in/sites/default/files/2.DPCO%20inclusive%20of%20all%20ammendments%20Pg%201-76.pdf"),
      d("Acts and orders page, for later amendments", "Current list", "Department of Pharmaceuticals", "https://www.pharma-dept.gov.in/act"),
    ],
  },
];

export const latest = groups
  .flatMap((g) => g.docs)
  .filter((x) => x.added)
  .sort((a, b) => b.added!.localeCompare(a.added!))
  .slice(0, 3);
