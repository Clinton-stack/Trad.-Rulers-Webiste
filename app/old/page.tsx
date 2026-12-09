"use client";

import { useState } from "react";

const slides = [
  ["/images/summit-archive/yaradua-centre-rulers.JPG", "Traditional rulers at Yar’Adua Centre, Abuja"],
  ["/images/summit-archive/summit-gathering.JPG", "A gathering of traditional rulers"],
  ["/images/summit-archive/summit-speakers.JPG", "Voices and speakers of the Summit"],
];

export default function OldHome() {
  const [slide, setSlide] = useState(0);
  const current = slides[slide];

  return <main className="old-site">
    <header className="old-header">
      <img src="/images/LogoCTRA.gif" alt="National Development Mega-Summit logo" />
      <a href="/" className="old-title">
        <h1>NATIONAL DEVELOPMENT MEGA-SUMMIT OF TRADITIONAL RULERS</h1>
        <h2>CO-HOSTS: NATIONAL ORIENTATION AGENCY (NOA), NATIONAL COUNCIL FOR ARTS AND CULTURE (NCAC), TRADITIONAL RULERS DEVELOPMENT AND WELFARE INITIATIVE</h2>
        <p>BUREAU: LAMIDO&apos;S PALACE, AKKO, GOMBE, GOMBE STATE · mekarans@yahoo.com · ENQUIRIES: 08023668312</p>
      </a>
    </header>
    <nav className="old-nav">
      <a className="active" href="/old">HOME</a><a href="/old/acclamation">ACCLAMATION</a><a href="/old/summit">SUMMIT</a><a href="/old/aboutus">ABOUT US</a><a href="/old/contact">CONTACT</a>
    </nav>
    <section className="old-hero" aria-label="Summit photo slideshow">
      <img src={current[0]} alt={current[1]} />
      <button className="old-arrow left" onClick={() => setSlide((slide + slides.length - 1) % slides.length)} aria-label="Previous image">‹</button>
      <button className="old-arrow right" onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next image">›</button>
      <div className="old-caption">{current[1]}</div>
      <div className="old-dots">{slides.map((item, index) => <button key={item[0]} className={index === slide ? "selected" : ""} onClick={() => setSlide(index)} aria-label={`Show slide ${index + 1}`} />)}</div>
    </section>
    <section className="old-content" id="about">
      <h2>WELCOME TO THE NATIONAL DEVELOPMENT MEGA-SUMMIT</h2>
      <p>The National Development Mega-Summit of Traditional Rulers is an interactive and unifying forum for traditional rulers across Nigeria. It brings together custodians of culture, community leaders and partners to discuss peace, unity and national development.</p>
      <p>The Summit was inaugurated by the late President Umaru Musa Yar&apos;Adua on 12 August 2008 at Yar&apos;Adua Centre, Abuja. Each edition creates space for lectures, dialogue, cultural exchange and practical ideas for the country.</p>
    </section>
    <section className="old-news" id="summit">
      <h2>THE SUMMIT</h2>
      <div className="old-columns"><article><h3>13TH EDITION</h3><p>The 13th edition was held on 30 November 2026 at Yar&apos;Adua Centre, Abuja.</p><a href="/summit">View summit archive</a></article><article><h3>COMMUNIQUÉS</h3><p>Read the official communiqués and discover the recommendations that have come from previous gatherings.</p><a href="/summit#communique">Read the communiqués</a></article><article><h3>VOICES</h3><p>Explore the leaders, speakers and institutions that have shaped the Summit since its inaugural gathering.</p><a href="/acclamation">Meet the voices</a></article></div>
    </section>
    <section className="old-contact" id="contact"><h2>CONTACT US</h2><p>For enquiries, registration information and partnership opportunities, contact the Summit bureau.</p><p><strong>Lamido&apos;s Palace, Akko</strong><br />Gombe, Gombe State, Nigeria<br /><a href="mailto:mekarans@yahoo.com">mekarans@yahoo.com</a><br />0802 366 8312</p></section>
    <footer><div><a href="/">View the current website</a> · <a href="/modern">View the modern version</a></div><p>Copyright © National Development Mega-Summit of Traditional Rulers</p></footer>
  </main>;
}
