"use client";

import { useState } from "react";

const links = [["HOME", "/old"], ["ACCLAMATION", "/old/acclamation"], ["SUMMIT", "/old/summit"], ["ABOUT US", "/old/aboutus"], ["CONTACT", "/old/contact"]];

export function OldLayout({ active, children }: { active: string; children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main className="old-site">
    <header className="old-header"><img src="/images/branding/ndmstr-logo.gif" alt="National Development Mega-Summit logo" /><a href="/old" className="old-title"><h1>NATIONAL DEVELOPMENT MEGA-SUMMIT OF TRADITIONAL RULERS</h1><h2>CO-HOSTS: NATIONAL ORIENTATION AGENCY (NOA), NATIONAL COUNCIL FOR ARTS AND CULTURE (NCAC), TRADITIONAL RULERS DEVELOPMENT AND WELFARE INITIATIVE</h2><p>BUREAU: LAMIDO&apos;S PALACE, AKKO, GOMBE, GOMBE STATE · mekarans@yahoo.com · ENQUIRIES: 08023668312</p></a></header>
    <nav className="old-nav"><button className="old-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button><div className={menuOpen ? "old-nav-links open" : "old-nav-links"}>{links.map(([label, href]) => <a key={href} className={active === label ? "active" : ""} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</div></nav>
    <div className="old-page-content">{children}</div>
    <footer><div>{links.map(([label, href]) => <a key={href} href={href}>{label[0] + label.slice(1).toLowerCase()}</a>)}</div><p>Copyright © National Development Mega-Summit of Traditional Rulers</p></footer>
  </main>;
}
