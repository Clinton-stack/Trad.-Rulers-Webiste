"use client";

import { useState } from "react";

const speakers = [
  ["01", "Umaru Musa Yar'Adua", "Founding voice"],
  ["02", "Dr Garba Abari", "National orientation"],
  ["03", "Dr Chukwuemeka Ezeife", "Public leadership"],
];

export default function AlternativeHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main className="alt-site">
    <div className="alt-topline"><span>NDMSTR / 13TH EDITION</span><span>30 NOVEMBER 2026 · ABUJA, NIGERIA</span></div>
    <header className="alt-header"><a className="alt-brand" href="/alternative"><img src="/images/LogoCTRA.gif" alt="NDMSTR logo"/><span>NDMSTR<small>National Development Mega-Summit<br/>of Traditional Rulers</small></span></a><button className="alt-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">MENU <b>☰</b></button><nav className={menuOpen ? "alt-nav open" : "alt-nav"}><a href="#story">The summit</a><a href="#voices">Voices</a><a href="#archive">Archive</a><a href="/contact">Contact</a><a className="alt-button" href="/contact">Register interest ↗</a></nav></header>
    <section className="alt-hero"><div className="alt-hero-image"><img src="/images/summit-archive/yaradua-centre-rulers.JPG" alt="Traditional rulers gathered at Yar'Adua Centre"/></div><div className="alt-hero-copy"><p className="alt-label">A national platform for culture, leadership and development</p><h1>Where the<br/><em>nation</em> gathers.</h1><p className="alt-lead">A continuing conversation among traditional rulers, public institutions and communities across Nigeria.</p><div className="alt-actions"><a className="alt-button filled" href="#story">Enter the summit ↘</a><span>NOA × NCAC × TRDWI</span></div></div><div className="alt-hero-index">13<br/><small>EDITION</small></div></section>
    <div className="alt-marquee"><span>UNITY</span><i>✦</i><span>TRADITION</span><i>✦</i><span>DEVELOPMENT</span><i>✦</i><span>COMMUNITY</span><i>✦</i><span>UNITY</span></div>
    <section className="alt-intro" id="story"><div><p className="alt-label">01 / THE SUMMIT</p><h2>A forum with<br/><em>memory.</em></h2></div><div className="alt-copy"><p>The National Development Mega-Summit of Traditional Rulers was inaugurated by the late President Umaru Musa Yar&apos;Adua on 12 August 2008 at Yar&apos;Adua Centre, Abuja.</p><p>Each edition brings together custodians of culture, experts, policy makers and community leaders to exchange ideas, lectures and practical recommendations for Nigeria.</p><a className="alt-text-link" href="/aboutus">Read the full story ↗</a></div></section>
    <section className="alt-archive" id="archive"><div className="alt-section-head"><div><p className="alt-label">02 / THE ARCHIVE</p><h2>Thirteen<br/><em>gatherings.</em></h2></div><p>Some years were paused by funding realities. The conversation continued through every edition.</p></div><div className="alt-feature-grid"><article className="alt-feature-image"><img src="/images/summit-archive/summit-gathering.JPG" alt="Traditional rulers at a summit gathering"/><span>Summit archive / Abuja</span></article><article className="alt-feature-note"><strong>2008—2026</strong><h3>From one national conversation to a living institution.</h3><p>Explore the people, communiques, photographs and ideas that have shaped the Summit so far.</p><a className="alt-text-link" href="/summit">Open the archive ↗</a></article></div></section>
    <section className="alt-voices" id="voices"><div className="alt-section-head"><div><p className="alt-label">03 / THE VOICES</p><h2>People who<br/><em>shape the room.</em></h2></div><a className="alt-text-link" href="/acclamation">All voices ↗</a></div><div className="alt-speaker-list">{speakers.map(([number, name, role]) => <a href="/acclamation" className="alt-speaker" key={name}><span>{number}</span><strong>{name}</strong><small>{role}</small><b>↗</b></a>)}</div></section>
    <section className="alt-contact"><div><p className="alt-label">04 / THE NEXT CHAPTER</p><h2>The next host<br/><em>state awaits.</em></h2><p>The Summit has traditionally met in Abuja. Future host-state details will be announced by the bureau when confirmed.</p></div><div className="alt-contact-card"><span>SECRETARIAT</span><strong>Lamido&apos;s Palace<br/>Akko, Gombe State</strong><a href="mailto:mekarans@yahoo.com">mekarans@yahoo.com ↗</a><a href="/contact">Contact the bureau ↗</a></div></section>
    <footer className="alt-footer"><div className="alt-brand"><img src="/images/LogoCTRA.gif" alt="NDMSTR logo"/><span>NDMSTR<small>National Development Mega-Summit of Traditional Rulers</small></span></div><p>Co-hosted by NOA, NCAC and TRDWI.</p><small>© 2026 National Development Mega-Summit of Traditional Rulers</small></footer>
  </main>;
}
