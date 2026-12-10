"use client";

import { useState } from "react";

export function ModernLayout({ active, children }: { active: string; children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState(true);
  const links = [["Programme", "/summit"], ["Voices", "/acclamation"], ["About the Summit", "/aboutus"], ["CTRA", "/ctra"], ["Contact", "/contact"]];

  return <main className="modern-site">
    {notice && <div className="modern-notice"><b>NDMSTR · NEXT EDITION</b><span>Registration details and dates will be announced soon.</span><button onClick={() => setNotice(false)} aria-label="Dismiss notice">×</button></div>}
    <header className="modern-header"><a className="modern-brand" href="/"><span className="logo-pair"><img src="/images/branding/ndmstr-logo.gif" alt="Summit bureau logo" /></span><span><b>NDMSTR</b><small>National Development Mega-Summit<br />of Traditional Rulers</small></span></a><button className="modern-menu" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">☰</button><nav className={menu ? "modern-nav open" : "modern-nav"}>{links.map(([label, href]) => <a className={active === label ? "active" : ""} href={href} key={href} onClick={() => setMenu(false)}>{label}</a>)}<a className="modern-cta" href="/contact">Register interest ↗</a></nav></header>
    {children}
    <footer className="modern-footer"><div className="modern-brand"><span className="logo-pair"><img src="/images/branding/ndmstr-logo.gif" alt="Summit bureau logo" /></span><span><b>NDMSTR</b><small>National Development Mega-Summit<br />of Traditional Rulers</small></span></div><div className="footer-columns"><div><b>Summit</b>{links.slice(0, 3).map(([label, href]) => <a href={href} key={href}>{label}</a>)}</div><div><b>Bureau</b><span>Centre for Traditional Rulers Advancement</span><span>453 Arab Road, Kubwa, Abuja, FCT</span><a href="mailto:mekarans@yahoo.com">mekarans@yahoo.com</a><span>Enquiries: 08023668312</span></div></div><div className="footer-bottom">© 2026 National Development Mega-Summit of Traditional Rulers <a href="#top">Back to top ↑</a></div></footer>
  </main>;
}
