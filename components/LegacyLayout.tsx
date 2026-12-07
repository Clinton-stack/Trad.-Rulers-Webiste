"use client";

import { useEffect, useState } from "react";

export function LegacyLayout({ active, children }: { active: string; children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => { const onScroll = () => setShowTop(window.scrollY > 40); window.addEventListener("scroll", onScroll); return () => window.removeEventListener("scroll", onScroll); }, []);
  const links = [["HOME", "/"], ["ACCLAMATION", "/acclamation"], ["SUMMIT", "/summit"], ["ABOUT US", "/aboutus"], ["CONTACT", "/contact"]];
  return <div className="legacy-shell"><header className="legacy-header"><div className="logos"><img src="/images/LogoCTRA.gif" alt="Summit bureau logo"/></div><a href="/" className="site-title"><h1>NATIONAL DEVELOPMENT MEGA-SUMMIT OF TRADITIONAL RULERS</h1><h2>CO-HOSTS: NATIONAL ORIENTATION AGENCY (NOA), NATIONAL COUNCIL FOR ARTS AND CULTURE (NCAC), TRADITIONAL RULERS DEVELOPMENT AND WELFARE INITIATIVE</h2><h3>BUREAU: LAMIDO&apos;S PALACE, AKKO, GOMBE, GOMBE STATE · mekarans@yahoo.com · ENQUIRIES: 08023668312</h3></a></header><nav className="legacy-nav"><button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button><div className={menuOpen ? "nav-links open" : "nav-links"}>{links.map(([label, href]) => <a key={href} className={active === label ? "active" : ""} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</div></nav>{children}<footer><div className="footer-links">{links.map(([label, href]) => <a key={href} href={href}>{label[0] + label.slice(1).toLowerCase()}</a>)}</div><p>Copyright © National Development Mega-Summit of Traditional Rulers</p></footer>{showTop && <button className="top-button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Go to top">⌃</button>}</div>;
}
