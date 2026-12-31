import Image from "next/image";
import Link from "next/link";
import CostAuditChecker from "@/components/CostAuditChecker";
import CostBuildUp from "@/components/CostBuildUp";
import EnquiryForm from "@/components/EnquiryForm";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { auditSteps, industries, international, offices, partners, services, site } from "@/lib/site";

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
      <JsonLd data={schema} />
      <Header />
      <main id="top">
        <section className="wrap split hero">
          <div>
            <h1>Cost accountants for cost audit, cost records and GST</h1>
            <p className="lead">Dalwadi &amp; Associates is a partnership firm of Cost Accountants with offices in Ahmedabad and Vadodara. We work with companies on statutory cost audit, costing systems, pharmaceutical pricing and GST.</p>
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
            {services.map(([name, text, href]) => (
              <li key={name}><h3>{href ? <Link href={href}>{name}</Link> : name}</h3><p>{text}</p></li>
            ))}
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
          <dl className="industries">{industries.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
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
          <p>Four partners lead the firm&rsquo;s work from Ahmedabad and Vadodara.</p>
          <ul className="partners">
            {partners.map((p) => (
              <li key={p.name}>
                <Image src={p.photo} alt={p.name} />
                <h3>{p.name}</h3>
                <p className="role">{p.role}. {p.qualification}</p>
                <p>{p.profile}</p>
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

      <Footer />
    </>
  );
}
