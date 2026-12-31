import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { offices, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="split">
          <div><Image className="footer-logo" src={logo} alt="" /><p><strong className="footer-name">{site.name}</strong><br />Cost Accountants<br />Firm Registration No. {site.registrationNo}<br />{offices[0].street}, {offices[0].city} {offices[0].postalCode}</p></div>
          <nav aria-label="Footer"><Link href="/#stages">Your stage</Link><Link href="/#services">Services</Link><Link href="/#about">Partners</Link><Link href="/#international">International</Link><Link href="/knowledge-bank/">Knowledge bank</Link><Link href="/#contact">Careers</Link><Link href="#disclaimer">Disclaimer</Link></nav>
        </div>
        <p id="disclaimer" className="disclaimer"><strong>Disclaimer:</strong> The contents or claims in the website issued by the firm are the sole and exclusive responsibility of the firm. The Institute of Cost Accountants of India does not own any responsibility whatsoever for such contents or claims by the firm.</p>
        <div className="credit"><p>© 2026 {site.name}</p><p>Website designed and developed by <a href="https://globalwebguru.com">Global Web Guru</a></p></div>
      </div>
    </footer>
  );
}
