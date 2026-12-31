import Image from "next/image";
import CostAuditChecker from "@/components/CostAuditChecker";
import CostBuildUp from "@/components/CostBuildUp";
import EnquiryForm from "@/components/EnquiryForm";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import { auditSteps, international, offices, partners, services, site } from "@/lib/site";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name },
    {
      "@type": "Organization",
      "@id": `${site.url}/#firm`,
      name: site.name,
      url: site.url,
      foundingDate: site.founded,
      identifier: { "@type": "PropertyValue", name: "Firm Registration No.", value: site.registrationNo },
    },
    ...offices.map((o) => ({
      "@type": "AccountingService",
      "@id": `${site.url}/#${o.city.toLowerCase()}`,
      name: `${site.name}, ${o.city}`,
      url: site.url,
      telephone: o.tel,
      email: o.email,
      parentOrganization: { "@id": `${site.url}/#firm` },
      address: { "@type": "PostalAddress", streetAddress: o.street, addressLocality: o.city, addressRegion: "Gujarat", postalCode: o.postalCode.replace(" ", ""), addressCountry: "IN" },
    })),
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      {!site.live && <p className="draft">Draft for review. Details are not yet approved by the firm.</p>}
      <Header />
      <main id="top">
        <section className="wrap split hero">
          <div>
            <h1>Cost accountants for cost audit, cost records and GST</h1>
            <p className="lead">Dalwadi &amp; Associates is a partnership firm of Cost Accountants with offices in Ahmedabad and Vadodara. We work with companies on statutory cost audit, costing systems and indirect tax.</p>
            <p className="actions">
              <a className="button" href="#check">Check if cost audit applies</a>
              <a className="button outline" href="#services">See all services</a>
            </p>
            <p className="small">Firm Registration No. {site.registrationNo}. Established in {site.founded}.</p>
          </div>
          <CostBuildUp />
        </section>

        <CostAuditChecker />

        <section id="services" className="wrap block">
          <h2>Services in India</h2>
          <ul className="services">
            {services.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
          </ul>
        </section>

        <section id="international" className="wrap">
          <div className="panel split">
            <div>
              <h2>International services</h2>
              <p>Accounting support for businesses and accounting firms outside India, delivered from Ahmedabad.</p>
              <p className="small">Where local law asks for a licensed person to sign or file, that person does so in your country.</p>
            </div>
            <ul className="lines">{international.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </section>

        <section className="wrap block split">
          <h2>Industries we have worked in</h2>
          <p className="industries">Bulk drugs and formulations, cosmetics and toiletries, chemicals, dyes and intermediates, engineering, electrical cables, edible oils, paper, steel tubes, soaps and detergents, industrial gases, electricity, electronics, dry cell batteries, textiles, telecommunication, fertilizer, education and hospitals.</p>
        </section>

        <section className="white">
          <div className="wrap block">
            <h2>A cost audit, from appointment to filing</h2>
            <p>Four forms mark the year. The company and the cost auditor each have a part.</p>
            <ol className="steps">
              {auditSteps.map(([form, name, text, when]) => (
                <li key={form}><span className="form-tag">{form}</span><h3>{name}</h3><p>{text}</p><p className="when">{when}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="wrap block">
          <h2>The partners</h2>
          <p>Each engagement is led by a partner, who is your contact from start to finish.</p>
          <ul className="partners">
            {partners.map((p) => (
              <li key={p.name}>
                {p.photo ? (
                  <Image src={p.photo} alt={p.name} width={320} height={320} />
                ) : (
                  <svg role="img" aria-label="Photo to come" viewBox="0 0 200 200"><circle cx="100" cy="80" r="34" /><path d="M34 200c0-42 28-70 66-70s66 28 66 70z" /></svg>
                )}
                <h3>{p.name}</h3>
                <p>{p.qualification}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="resources" className="tint">
          <div className="wrap block split">
            <div>
              <h2>Guides for finance teams</h2>
              <p>Every guide names the partner who reviewed it and the date it was last checked.</p>
            </div>
            <ul className="lines">
              <li><a href="#check">Does cost audit apply to you?</a></li>
              <li>CRA-1 to CRA-4, explained <span className="small">(coming)</span></li>
              <li>Cost audit due dates <span className="small">(coming)</span></li>
              <li>List of cost accounting standards <span className="small">(coming)</span></li>
            </ul>
          </div>
        </section>

        <section id="contact" className="wrap block split">
          <div>
            <h2>Contact our offices</h2>
            {offices.map((o) => (
              <div key={o.city} className="office">
                <h3>{o.city}</h3>
                <address>{o.street}, {o.city} {o.postalCode}</address>
                <p>
                  <a href={`tel:${o.tel}`}>{o.phone}</a>
                  <a href={`mailto:${o.email}`}>{o.email}</a>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.map)}`}>Open map</a>
                </p>
              </div>
            ))}
          </div>
          <EnquiryForm />
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="split">
            <div><Logo /><p><strong className="footer-name">{site.name}</strong><br />Cost Accountants<br />Firm Registration No. {site.registrationNo}<br />{offices[0].street}, {offices[0].city} {offices[0].postalCode}</p></div>
            <nav aria-label="Footer"><a href="#services">Services</a><a href="#international">International</a><a href="#resources">Resources</a><a href="#disclaimer">Disclaimer</a></nav>
          </div>
          <p id="disclaimer" className="disclaimer"><strong>Disclaimer:</strong> The contents or claims in the website issued by the firm are the sole and exclusive responsibility of the firm. The Institute of Cost Accountants of India does not own any responsibility whatsoever for such contents or claims by the firm.</p>
          <div className="credit"><p>© 2026 {site.name}</p><p>Website designed and developed by <a href="https://globalwebguru.com">Global Web Guru</a></p></div>
        </div>
      </footer>
    </>
  );
}
