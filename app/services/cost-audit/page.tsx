import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { AUDIT_LIMITS, RECORDS_LIMIT } from "@/lib/cost-audit";
import { auditSteps, offices, site } from "@/lib/site";

const path = "/services/cost-audit/";

export const metadata: Metadata = {
  title: "Cost Audit in Ahmedabad and Vadodara | Dalwadi & Associates",
  description: "What a cost audit is, which companies need one, the turnover limits, forms CRA-1 to CRA-4 and their time limits, and how Dalwadi & Associates carries it out.",
  alternates: { canonical: path },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Cost audit",
      serviceType: "Statutory cost audit",
      url: site.url + path,
      provider: { "@type": "Organization", "@id": `${site.url}/#firm`, name: site.name, url: site.url },
      areaServed: { "@type": "Country", name: "India" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Cost audit", item: site.url + path },
      ],
    },
  ],
};

const { regulated, "non-regulated": other } = AUDIT_LIMITS;

const sectors = [
  ["Regulated sectors", regulated, "Telecommunication, electricity, petroleum products, drugs and pharmaceuticals, fertilisers, sugar and industrial alcohol"],
  ["Other listed sectors", other, "Among others: cement, iron and steel, chemicals, textiles, paper, plastics, edible oil, construction, electricals and electronics, health and education services"],
] as const;

const exemptions = [
  "Exports paid in foreign exchange are more than 75% of total revenue",
  "The company operates from a special economic zone",
  "Electricity is generated in a captive plant for the company's own use",
];

const firmDoes = [
  "Checks if the rules apply, product by product",
  "Plans the audit and lists the records needed",
  "Examines cost records and cost statements",
  "Reconciles cost accounts with financial accounts",
  "Discusses observations with your team",
  "Gives the cost audit report to your Board in Form CRA-3",
];

const youProvide = [
  "Audited financial statements and trial balance",
  "Cost records and cost statements for each product",
  "Production, sales and stock quantities",
  "Material, labour, power and overhead details",
  "GST returns for reconciliation",
  "Related party transactions",
];

const questions = [
  ["Which year's turnover counts?", "The financial year just before the one being checked. For 2026-27, look at the turnover of 2025-26."],
  ["Can our statutory auditor also do the cost audit?", "No. The cost auditor must be a cost accountant in practice, or a firm of cost accountants, and cannot be the company's statutory auditor."],
  ["If we are exempt from cost audit, do we still keep cost records?", "Usually yes. The exemptions for exports, special economic zones and captive power remove the audit, not the duty to keep cost records."],
  ["Do the rules apply to small companies?", "Companies classified as micro or small enterprises under the MSMED Act are outside these rules."],
  ["What if the cost auditor leaves during the year?", "The Board fills the vacancy within 30 days, and the company informs the Central Government in Form CRA-2 within 30 days of the new appointment."],
];

export default function CostAuditPage() {
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <main>
        <div className="wrap page-head">
          <nav aria-label="Breadcrumb" className="small"><Link href="/">Home</Link> / <Link href="/#services">Services</Link> / Cost audit</nav>
          <h1>Cost audit</h1>
          <p className="lead">A cost audit is an independent check of a company&rsquo;s cost records by a practising cost accountant. Section 148 of the Companies Act, 2013 requires it for listed products and services once turnover crosses set limits.</p>
          <p className="actions">
            <Link className="button" href="/#check">Check if it applies to you</Link>
            <Link className="button outline" href="/#contact">Contact the firm</Link>
          </p>
        </div>

        <section className="white">
          <div className="wrap block">
            <h2>Which companies need a cost audit</h2>
            <p>Both turnover limits must be met in the previous financial year.</p>
            <div className="limits">
              {sectors.map(([name, limit, examples]) => (
                <div key={name}>
                  <h3>{name}</h3>
                  <dl>
                    <div><dt>Total turnover</dt><dd>₹{limit.total} crore or more</dd></div>
                    <div><dt>From listed products or services</dt><dd>₹{limit.product} crore or more</dd></div>
                  </dl>
                  <p>{examples}.</p>
                </div>
              ))}
            </div>
            <p className="note">Cost records are a separate, earlier step. They are required once total turnover reaches ₹{RECORDS_LIMIT} crore. A company that sells products from both groups needs a closer check.</p>
          </div>
        </section>

        <section className="wrap block split">
          <div>
            <h2>When a cost audit is not needed</h2>
            <p>Even above the limits, a company is exempt from cost audit in these cases.</p>
          </div>
          <ul className="lines">{exemptions.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>

        <section className="tint">
          <div className="wrap block split">
            <div><h2>What the firm does</h2><ul className="lines">{firmDoes.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h2>What you provide</h2><ul className="lines">{youProvide.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </section>

        <section className="wrap block">
          <h2>Forms and time limits</h2>
          <ol className="steps">
            {auditSteps.map(([form, name, text, when]) => (
              <li key={form}><span className="form-tag">{form}</span><h3>{name}</h3><p>{text}</p><p className="when">{when}</p></li>
            ))}
          </ol>
          <p className="note">For CRA-2, whichever date comes first applies. The government can extend dates, so check for a current circular before you file.</p>
        </section>

        <section className="white">
          <div className="wrap block split">
            <h2>Common questions</h2>
            <div className="questions">
              {questions.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
            </div>
          </div>
        </section>

        <section className="wrap block split">
          <div>
            <h2>Contact the firm</h2>
            {offices.map((o) => (
              <p key={o.city} className="contact-line"><strong>{o.city}</strong> <a href={`tel:${o.tel}`}>{o.phone}</a> <a href={`mailto:${o.email}`}>{o.email}</a></p>
            ))}
          </div>
          <div>
            <h2>Sources</h2>
            <p>Companies (Cost Records and Audit) Rules, 2014, and the <a href="https://icmai.in/upload/Technical_Cell/TC_CRA_1602_24.pdf">ICMAI questions and answers on cost records and audit</a>. Read both in the <Link href="/knowledge-bank/">knowledge bank</Link>.</p>
            <p className="small">Last checked on 31 December 2026. General information, not advice for a particular company.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
