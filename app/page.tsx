import Image from "next/image";
import Link from "next/link";
import CostAuditChecker from "@/components/CostAuditChecker";
import EnquiryForm from "@/components/EnquiryForm";
import DocList from "@/components/DocList";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HundredRupees from "@/components/HundredRupees";
import JsonLd from "@/components/JsonLd";
import StagePath from "@/components/StagePath";
import { latest } from "@/lib/knowledge";
import { industries, international, offices, partners, serviceGroups, services, site } from "@/lib/site";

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
        <section className="hero-band">
          <div className="wrap split hero">
            <div>
              <h1>Know where every ₹100 goes</h1>
              <p className="lead">Dalwadi &amp; Associates are Cost Accountants in Ahmedabad and Vadodara. We help Indian companies find the true cost of what they make and sell, and meet cost audit and GST rules.</p>
              <p className="actions">
                <a className="button" href="#contact">Talk to a partner</a>
                <a className="button outline" href="#check">Check if cost audit applies</a>
              </p>
            </div>
            <HundredRupees />
          </div>
          <dl className="wrap facts">
            <div><dt>Firm Registration No.</dt><dd>{site.registrationNo}</dd></div>
            <div><dt>Partnership firm since</dt><dd>{site.founded}</dd></div>
            <div><dt>Partners, all Cost Accountants</dt><dd>{partners.length}</dd></div>
            <div><dt>Offices in Gujarat</dt><dd>{offices.map((o) => o.city).join(", ")}</dd></div>
          </dl>
        </section>

        <section id="stages" className="wrap block">
          <h2>What does your company need now?</h2>
          <p>The work changes as a company grows. Choose where you are today.</p>
          <StagePath />
        </section>

        <CostAuditChecker />

        <section id="services" className="wrap block">
          <h2>Services</h2>
          <div className="service-groups">
            {serviceGroups.map(([group, names]) => (
              <div key={group}>
                <h3>{group}</h3>
                <ul>
                  {services.filter(([n]) => names.includes(n)).map(([name, text, href]) => (
                    <li key={name}><h4>{href ? <Link href={href}>{name}</Link> : name}</h4><p>{text}</p></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="white">
          <div className="wrap block">
          <h2>Meet the partners</h2>
          <p>Four partners lead the firm&rsquo;s work from Ahmedabad and Vadodara.</p>
          <ul className="partners">
            {partners.map((p) => (
              <li key={p.name}>
                <Image src={p.photo} alt={p.name} />
                <h3>{p.name}</h3>
                <p className="role">{p.role}</p>
                <p className="qualification">{p.qualification}</p>
                <p className="profile">{p.profile}</p>
              </li>
            ))}
          </ul>
          </div>
        </section>

        <section className="wrap block split">
          <h2>Industries we have worked in</h2>
          <dl className="industries">{industries.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>

        <section id="resources" className="tint">
          <div className="wrap block split">
            <div>
              <h2>Knowledge bank</h2>
              <p>Acts, rules, circulars and cost accounting standards in one place, each linked to the official file.</p>
              <p className="actions"><Link className="button" href="/knowledge-bank/">Open the knowledge bank</Link></p>
            </div>
            <div>
              <h3>Latest updates</h3>
              <DocList docs={latest} />
            </div>
          </div>
        </section>

        <section id="international" className="wrap intl">
          <div className="panel split">
            <div>
              <h2>International services</h2>
              <p>Accounting support for businesses and accounting firms outside India, delivered from Ahmedabad.</p>
              <p className="small">Where local law asks for a licensed person to sign or file, that person does so in your country.</p>
            </div>
            <ul className="lines">{international.map((x) => <li key={x}>{x}</li>)}</ul>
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
