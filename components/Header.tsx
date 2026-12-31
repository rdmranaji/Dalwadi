"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { site } from "@/lib/site";

const links = [
  ["Your stage", "/#stages"],
  ["Services", "/#services"],
  ["Partners", "/#about"],
  ["Knowledge bank", "/knowledge-bank/"],
  ["International", "/#international"],
  ["Contact", "/#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
    {!site.live && <p className="draft">Draft for review. Details are not yet approved by the firm.</p>}
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="brand">
          <Image src={logo} alt="Dalwadi & Associates, Cost Accountants" priority />
        </Link>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? "nav open" : "nav"}>
          {links.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
    </>
  );
}
