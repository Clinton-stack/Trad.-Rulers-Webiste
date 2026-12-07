import { LegacyLayout } from "../../components/LegacyLayout";
const gallery = [
  ["/images/summit-archive/yaradua-centre-rulers.JPG", "Yar’Adua Centre, Abuja"],
  ["/images/summit-archive/summit-gathering.JPG", "Delegates in session"],
  ["/images/summit-archive/summit-speakers.JPG", "Summit speakers"],
  ["/images/trad_pics/1.JPG", "Traditional rulers"],
  ["/images/trad_pics/2.JPG", "National conversation"],
  ["/images/trad_pics/3.JPG", "The summit floor"],
  ["/images/trad_pics/4.jpg", "Community leadership"],
  ["/images/trad_pics/5.JPG", "A shared platform"],
  ["/images/trad_pics/6.JPG", "Summit archive"],
  ["/images/trad_pics/7.JPG", "Voices and ideas"],
  ["/images/trad_pics/8.JPG", "Delegates"],
  ["/images/trad_pics/9.JPG", "A national forum"],
];

export default function Summit(){return <LegacyLayout active="SUMMIT"><section className="legacy-page"><div className="page-intro"><p className="eyebrow">13 editions · 2008—2026</p><h2>SUMMIT PICTORIAL</h2><p>The Summit brings together traditional rulers, public institutions, experts and community leaders for lectures, dialogue and practical recommendations. Every edition closes with a communique.</p></div><div className="gallery">{gallery.map(([src, caption])=><figure key={src}><img src={src} alt={caption}/><figcaption>{caption}</figcaption></figure>)}</div><div className="page-intro"><h2>SUMMIT MAGAZINE AND COMPENDIUM</h2><p>Explore the publications that preserve the Summit’s conversations, contributions and outcomes.</p></div><div className="publication-grid"><article className="publication-card"><img src="/images/magazine.jpg" alt="Monarchs Magazine cover"/><div><h3>Monarchs Magazine</h3><p>The Summit’s publication for ideas and perspectives on traditional rulership and grassroots administration.</p><a href="/images/magazine.jpg" target="_blank" rel="noreferrer">View publication ↗</a></div></article><article className="publication-card"><img src="/images/compendium.jpg" alt="Summit compendium cover"/><div><h3>Summit Compendium</h3><p>A record of the Summit’s milestones, voices and national development conversations.</p><a href="/images/compendium.jpg" target="_blank" rel="noreferrer">View compendium ↗</a></div></article></div><h4>For copies and enquiries: 08023668312 · mekarans@yahoo.com</h4></section></LegacyLayout>}
