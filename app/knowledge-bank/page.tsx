import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import KnowledgeBank from "@/components/KnowledgeBank";
import { site } from "@/lib/site";

const path = "/knowledge-bank/";

export const metadata: Metadata = {
  title: "Knowledge Bank: Cost Audit Rules, Circulars and Standards | Dalwadi & Associates",
  description: "Cost records and audit rules, notifications, circulars, forms, cost accounting standards 1 to 25 and guidance notes, linked to the official files.",
  alternates: { canonical: path },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "CollectionPage", name: "Knowledge bank", url: site.url + path, isPartOf: { "@id": `${site.url}/#website` } },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Knowledge bank", item: site.url + path },
      ],
    },
  ],
};

export default function KnowledgeBankPage() {
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <main>
        <div className="wrap page-head">
          <nav aria-label="Breadcrumb" className="small"><Link href="/">Home</Link> / Knowledge bank</nav>
          <h1>Knowledge bank</h1>
          <p className="lead">Acts, rules, circulars, forms and standards for cost records and cost audit. Open or download each one from the official website that publishes it.</p>
        </div>
        <div className="white"><KnowledgeBank /></div>
        <div className="wrap block">
          <p>ICMAI is the Institute of Cost Accountants of India. Links were taken from the official pages on 31 December 2026. If the law matters to a decision, check for later changes or <Link href="/#contact">contact the firm</Link>.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
