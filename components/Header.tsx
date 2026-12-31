"use client";
import { useState } from "react";
import Logo from "./Logo";

const links = [
  ["About", "#about"],
  ["Services", "#services"],
  ["International", "#international"],
  ["Resources", "#resources"],
  ["Careers", "#contact"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="brand">
          <Logo />
          <span>
            <span className="brand-name">Dalwadi &amp; Associates</span>
            <span className="brand-sub">Cost Accountants, Ahmedabad and Vadodara</span>
          </span>
        </a>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? "nav open" : "nav"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
